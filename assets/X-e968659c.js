import { r as $, j as e, R as Za, a as en } from "./vendor-react-95fb27ea.js";
import {
    ax as ha,
    ay as xa,
    u as me,
    a as $e,
    bc as ma,
    cg as ce,
    ch as Xe,
    ci as se,
    cj as sn,
    ck as Ys,
    cl as an,
    cm as Gs,
    bg as nn,
    cn as tn,
    l as We,
    co as ln,
    cp as on,
    cq as cn,
    cr as rn,
    bo as dn,
    f as Ie,
    ce as hn,
    bh as xn,
    cs as fs,
    aF as xe,
    ct as ae,
    cu as Ne,
    cv as Vs,
    cw as je,
    cx as Ae,
    cy as Be,
    cz as ts,
    cA as Fs,
    cB as ls,
    cC as Cs,
    cD as Qe,
    A as hs,
    cE as ua,
    cF as _e,
    cG as mn,
    cH as un,
    cI as Ze,
    cJ as rs,
    cK as pa,
    cL as cs,
    cM as pn,
    cN as fn,
    cO as zs,
    cP as jn,
    bi as ks,
    cQ as Ke,
    cR as bn,
    cS as gn,
    cT as fa,
    cU as ss,
    cV as Ye,
    cW as ja,
    cX as vn,
    cY as Nn,
    cZ as kn,
    c_ as wn,
    c$ as ba,
    d0 as yn,
    d1 as ga,
    d2 as Cn,
    d3 as $n,
    d4 as Sn,
    d5 as Pn,
    d6 as Qs,
    d7 as Mn,
    d8 as Xs,
    d9 as An,
    da as va,
    db as xs,
    dc as Te,
    dd as zn,
    de as $s,
    df as Is,
    dg as as,
    dh as De,
    di as Rn,
    aK as In,
    dj as Tn,
    aJ as Bn,
    dk as Na,
    dl as ka,
    dm as Dn,
    dn as On,
    dp as Fn,
    dq as Xn,
    dr as En,
    ds as Un,
    dt as Ln,
    du as qn,
    p as wa,
    dv as Hn,
    dw as _n,
    dx as Jn,
    dy as Kn,
    dz as Wn,
    dA as Yn,
    dB as Gn,
    dC as Vn,
    dD as Qn,
    dE as Zn,
    dF as et,
} from "./app-8da4ef6d.js";
import {
    ap as ms,
    $ as Ue,
    dh as Ts,
    di as st,
    dj as at,
    dk as nt,
    ar as tt,
    cf as ns,
    aC as lt,
    co as it,
    dl as us,
    dm as Zs,
    av as ws,
    ac as Fe,
    dn as ot,
    aD as ct,
    az as rt,
    dp as dt,
    dq as ya,
    dr as ht,
    cD as Es,
    ae as xt,
    ad as is,
    ax as mt,
    ds as Ca,
    dt as $a,
    du as Ss,
    cr as ut,
    aA as Us,
    dv as pt,
    af as Sa,
    dw as Bs,
    dx as ft,
    dy as Pa,
    dz as jt,
    cz as ds,
    dA as Ma,
    dB as bt,
    bs as ps,
    am as Aa,
    aX as za,
    dC as gt,
    dD as ea,
    dE as vt,
    f as sa,
    dF as Ra,
    dG as Nt,
    a4 as kt,
} from "./vendor-icons-9b064e5e.js";
import {
    I as aa,
    D as wt,
    a as yt,
    b as na,
    u as Ct,
    c as $t,
    d as St,
    A as Pt,
} from "./DmPress-b2bf40f3.js";
import {
    u as Mt,
    a as At,
    S as zt,
    b as Ia,
    t as Rt,
    c as It,
    M as Tt,
    m as Ta,
} from "./AltKnown-1b1749fb.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const ta = ha(xa, "X 私信"),
    Rs = (s) =>
        new Date(s).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
        });
function la(s, a = Date.now()) {
    const t = new Date(s),
        n = new Date(a),
        i = (r) =>
            new Date(r.getFullYear(), r.getMonth(), r.getDate()).getTime(),
        l = Math.round((i(n) - i(t)) / 864e5);
    return l === 0
        ? `Today ${Rs(s)}`
        : l === 1
          ? `Yesterday ${Rs(s)}`
          : `${t.toLocaleDateString("en-US", { month: "short", day: "numeric", ...(t.getFullYear() !== n.getFullYear() ? { year: "numeric" } : null) })}, ${Rs(s)}`;
}
const Bt = (s) =>
        new Date(s).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        }),
    ia = 5 * 6e4,
    oa = 60 * 6e4;
function ca({ src: s, name: a, size: t }) {
    const n = String(a || "?")
        .trim()
        .slice(0, 1)
        .toUpperCase();
    return e.jsx("span", {
        className: "xd-av",
        style: { width: t, height: t, fontSize: Math.round(t * 0.4) },
        children: s
            ? e.jsx(We, { src: s, alt: "" })
            : e.jsx("i", { children: n }),
    });
}
function Dt({
    m: s,
    mine: a,
    first: t,
    last: n,
    quoteLabel: i,
    onTap: l,
    onReply: o,
    onLong: r,
    pressed: c,
    selecting: d = !1,
    selected: w = !1,
}) {
    const v = At(o),
        x = Ct(r);
    return e.jsxs("div", {
        className: `xd-row ${a ? "me" : ""} ${t ? "first" : ""} ${n ? "last" : ""} ${d ? "selecting" : ""} ${s.react ? "reacted" : ""}`,
        onClick: d ? l : void 0,
        children: [
            d &&
                e.jsx("span", {
                    className: `xd-check ${w ? "on" : ""}`,
                    "aria-hidden": !0,
                    children: w
                        ? e.jsx(Fe, { size: 13, weight: "bold" })
                        : null,
                }),
            s.replyTo &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("div", { className: "xd-replied", children: i }),
                        e.jsx("div", {
                            className: `xd-quote ${s.replyTo.role === "user" ? "mine" : ""}`,
                            children: s.replyTo.preview,
                        }),
                    ],
                }),
            s.shared &&
                e.jsxs("div", {
                    className: "xd-share",
                    children: [
                        e.jsx("small", { children: s.shared.where || "回复" }),
                        e.jsx("b", { children: s.shared.name || "你" }),
                        e.jsx("p", { children: s.shared.text }),
                    ],
                }),
            e.jsxs("span", {
                className: "xd-bwrap",
                children: [
                    e.jsx("button", {
                        className: `xd-bubble${c ? " is-pressed" : ""}`,
                        ...(d ? {} : { ...v.handlers, ...x }),
                        style: v.dx
                            ? { transform: `translateX(${v.dx}px)` }
                            : void 0,
                        children: s.preview,
                    }),
                    e.jsx($t, { value: s.react, mine: a }),
                ],
            }),
        ],
    });
}
function Ot({
    charId: s,
    who: a,
    joined: t,
    onClose: n,
    onProfile: i,
    onOpenChat: l,
}) {
    var os;
    const {
            state: o,
            dmAppend: r,
            dmRemove: c,
            dmClear: d,
            dmPatch: w,
            dmRemoveMany: v,
        } = me(),
        x = $e(),
        y = ma(),
        [m, N] = $.useState(""),
        [L, h] = $.useState(null),
        [f, C] = $.useState(null),
        [b, g] = $.useState(!1),
        [j, X] = $.useState(null),
        [ie, W] = $.useState(null),
        Y = $.useRef(null),
        A = $.useRef(null),
        [z, q] = $.useState(null),
        [_, ee] = $.useState(!0),
        R = $.useRef(null),
        V = $.useRef(null),
        p = Mt(),
        I = o.characters.find((M) => M.id === s),
        P = ce(o),
        k = Xe(P),
        B = k !== "me" ? se(P, k) || {} : null,
        le =
            B && !(B.isUser !== !1 && (B.knownBy || []).includes(s))
                ? sn(
                      {
                          handle: B.handle,
                          name: B.name,
                          isUser: B.isUser !== !1,
                          knownBy: B.knownBy || [],
                          persona: B.persona || "",
                      },
                      s,
                  ).replace(/^这条来自/, "和你私信的是")
                : "",
        F = (M) => (M.acct || "me") === k,
        u = $.useMemo(
            () => (I ? Ys(o, s, "x").filter(F) : []),
            [o.dm, s, I, k],
        ),
        T = an(),
        H =
            ((os = T == null ? void 0 : T.typingIn) == null
                ? void 0
                : os.call(T, "x_dm", s)) ?? null,
        Q =
            (a == null ? void 0 : a.name) ||
            (I == null ? void 0 : I.name) ||
            "TA",
        G = (a == null ? void 0 : a.handle) || "",
        oe = (M) => {
            const de = R.current;
            de &&
                de.scrollTo({
                    top: de.scrollHeight,
                    behavior: M ? "smooth" : "auto",
                });
        };
    ($.useEffect(() => {
        _ && oe(!1);
    }, [u.length, y.busy]),
        $.useEffect(() => {
            oe(!1);
        }, []));
    const ue = () => {
        const M = R.current;
        M && ee(M.scrollHeight - M.scrollTop - M.clientHeight < 80);
    };
    if (!I)
        return e.jsxs("div", {
            className: "xd-page",
            children: [
                e.jsx("header", {
                    className: "xd-top",
                    children: e.jsx("button", {
                        className: "xd-ic",
                        onClick: n,
                        "aria-label": "返回",
                        children: e.jsx(ms, { size: 24 }),
                    }),
                }),
                e.jsx("div", {
                    className: "xd-gone",
                    children: "这个人不在了",
                }),
            ],
        });
    const E = (M) => {
            const de = {
                id: Ie("dm_"),
                createdAt: Date.now(),
                ...(k !== "me"
                    ? { acct: k, ...(le ? { stranger: !0 } : null) }
                    : null),
                ...M,
            };
            return (r("x", s, de), de);
        },
        ne = ta.usableLane(o.api.chat),
        re = async (M = [], de = {}) => {
            if (!(ne != null && ne.baseUrl)) {
                x("先在 API 设置里配好聊天通道", "error");
                return;
            }
            const ve = de.base || Ys(o, s, "x", 200).filter(F).slice(-40),
                pe = await y.run(async (we) => {
                    const ze = [...ve.slice(-40), ...M],
                        Z = ln(o, I, "x"),
                        Se = le
                            ? {
                                  ...Z,
                                  relation: "",
                                  moments: [],
                                  living: [],
                                  threads: [],
                                  recentChat: [],
                              }
                            : Z,
                        Me = await ta.chat(
                            ne,
                            on(Se, ze, {
                                platform: "x",
                                reroll: de.reroll || null,
                                stranger: le,
                            }),
                            { signal: we },
                        ),
                        Re = cn(rn(Me.content), ze);
                    if (!Re)
                        throw new Error(
                            "回复格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    return { out: Re, tail: ze };
                });
            if (pe != null && pe.aborted) {
                x("已停止");
                return;
            }
            if (pe != null && pe.skipped) return;
            if (pe != null && pe.error) {
                x(pe.error.message, "error");
                return;
            }
            const Ce = [...pe.value.tail]
                .reverse()
                .find((we) => we.role === "user");
            (pe.value.out.react &&
                Ce &&
                w("x", s, Ce.id, {
                    react: pe.value.out.react,
                    reactBy: "char",
                }),
                (pe.value.out || []).forEach((we, ze) => {
                    setTimeout(
                        () =>
                            E({
                                role: "assistant",
                                content: we.text,
                                ...(we.replyTo
                                    ? { replyTo: we.replyTo }
                                    : null),
                            }),
                        ze * 60,
                    );
                }));
        },
        ge = () => {
            const M = m.trim();
            if (!M) return null;
            const de = E({
                role: "user",
                content: M,
                ...(L ? { replyTo: L } : null),
            });
            return (N(""), h(null), ee(!0), { ...de, preview: M });
        },
        D = () => {
            if (y.busy) {
                y.stop();
                return;
            }
            const M = ge();
            re(M ? [M] : []);
        },
        S = p.on
            ? [...p.ids].reduce((M, de) => M + Gs(o.characters, "x", de), 0)
            : 0,
        J = (M) => {
            const de = p.count;
            (p.ids.forEach((ve) => c("x", s, ve, { removeDerived: M })),
                p.stop(),
                x(`已删除 ${de} 条${M ? "，关联记忆一起清掉了" : ""}`));
        },
        K = (M) => {
            (h({
                id: M.id,
                role: M.role,
                preview: String(M.preview || "").slice(0, 120),
            }),
                requestAnimationFrame(() => dn(V)));
        },
        U = (M) => `Replied to ${M.role === "user" ? "You" : Q}`,
        O = (M, de) => {
            const ve = St(u, M.id);
            ve.start < 0 ||
                (v("x", s, ve.ids),
                re([], {
                    base: u.slice(0, ve.start),
                    reroll: { reason: de, discarded: ve.discarded },
                }));
        },
        te = (M) => {
            var de;
            try {
                ((de = navigator.clipboard) == null || de.writeText(M),
                    x("已复制"));
            } catch {
                x("复制失败", "error");
            }
        },
        he = (M) => [
            {
                key: "reply",
                label: "回复",
                icon: e.jsx(ot, { size: 20 }),
                onClick: () => K(M),
            },
            {
                key: "copy",
                label: "复制消息",
                icon: e.jsx(ct, { size: 20 }),
                onClick: () => te(M.preview),
            },
            ...(M.role === "assistant"
                ? [
                      {
                          key: "reroll",
                          label: "重回",
                          icon: e.jsx(rt, { size: 20 }),
                          onClick: () => X(M),
                      },
                  ]
                : []),
            {
                key: "multi",
                label: "多选",
                icon: e.jsx(Zs, { size: 20 }),
                onClick: () => p.start(M.id),
            },
            {
                key: "delete",
                label: "删除",
                icon: e.jsx(ws, { size: 20 }),
                danger: !0,
            },
        ],
        Je = u.map((M, de) => {
            const ve = u[de - 1],
                pe = u[de + 1],
                Ce = !ve || M.createdAt - ve.createdAt > oa,
                we =
                    ve &&
                    !Ce &&
                    ve.role === M.role &&
                    M.createdAt - ve.createdAt < ia &&
                    !M.replyTo,
                ze =
                    pe &&
                    pe.role === M.role &&
                    pe.createdAt - M.createdAt < ia &&
                    !pe.replyTo &&
                    !(pe.createdAt - M.createdAt > oa);
            return { m: M, divider: Ce, first: !we, last: !ze };
        });
    return e.jsxs("div", {
        className: "xd-page",
        ref: Y,
        children: [
            p.on
                ? e.jsxs("header", {
                      className: "xd-top xd-selhead",
                      children: [
                          e.jsx("button", {
                              className: "xd-ic",
                              onClick: p.stop,
                              "aria-label": "取消",
                              children: e.jsx(Ue, { size: 22 }),
                          }),
                          e.jsxs("b", {
                              children: ["已选择 ", p.count, " 条"],
                          }),
                      ],
                  })
                : e.jsxs("header", {
                      className: "xd-top",
                      children: [
                          e.jsx("button", {
                              className: "xd-ic",
                              onClick: n,
                              "aria-label": "返回",
                              children: e.jsx(ms, { size: 24 }),
                          }),
                          e.jsxs("button", {
                              className: "xd-who",
                              onClick: () => (i == null ? void 0 : i(s)),
                              children: [
                                  e.jsx(ca, {
                                      src:
                                          (a == null ? void 0 : a.avatar) ||
                                          I.avatar,
                                      name: Q,
                                      size: 36,
                                  }),
                                  e.jsxs("span", {
                                      children: [
                                          e.jsxs("b", {
                                              children: [
                                                  Q,
                                                  a != null && a.verified
                                                      ? e.jsx(Ts, {
                                                            weight: "fill",
                                                            size: 16,
                                                            className:
                                                                "xa-badge",
                                                        })
                                                      : null,
                                              ],
                                          }),
                                          e.jsxs("em", {
                                              children: [
                                                  e.jsx(st, { size: 14 }),
                                                  "Unencrypted",
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          e.jsx("button", {
                              className: "xd-ic",
                              onClick: () => q("voice"),
                              "aria-label": "语音通话",
                              children: e.jsx(at, { size: 24 }),
                          }),
                          e.jsx("button", {
                              className: "xd-ic",
                              onClick: () => q("video"),
                              "aria-label": "视频通话",
                              children: e.jsx(nt, { size: 26 }),
                          }),
                      ],
                  }),
            e.jsxs("div", {
                className: "xd-scroll",
                children: [
                    e.jsxs("div", {
                        className: "xd-list",
                        ref: R,
                        onScroll: ue,
                        children: [
                            e.jsxs("div", {
                                className: "xd-card",
                                children: [
                                    e.jsx(ca, {
                                        src:
                                            (a == null ? void 0 : a.avatar) ||
                                            I.avatar,
                                        name: Q,
                                        size: 64,
                                    }),
                                    e.jsxs("b", {
                                        children: [
                                            Q,
                                            a != null && a.verified
                                                ? e.jsx(Ts, {
                                                      weight: "fill",
                                                      size: 18,
                                                      className: "xa-badge",
                                                  })
                                                : null,
                                        ],
                                    }),
                                    G && e.jsxs("span", { children: ["@", G] }),
                                    t
                                        ? e.jsxs("span", {
                                              children: ["Joined ", Bt(t)],
                                          })
                                        : null,
                                    e.jsx("button", {
                                        onClick: () =>
                                            i == null ? void 0 : i(s),
                                        children: "View Profile",
                                    }),
                                ],
                            }),
                            Je.map(
                                ({ m: M, divider: de, first: ve, last: pe }) =>
                                    e.jsxs(
                                        Za.Fragment,
                                        {
                                            children: [
                                                de &&
                                                    e.jsx("div", {
                                                        className: "xd-time",
                                                        children: la(
                                                            M.createdAt,
                                                        ),
                                                    }),
                                                e.jsx(Dt, {
                                                    m: M,
                                                    mine: M.role === "user",
                                                    first: ve,
                                                    last: pe,
                                                    quoteLabel: M.replyTo
                                                        ? U(M.replyTo)
                                                        : "",
                                                    selecting: p.on,
                                                    selected: p.has(M.id),
                                                    pressed:
                                                        (f == null
                                                            ? void 0
                                                            : f.m.id) === M.id,
                                                    onTap: () => p.toggle(M.id),
                                                    onReply: () => K(M),
                                                    onLong: (Ce) =>
                                                        C({ m: M, el: Ce }),
                                                }),
                                            ],
                                        },
                                        M.id,
                                    ),
                            ),
                            y.busy &&
                                e.jsx("div", {
                                    className: "xd-row first last",
                                    children: e.jsxs("span", {
                                        className: "xd-bubble xd-typing",
                                        "aria-label": "对方正在输入",
                                        children: [
                                            e.jsx("i", {}),
                                            e.jsx("i", {}),
                                            e.jsx("i", {}),
                                        ],
                                    }),
                                }),
                        ],
                    }),
                    !_ &&
                        e.jsx("button", {
                            className: "xd-down",
                            onClick: () => {
                                (oe(!0), ee(!0));
                            },
                            "aria-label": "回到最新",
                            children: e.jsx(tt, { size: 24 }),
                        }),
                ],
            }),
            L &&
                e.jsxs("div", {
                    className: "xd-replying",
                    children: [
                        e.jsxs("div", {
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        "Replying to ",
                                        L.role === "user" ? "yourself" : Q,
                                    ],
                                }),
                                e.jsx("p", { children: L.preview }),
                            ],
                        }),
                        e.jsx("button", {
                            onClick: () => h(null),
                            "aria-label": "取消回复",
                            children: e.jsx(Ue, { size: 16 }),
                        }),
                    ],
                }),
            p.on
                ? e.jsx("div", {
                      className: "xd-selbar",
                      children: e.jsx("button", {
                          className: "danger",
                          disabled: !p.count,
                          onClick: () => W("bulk"),
                          children: p.count ? `删除 ${p.count} 条消息` : "删除",
                      }),
                  })
                : e.jsxs("div", {
                      className: "xd-compose",
                      children: [
                          e.jsx("button", {
                              className: "xd-plus",
                              ref: A,
                              onClick: () => g(!0),
                              "aria-label": "更多",
                              children: e.jsx(ns, { size: 24 }),
                          }),
                          e.jsxs("label", {
                              className: "xd-field",
                              children: [
                                  e.jsx("input", {
                                      ref: V,
                                      value: H ?? m,
                                      onChange: (M) => N(M.target.value),
                                      readOnly: H != null,
                                      className:
                                          H != null ? "ghost-typing" : void 0,
                                      onKeyDown: (M) => {
                                          var de;
                                          M.key === "Enter" &&
                                              !(
                                                  (de = M.nativeEvent) !=
                                                      null && de.isComposing
                                              ) &&
                                              ge();
                                      },
                                      placeholder: "Unencrypted",
                                      enterKeyHint: "send",
                                  }),
                                  (H ?? m).trim()
                                      ? e.jsx("button", {
                                            className: "xd-send",
                                            onClick: ge,
                                            "aria-label": "发送",
                                            children: e.jsx(lt, {
                                                size: 18,
                                                weight: "fill",
                                            }),
                                        })
                                      : e.jsx("span", {
                                            className: "xd-mic",
                                            "aria-hidden": !0,
                                            children: e.jsx(it, { size: 24 }),
                                        }),
                              ],
                          }),
                          e.jsx("button", {
                              className: `xd-reply ${y.busy ? "busy" : ""}`,
                              onClick: D,
                              "aria-label": y.busy ? "停止" : `让 ${Q} 回复`,
                              children: y.busy
                                  ? e.jsx(us, { size: 20, weight: "fill" })
                                  : e.jsx(aa, { size: 26 }),
                          }),
                      ],
                  }),
            f &&
                e.jsx(wt, {
                    theme: "x",
                    anchor: f.el,
                    page: Y.current,
                    mine: f.m.role === "user",
                    text: f.m.preview,
                    time: la(f.m.createdAt),
                    items: he(f.m),
                    react: f.m.reactBy === "char" ? "" : f.m.react,
                    onReact: (M) =>
                        w(
                            "x",
                            s,
                            f.m.id,
                            M
                                ? { react: M, reactBy: "me" }
                                : { react: "", reactBy: "" },
                        ),
                    rowClass: `xd-row ${f.m.role === "user" ? "me" : ""} first last`,
                    bubbleClass: "xd-bubble",
                    refs: Gs(o.characters, "x", f.m.id),
                    onDelete: (M) => {
                        (c("x", s, f.m.id, { removeDerived: M }),
                            x(M ? "已删除，关联记忆一起清掉了" : "已删除"));
                    },
                    onClose: () => C(null),
                }),
            b &&
                e.jsx(yt, {
                    theme: "x",
                    anchor: A.current,
                    page: Y.current,
                    up: !0,
                    align: "left",
                    onClose: () => g(!1),
                    items: [
                        y.busy
                            ? {
                                  key: "stop",
                                  label: "停止生成",
                                  icon: e.jsx(us, { size: 20 }),
                                  onClick: y.stop,
                              }
                            : {
                                  key: "ask",
                                  label: `让 ${Q} 回一条`,
                                  icon: e.jsx(aa, { size: 20 }),
                                  onClick: () => re(),
                              },
                        {
                            key: "multi",
                            label: "选择消息",
                            icon: e.jsx(Zs, { size: 20 }),
                            onClick: () => p.start(),
                        },
                        {
                            key: "clear",
                            label: "清空这段私信",
                            icon: e.jsx(ws, { size: 20 }),
                            danger: !0,
                            onClick: () => W("clear"),
                        },
                    ],
                }),
            e.jsx(na, {
                open: ie === "bulk",
                onClose: () => W(null),
                title: `删除 ${p.count} 条消息？`,
                message: S
                    ? `这些消息已生成 ${S} 条记忆。`
                    : "删除后无法恢复。",
                actions: S
                    ? [
                          {
                              label: "只删除消息",
                              danger: !0,
                              onClick: () => J(!1),
                          },
                          {
                              label: "删除消息和记忆",
                              danger: !0,
                              onClick: () => J(!0),
                          },
                      ]
                    : [{ label: "删除", danger: !0, onClick: () => J(!1) }],
            }),
            e.jsx(na, {
                open: ie === "clear",
                onClose: () => W(null),
                title: "清空这段私信？",
                message: "已经生成的记忆会保留。",
                actions: [
                    {
                        label: "清空",
                        danger: !0,
                        onClick: () => {
                            (d("x", s), x("已清空"));
                        },
                    },
                ],
            }),
            e.jsx(nn, {
                open: !!z,
                onClose: () => q(null),
                title: z === "video" ? "视频通话" : "语音通话",
                message: `X 上的通话没有单独接入；和 ${Q} 的通话请在你们的聊天里拨打。`,
                confirm: l
                    ? { label: "打开聊天", onClick: () => l(s) }
                    : { label: "好", onClick: () => {} },
            }),
            e.jsx(tn, {
                open: !!j,
                onClose: () => X(null),
                title: "重回",
                multiline: !0,
                allowEmpty: !0,
                maxLength: 200,
                placeholder: "想让他怎么改（可以不填）",
                note: "他这一轮说的会撤回，按你的要求重新回复。",
                confirmLabel: "重新生成",
                onSave: (M) => O(j, M),
            }),
        ],
    });
}
const Le = ha(xa, "X"),
    Ba = $.createContext(null),
    ke = () => $.useContext(Ba);
function ra() {
    const s = ma(),
        a = $e(),
        t = $.useCallback(
            (n) =>
                s
                    .run(n)
                    .then(
                        (i) => (
                            i != null &&
                                i.error &&
                                a(i.error.message || String(i.error), "error"),
                            i
                        ),
                    ),
            [s.run, a],
        );
    return { ...s, run: t };
}
function Ls(s) {
    const a = ua(s),
        t = $e(),
        n = $.useCallback(
            (i) =>
                a
                    .run(i)
                    .then(
                        (l) => (
                            l != null && l.error
                                ? t(l.error.message || String(l.error), "error")
                                : l &&
                                  "value" in l &&
                                  Mn({
                                      title: "X 已更新",
                                      text: "后台生成完成",
                                      app: "x",
                                  }),
                            l
                        ),
                    ),
            [a.run, t],
        );
    return { ...a, run: n };
}
const qe = (s) => {
        var a, t, n;
        return (t = (a = s.api) == null ? void 0 : a.insta) != null && t.baseUrl
            ? s.api.insta
            : (n = s.api) == null
              ? void 0
              : n.chat;
    },
    js = (s) =>
        (s == null ? void 0 : s.name) !== "AbortError" &&
        (/^4(00|22) · /.test(String((s == null ? void 0 : s.message) || "")) ||
            /PROHIBITED|SAFETY|content.?filter|blocked|moderation|审核|违规|敏感|格式异常|无法识别为 JSON/i.test(
                String((s == null ? void 0 : s.message) || ""),
            )),
    Da = (s) => {
        const a = Gn(s);
        return a === "#" ? "" : a;
    };
async function Oa(s, a, t) {
    let n = null;
    for (const i of [0, 1, 2])
        try {
            return await Le.insta(s, a(i), t);
        } catch (l) {
            if ((l == null ? void 0 : l.name) === "AbortError" || !js(l))
                throw l;
            n = l;
        }
    throw n;
}
async function Ds(s, a, t, n, { ref: i = null } = {}) {
    var r;
    const l = Ke(s, a, { ref: i });
    let o = null;
    for (const c of [l, Te(l, 1), Te(l, 2)])
        try {
            const d = await Le.insta(t, Vn(c), {
                    fallback: (r = s.api) == null ? void 0 : r.chat,
                    max_tokens: 700,
                    temperature: 0.85,
                    signal: n,
                }),
                w = Qn(Ye(d == null ? void 0 : d.content));
            if (w) return { prof: w, slim: c.slim || 0 };
            o = new Error(
                `返回内容格式异常，无法识别为 JSON：${String((d == null ? void 0 : d.content) || "（空）").slice(0, 120)}`,
            );
        } catch (d) {
            if ((d == null ? void 0 : d.name) === "AbortError") throw d;
            if (((o = d), !js(d))) break;
        }
    return { prof: null, err: o };
}
const bs = (s) => Ze(s, "me").filter((a) => a.main || a.acct.isUser !== !1),
    da = (s) => Ze(s, "me").filter((a) => !a.main && a.acct.isUser === !1);
function Ps(s) {
    const a = new Set(),
        t = (n) => {
            const i = String(n || "").toLowerCase();
            i && a.add(i);
        };
    return (
        t(s.me.handle),
        Object.keys(s.chars || {}).forEach((n) => {
            var i;
            return t((i = se(s, n)) == null ? void 0 : i.handle);
        }),
        Object.values(s.alts || {}).forEach((n) =>
            (n || []).forEach((i) => {
                var l;
                return t(
                    (l = se(s, `alt:${i.id}`)) == null ? void 0 : l.handle,
                );
            }),
        ),
        a
    );
}
function qs(s, a) {
    var t;
    return a === "npc"
        ? s.feed || []
        : ((t = se(s, a)) == null ? void 0 : t.tweets) || [];
}
function Fa(s, a) {
    return ((a == null ? void 0 : a.npcs) || []).map((t) => {
        var o;
        const n = { pid: t.id, handle: t.handle },
            i = ((o = s.npcs) == null ? void 0 : o[fs(n)]) || {},
            l = (s.feed || [])
                .filter((r) => cs(r.npc, n) && (a ? r.pre === a.id : !r.pre))
                .slice(0, 3)
                .map((r) => r.text)
                .filter(Boolean);
        return {
            ...t,
            bio: t.bio || i.bio || "",
            anchor: i.anchor || "",
            recent: l,
        };
    });
}
function Xa(s, a) {
    if (!a) return null;
    for (const t of s.presets || []) {
        const n = (t.npcs || []).find((i) => i.id === a);
        if (n) return n;
    }
    return null;
}
function ye() {
    const { state: s } = me(),
        a = ce(s);
    return $.useCallback(
        (t, n = null) => {
            var o, r, c, d, w;
            if (t === "npc") {
                const v = Xa(
                    a,
                    (o = n == null ? void 0 : n.npc) == null ? void 0 : o.pid,
                );
                return {
                    name:
                        ((r = n == null ? void 0 : n.npc) == null
                            ? void 0
                            : r.name) || "user",
                    handle:
                        ((c = n == null ? void 0 : n.npc) == null
                            ? void 0
                            : c.handle) || "user",
                    verified:
                        !!(
                            (d = n == null ? void 0 : n.npc) != null &&
                            d.verified
                        ) || !!(v != null && v.verified),
                    avatar: (v == null ? void 0 : v.avatar) || null,
                };
            }
            if (t === "me")
                return {
                    name: a.me.name || ks(s.me) || "我",
                    handle: a.me.handle || "me",
                    avatar:
                        a.me.avatar ||
                        ((w = s.me) == null ? void 0 : w.avatar) ||
                        null,
                    verified: !!a.me.verified,
                };
            if (Ne(t)) {
                const v = se(a, t) || {};
                return {
                    name: v.name || v.handle || "user",
                    handle: v.handle || "",
                    avatar: v.avatar || null,
                    verified: !!v.verified,
                    alt: !0,
                };
            }
            const i = (s.characters || []).find((v) => v.id === t),
                l = se(a, t) || {};
            return {
                name: l.name || xe(i) || "TA",
                handle: l.handle || "",
                avatar: l.avatar || (i == null ? void 0 : i.avatar) || null,
                verified: !!l.verified,
            };
        },
        [s, a],
    );
}
function Ea(s, a, t) {
    if (t.author === "me") return s(t.as || "me");
    if (t.author === "char") return s(t.acct || t.charId);
    const n = Xa(a, t.pid);
    return {
        name: t.name,
        handle: t.handle,
        avatar: (n == null ? void 0 : n.avatar) || null,
        verified: t.verified || !!(n != null && n.verified),
    };
}
const vs = (s) =>
    s.author === "me"
        ? s.as || "me"
        : s.author === "char"
          ? s.acct || s.charId
          : null;
function Ft() {
    const { state: s } = me();
    return Xe(ce(s));
}
function Ua(s, a) {
    var t, n;
    return {
        meDirection: ((t = se(s, a)) == null ? void 0 : t.direction) || "",
        meRole: ((n = Ae(s)) == null ? void 0 : n.meRole) || "",
    };
}
function Hs(s, a) {
    if (!Ne(a)) return null;
    const t = se(s, a) || {};
    return {
        handle: t.handle || "",
        name: t.name || "",
        isUser: t.isUser !== !1,
        knownBy: t.knownBy || [],
        persona: t.persona || "",
    };
}
function fe({ src: s, name: a, size: t = 40, onClick: n }) {
    const i = String(a || "?")
            .trim()
            .slice(0, 1)
            .toUpperCase(),
        l = [...String(a || "")].reduce((o, r) => o + r.charCodeAt(0), 0) % 360;
    return e.jsx("span", {
        className: "xa-av",
        style: { width: t, height: t },
        onClick: n,
        children: s
            ? e.jsx(We, { src: s, alt: "" })
            : e.jsx("i", {
                  style: { background: `hsl(${l} 30% 78%)` },
                  children: i,
              }),
    });
}
const Pe = ({ on: s }) =>
    s ? e.jsx(Ts, { weight: "fill", className: "xa-badge", size: 16 }) : null;
function _s() {
    const { state: s } = me(),
        a = ce(s);
    return $.useMemo(
        () =>
            (s.characters || []).flatMap((t) =>
                Ze(a, t.id)
                    .filter((n) => n.acct.handle)
                    .map((n) => ({
                        id: n.ref,
                        name: n.acct.name || (n.main ? xe(t) : n.acct.handle),
                        handle: n.acct.handle,
                        avatar:
                            n.acct.avatar || (n.main ? t.avatar : null) || null,
                    })),
            ),
        [s.characters, a],
    );
}
const La = (s, a) => [...new Set(a.map((t) => Qe(s, t)).filter(Boolean))];
function Ge({ text: s }) {
    const a = ke(),
        t = _s();
    return e.jsx(Tt, {
        text: s,
        candidates: t,
        onOpen: a.openProfile,
        skin: "x",
    });
}
function pl({ onBack: s, onOpenChat: a, ghostDm: t = null }) {
    const { state: n, patch: i } = me(),
        [l, o] = $.useState("home"),
        [r, c] = $.useState([]),
        [d, w] = $.useState(!1),
        [v, x] = $.useState(null),
        [y, m] = $.useState(null),
        [N, L] = $.useState(null),
        [h, f] = $.useState(null),
        C = r[r.length - 1] || null,
        b = $.useRef(!1),
        [g, j] = $.useState(!1),
        X = $.useCallback((A) => {
            ((b.current = A), j(A));
        }, []),
        ie = $.useRef(r);
    ((ie.current = r),
        $.useEffect(() => {
            const A = (q) => {
                var R, V, p, I, P;
                if (!q) return;
                if (q.kind === "profile" && q.ownerId) {
                    (X(!!q.solo),
                        o("home"),
                        c([{ name: "profile", owner: q.ownerId }]));
                    return;
                }
                const _ =
                        (q.ownerId === "me"
                            ? (R = ce(n).me) == null
                                ? void 0
                                : R.tweets
                            : q.ownerId === "npc"
                              ? ce(n).feed
                              : Ne(q.ownerId)
                                ? (V = se(ce(n), q.ownerId)) == null
                                    ? void 0
                                    : V.tweets
                                : (I =
                                        (p = ce(n).chars) == null
                                            ? void 0
                                            : p[q.ownerId]) == null
                                  ? void 0
                                  : I.tweets) || [],
                    ee =
                        q.postId && _.some((k) => k.id === q.postId)
                            ? q.postId
                            : (P = _[0]) == null
                              ? void 0
                              : P.id;
                ee &&
                    (X(!!q.solo),
                    o("home"),
                    c([{ name: "post", owner: q.ownerId, id: ee }]));
            };
            A(Vs("x"));
            const z = (q) => {
                var _;
                ((_ = q.detail) == null ? void 0 : _.app) === "x" && A(Vs("x"));
            };
            return (
                window.addEventListener("litot:focus-post", z),
                () => window.removeEventListener("litot:focus-post", z)
            );
        }, []),
        $.useEffect(() => {
            t &&
                (X(!1),
                c((A) => {
                    const z = A[A.length - 1];
                    return (z == null ? void 0 : z.name) === "dm" &&
                        z.charId === t
                        ? A
                        : [{ name: "dm", charId: t }];
                }));
        }, [t]));
    const W = $.useMemo(
        () => ({
            push: (A) => c((z) => [...z, A]),
            pop: () => {
                if (b.current && ie.current.length <= 1) {
                    (X(!1), s == null || s());
                    return;
                }
                c((A) => A.slice(0, -1));
            },
            openProfile: (A, z = null) => {
                if ((w(!1), A === "npc")) {
                    ((z != null && z.handle) || (z != null && z.pid)) &&
                        c((q) => [
                            ...q,
                            {
                                name: "npc",
                                w: {
                                    pid: z.pid || null,
                                    handle: z.handle || "",
                                    name: z.name || "",
                                    verified: !!z.verified,
                                },
                            },
                        ]);
                    return;
                }
                c((q) => [...q, { name: "profile", owner: A }]);
            },
            openPost: (A, z) =>
                c((q) => [...q, { name: "post", owner: A, id: z }]),
            openDm: (A) => c((z) => [...z, { name: "dm", charId: A }]),
            openBookmarks: () => {
                (w(!1), c((A) => [...A, { name: "bookmarks" }]));
            },
            openSettings: () => {
                (w(!1), c((A) => [...A, { name: "settings" }]));
            },
            openPreset: (A) => c((z) => [...z, { name: "preset", id: A }]),
            openPresetIO: () => c((A) => [...A, { name: "presetio" }]),
            compose: () => x({}),
            suspect: (A, z) => m({ ref: A, owner: z }),
            quote: (A, z) => x({ quote: { owner: A, id: z } }),
            editMe: () => {
                (w(!1), L("me"));
            },
            editProfile: (A) => {
                (w(!1), L(A));
            },
            drawer: () => w(!0),
            share: (A, z = null) => f({ card: A, defaultCharId: z }),
            tab: (A) => {
                (X(!1), w(!1), o(A), c([]));
            },
            onBack: s,
        }),
        [s, X],
    );
    hn(r.length > 0, W.pop);
    const Y =
        l === "home"
            ? e.jsx(Et, {})
            : l === "explore"
              ? e.jsx(Gt, {})
              : l === "notif"
                ? e.jsx(Vt, {})
                : e.jsx(Qt, {});
    return e.jsx(Ba.Provider, {
        value: W,
        children: e.jsxs("div", {
            className: "xa-shell",
            children: [
                e.jsx(xn, {
                    open: !!h,
                    onClose: () => f(null),
                    card: h == null ? void 0 : h.card,
                    defaultCharId: h == null ? void 0 : h.defaultCharId,
                }),
                e.jsxs("div", {
                    className: "xa-body",
                    children: [
                        C
                            ? C.name === "profile"
                                ? e.jsx(Ht, { owner: C.owner }, C.owner)
                                : C.name === "npc"
                                  ? e.jsx(_t, { w: C.w }, fs(C.w))
                                  : C.name === "post"
                                    ? e.jsx(
                                          Ut,
                                          { owner: C.owner, id: C.id },
                                          C.id,
                                      )
                                    : C.name === "bookmarks"
                                      ? e.jsx(Jt, {})
                                      : C.name === "dm"
                                        ? e.jsx(
                                              Zt,
                                              {
                                                  charId: C.charId,
                                                  onOpenChat: a,
                                              },
                                              C.charId,
                                          )
                                        : C.name === "settings"
                                          ? e.jsx(tl, {})
                                          : C.name === "preset"
                                            ? e.jsx(il, { id: C.id }, C.id)
                                            : C.name === "presetio"
                                              ? e.jsx(ll, {})
                                              : null
                            : null,
                        e.jsx("div", {
                            style: { display: C ? "none" : "contents" },
                            children: Y,
                        }),
                    ],
                }),
                g &&
                    e.jsx("div", {
                        "aria-hidden": !0,
                        style: { flexShrink: 0, height: "var(--sab, 0px)" },
                    }),
                !g &&
                    e.jsx("nav", {
                        className: "xa-tabbar",
                        children: [
                            ["home", dt],
                            ["explore", ya],
                            ["notif", ht],
                            ["dm", Es],
                        ].map(([A, z]) => {
                            const q =
                                (C == null ? void 0 : C.name) === "dm"
                                    ? A === "dm"
                                    : l === A && !C;
                            return e.jsx(
                                "button",
                                {
                                    className: q ? "on" : "",
                                    onClick: () => W.tab(A),
                                    "aria-label": A,
                                    children: e.jsx(z, {
                                        size: 26,
                                        weight: q ? "fill" : "regular",
                                    }),
                                },
                                A,
                            );
                        }),
                    }),
                (!C || C.name === "profile") &&
                    l !== "dm" &&
                    e.jsx("button", {
                        className: "xa-fab",
                        onClick: W.compose,
                        "aria-label": "发帖",
                        children: e.jsx(xt, { size: 24, weight: "bold" }),
                    }),
                d && e.jsx(Xt, { onClose: () => w(!1) }),
                v &&
                    e.jsx(sl, {
                        quote: v.quote || null,
                        onClose: () => x(null),
                    }),
                (() => {
                    var _;
                    const A = y
                            ? (
                                  ((_ = ce(n).alts) == null
                                      ? void 0
                                      : _[y.owner]) || []
                              ).find((ee) => `alt:${ee.id}` === y.ref)
                            : null,
                        z = A ? se(ce(n), y.ref) || A : {},
                        q = y
                            ? (n.characters || []).find(
                                  (ee) => ee.id === y.owner,
                              )
                            : null;
                    return e.jsx(zt, {
                        open: !!A,
                        onClose: () => m(null),
                        name: z.name,
                        handle: z.handle,
                        avatar: z.avatar,
                        ownerName: q ? xe(q) : "TA",
                        onView: () => {
                            ae(i, (R) => {
                                var V;
                                return {
                                    ...R,
                                    alts: {
                                        ...R.alts,
                                        [y.owner]: (
                                            ((V = R.alts) == null
                                                ? void 0
                                                : V[y.owner]) || []
                                        ).map((p) =>
                                            `alt:${p.id}` === y.ref
                                                ? {
                                                      ...p,
                                                      linked: !0,
                                                      discoveredAt: Date.now(),
                                                  }
                                                : p,
                                        ),
                                    },
                                };
                            });
                            const ee = y.ref;
                            (m(null), W.openProfile(ee));
                        },
                        onDelete: () => {
                            (ae(i, (ee) => {
                                var R;
                                return {
                                    ...ee,
                                    alts: {
                                        ...ee.alts,
                                        [y.owner]: (
                                            ((R = ee.alts) == null
                                                ? void 0
                                                : R[y.owner]) || []
                                        ).filter(
                                            (V) => `alt:${V.id}` !== y.ref,
                                        ),
                                    },
                                };
                            }),
                                m(null));
                        },
                    });
                })(),
                e.jsx(nl, { owner: N, onClose: () => L(null) }),
            ],
        }),
    });
}
function Xt({ onClose: s }) {
    const { state: a, patch: t } = me(),
        n = ce(a),
        i = ke(),
        l = ye(),
        o = Xe(n),
        r = l(o),
        c = se(n, o) || {},
        d = bs(n),
        w = d.filter((m) => m.ref !== o),
        [v, x] = $.useState(!1),
        y = (m) => {
            (ae(t, (N) => ({ ...N, activeMe: m })), x(!1));
        };
    return e.jsx("div", {
        className: "xa-drawer-wrap",
        onClick: s,
        children: e.jsxs("aside", {
            className: "xa-drawer",
            onClick: (m) => m.stopPropagation(),
            children: [
                e.jsxs("div", {
                    className: "xa-drawer-head",
                    children: [
                        e.jsxs("div", {
                            className: "xa-drawer-top",
                            children: [
                                e.jsx(fe, {
                                    src: r.avatar,
                                    name: r.name,
                                    size: 40,
                                    onClick: () => i.openProfile(o),
                                }),
                                e.jsxs("span", {
                                    className: "xa-drawer-alts",
                                    children: [
                                        w.slice(0, 2).map((m) => {
                                            const N = l(m.ref);
                                            return e.jsx(
                                                fe,
                                                {
                                                    src: N.avatar,
                                                    name: N.name,
                                                    size: 32,
                                                    onClick: () => y(m.ref),
                                                },
                                                m.ref,
                                            );
                                        }),
                                        e.jsx("button", {
                                            className: "xa-drawer-more",
                                            onClick: () => x((m) => !m),
                                            "aria-label": "切换账号",
                                            children: e.jsx(is, {
                                                size: 20,
                                                weight: "bold",
                                            }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("b", {
                            className: "xa-drawer-name",
                            onClick: () => i.openProfile(o),
                            children: r.name,
                        }),
                        e.jsxs("span", {
                            className: "xa-drawer-handle",
                            children: [
                                "@",
                                r.handle,
                                Ne(o)
                                    ? e.jsx("em", {
                                          className: "xa-acct-tag",
                                          children: "小号",
                                      })
                                    : null,
                            ],
                        }),
                        e.jsxs("p", {
                            className: "xa-drawer-counts",
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", {
                                            children: je(
                                                o === "me"
                                                    ? Qa(n)
                                                    : c.followingCount || 0,
                                            ),
                                        }),
                                        "Following",
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", {
                                            children: je(c.followers || 0),
                                        }),
                                        "Followers",
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                v &&
                    e.jsxs("div", {
                        className: "xa-acct-list",
                        children: [
                            d.map((m) => {
                                const N = l(m.ref);
                                return e.jsxs(
                                    "button",
                                    {
                                        onClick: () => y(m.ref),
                                        children: [
                                            e.jsx(fe, {
                                                src: N.avatar,
                                                name: N.name,
                                                size: 36,
                                            }),
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx("b", {
                                                        children: N.name,
                                                    }),
                                                    e.jsxs("small", {
                                                        children: [
                                                            "@",
                                                            N.handle,
                                                            m.main
                                                                ? ""
                                                                : " · 小号",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            m.ref === o
                                                ? e.jsx(Fe, {
                                                      size: 18,
                                                      weight: "bold",
                                                      className: "on",
                                                  })
                                                : null,
                                        ],
                                    },
                                    m.ref,
                                );
                            }),
                            e.jsxs("button", {
                                onClick: () => i.editProfile("new:me"),
                                children: [
                                    e.jsx("span", {
                                        className: "xa-acct-plus",
                                        children: e.jsx(ns, { size: 18 }),
                                    }),
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: "创建小号",
                                            }),
                                            e.jsx("small", {
                                                children:
                                                    "仍然是你本人，换一个名字",
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                e.jsxs("nav", {
                    className: "xa-drawer-nav",
                    children: [
                        e.jsxs("button", {
                            className: "xa-dw-row",
                            onClick: () => i.openProfile(o),
                            children: [
                                e.jsx("i", {
                                    className: "xa-dw-ic",
                                    children: e.jsx(mt, { size: 24 }),
                                }),
                                "Profile",
                            ],
                        }),
                        e.jsxs("button", {
                            className: "xa-dw-row",
                            onClick: i.openBookmarks,
                            children: [
                                e.jsx("i", {
                                    className: "xa-dw-ic",
                                    children: e.jsx(Ca, { size: 24 }),
                                }),
                                "Bookmarks",
                            ],
                        }),
                        e.jsxs("button", {
                            className: "xa-dw-row",
                            onClick: () => i.tab("dm"),
                            children: [
                                e.jsx("i", {
                                    className: "xa-dw-ic",
                                    children: e.jsx($a, { size: 24 }),
                                }),
                                "Chat",
                            ],
                        }),
                    ],
                }),
                e.jsx("hr", {}),
                e.jsxs("nav", {
                    className: "xa-drawer-nav",
                    children: [
                        e.jsxs("button", {
                            className: "xa-dw-row",
                            onClick: i.openSettings,
                            children: [
                                e.jsx("i", {
                                    className: "xa-dw-ic",
                                    children: e.jsx(Ss, { size: 24 }),
                                }),
                                "Settings and privacy",
                            ],
                        }),
                        e.jsxs("button", {
                            className: "xa-dw-row",
                            onClick: i.onBack,
                            children: [
                                e.jsx("i", {
                                    className: "xa-dw-ic",
                                    children: e.jsx(Ue, { size: 24 }),
                                }),
                                "返回桌面",
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
}
function ys(s, a) {
    return Math.max(
        a.t.createdAt || 0,
        (a.t.rtByMe && !Be(s, a.owner) && a.t.rtAt) || 0,
    );
}
function He(s, a) {
    var i;
    const t = [],
        n = (l, o) => {
            for (const r of o || []) t.push({ owner: l, t: r });
        };
    for (const l of Ze(s, "me")) n(l.ref, l.acct.tweets);
    for (const l of a.characters || []) {
        n(l.id, (i = s.chars[l.id]) == null ? void 0 : i.tweets);
        for (const o of s.alts[l.id] || []) n(`alt:${o.id}`, o.tweets);
    }
    return (n("npc", s.feed), t.sort((l, o) => o.t.createdAt - l.t.createdAt));
}
const Oe = Xs;
function Js() {
    const { state: s, patch: a } = me(),
        t = $e();
    return $.useCallback(
        (n) => {
            const i = ce(s),
                l = (i.presets || []).find((r) => r.id === n) || null,
                o =
                    l != null &&
                    l.meRef &&
                    (l.meRef === "me" || rs(i, l.meRef) === "me")
                        ? l.meRef
                        : null;
            (ae(a, (r) => ({
                ...r,
                activePreset: l ? l.id : null,
                ...(o ? { activeMe: o } : null),
            })),
                t(
                    l
                        ? `已切到「${l.name}」${o ? "，发帖账号也换了" : ""}`
                        : "已切回默认首页",
                ));
        },
        [s, a, t],
    );
}
function Et() {
    const { state: s, patch: a } = me(),
        t = ce(s),
        n = ke(),
        i = $e(),
        l = Ls("x:home"),
        [o, r] = $.useState("foryou"),
        [c, d] = $.useState(!1),
        [w, v] = $.useState(!1),
        x = Js(),
        y = Xe(t),
        m = ye()(y),
        N = Ae(t),
        L = $.useMemo(() => {
            const g = He(t, s)
                .filter((j) => Oe(t, j.t))
                .sort((j, X) => ys(t, X) - ys(t, j));
            if (o === "following") {
                const j = new Set(t.me.following || []);
                return g.filter(
                    (X) => Be(t, X.owner) || j.has(X.owner) || X.t.rtByMe,
                );
            }
            return g;
        }, [t, s, o]),
        h = ((N == null ? void 0 : N.cast) || [])
            .map((g) => g.charId)
            .filter(Boolean),
        f = h.length ? h : null,
        C = f
            ? (s.characters || []).filter((g) => f.includes(g.id))
            : (s.characters || []).filter((g) => ts(g)),
        b = (g = {}) =>
            l.run(async (j) => {
                var re, ge;
                const { strangers: X = N ? (N.strangers ?? 6) : 6 } = g,
                    ie = qe(s);
                if (!(ie != null && ie.baseUrl)) {
                    i("先在 API 设置里配好 Insta 或聊天通道", "error");
                    return;
                }
                if (!C.length) {
                    i(
                        f
                            ? "这个预设的名单里没有当前人设下的角色"
                            : "还没有角色",
                        "error",
                    );
                    return;
                }
                const W = An(g, C),
                    Y = W
                        ? Object.fromEntries(W.map((D) => [D.char.id, D.count]))
                        : null,
                    A = W ? W.reduce((D, S) => D + S.count, 0) : g.count || 10,
                    z = W
                        ? W.map((D) => D.char)
                        : C.slice()
                              .sort(() => Math.random() - 0.5)
                              .slice(
                                  0,
                                  Math.min(
                                      6,
                                      C.length,
                                      Math.max(1, Math.ceil(A / 2)),
                                  ),
                              ),
                    q = (D) => {
                        var U, O;
                        const S =
                                (U = N == null ? void 0 : N.cast) == null
                                    ? void 0
                                    : U.find((te) => te.charId === D.id),
                            J = [
                                D.id,
                                ...(t.alts[D.id] || []).map(
                                    (te) => `alt:${te.id}`,
                                ),
                            ],
                            K =
                                (O = S == null ? void 0 : S.refs) != null &&
                                O.length
                                    ? J.filter((te) => S.refs.includes(te))
                                    : J;
                        return K.length ? K : [D.id];
                    };
                let _ = t;
                const ee = [],
                    R = [];
                for (const D of z)
                    for (const S of q(D)) {
                        if ((re = se(_, S)) != null && re.handle) continue;
                        const J = await Ds({ ...s, x: _ }, D, ie, j, {
                                ref: S,
                            }),
                            K =
                                J.prof ||
                                va(
                                    ((ge = se(_, S)) == null
                                        ? void 0
                                        : ge.name) || xe(D),
                                    { taken: Ps(_), initials: Da },
                                );
                        (J.prof || R.push(xe(D)),
                            (_ = xs(_, S, (U) => ({
                                ...U,
                                ...K,
                                joined: K.joined || U.joined || Date.now(),
                                tweets: U.tweets || [],
                            }))),
                            ee.push([S, K]));
                    }
                const V = { ...s, x: _ },
                    p = z
                        .map((D) => {
                            var U;
                            const S = q(D).filter((O) => {
                                    var te;
                                    return (te = se(_, O)) == null
                                        ? void 0
                                        : te.handle;
                                }),
                                J = S.map((O) => ({
                                    ref: O,
                                    main: !Ne(O),
                                    handle: se(_, O).handle,
                                    direction: se(_, O).direction || "",
                                })),
                                K =
                                    (U = N == null ? void 0 : N.cast) == null
                                        ? void 0
                                        : U.find((O) => O.charId === D.id);
                            return {
                                id: D.id,
                                ...Ke(V, D, {
                                    ref: S.length === 1 ? S[0] : D.id,
                                    preset: N,
                                }),
                                accounts: J,
                                role: K
                                    ? [K.slot, K.role]
                                          .filter(Boolean)
                                          .join("：")
                                    : "",
                            };
                        })
                        .filter((D) => D.accounts.length);
                if (!p.length) throw new Error("这次挑到的人都还没有能用的号");
                const I = Date.now(),
                    P = N
                        ? { name: N.name, world: N.world, feed: N.feed }
                        : null,
                    k = Fa(t, N),
                    B = async (D, S) => {
                        var K;
                        const J = (S.total || 0) + (S.strangers || 0);
                        for (let U = 0; ; U++) {
                            const O = await Le.insta(
                                    ie,
                                    Zn(D, {
                                        now: new Date(I),
                                        quota: Y,
                                        scene: P,
                                        npcs: k,
                                        ...S,
                                    }),
                                    {
                                        fallback:
                                            (K = s.api) == null
                                                ? void 0
                                                : K.chat,
                                        max_tokens: Math.min(
                                            16e3,
                                            2500 + J * 650,
                                        ),
                                        temperature: U ? 0.8 : 0.95,
                                        signal: j,
                                    },
                                ),
                                te = Ye(O == null ? void 0 : O.content);
                            if (te) return te;
                            if (U >= 1)
                                throw new Error(
                                    `返回内容格式异常，无法识别为 JSON：${String((O == null ? void 0 : O.content) || "（空）").slice(0, 200)}`,
                                );
                        }
                    },
                    le = js;
                let F,
                    u = !1;
                const T = [],
                    H = [];
                try {
                    F = await B(p, { strangers: X, total: A });
                } catch (D) {
                    if (!le(D)) throw D;
                    u = !0;
                    try {
                        F = await B(p, { lite: !0, total: A });
                    } catch (S) {
                        if (!le(S)) throw S;
                        F = { chars: [] };
                        for (const J of p) {
                            const K =
                                (Y == null ? void 0 : Y[J.id]) ||
                                Math.max(1, Math.round(A / p.length));
                            let U = !1;
                            for (const [O, te] of [
                                [0, J],
                                [
                                    1,
                                    {
                                        ...Te(J, 1),
                                        accounts: J.accounts,
                                        role: J.role,
                                    },
                                ],
                                [
                                    2,
                                    {
                                        ...Te(J, 2),
                                        accounts: J.accounts,
                                        role: J.role,
                                    },
                                ],
                            ])
                                try {
                                    const he = await B([te], {
                                        lite: !0,
                                        total: K,
                                    });
                                    (F.chars.push(
                                        ...(Array.isArray(
                                            he == null ? void 0 : he.chars,
                                        )
                                            ? he.chars
                                            : []),
                                    ),
                                        O && H.push(J.displayName || J.name),
                                        (U = !0));
                                    break;
                                } catch (he) {
                                    if (
                                        (he == null ? void 0 : he.name) ===
                                        "AbortError"
                                    )
                                        throw he;
                                    if (!le(he)) break;
                                }
                            U || T.push(J.displayName || J.name);
                        }
                        if (!F.chars.length)
                            throw new Error(`${S.message}
（已去掉陌生人和话题、并逐个角色用精简资料重试，仍全部被拒绝）`);
                    }
                }
                const Q = (D) => {
                        var S;
                        return (
                            ((S = se(_, D)) == null ? void 0 : S.name) ||
                            xe((s.characters || []).find((J) => J.id === D))
                        );
                    },
                    G = zn(F, {
                        now: I,
                        charIds: z.map((D) => D.id),
                        charName: Q,
                        preset: N,
                        accountsOf: (D) => {
                            var S;
                            return (
                                ((S = p.find((J) => J.id === D)) == null
                                    ? void 0
                                    : S.accounts) || []
                            );
                        },
                        accounts: ss(V, { preset: N, nameOf: xe }),
                    }),
                    oe =
                        Object.values(G.chars).reduce(
                            (D, S) => D + S.length,
                            0,
                        ) + G.strangers.length,
                    ue = (D) => (N ? D.map((S) => ({ ...S, pre: N.id })) : D);
                ae(a, (D) => {
                    let S = D;
                    for (const [K, U] of ee)
                        S = xs(S, K, (O) => ({
                            ...O,
                            ...U,
                            joined: U.joined || O.joined || Date.now(),
                            tweets: O.tweets || [],
                        }));
                    for (const [K, U] of Object.entries(G.chars))
                        S = $s(S, K, (O) => ({
                            ...O,
                            tweets: [...ue(U), ...(O.tweets || [])].slice(
                                0,
                                120,
                            ),
                        }));
                    const J = { ...(S.npcs || {}) };
                    for (const [K, U] of Object.entries(G.anchors || {})) {
                        const O = fs({ pid: K });
                        J[O] = { ...(J[O] || {}), anchor: U, at: I };
                    }
                    return {
                        ...S,
                        feed: [
                            ...ue(G.strangers).map((K) => ({
                                ...K,
                                accountId: s.activeAccountId,
                            })),
                            ...(S.feed || []),
                        ].slice(0, 160),
                        trends: G.trends.length ? G.trends : S.trends,
                        npcs: J,
                    };
                });
                for (const [D, S] of ee) Is(s, a, D, S);
                if (!oe) {
                    i("这次没刷出新内容", "error");
                    return;
                }
                const E = as(s, a, [
                        ...Object.entries(G.chars).flatMap(([D, S]) =>
                            S.map((J) => ({ owner: D, t: J })),
                        ),
                        ...G.strangers.map((D) => ({ owner: "npc", t: D })),
                    ]),
                    ne = [
                        R.length
                            ? `${R.join("、")} 的资料被接口拦下，先按名字开了号，之后可在主页「重新生成资料」`
                            : "",
                        u ? "陌生人和话题这次被接口拦下，只刷了角色" : "",
                        H.length ? `${H.join("、")} 用精简资料写的` : "",
                        T.length ? `${T.join("、")} 这次没写出来，已跳过` : "",
                    ]
                        .filter(Boolean)
                        .join("；");
                i(
                    `X 刷新了 ${oe} 条${E ? `，${E} 张配图在后台生成` : ""}${ne ? `（${ne}）` : ""}`,
                );
            });
    return e.jsxs("div", {
        className: "xa-page",
        children: [
            e.jsxs("header", {
                className: "xa-top",
                children: [
                    e.jsxs("div", {
                        className: "xa-top-row",
                        children: [
                            e.jsx(fe, {
                                src: m.avatar,
                                name: m.name,
                                size: 32,
                                onClick: n.drawer,
                            }),
                            e.jsx(ut, {
                                size: 26,
                                weight: "bold",
                                className: "xa-logo",
                            }),
                            e.jsx("button", {
                                className: `xa-icon ${l.busy ? "busy" : ""}`,
                                onClick: () => (l.busy ? l.stop() : d(!0)),
                                "aria-label": "刷新首页",
                                children: l.busy
                                    ? e.jsx(us, { size: 20, weight: "fill" })
                                    : e.jsx(Us, { size: 21 }),
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "xa-seg",
                        children: [
                            ["foryou", "For you"],
                            ["following", "Following"],
                        ].map(([g, j]) =>
                            e.jsx(
                                "button",
                                {
                                    className: o === g ? "on" : "",
                                    onClick: () => r(g),
                                    children: e.jsx("span", { children: j }),
                                },
                                g,
                            ),
                        ),
                    }),
                ],
            }),
            t.presets.length > 0 &&
                e.jsxs("button", {
                    className: "xa-preset-pill",
                    onClick: () => v(!0),
                    children: [
                        e.jsx(pt, { size: 15, weight: "bold" }),
                        e.jsx("span", { children: N ? N.name : "默认首页" }),
                        e.jsx(Sa, { size: 12, weight: "bold" }),
                    ],
                }),
            l.busy &&
                e.jsx("div", {
                    className: "xa-loading",
                    children:
                        "正在后台刷新首页…（可离开当前页面，点右上角可停止）",
                }),
            e.jsx(Fs, {
                open: c,
                onClose: () => d(!1),
                app: "x",
                title: N ? `刷新首页 · ${N.name}` : "刷新首页",
                fields: [
                    {
                        key: "count",
                        label: "刷新条数",
                        min: 2,
                        max: 15,
                        def: 10,
                        randomOnly: !0,
                    },
                    {
                        key: "strangers",
                        label: "陌生账号条数",
                        min: 0,
                        max: 12,
                        def: N ? (N.strangers ?? 6) : 6,
                    },
                ],
                people: C.map((g) => {
                    var j, X;
                    return {
                        id: g.id,
                        name:
                            ((j = se(t, g.id)) == null ? void 0 : j.name) ||
                            xe(g),
                        avatar:
                            ((X = se(t, g.id)) == null ? void 0 : X.avatar) ||
                            g.avatar,
                    };
                }),
                perMax: 5,
                maxTotal: 15,
                onStart: b,
            }),
            w &&
                en.createPortal(
                    e.jsxs("div", {
                        className: "xa-acs-host",
                        children: [
                            e.jsx("div", {
                                className: "xa-acs-bg",
                                onClick: () => v(!1),
                            }),
                            e.jsxs("div", {
                                className: "xa-acs",
                                role: "dialog",
                                "aria-label": "论坛预设",
                                children: [
                                    e.jsx("div", { className: "xa-acs-grab" }),
                                    e.jsx("h4", { children: "首页圈子" }),
                                    [
                                        {
                                            id: null,
                                            name: "默认首页",
                                            sub: "好友们随手发的日常",
                                        },
                                        ...t.presets.map((g) => ({
                                            id: g.id,
                                            name: g.name,
                                            sub: `${(g.npcs || []).length} 个 NPC 号`,
                                        })),
                                    ].map((g) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className: "xa-acs-row is-text",
                                                onClick: () => {
                                                    (x(g.id), v(!1));
                                                },
                                                children: [
                                                    e.jsxs("span", {
                                                        children: [
                                                            e.jsx("b", {
                                                                children:
                                                                    g.name,
                                                            }),
                                                            e.jsx("small", {
                                                                children: g.sub,
                                                            }),
                                                        ],
                                                    }),
                                                    ((N == null
                                                        ? void 0
                                                        : N.id) || null) ===
                                                    g.id
                                                        ? e.jsx(Fe, {
                                                              size: 18,
                                                              weight: "bold",
                                                              className:
                                                                  "xs-on",
                                                          })
                                                        : null,
                                                ],
                                            },
                                            g.id || "default",
                                        ),
                                    ),
                                    e.jsxs("button", {
                                        className: "xa-acs-add",
                                        onClick: () => {
                                            (v(!1), n.openSettings());
                                        },
                                        children: [
                                            e.jsx(Ss, { size: 18 }),
                                            "管理论坛预设",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    document.body,
                ),
            L.length
                ? L.map((g) =>
                      e.jsx(
                          gs,
                          { owner: g.owner, t: g.t },
                          `${g.owner}:${g.t.id}`,
                      ),
                  )
                : e.jsxs("div", {
                      className: "xa-empty",
                      children: [
                          e.jsx("b", { children: N ? N.name : "欢迎来到 X" }),
                          e.jsx("span", {
                              children: "点右上角的刷新按钮加载首页内容。",
                          }),
                      ],
                  }),
        ],
    });
}
function Ks() {
    const { patch: s } = me();
    return $.useMemo(
        () => ({
            toggle(a, t, n) {
                const i =
                    n === "likedByMe"
                        ? "likes"
                        : n === "rtByMe"
                          ? "rts"
                          : "bookmarks";
                ae(s, (l) =>
                    De(l, a, (o) =>
                        o.id !== t
                            ? o
                            : {
                                  ...o,
                                  [n]: !o[n],
                                  [i]: Math.max(
                                      0,
                                      (o[i] || 0) + (o[n] ? -1 : 1),
                                  ),
                                  ...(n === "likedByMe"
                                      ? { likedAt: o[n] ? 0 : Date.now() }
                                      : null),
                                  ...(n === "rtByMe"
                                      ? { rtAt: o[n] ? 0 : Date.now() }
                                      : null),
                              },
                    ),
                );
            },
            addReplies(a, t, n, i = {}, { loaded: l = !1 } = {}) {
                ae(s, (o) =>
                    De(o, a, (r) =>
                        r.id !== t
                            ? r
                            : {
                                  ...r,
                                  ...i,
                                  replies: [...(r.replies || []), ...n],
                                  replyCount: Math.max(
                                      _e(r) + (l ? 0 : n.length),
                                      (r.replies || []).length + n.length,
                                  ),
                              },
                    ),
                );
            },
            patchReply(a, t, n, i) {
                ae(s, (l) =>
                    De(l, a, (o) =>
                        o.id !== t
                            ? o
                            : {
                                  ...o,
                                  replies: (o.replies || []).map((r) =>
                                      r.id === n ? i(r) : r,
                                  ),
                              },
                    ),
                );
            },
            removeReply(a, t, n) {
                ae(s, (i) =>
                    De(i, a, (l) =>
                        l.id !== t
                            ? l
                            : {
                                  ...l,
                                  replies: (l.replies || []).filter(
                                      (o) => o.id !== n,
                                  ),
                                  replyCount: Math.max(0, _e(l) - 1),
                              },
                    ),
                );
            },
            remove(a, t) {
                (ae(s, (n) =>
                    a === "npc"
                        ? { ...n, feed: n.feed.filter((i) => i.id !== t) }
                        : se(n, a)
                          ? $s(n, a, (i) => ({
                                ...i,
                                tweets: (i.tweets || []).filter(
                                    (l) => l.id !== t,
                                ),
                            }))
                          : n,
                ),
                    a !== "npc" &&
                        s((n) => ({
                            characters: Rn(n.characters, [
                                `x:${t}`,
                                `x-reply:${t}:`,
                            ]),
                        })));
            },
        }),
        [s],
    );
}
function qa({ owner: s, t: a }) {
    const { state: t, patch: n } = me(),
        i =
            In(t, "x", s) && a.photoDesc && !a.photoByMe
                ? () => as(t, n, [{ owner: s, t: { ...a, photoRef: null } }])
                : void 0;
    return e.jsxs(e.Fragment, {
        children: [
            (a.photoDesc || a.photoRef) &&
                e.jsx(Tn, {
                    className: "xa-photo",
                    src: a.photoRef,
                    desc: a.photoDesc || "",
                    genKey: `x:${a.id}`,
                    onRegen: i,
                }),
            a.place &&
                e.jsxs("div", {
                    className: "xa-place",
                    children: [
                        e.jsx(ps, { size: 14, weight: "fill" }),
                        a.place,
                    ],
                }),
            a.card &&
                e.jsxs("div", {
                    className: "xa-card",
                    children: [
                        e.jsx("b", { children: a.card.title }),
                        a.card.body
                            ? e.jsx("p", { children: a.card.body })
                            : null,
                    ],
                }),
            (a.quote || a.quoteRef) && e.jsx(Ha, { t: a }),
        ],
    });
}
function Ha({ t: s, compose: a = !1 }) {
    const { state: t } = me(),
        n = ce(t),
        i = ke(),
        l = ye(),
        o = s.quoteRef,
        r = o ? qs(n, o.owner).find((w) => w.id === o.id) : null,
        c = r ? { ..._a(l(o.owner, r), r) } : s.quote || {},
        d = !!o && !r;
    return e.jsxs("div", {
        className: `xa-qcard${a ? " compose" : ""}${d ? " gone" : ""}`,
        role: r ? "button" : void 0,
        onClick: (w) => {
            (w.stopPropagation(), r && !a && i.openPost(o.owner, o.id));
        },
        children: [
            e.jsxs("div", {
                className: "xa-qhead",
                children: [
                    e.jsx(fe, {
                        src: c.avatar || null,
                        name: c.name || c.handle || "·",
                        size: 20,
                    }),
                    e.jsx("b", { children: c.name }),
                    e.jsx(Pe, { on: c.verified }),
                    e.jsxs("span", {
                        children: [
                            c.handle ? `@${c.handle}` : "",
                            c.createdAt ? ` · ${ls(c.createdAt)}` : "",
                        ],
                    }),
                ],
            }),
            c.text
                ? e.jsx("p", {
                      className: "xa-qtext",
                      children: e.jsx(Ge, { text: c.text }),
                  })
                : null,
            c.photoRef || c.photoDesc
                ? e.jsx("div", {
                      className: "xa-qmedia",
                      children: c.photoRef
                          ? e.jsx(We, { src: c.photoRef, alt: "" })
                          : e.jsx(Bn, { desc: c.photoDesc }),
                  })
                : null,
            d
                ? e.jsx("div", {
                      className: "xa-qgone",
                      children: "This post was deleted",
                  })
                : null,
        ],
    });
}
function _a(s, a) {
    return {
        name: s.name,
        handle: s.handle,
        avatar: s.avatar || null,
        verified: !!s.verified,
        createdAt: a.createdAt,
        text: String(a.text || "").slice(0, 560),
        photoRef: a.photoRef || null,
        photoDesc: a.photoDesc || "",
    };
}
function Ja({ owner: s, t: a, big: t = !1 }) {
    const { state: n } = me(),
        i = Ks(),
        l = ke(),
        [o, r] = $.useState(null),
        c = ye()(s, a),
        d = Qe(ce(n), s),
        w = t ? 22 : 18;
    return e.jsxs("div", {
        className: `xa-acts ${t ? "big" : ""}`,
        onClick: (v) => v.stopPropagation(),
        children: [
            e.jsxs("button", {
                onClick: () => l.openPost(s, a.id),
                children: [
                    e.jsx(Es, { size: w }),
                    e.jsx("span", { children: _e(a) ? je(_e(a)) : "" }),
                ],
            }),
            e.jsxs("button", {
                className: a.rtByMe ? "rt" : "",
                "aria-haspopup": "menu",
                onClick: (v) => r(v.currentTarget),
                children: [
                    e.jsx(Bs, {
                        size: w,
                        weight: a.rtByMe ? "bold" : "regular",
                    }),
                    e.jsx("span", { children: a.rts ? je(a.rts) : "" }),
                ],
            }),
            o &&
                e.jsx(Pt, {
                    theme: "x",
                    anchor: o,
                    width: 200,
                    onClose: () => r(null),
                    items: [
                        {
                            key: "rt",
                            label: a.rtByMe ? "Undo repost" : "Repost",
                            on: !1,
                            icon: e.jsx(Bs, { size: 20 }),
                            onClick: () => i.toggle(s, a.id, "rtByMe"),
                        },
                        {
                            key: "q",
                            label: "Quote",
                            icon: e.jsx(Nt, { size: 20 }),
                            onClick: () => l.quote(s, a.id),
                        },
                    ],
                }),
            e.jsxs("button", {
                className: a.likedByMe ? "like" : "",
                onClick: () => i.toggle(s, a.id, "likedByMe"),
                children: [
                    e.jsx(ds, {
                        size: w,
                        weight: a.likedByMe ? "fill" : "regular",
                    }),
                    e.jsx("span", { children: a.likes ? je(a.likes) : "" }),
                ],
            }),
            !t &&
                e.jsxs("button", {
                    onClick: () => l.openPost(s, a.id),
                    "aria-label": "浏览量",
                    children: [
                        e.jsx(Ma, { size: w }),
                        e.jsx("span", { children: a.views ? je(a.views) : "" }),
                    ],
                }),
            e.jsxs("span", {
                className: "xa-acts-r",
                children: [
                    e.jsx("button", {
                        className: a.bookmarkedByMe ? "mark" : "",
                        onClick: () => i.toggle(s, a.id, "bookmarkedByMe"),
                        children: e.jsx(Ca, {
                            size: w,
                            weight: a.bookmarkedByMe ? "fill" : "regular",
                        }),
                    }),
                    e.jsx("button", {
                        onClick: () => l.share(Wa(s, a, c), d),
                        "aria-label": "分享到聊天",
                        children: e.jsx(Ra, { size: w }),
                    }),
                ],
            }),
        ],
    });
}
function Ka() {
    const { state: s, patch: a } = me(),
        t = ke(),
        n = $e(),
        i = Ks(),
        l = ye(),
        o = Va();
    return (r, c, { onRemoved: d } = {}) => {
        var L;
        const w = ce(s),
            v = l(r, c),
            x = Be(w, r),
            y = !x && r !== "npc",
            m = y && (w.me.following || []).includes(r),
            N = () => {
                var f;
                const h = [c.text, ...(c.thread || [])].filter(Boolean).join(`
`);
                try {
                    ((f = navigator.clipboard) == null || f.writeText(h),
                        n("已复制"));
                } catch {
                    n("复制失败", "error");
                }
            };
        return [
            y && {
                label: m
                    ? `取消关注 @${v.handle || v.name}`
                    : `关注 @${v.handle || v.name}`,
                onClick: () =>
                    ae(a, (h) => ({
                        ...h,
                        me: {
                            ...h.me,
                            following: m
                                ? (h.me.following || []).filter((f) => f !== r)
                                : [...(h.me.following || []), r],
                        },
                    })),
            },
            {
                label: `查看 ${v.name} 的主页`,
                onClick: () => t.openProfile(r, c.npc),
            },
            {
                label: c.bookmarkedByMe ? "取消收藏" : "收藏",
                onClick: () => i.toggle(r, c.id, "bookmarkedByMe"),
            },
            {
                label: "分享到聊天",
                onClick: () => t.share(Wa(r, c, v), Qe(w, r)),
            },
            (c.text || ((L = c.thread) == null ? void 0 : L.length)) && {
                label: "复制正文",
                onClick: N,
            },
            x && {
                label: ba(Ms(c.id))
                    ? "停止生成互动"
                    : "生成一轮互动（角色和路人来回复、点赞）",
                onClick: () => o(r, c),
            },
            x && {
                label: "删除",
                destructive: !0,
                onClick: () => {
                    (i.remove(r, c.id), d == null || d());
                },
            },
            !x && {
                label: "删除这条（生成得不对时用）",
                destructive: !0,
                onClick: () => {
                    window.confirm("删除这条推？连同下面的回复一起删掉。") &&
                        (i.remove(r, c.id), d == null || d());
                },
            },
        ].filter(Boolean);
    };
}
function gs({ owner: s, t: a }) {
    var d;
    const t = ke(),
        { state: n } = me(),
        i = ye()(s, a),
        l = ce(n),
        o = Ka(),
        [r, c] = $.useState(!1);
    return e.jsxs("article", {
        className: "xa-tweet",
        onClick: () => t.openPost(s, a.id),
        children: [
            a.rtByMe &&
                e.jsxs("div", {
                    className: "xa-rt-note",
                    children: [e.jsx(Bs, { size: 13 }), "You reposted"],
                }),
            e.jsxs("div", {
                className: "xa-tweet-main",
                children: [
                    e.jsx(fe, {
                        src: i.avatar,
                        name: i.name,
                        onClick: (w) => {
                            (w.stopPropagation(), t.openProfile(s, a.npc));
                        },
                    }),
                    e.jsxs("div", {
                        className: "xa-tweet-col",
                        children: [
                            e.jsxs("div", {
                                className: "xa-tweet-head",
                                children: [
                                    e.jsx("b", { children: i.name }),
                                    e.jsx(Pe, { on: i.verified }),
                                    e.jsxs("span", {
                                        children: [
                                            "@",
                                            i.handle,
                                            " · ",
                                            ls(a.createdAt),
                                        ],
                                    }),
                                    e.jsx("button", {
                                        className: "xa-more",
                                        onClick: (w) => {
                                            (w.stopPropagation(), c(!0));
                                        },
                                        "aria-label": "更多",
                                        children: e.jsx(is, { size: 18 }),
                                    }),
                                ],
                            }),
                            a.text &&
                                e.jsx("p", {
                                    className: "xa-text",
                                    children: e.jsx(Ge, { text: a.text }),
                                }),
                            a.text &&
                                !Be(l, s) &&
                                e.jsx(Cs, {
                                    className: "xa-reply-trans",
                                    charId: Qe(l, s),
                                    text: [a.text, ...(a.thread || [])].join(`
`),
                                    known: a.tr,
                                    labels: [
                                        "Show translation",
                                        "Hide translation",
                                    ],
                                }),
                            (d = a.thread) != null && d.length
                                ? e.jsxs("p", {
                                      className: "xa-thread-hint",
                                      children: [
                                          "Show this thread · ",
                                          a.thread.length + 1,
                                      ],
                                  })
                                : null,
                            e.jsx(qa, { owner: s, t: a }),
                            e.jsx(Ja, { owner: s, t: a }),
                        ],
                    }),
                ],
            }),
            e.jsx("span", {
                onClick: (w) => w.stopPropagation(),
                children: e.jsx(hs, {
                    open: r,
                    onClose: () => c(!1),
                    actions: r ? o(s, a) : [],
                }),
            }),
        ],
    });
}
function Ut({ owner: s, id: a }) {
    const { state: t, patch: n } = me(),
        i = ce(t),
        l = ke(),
        o = $e(),
        r = Ks(),
        c = ra(),
        d = ra(),
        w = Ka(),
        [v, x] = $.useState(""),
        [y, m] = $.useState(null),
        [N, L] = $.useState(!1),
        [h, f] = $.useState("relevant"),
        [C, b] = $.useState(null),
        [g, j] = $.useState(null),
        [X, ie] = $.useState(() => new Set()),
        W = $.useRef(null),
        Y = ye(),
        A = Ft(),
        z = _s(),
        q = Ia({
            value: v,
            setValue: x,
            candidates: z,
            inputRef: W,
            skin: "x",
            emptyHint: "还没有开了 X 号的角色 —— 去 TA 的主页生成一下资料",
        }),
        _ = ua(Ms(a)),
        ee = Va(),
        R = qs(i, s).find((E) => E.id === a);
    if (
        ($.useEffect(() => {
            R != null && R.trOpen && R.tr && m(R.tr);
        }, [a]),
        !R)
    )
        return e.jsxs("div", {
            className: "xa-page",
            children: [
                e.jsx(Ve, { title: "Post" }),
                e.jsx("div", {
                    className: "xa-empty",
                    children: e.jsx("b", { children: "这条推不在了" }),
                }),
            ],
        });
    const V = Y(s, R),
        p = Be(i, s),
        I = Qe(i, s),
        P = !p && s !== "npc" && (i.me.following || []).includes(s),
        k = () =>
            ae(n, (E) => ({
                ...E,
                me: {
                    ...E.me,
                    following: P
                        ? E.me.following.filter((ne) => ne !== s)
                        : [...(E.me.following || []), s],
                },
            })),
        B = async () => {
            var ne;
            if (y) {
                m(null);
                return;
            }
            if (R.tr) {
                m(R.tr);
                return;
            }
            const E = (ne = t.api) == null ? void 0 : ne.chat;
            try {
                const re = await Le.chat(
                    E,
                    [
                        {
                            role: "system",
                            content:
                                "把用户给的这段社交平台正文翻译成简体中文，只输出译文。",
                        },
                        {
                            role: "user",
                            content: [R.text, ...(R.thread || [])].join(`
`),
                        },
                    ],
                    {
                        _noFloor: !0,
                        _noHidden: !0,
                        max_tokens: 600,
                        temperature: 0.2,
                    },
                );
                m(
                    String((re == null ? void 0 : re.content) || "").trim() ||
                        "（没翻出来）",
                );
            } catch {
                o("翻译失败", "error");
            }
        },
        le = (E) => Ea(Y, i, E),
        F = (E) => {
            (b(E ? { id: E.id, name: le(E).handle || le(E).name } : null),
                requestAnimationFrame(() => {
                    var ne;
                    return (ne = W.current) == null ? void 0 : ne.focus();
                }));
        },
        u = () =>
            c.run(async (E) => {
                var ze;
                const ne = v.trim();
                if (!ne) return;
                x("");
                const re = C;
                b(null);
                const ge = Y(A),
                    D = Hs(i, A),
                    S = Ie("xr_"),
                    J = La(i, Ta(ne, z)),
                    K = {
                        id: S,
                        author: "me",
                        ...(A !== "me" ? { as: A } : null),
                        name: ge.name,
                        handle: ge.handle,
                        text: ne,
                        likes: 0,
                        createdAt: Date.now(),
                        ...(re
                            ? { replyToId: re.id, replyToName: re.name }
                            : null),
                        ...(J.length ? { mentions: J } : null),
                    };
                r.addReplies(s, a, [K]);
                const U = re
                        ? (R.replies || []).find((Z) => Z.id === re.id)
                        : null,
                    O = {};
                for (const Z of J)
                    Z !== I &&
                        (t.characters || []).some((Se) => Se.id === Z) &&
                        (O[Z] = "她在回复里 @ 了你");
                (U == null ? void 0 : U.author) === "char" &&
                    U.charId &&
                    U.charId !== I &&
                    (O[U.charId] = "她回复了你的回复");
                const te = qe(t);
                if (!(te != null && te.baseUrl)) return;
                const he =
                        !p && s !== "npc" && I
                            ? (t.characters || []).find((Z) => Z.id === I)
                            : null,
                    Je = he ? Ke(t, he, { ref: s }) : null,
                    os = Object.keys(O).map((Z) => {
                        const Se = (t.characters || []).find(
                                (Re) => Re.id === Z,
                            ),
                            Me = Ke(t, Se);
                        return {
                            id: Z,
                            ...Me,
                            persona: String(Me.persona || "").slice(0, 900),
                            notified: O[Z],
                        };
                    }),
                    M = [...(R.replies || []), K],
                    de = Na(
                        M.map((Z) => ({
                            id: Z.id,
                            author: Z.author === "me" ? "me" : Z.author,
                            charId: Z.charId,
                            name: Z.name || Z.handle || "路人",
                            text: Z.text,
                            replyToId: Z.replyToId,
                        })),
                        { meName: ge.name },
                    ),
                    ve = re ? `（回复 @${re.name}）${ne}` : ne,
                    pe = await Oa(
                        te,
                        (Z) =>
                            ka({
                                mode: "reply",
                                tweet: R,
                                userText: ve,
                                ownerCtx: Je ? (Z ? Te(Je, Z) : Je) : null,
                                ownerName: V.name,
                                chars: Z
                                    ? os.map((Se) => ({
                                          ...Te(Se, Z),
                                          id: Se.id,
                                          notified: Se.notified,
                                      }))
                                    : os,
                                commentSection: de,
                                focusId: S,
                                passersby: !0,
                                as: D,
                                ...Ua(i, A),
                            }),
                        {
                            fallback: (ze = t.api) == null ? void 0 : ze.chat,
                            max_tokens: 2e3,
                            temperature: 0.9,
                            signal: E,
                        },
                    ),
                    Ce = fa(Ye(pe == null ? void 0 : pe.content), {
                        now: Date.now(),
                        charIds: [...(he ? [I] : []), ...Object.keys(O)],
                        charName: (Z) => (Z === I ? V.name : Y(Z).name),
                        accounts: ss(t, { preset: Ae(i), nameOf: xe }),
                        existing: M,
                    }),
                    we = [];
                he &&
                    Ce.charReply &&
                    we.push({
                        id: Ie("xr_"),
                        author: "char",
                        charId: I,
                        ...(Ne(s) ? { acct: s } : null),
                        name: V.name,
                        handle: V.handle,
                        replyToMe: !0,
                        replyToId: S,
                        replyToName: ge.handle,
                        text: Ce.charReply,
                        likes: 0,
                        createdAt: Date.now() + 9e4,
                    });
                for (const {
                    _as: Z,
                    _newAlt: Se,
                    _replyTo: Me,
                    ...Re
                } of Ce.charReplies) {
                    const es =
                        Me && M.some((As) => As.id === Me)
                            ? M.find((As) => As.id === Me)
                            : K;
                    we.push({
                        ...Re,
                        name: Y(Re.charId).name,
                        handle: Y(Re.charId).handle || "",
                        ...(es.id === S ? { replyToMe: !0 } : null),
                        replyToId: es.id,
                        replyToName: es.handle || es.name,
                    });
                }
                we.push(...Ce.replies);
                for (let Z = 0; Z < we.length; Z++) {
                    Z &&
                        !(E != null && E.aborted) &&
                        (await Ga(700 + Math.random() * 1500, E));
                    const Se = Date.now(),
                        Me = E != null && E.aborted ? we.slice(Z) : [we[Z]];
                    if (
                        (r.addReplies(
                            s,
                            a,
                            Me.map((Re, es) => ({ ...Re, createdAt: Se + es })),
                        ),
                        Me.length > 1)
                    )
                        break;
                }
                Ce.liked &&
                    r.patchReply(s, a, S, (Z) => ({
                        ...Z,
                        likes: (Z.likes || 0) + 1,
                        likedByOwner: !0,
                    }));
            }),
        T = _e(R),
        H = Math.max(0, T - (R.replies || []).length),
        Q = () =>
            d.run(async (E) => {
                var te;
                const ne = qe(t);
                if (!(ne != null && ne.baseUrl)) {
                    o("先在 API 设置里配好 Insta 或聊天通道", "error");
                    return;
                }
                const re = I
                        ? (t.characters || []).find((he) => he.id === I)
                        : null,
                    ge = Math.max(3, Math.min(8, H || 6)),
                    D = re ? Ke(t, re, { ref: s }) : null,
                    S = (he, Je = !1) =>
                        et({
                            tweet: R,
                            count: ge,
                            owner: {
                                name: V.name,
                                handle: V.handle,
                                isChar: !!re,
                                ctx: he,
                                slim: Je,
                            },
                        }),
                    J = {
                        fallback: (te = t.api) == null ? void 0 : te.chat,
                        max_tokens: 700 + ge * 220,
                        temperature: 0.95,
                        signal: E,
                    };
                let K;
                try {
                    K = await Le.insta(ne, S(D), J);
                } catch (he) {
                    if (!js(he)) throw he;
                    K = await Le.insta(ne, S(D ? Te(D, 2) : null, !0), J);
                }
                const U = Math.max(
                        R.createdAt,
                        ...(R.replies || []).map((he) => he.createdAt || 0),
                    ),
                    O = Dn(Ye(K == null ? void 0 : K.content), {
                        now: Date.now(),
                        after: U,
                        ownerId: re ? I : null,
                        ownerRef: s,
                        ownerName: V.name,
                        existing: R.replies || [],
                        accounts: ss(t, { preset: Ae(i), nameOf: xe }),
                    });
                if (!O.length) {
                    o("这次没写出新的回复", "error");
                    return;
                }
                r.addReplies(s, a, O, {}, { loaded: H > 0 });
            }),
        G = Rt(R.replies || []).sort((E, ne) =>
            h === "recent"
                ? (ne.createdAt || 0) - (E.createdAt || 0)
                : (ne.likes || 0) +
                  ne.replies.length * 3 -
                  ((E.likes || 0) + E.replies.length * 3),
        ),
        oe = new Date(R.createdAt),
        ue = g;
    return e.jsxs("div", {
        className: "xa-page xa-post-page",
        children: [
            e.jsx(Ve, { title: "Post" }),
            e.jsxs("div", {
                className: "xa-detail",
                children: [
                    e.jsxs("div", {
                        className: "xa-detail-head",
                        children: [
                            e.jsx(fe, {
                                src: V.avatar,
                                name: V.name,
                                size: 44,
                                onClick: () => l.openProfile(s, R.npc),
                            }),
                            e.jsxs("div", {
                                className: "xa-detail-who",
                                children: [
                                    e.jsxs("b", {
                                        children: [
                                            V.name,
                                            e.jsx(Pe, { on: V.verified }),
                                        ],
                                    }),
                                    e.jsxs("span", {
                                        children: ["@", V.handle],
                                    }),
                                ],
                            }),
                            !p &&
                                s !== "npc" &&
                                e.jsx("button", {
                                    className: `xa-follow ${P ? "on" : ""}`,
                                    onClick: k,
                                    children: P ? "Following" : "Follow",
                                }),
                            e.jsx("button", {
                                className: "xa-icon",
                                onClick: () => L(!0),
                                "aria-label": "更多",
                                children: e.jsx(is, { size: 20 }),
                            }),
                        ],
                    }),
                    !p &&
                        qt(R.text) &&
                        e.jsxs("button", {
                            className: "xa-trans",
                            onClick: B,
                            children: [
                                e.jsx(ft, { size: 15 }),
                                y ? "Hide translation" : "Show translation",
                            ],
                        }),
                    e.jsx("p", {
                        className: "xa-detail-text",
                        children: e.jsx(Ge, { text: R.text }),
                    }),
                    (R.thread || []).map((E, ne) =>
                        e.jsx(
                            "p",
                            {
                                className: "xa-detail-text",
                                children: e.jsx(Ge, { text: E }),
                            },
                            ne,
                        ),
                    ),
                    y &&
                        e.jsx("p", {
                            className: "xa-detail-trans",
                            children: y,
                        }),
                    e.jsx(qa, { owner: s, t: R }),
                    e.jsxs("div", {
                        className: "xa-detail-meta",
                        children: [
                            `${oe.getHours() % 12 || 12}:${String(oe.getMinutes()).padStart(2, "0")} ${oe.getHours() < 12 ? "AM" : "PM"} · ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][oe.getMonth()]} ${oe.getDate()}, ${oe.getFullYear()} · `,
                            e.jsx("b", { children: je(R.views) }),
                            " Views",
                        ],
                    }),
                    R.rts || R.quotes || R.bookmarks
                        ? e.jsxs("div", {
                              className: "xa-detail-stats",
                              children: [
                                  R.rts
                                      ? e.jsxs("span", {
                                            children: [
                                                e.jsx("b", {
                                                    children: je(R.rts),
                                                }),
                                                " Reposts",
                                            ],
                                        })
                                      : null,
                                  R.quotes
                                      ? e.jsxs("span", {
                                            children: [
                                                e.jsx("b", {
                                                    children: je(R.quotes),
                                                }),
                                                " Quotes",
                                            ],
                                        })
                                      : null,
                                  R.likes
                                      ? e.jsxs("span", {
                                            children: [
                                                e.jsx("b", {
                                                    children: je(R.likes),
                                                }),
                                                " Likes",
                                            ],
                                        })
                                      : null,
                                  R.bookmarks
                                      ? e.jsxs("span", {
                                            children: [
                                                e.jsx("b", {
                                                    children: je(R.bookmarks),
                                                }),
                                                " Bookmarks",
                                            ],
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    e.jsx(Ja, { owner: s, t: R, big: !0 }),
                    e.jsxs("button", {
                        className: "xa-relevant",
                        onClick: () =>
                            f((E) =>
                                E === "relevant" ? "recent" : "relevant",
                            ),
                        "aria-label": "切换回复排序",
                        children: [
                            h === "relevant" ? "Most relevant" : "Most recent",
                            " ",
                            e.jsx(Sa, { size: 14 }),
                            e.jsx("span", {
                                children: T ? `${je(T)} replies` : "",
                            }),
                        ],
                    }),
                    G.map((E) => {
                        const re = X.has(E.id)
                                ? E.replies
                                : E.replies.slice(0, 2),
                            ge = E.replies.length - re.length,
                            D = [E, ...re];
                        return e.jsxs(
                            "div",
                            {
                                className: "xa-chain",
                                children: [
                                    D.map((S, J) =>
                                        e.jsx(
                                            Lt,
                                            {
                                                r: S,
                                                rw: le(S),
                                                ownerName: V.name,
                                                likedNames: (S.likedBy || [])
                                                    .filter((K) => K !== I)
                                                    .map((K) => Y(K).name),
                                                lineBelow:
                                                    J < D.length - 1 || ge > 0,
                                                showReplyTo:
                                                    !!S.replyToName &&
                                                    !(
                                                        J > 0 &&
                                                        D[J - 1].id ===
                                                            S.replyToId
                                                    ),
                                                replyCount:
                                                    J === 0
                                                        ? E.replies.length
                                                        : 0,
                                                onProfile: () => {
                                                    var K;
                                                    return S.author ===
                                                        "char" &&
                                                        Ne(S.acct) &&
                                                        mn(
                                                            (
                                                                ((K = i.alts) ==
                                                                null
                                                                    ? void 0
                                                                    : K[
                                                                          S
                                                                              .charId
                                                                      ]) || []
                                                            ).find(
                                                                (U) =>
                                                                    `alt:${U.id}` ===
                                                                    S.acct,
                                                            ),
                                                        )
                                                        ? l.suspect(
                                                              S.acct,
                                                              S.charId,
                                                          )
                                                        : vs(S)
                                                          ? l.openProfile(vs(S))
                                                          : l.openProfile(
                                                                "npc",
                                                                S,
                                                            );
                                                },
                                                onMore: () => j(S),
                                                onReply: () => F(S),
                                                onLike: () =>
                                                    r.patchReply(
                                                        s,
                                                        a,
                                                        S.id,
                                                        (K) => ({
                                                            ...K,
                                                            likedByMe:
                                                                !K.likedByMe,
                                                            likes: Math.max(
                                                                0,
                                                                (K.likes || 0) +
                                                                    (K.likedByMe
                                                                        ? -1
                                                                        : 1),
                                                            ),
                                                        }),
                                                    ),
                                            },
                                            S.id,
                                        ),
                                    ),
                                    ge > 0 &&
                                        e.jsxs("button", {
                                            className: "xa-chain-more",
                                            onClick: () =>
                                                ie(
                                                    (S) =>
                                                        new Set([...S, E.id]),
                                                ),
                                            children: [
                                                "Show ",
                                                ge,
                                                " more ",
                                                ge > 1 ? "replies" : "reply",
                                            ],
                                        }),
                                ],
                            },
                            E.id,
                        );
                    }),
                    p &&
                        (_.busy
                            ? e.jsx("button", {
                                  className: "xa-more-replies busy",
                                  onClick: _.stop,
                                  children: "正在生成互动…（点这里停止）",
                              })
                            : e.jsx("button", {
                                  className: "xa-more-replies",
                                  onClick: () => ee(s, R),
                                  children: (R.replies || []).length
                                      ? "再生成一轮互动"
                                      : "生成互动",
                              })),
                    d.busy
                        ? e.jsx("div", {
                              className: "xa-more-replies busy",
                              children: "正在加载更多回复…",
                          })
                        : (H > 0 || G.length > 0) &&
                          e.jsx("button", {
                              className: "xa-more-replies",
                              onClick: Q,
                              children: "Show more replies",
                          }),
                ],
            }),
            c.busy &&
                e.jsx("div", {
                    className: "th-float-slot",
                    children: e.jsxs("div", {
                        className: "th-reacting",
                        role: "status",
                        children: [
                            e.jsx("i", {
                                className: "th-spinner",
                                "aria-hidden": !0,
                            }),
                            e.jsx("span", { children: "正在生成回应" }),
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: c.stop,
                                children: "停止",
                            }),
                        ],
                    }),
                }),
            e.jsxs("div", {
                className: "xa-replybar",
                children: [
                    C &&
                        e.jsxs("div", {
                            className: "xa-replying",
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        "Replying to ",
                                        e.jsxs("em", {
                                            children: ["@", C.name],
                                        }),
                                    ],
                                }),
                                e.jsx("button", {
                                    onClick: () => b(null),
                                    "aria-label": "取消回复",
                                    children: e.jsx(Ue, { size: 14 }),
                                }),
                            ],
                        }),
                    q.panel &&
                        e.jsx("div", {
                            className: "xa-mention-up",
                            children: q.panel,
                        }),
                    e.jsx("button", {
                        className: "xa-reply-at",
                        onClick: q.trigger,
                        "aria-label": "提到别人",
                        children: e.jsx(Pa, { size: 20 }),
                    }),
                    e.jsx("input", {
                        ref: W,
                        value: v,
                        ...q.bind,
                        placeholder: C
                            ? `Reply to @${C.name}`
                            : A !== "me"
                              ? `以 @${Y(A).handle} 回复`
                              : "Post your reply",
                        onKeyDown: q.keyDown((E) => {
                            E.key === "Enter" && u();
                        }),
                    }),
                    v.trim()
                        ? e.jsx("button", {
                              onClick: u,
                              disabled: c.busy,
                              children: "Reply",
                          })
                        : c.busy
                          ? e.jsx("span", {
                                className: "xa-typing",
                                children: "…",
                            })
                          : null,
                ],
            }),
            e.jsx(hs, {
                open: N,
                onClose: () => L(!1),
                actions: N ? w(s, R, { onRemoved: l.pop }) : [],
            }),
            e.jsx(hs, {
                open: !!ue,
                onClose: () => j(null),
                message: ue ? String(ue.text).slice(0, 40) : void 0,
                actions: ue
                    ? [
                          { label: "回复这条", onClick: () => F(ue) },
                          {
                              label: "复制",
                              onClick: () => {
                                  var E;
                                  try {
                                      ((E = navigator.clipboard) == null ||
                                          E.writeText(ue.text),
                                          o("已复制"));
                                  } catch {
                                      o("复制失败", "error");
                                  }
                              },
                          },
                          {
                              label: `查看 ${le(ue).name} 的主页`,
                              onClick: () =>
                                  vs(ue)
                                      ? l.openProfile(vs(ue))
                                      : l.openProfile("npc", ue),
                          },
                          {
                              label: "删除这条回复",
                              destructive: !0,
                              onClick: () => r.removeReply(s, a, ue.id),
                          },
                      ].filter(Boolean)
                    : [],
            }),
        ],
    });
}
function Lt({
    r: s,
    rw: a,
    ownerName: t,
    likedNames: n,
    lineBelow: i,
    showReplyTo: l,
    replyCount: o,
    onProfile: r,
    onMore: c,
    onReply: d,
    onLike: w,
}) {
    return e.jsxs("div", {
        className: `xa-reply${i ? " has-line" : ""}`,
        children: [
            e.jsxs("div", {
                className: "xa-av-col",
                children: [
                    e.jsx(fe, { src: a.avatar, name: a.name, onClick: r }),
                    i && e.jsx("i", { className: "xa-thread-line" }),
                ],
            }),
            e.jsxs("div", {
                className: "xa-tweet-col",
                children: [
                    e.jsxs("div", {
                        className: "xa-tweet-head",
                        children: [
                            e.jsx("b", { children: a.name }),
                            e.jsx(Pe, { on: a.verified }),
                            e.jsxs("span", {
                                children: [
                                    "@",
                                    a.handle || "user",
                                    " · ",
                                    ls(s.createdAt),
                                ],
                            }),
                            e.jsx("button", {
                                className: "xa-more",
                                onClick: c,
                                "aria-label": "更多",
                                children: e.jsx(is, { size: 18 }),
                            }),
                        ],
                    }),
                    s.parody &&
                        e.jsxs("div", {
                            className: "xa-parody",
                            children: [
                                e.jsx(jt, { size: 14 }),
                                "Parody account",
                            ],
                        }),
                    l &&
                        e.jsxs("span", {
                            className: "xa-reply-to",
                            children: [
                                "Replying to ",
                                e.jsxs("em", {
                                    children: ["@", s.replyToName],
                                }),
                            ],
                        }),
                    e.jsx("p", {
                        className: "xa-text",
                        children: e.jsx(Ge, { text: s.text }),
                    }),
                    s.author !== "me" &&
                        e.jsx(Cs, {
                            className: "xa-reply-trans",
                            charId: s.author === "char" ? s.charId : null,
                            text: s.text,
                            known: s.tr,
                            labels: ["Show translation", "Hide translation"],
                        }),
                    s.likedByOwner &&
                        e.jsxs("div", {
                            className: "xa-liked-by",
                            children: [
                                e.jsx(ds, { size: 12, weight: "fill" }),
                                t,
                                " 赞了",
                            ],
                        }),
                    n != null && n.length
                        ? e.jsxs("div", {
                              className: "xa-liked-by",
                              children: [
                                  e.jsx(ds, { size: 12, weight: "fill" }),
                                  n.join("、"),
                                  " 赞了",
                              ],
                          })
                        : null,
                    e.jsxs("div", {
                        className: "xa-acts small",
                        children: [
                            e.jsxs("button", {
                                onClick: d,
                                "aria-label": "回复",
                                children: [
                                    e.jsx(Es, { size: 16 }),
                                    e.jsx("span", { children: o ? je(o) : "" }),
                                ],
                            }),
                            e.jsxs("button", {
                                className: s.likedByMe ? "like" : "",
                                onClick: w,
                                "aria-label": "点赞",
                                children: [
                                    e.jsx(ds, {
                                        size: 16,
                                        weight:
                                            s.likedByMe || s.likedByOwner
                                                ? "fill"
                                                : "regular",
                                    }),
                                    e.jsx("span", {
                                        children: s.likes ? je(s.likes) : "",
                                    }),
                                ],
                            }),
                            e.jsxs("span", {
                                className: "xa-views",
                                children: [
                                    e.jsx(Ma, { size: 16 }),
                                    je(s.views || (s.likes || 0) * 12 + 18),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Wa(s, a, t) {
    var i;
    const n = (a.replies || []).length;
    return {
        platform: "x",
        kind: "post",
        text:
            [a.text, ...(a.thread || [])].filter(Boolean).join(`
`) || (a.photoDesc ? `[图片] ${a.photoDesc}` : ""),
        title: ((i = a.card) == null ? void 0 : i.title) || "",
        author: { name: t.name, handle: t.handle, avatar: t.avatar },
        meta: [
            a.views ? `${je(a.views)} Views` : "",
            a.likes ? `${je(a.likes)} Likes` : "",
            n ? `${n} Replies` : "",
        ]
            .filter(Boolean)
            .join(" · "),
        refId: a.id,
        ownerId: s,
    };
}
function qt(s) {
    const a = String(s || "").replace(/[\s\d\p{P}\p{S}]/gu, "");
    return a ? (a.match(/\p{Script=Han}/gu) || []).length / a.length < 0.5 : !1;
}
function Ve({ title: s, right: a = null }) {
    const t = ke();
    return e.jsxs("header", {
        className: "xa-subtop",
        children: [
            e.jsx("button", {
                className: "xa-icon",
                onClick: t.pop,
                "aria-label": "返回",
                children: e.jsx(ms, { size: 22 }),
            }),
            e.jsx("b", { children: s }),
            a || e.jsx("span", { className: "xa-icon" }),
        ],
    });
}
function Ht({ owner: s }) {
    var F;
    const { state: a, patch: t } = me(),
        n = ce(a),
        i = ke(),
        l = $e(),
        o = Ls(`x:batch:${s}`),
        [r, c] = $.useState(!1),
        [d, w] = $.useState(!1),
        [v, x] = $.useState("posts"),
        m = ye()(s),
        N = Be(n, s),
        L = Qe(n, s),
        h = L ? (a.characters || []).find((u) => u.id === L) : null,
        f = se(n, s) || {},
        C = (f.tweets || []).filter((u) => Oe(n, u)),
        b = !N && (n.me.following || []).includes(s),
        g = () =>
            ae(t, (u) => ({
                ...u,
                me: {
                    ...u.me,
                    following: b
                        ? u.me.following.filter((T) => T !== s)
                        : [...(u.me.following || []), s],
                },
            })),
        j = Ne(s) ? s : null,
        X = un(n, s) ? Ae(n) : null,
        ie = (u) =>
            ae(t, (T) =>
                xs(T, s, (H) => ({
                    ...H,
                    ...u,
                    draft: !1,
                    joined: u.joined || H.joined || Date.now(),
                    tweets: H.tweets || [],
                })),
            ),
        W = () =>
            o.run(async (u) => {
                var G;
                if (!((G = qe(a)) != null && G.baseUrl)) {
                    l("先配好 API", "error");
                    return;
                }
                const {
                    prof: T,
                    slim: H,
                    err: Q,
                } = await Ds(a, h, qe(a), u, { ref: j });
                if (!T) {
                    if (Q) throw Q;
                    l("资料没生成出来", "error");
                    return;
                }
                (ie(T),
                    Is(a, t, s, T),
                    l(
                        H
                            ? "资料更新了（完整资料被接口拦下，用精简资料生成的）"
                            : "资料更新了",
                    ));
            }),
        Y = ({ count: u = 0 } = {}) =>
            o.run(async (T) => {
                var K;
                const H = qe(a);
                if (!(H != null && H.baseUrl)) {
                    l("先配好 API", "error");
                    return;
                }
                let Q = a;
                if (!f.handle) {
                    const U = await Ds(a, h, H, T, { ref: j }),
                        O =
                            U.prof ||
                            va(f.name || xe(h), { taken: Ps(n), initials: Da });
                    U.prof ||
                        l(
                            `${m.name} 的资料被接口拦下，先按名字开了号`,
                            "error",
                        );
                    const te = xs(n, s, (he) => ({
                        ...he,
                        ...O,
                        joined: O.joined || Date.now(),
                        tweets: he.tweets || [],
                    }));
                    (ae(t, () => te), Is(a, t, s, O), (Q = { ...a, x: te }));
                }
                const G = u || 8,
                    oe = ce(Q),
                    ue = (a.characters || [])
                        .filter((U) => U.id !== L)
                        .slice(0, 6)
                        .map((U) => {
                            var O, te;
                            return {
                                id: U.id,
                                name:
                                    ((O = se(oe, U.id)) == null
                                        ? void 0
                                        : O.name) || xe(U),
                                handle:
                                    ((te = se(oe, U.id)) == null
                                        ? void 0
                                        : te.handle) || "",
                            };
                        }),
                    E = Ae(oe),
                    ne = Date.now(),
                    re = Ke(Q, h, { ref: j }),
                    ge = (U) => {
                        var O;
                        return (
                            ((O = se(oe, U)) == null ? void 0 : O.name) ||
                            xe((a.characters || []).find((te) => te.id === U))
                        );
                    };
                let D = [],
                    S = null;
                for (const U of [re, Te(re, 1), Te(re, 2)])
                    try {
                        const O = await Le.insta(
                            H,
                            On(
                                Fn(U, {
                                    count: G,
                                    now: new Date(ne),
                                    otherChars: ue,
                                    npcs: Fa(oe, E),
                                }),
                                N || !h ? "" : Xn(a, h),
                            ),
                            {
                                fallback: (K = a.api) == null ? void 0 : K.chat,
                                max_tokens: Math.min(16e3, 2e3 + G * 900),
                                temperature: 0.95,
                                signal: T,
                            },
                        );
                        if (
                            ((D = En(Ye(O == null ? void 0 : O.content), {
                                now: ne,
                                allowedCharIds: ue.map((te) => te.id),
                                charName: ge,
                                accounts: ss(Q, { preset: E, nameOf: xe }),
                            })),
                            D.length)
                        )
                            break;
                        S = new Error(
                            `返回内容格式异常，无法识别为 JSON：${String((O == null ? void 0 : O.content) || "（空）").slice(0, 120)}`,
                        );
                    } catch (O) {
                        if ((O == null ? void 0 : O.name) === "AbortError")
                            throw O;
                        if (((S = O), !js(O))) break;
                    }
                if (!D.length) {
                    if (S) throw S;
                    l("这次没写出来", "error");
                    return;
                }
                ((D = D.map(({ pics: U, ...O }) => {
                    const te = !N && h && U ? Un(a, h, U)[0] : null;
                    return te
                        ? {
                              ...O,
                              photoRef: te.src,
                              photoDesc: te.label || O.photoDesc || "",
                              photoByMe: !0,
                          }
                        : O;
                })),
                    E && (D = D.map((U) => ({ ...U, pre: E.id }))),
                    ae(t, (U) =>
                        $s(U, s, (O) => ({
                            ...O,
                            tweets: [...D, ...(O.tweets || [])].slice(0, 120),
                        })),
                    ));
                const J = as(
                    a,
                    t,
                    D.map((U) => ({ owner: s, t: U })),
                );
                l(
                    `${m.name} 发了 ${D.length} 条${J ? `，${J} 张配图在后台生成` : ""}`,
                );
            }),
        A = Ze(n, N ? "me" : L).filter((u) => u.ref !== s),
        z = Ne(s)
            ? (((F = n.alts) == null ? void 0 : F[rs(n, s)]) || []).find(
                  (u) => `alt:${u.id}` === s,
              )
            : null,
        q = !!(z != null && z.fromReact) && z.linked === !0,
        _ = () => {
            const u = rs(n, s),
                T = s.slice(4);
            (ae(t, (H) => ({
                ...H,
                alts: {
                    ...H.alts,
                    [u]: (H.alts[u] || []).map((Q) =>
                        Q.id === T ? { ...Q, linked: !1 } : Q,
                    ),
                },
            })),
                i.pop());
        },
        ee = () => {
            !Ne(s) ||
                !window.confirm(
                    `删除 @${f.handle || f.name || "这个号"}？它发过的推一起删掉。`,
                ) ||
                (ae(t, (u) => {
                    const T = rs(u, s),
                        H = s.slice(4);
                    return {
                        ...u,
                        alts: {
                            ...u.alts,
                            [T]: (u.alts[T] || []).filter((Q) => Q.id !== H),
                        },
                        activeMe: u.activeMe === s ? "me" : u.activeMe,
                        me: {
                            ...u.me,
                            following: (u.me.following || []).filter(
                                (Q) => Q !== s,
                            ),
                        },
                    };
                }),
                i.pop());
        },
        R =
            v === "replies"
                ? He(n, a).filter(
                      (u) =>
                          Oe(n, u.t) &&
                          (u.t.replies || []).some((T) =>
                              N
                                  ? T.author === "me" && (T.as || "me") === s
                                  : T.author === "char" &&
                                    T.charId === L &&
                                    (T.acct || L) === s,
                          ),
                  )
                : v === "media"
                  ? C.filter((u) => u.photoDesc || u.photoRef || u.card).map(
                        (u) => ({ owner: s, t: u }),
                    )
                  : v === "likes" && s === "me"
                    ? He(n, a).filter((u) => Oe(n, u.t) && u.t.likedByMe)
                    : s === "me"
                      ? [
                            ...C.map((u) => ({ owner: s, t: u })),
                            ...He(n, a).filter(
                                (u) =>
                                    Oe(n, u.t) && u.t.rtByMe && !Be(n, u.owner),
                            ),
                        ].sort((u, T) => ys(n, T) - ys(n, u))
                      : C.map((u) => ({ owner: s, t: u })),
        V = f.joined ? new Date(f.joined) : null,
        p = N || !!f.handle,
        I =
            [...String(m.name || "")].reduce((u, T) => u + T.charCodeAt(0), 0) %
            360,
        P = $.useRef(null),
        [k, B] = $.useState(!1);
    $.useEffect(() => {
        const u = P.current,
            T = u == null ? void 0 : u.closest(".xa-body");
        if (!u || !T || typeof IntersectionObserver > "u") return;
        const H = new IntersectionObserver(([Q]) => B(!Q.isIntersecting), {
            root: T,
            rootMargin: "-60px 0px 0px 0px",
        });
        return (H.observe(u), () => H.disconnect());
    }, []);
    const le = N
        ? null
        : e.jsxs(e.Fragment, {
              children: [
                  e.jsx("button", {
                      className: `xa-prof-fab ${o.busy ? "busy" : ""}`,
                      onClick: () => (o.busy ? o.stop() : w(!0)),
                      "aria-label": o.busy ? "停止" : "刷新主页",
                      children: o.busy
                          ? e.jsx(us, { size: 16, weight: "fill" })
                          : e.jsx(Us, { size: 18, weight: "bold" }),
                  }),
                  e.jsx("button", {
                      className: "xa-prof-fab",
                      onClick: () => c(!0),
                      "aria-label": "更多",
                      children: e.jsx(is, { size: 20, weight: "bold" }),
                  }),
              ],
          });
    return e.jsxs("div", {
        className: "xa-page xa-prof-page",
        children: [
            e.jsxs("header", {
                className: `xa-prof-bar ${k ? "on" : ""}`,
                children: [
                    e.jsx("button", {
                        className: "xa-prof-fab",
                        onClick: i.pop,
                        "aria-label": "返回",
                        children: e.jsx(ms, { size: 18, weight: "bold" }),
                    }),
                    e.jsxs("div", {
                        className: "xa-prof-bar-t",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    m.name,
                                    e.jsx(Pe, { on: m.verified }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [je(C.length), " posts"],
                            }),
                        ],
                    }),
                    e.jsx("span", { className: "xa-prof-bar-r", children: le }),
                ],
            }),
            e.jsx("div", {
                className: "xa-banner",
                style: f.banner
                    ? void 0
                    : {
                          background: `linear-gradient(135deg, hsl(${I} 32% 78%), hsl(${(I + 40) % 360} 28% 62%))`,
                      },
                children: f.banner
                    ? e.jsx(We, { src: f.banner, alt: "" })
                    : null,
            }),
            e.jsxs("div", {
                className: "xa-prof",
                children: [
                    e.jsxs("div", {
                        className: "xa-prof-row",
                        children: [
                            e.jsx(fe, {
                                src: m.avatar,
                                name: m.name,
                                size: 84,
                            }),
                            N
                                ? e.jsx("button", {
                                      className: "xa-follow ghost",
                                      onClick: () => i.editProfile(s),
                                      children: "Edit profile",
                                  })
                                : e.jsxs("span", {
                                      className: "xa-prof-btns",
                                      children: [
                                          h &&
                                              !Ne(s) &&
                                              ts(h) &&
                                              e.jsx("button", {
                                                  className:
                                                      "xa-icon xa-ringbtn",
                                                  onClick: () => i.openDm(L),
                                                  "aria-label": "私信",
                                                  children: e.jsx($a, {
                                                      size: 18,
                                                  }),
                                              }),
                                          p &&
                                              e.jsx("button", {
                                                  className: `xa-follow ${b ? "on" : ""}`,
                                                  onClick: g,
                                                  children: b
                                                      ? "Following"
                                                      : "Follow",
                                              }),
                                      ],
                                  }),
                        ],
                    }),
                    e.jsxs("b", {
                        className: "xa-prof-name",
                        ref: P,
                        children: [m.name, e.jsx(Pe, { on: m.verified })],
                    }),
                    e.jsxs("span", {
                        className: "xa-prof-handle",
                        children: [
                            p ? `@${m.handle}` : "还没有 X 账号",
                            Ne(s)
                                ? e.jsx("em", {
                                      className: "xa-acct-tag",
                                      children: N
                                          ? f.isUser === !1
                                              ? "以前的 NPC 号"
                                              : "我的小号"
                                          : "小号",
                                  })
                                : null,
                            f.draft
                                ? e.jsx("em", {
                                      className: "xa-acct-tag warn",
                                      children: "资料待生成",
                                  })
                                : null,
                        ],
                    }),
                    f.bio &&
                        e.jsx("p", {
                            className: "xa-prof-bio",
                            children: e.jsx(Ge, { text: f.bio }),
                        }),
                    f.bio &&
                        !N &&
                        e.jsx(Cs, {
                            className: "xa-reply-trans xa-prof-trans",
                            charId: L || null,
                            text: f.bio,
                            known: f.bioTr,
                            labels: ["Translate bio", "Hide translation"],
                        }),
                    p &&
                        e.jsxs("div", {
                            className: "xa-prof-meta",
                            children: [
                                f.category
                                    ? e.jsxs("span", {
                                          children: [
                                              e.jsx(bt, { size: 16 }),
                                              f.category,
                                          ],
                                      })
                                    : null,
                                f.location
                                    ? e.jsxs("span", {
                                          children: [
                                              e.jsx(ps, { size: 16 }),
                                              f.location,
                                          ],
                                      })
                                    : null,
                                f.website
                                    ? e.jsxs("span", {
                                          className: "link",
                                          children: [
                                              e.jsx(Aa, { size: 16 }),
                                              f.website,
                                          ],
                                      })
                                    : null,
                                V
                                    ? e.jsxs("span", {
                                          children: [
                                              e.jsx(za, { size: 16 }),
                                              "Joined ",
                                              V.toLocaleDateString("en-US", {
                                                  month: "long",
                                                  year: "numeric",
                                              }),
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                    p &&
                        e.jsxs("div", {
                            className: "xa-prof-counts",
                            children: [
                                (s === "me" || f.followingCount != null) &&
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: je(
                                                    s === "me"
                                                        ? Qa(n)
                                                        : f.followingCount,
                                                ),
                                            }),
                                            " Following",
                                        ],
                                    }),
                                (s === "me" || f.followers != null) &&
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: je(f.followers || 0),
                                            }),
                                            " Followers",
                                        ],
                                    }),
                            ],
                        }),
                    !p &&
                        e.jsxs("div", {
                            className: "xa-prof-setup",
                            children: [
                                e.jsx("span", {
                                    className: "xa-prof-setup-ic",
                                    children: e.jsx(gt, {
                                        size: 22,
                                        weight: "fill",
                                    }),
                                }),
                                e.jsxs("b", {
                                    children: [
                                        "给 ",
                                        m.name,
                                        " 开一个 X 账号",
                                        X ? `（${X.name}）` : "",
                                    ],
                                }),
                                X
                                    ? e.jsxs("p", {
                                          children: [
                                              "切到论坛预设「",
                                              X.name,
                                              "」后，TA 在这个圈子里是另一套资料和帖子；默认首页那个号的资料不受影响，切回去还在。",
                                          ],
                                      })
                                    : null,
                                e.jsx("p", {
                                    children:
                                        "按 TA 的人设生成显示名、@handle、简介、所在地、链接和注册时间；也可以开号后直接发一批推。",
                                }),
                                e.jsxs("div", {
                                    className: "xa-prof-setup-btns",
                                    children: [
                                        e.jsx("button", {
                                            className: "xa-follow",
                                            disabled: o.busy,
                                            onClick: W,
                                            children: o.busy
                                                ? "正在生成…"
                                                : "生成主页资料",
                                        }),
                                        e.jsx("button", {
                                            className: "xa-follow ghost",
                                            disabled: o.busy,
                                            onClick: () => w(!0),
                                            children: "开号并发一批推",
                                        }),
                                    ],
                                }),
                            ],
                        }),
                ],
            }),
            p &&
                e.jsx("div", {
                    className: "xa-seg sticky",
                    children: [
                        ["posts", "Posts"],
                        ["replies", "Replies"],
                        ["media", "Media"],
                        ...(s === "me" ? [["likes", "Likes"]] : []),
                    ].map(([u, T]) =>
                        e.jsx(
                            "button",
                            {
                                className: v === u ? "on" : "",
                                onClick: () => x(u),
                                children: e.jsx("span", { children: T }),
                            },
                            u,
                        ),
                    ),
                }),
            o.busy &&
                e.jsx("div", {
                    className: "xa-loading",
                    children: "正在后台生成…（可离开当前页面）",
                }),
            e.jsx(Fs, {
                open: d,
                onClose: () => w(!1),
                app: "x-batch",
                title: "刷新主页",
                fields: [
                    {
                        key: "count",
                        label: "刷新条数",
                        min: 3,
                        max: 15,
                        def: 8,
                    },
                ],
                onStart: Y,
            }),
            p &&
                (R.length
                    ? R.map((u) =>
                          e.jsx(
                              gs,
                              { owner: u.owner, t: u.t },
                              `${u.owner}:${u.t.id}`,
                          ),
                      )
                    : e.jsx("div", {
                          className: "xa-empty small",
                          children: e.jsx("span", {
                              children:
                                  v === "posts" && !N
                                      ? `${m.name} 还没发过推。点右上角的刷新，让 TA 发一批。`
                                      : "这里还什么都没有",
                          }),
                      })),
            e.jsx(hs, {
                open: r,
                onClose: () => c(!1),
                actions: [
                    {
                        label: f.handle ? "刷新主页" : "开号并刷新主页",
                        onClick: () => {
                            (c(!1), w(!0));
                        },
                    },
                    {
                        label: f.handle ? "重新生成资料" : "只开号（生成资料）",
                        onClick: () => {
                            (c(!1), W());
                        },
                    },
                    {
                        label: f.handle ? "编辑资料" : "自己填资料开号",
                        onClick: () => {
                            (c(!1), i.editProfile(s));
                        },
                    },
                    ...A.map((u) => ({
                        label: `查看 ${u.main ? "主号" : "另一个号"} @${u.acct.handle || u.acct.name || "（还没资料）"}`,
                        onClick: () => {
                            (c(!1), i.openProfile(u.ref));
                        },
                    })),
                    L && {
                        label: `给 ${xe(h)} 再开一个号`,
                        onClick: () => {
                            (c(!1), i.editProfile(`new:${L}`));
                        },
                    },
                    !N &&
                        Ne(s) &&
                        q && {
                            label: "解除绑定",
                            onClick: () => {
                                (c(!1), _());
                            },
                        },
                    Ne(s) && {
                        label: "删除这个号",
                        destructive: !0,
                        onClick: () => {
                            (c(!1), ee());
                        },
                    },
                ].filter(Boolean),
            }),
        ],
    });
}
function _t({ w: s }) {
    const { state: a, patch: t } = me(),
        n = ce(a),
        i = ke(),
        l = $e(),
        o = fs(s),
        r = Ls(`x:npc:${o}`),
        [c, d] = $.useState(!1),
        [w, v] = $.useState(!1),
        [x, y] = $.useState("posts"),
        m = pa(n, s),
        N = Ae(n),
        L = (n.feed || []).filter((j) => cs(j.npc, m) && Oe(n, j)),
        h =
            x === "replies"
                ? He(n, a).filter(
                      (j) =>
                          Oe(n, j.t) &&
                          (j.t.replies || []).some(
                              (X) => X.author === "npc" && cs(X, m),
                          ),
                  )
                : x === "media"
                  ? L.filter((j) => j.photoDesc || j.photoRef || j.card).map(
                        (j) => ({ owner: "npc", t: j }),
                    )
                  : L.map((j) => ({ owner: "npc", t: j })),
        f =
            [...String(m.name || "")].reduce((j, X) => j + X.charCodeAt(0), 0) %
            360,
        C = m.joined ? new Date(m.joined) : null,
        b = ({ count: j = 5, profileOnly: X = !1 } = {}) =>
            r.run(async (ie) => {
                var I;
                const W = qe(a);
                if (!(W != null && W.baseUrl)) {
                    l("先在 API 设置里配好 Insta 或聊天通道", "error");
                    return;
                }
                const Y = Date.now(),
                    A = He(n, a)
                        .filter(
                            (P) =>
                                Oe(n, P.t) &&
                                !(P.owner === "npc" && cs(P.t.npc, m)),
                        )
                        .slice(0, 10)
                        .map((P) => {
                            var k, B;
                            return `${P.owner === "npc" ? ((k = P.t.npc) == null ? void 0 : k.name) || "user" : Be(n, P.owner) ? "她" : ((B = se(n, P.owner)) == null ? void 0 : B.name) || "TA"}：${P.t.text || ""}`;
                        }),
                    z = (a.characters || [])
                        .map((P) => {
                            var k, B;
                            return {
                                id: P.id,
                                name:
                                    ((k = se(n, P.id)) == null
                                        ? void 0
                                        : k.name) || xe(P),
                                handle:
                                    ((B = se(n, P.id)) == null
                                        ? void 0
                                        : B.handle) || "",
                            };
                        })
                        .filter((P) => P.handle)
                        .slice(0, 8),
                    q = {
                        ...m,
                        recent: L.slice(0, 8)
                            .map((P) => P.text)
                            .filter(Boolean),
                    },
                    _ = await Le.insta(
                        W,
                        Ln({
                            npc: q,
                            around: A,
                            chars: z,
                            count: X ? 0 : j,
                            now: new Date(Y),
                            withProfile: !0,
                            scene: N
                                ? { name: N.name, world: N.world, feed: N.feed }
                                : null,
                        }),
                        {
                            fallback: (I = a.api) == null ? void 0 : I.chat,
                            max_tokens: Math.min(
                                14e3,
                                1500 + (X ? 0 : j) * 800,
                            ),
                            temperature: 0.9,
                            signal: ie,
                        },
                    ),
                    ee = qn(Ye(_ == null ? void 0 : _.content), {
                        npc: q,
                        now: Y,
                        accounts: ss(a, { preset: N, nameOf: xe }),
                    });
                if (!ee.profile && !ee.tweets.length)
                    throw new Error(
                        `返回内容格式异常，无法识别为 JSON：${String((_ == null ? void 0 : _.content) || "（空）").slice(0, 160)}`,
                    );
                const R = {
                        npc: {
                            name: m.name,
                            handle: m.handle,
                            verified: m.verified,
                            ...(m.pid ? { pid: m.pid } : null),
                        },
                        ...(N ? { pre: N.id } : null),
                    },
                    V = X
                        ? []
                        : ee.tweets.map((P) => ({
                              ...P,
                              ...R,
                              accountId: a.activeAccountId,
                          }));
                ae(t, (P) => {
                    var k;
                    return {
                        ...P,
                        feed: [...V, ...(P.feed || [])].slice(0, 160),
                        npcs: {
                            ...(P.npcs || {}),
                            [o]: {
                                ...(((k = P.npcs) == null ? void 0 : k[o]) ||
                                    {}),
                                name: m.name,
                                handle: m.handle,
                                verified: m.verified,
                                ...(ee.profile || {}),
                                ...(ee.anchor ? { anchor: ee.anchor } : null),
                                at: Y,
                            },
                        },
                    };
                });
                const p = as(
                    a,
                    t,
                    V.map((P) => ({ owner: "npc", t: P })),
                );
                l(
                    X
                        ? "资料更新了"
                        : `${m.name} 发了 ${V.length} 条，首页也看得到${p ? `，${p} 张配图在后台生成` : ""}`,
                );
            }),
        g = () => {
            window.confirm(
                `删除 @${m.handle} 在${N ? `「${N.name}」里` : "默认首页"}发过的全部推？`,
            ) &&
                (ae(t, (j) => ({
                    ...j,
                    feed: (j.feed || []).filter(
                        (X) => !(cs(X.npc, m) && Oe(j, X)),
                    ),
                })),
                l("已删除"));
        };
    return e.jsxs("div", {
        className: "xa-page xa-prof-page",
        children: [
            e.jsxs("header", {
                className: "xa-prof-bar on",
                children: [
                    e.jsx("button", {
                        className: "xa-prof-fab",
                        onClick: i.pop,
                        "aria-label": "返回",
                        children: e.jsx(ms, { size: 18, weight: "bold" }),
                    }),
                    e.jsxs("div", {
                        className: "xa-prof-bar-t",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    m.name,
                                    e.jsx(Pe, { on: m.verified }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [je(L.length), " posts"],
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        className: "xa-prof-bar-r",
                        children: [
                            e.jsx("button", {
                                className: `xa-prof-fab ${r.busy ? "busy" : ""}`,
                                onClick: () => (r.busy ? r.stop() : d(!0)),
                                "aria-label": r.busy ? "停止" : "刷新主页",
                                children: r.busy
                                    ? e.jsx(us, { size: 16, weight: "fill" })
                                    : e.jsx(Us, { size: 18, weight: "bold" }),
                            }),
                            e.jsx("button", {
                                className: "xa-prof-fab",
                                onClick: () => v(!0),
                                "aria-label": "更多",
                                children: e.jsx(is, {
                                    size: 20,
                                    weight: "bold",
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "xa-banner",
                style: {
                    background: `linear-gradient(135deg, hsl(${f} 32% 78%), hsl(${(f + 40) % 360} 28% 62%))`,
                },
            }),
            e.jsxs("div", {
                className: "xa-prof",
                children: [
                    e.jsx("div", {
                        className: "xa-prof-row",
                        children: e.jsx(fe, {
                            src: m.avatar,
                            name: m.name,
                            size: 84,
                        }),
                    }),
                    e.jsxs("b", {
                        className: "xa-prof-name",
                        children: [m.name, e.jsx(Pe, { on: m.verified })],
                    }),
                    e.jsxs("span", {
                        className: "xa-prof-handle",
                        children: [
                            "@",
                            m.handle,
                            e.jsx("em", {
                                className: "xa-acct-tag",
                                children: m.pid ? "圈子里的固定账号" : "路人",
                            }),
                        ],
                    }),
                    m.bio
                        ? e.jsx("p", {
                              className: "xa-prof-bio",
                              children: e.jsx(Ge, { text: m.bio }),
                          })
                        : null,
                    m.bio
                        ? e.jsx(Cs, {
                              className: "xa-reply-trans xa-prof-trans",
                              charId: null,
                              text: m.bio,
                              known: m.bioTr,
                              labels: ["Translate bio", "Hide translation"],
                          })
                        : null,
                    e.jsxs("div", {
                        className: "xa-prof-meta",
                        children: [
                            m.location
                                ? e.jsxs("span", {
                                      children: [
                                          e.jsx(ps, { size: 16 }),
                                          m.location,
                                      ],
                                  })
                                : null,
                            m.website
                                ? e.jsxs("span", {
                                      className: "link",
                                      children: [
                                          e.jsx(Aa, { size: 16 }),
                                          m.website,
                                      ],
                                  })
                                : null,
                            C
                                ? e.jsxs("span", {
                                      children: [
                                          e.jsx(za, { size: 16 }),
                                          "Joined ",
                                          C.toLocaleDateString("en-US", {
                                              month: "long",
                                              year: "numeric",
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    (m.followingCount != null || m.followers != null) &&
                        e.jsxs("div", {
                            className: "xa-prof-counts",
                            children: [
                                m.followingCount != null &&
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: je(m.followingCount),
                                            }),
                                            " Following",
                                        ],
                                    }),
                                m.followers != null &&
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: je(m.followers || 0),
                                            }),
                                            " Followers",
                                        ],
                                    }),
                            ],
                        }),
                    !m.bio &&
                        !L.length &&
                        e.jsxs("p", {
                            className: "xe-note",
                            children: [
                                "还没有资料。点右上角的刷新，按",
                                m.pid ? "预设里写的背景" : "它在首页发过的推",
                                "生成资料和一批推。",
                            ],
                        }),
                ],
            }),
            e.jsx("div", {
                className: "xa-seg sticky",
                children: [
                    ["posts", "Posts"],
                    ["replies", "Replies"],
                    ["media", "Media"],
                ].map(([j, X]) =>
                    e.jsx(
                        "button",
                        {
                            className: x === j ? "on" : "",
                            onClick: () => y(j),
                            children: e.jsx("span", { children: X }),
                        },
                        j,
                    ),
                ),
            }),
            r.busy &&
                e.jsx("div", {
                    className: "xa-loading",
                    children: "正在后台生成…（可离开当前页面）",
                }),
            e.jsx(Fs, {
                open: c,
                onClose: () => d(!1),
                app: "x-npc",
                title: "刷新主页",
                fields: [
                    {
                        key: "count",
                        label: "刷新条数",
                        min: 2,
                        max: 10,
                        def: 5,
                    },
                ],
                onStart: b,
            }),
            h.length
                ? h.map((j) =>
                      e.jsx(
                          gs,
                          { owner: j.owner, t: j.t },
                          `${j.owner}:${j.t.id}`,
                      ),
                  )
                : e.jsx("div", {
                      className: "xa-empty small",
                      children: e.jsx("span", {
                          children:
                              x === "posts"
                                  ? "这里还没有推。点右上角的刷新。"
                                  : "这里还什么都没有",
                      }),
                  }),
            e.jsx(hs, {
                open: w,
                onClose: () => v(!1),
                actions: [
                    {
                        label: "刷新主页（资料 + 一批推）",
                        onClick: () => {
                            (v(!1), d(!0));
                        },
                    },
                    {
                        label: "只重新生成资料",
                        onClick: () => {
                            (v(!1), b({ profileOnly: !0 }));
                        },
                    },
                    L.length > 0 && {
                        label: "删除这个号在这里的全部推",
                        destructive: !0,
                        onClick: () => {
                            (v(!1), g());
                        },
                    },
                ].filter(Boolean),
            }),
        ],
    });
}
function Jt() {
    const { state: s } = me(),
        a = ce(s),
        t = He(a, s).filter((n) => n.t.bookmarkedByMe);
    return e.jsxs("div", {
        className: "xa-page",
        children: [
            e.jsx(Ve, { title: "Bookmarks" }),
            t.length
                ? t.map((n) =>
                      e.jsx(
                          gs,
                          { owner: n.owner, t: n.t },
                          `${n.owner}:${n.t.id}`,
                      ),
                  )
                : e.jsx("div", {
                      className: "xa-empty small",
                      children: e.jsx("span", { children: "还没有收藏" }),
                  }),
        ],
    });
}
const Kt = (s) =>
        String(s || "")
            .toLowerCase()
            .split(/\s+/)
            .map((a) => a.replace(/^@+/, ""))
            .filter(Boolean),
    Ya = (s, a) => {
        const t = s
            .filter(Boolean)
            .join(
                `
`,
            )
            .toLowerCase();
        return a.every((n) => t.includes(n));
    };
function Wt(s, a, t, n) {
    var d, w, v;
    const i = [],
        l = new Set(),
        o = (x, y) => {
            if (l.has(x.key) || !Ya(y, t)) return;
            l.add(x.key);
            const m = t[0],
                N = String(x.handle || "").toLowerCase(),
                L = String(x.name || "").toLowerCase();
            ((x.rank =
                N === m || L === m
                    ? 0
                    : N.startsWith(m) || L.startsWith(m)
                      ? 1
                      : 2),
                i.push(x));
        },
        r = (x, y = {}) => {
            const m = n(x),
                N = se(s, x) || {};
            return {
                key: x,
                ref: x,
                name: m.name,
                handle: m.handle,
                avatar: m.avatar,
                verified: m.verified,
                bio: N.bio || "",
                ...y,
            };
        };
    for (const x of bs(s)) {
        const y = r(x.ref, { tag: x.main ? "" : "小号" });
        o(y, [y.name, y.handle, y.bio]);
    }
    for (const x of a.characters || []) {
        const y = r(x.id);
        (((d = se(s, x.id)) != null && d.handle) || (y.handle = ""),
            o(y, [y.name, y.handle, y.bio, xe(x)]));
        for (const m of ((w = s.alts) == null ? void 0 : w[x.id]) || []) {
            if (!m.handle) continue;
            const N = r(`alt:${m.id}`);
            o(N, [N.name, N.handle, N.bio]);
        }
    }
    const c = [
        ...(((v = Ae(s)) == null ? void 0 : v.npcs) || []).map((x) => ({
            pid: x.id,
            handle: x.handle,
            name: x.name,
            verified: !!x.verified,
        })),
        ...(s.feed || []).filter((x) => x.npc && Xs(s, x)).map((x) => x.npc),
    ];
    for (const x of c) {
        const y = pa(s, x),
            m = `npc:${fs(y.pid ? { pid: y.pid } : x)}`;
        o(
            {
                key: m,
                npc: {
                    pid: y.pid,
                    handle: y.handle,
                    name: y.name,
                    verified: y.verified,
                },
                name: y.name,
                handle: y.handle,
                avatar: y.avatar,
                verified: y.verified,
                bio: y.bio || "",
            },
            [y.name, y.handle, y.bio],
        );
    }
    return i.sort((x, y) => x.rank - y.rank).slice(0, 40);
}
function Yt(s, a, t) {
    return He(s, a)
        .filter((n) => {
            var i, l, o;
            return (
                Xs(s, n.t) &&
                Ya(
                    [
                        n.t.text,
                        ...(n.t.thread || []),
                        n.t.photoDesc,
                        n.t.place,
                        (i = n.t.card) == null ? void 0 : i.title,
                        (l = n.t.card) == null ? void 0 : l.body,
                        (o = n.t.quote) == null ? void 0 : o.text,
                    ],
                    t,
                )
            );
        })
        .map((n) => ({
            ...n,
            score: (n.t.likes || 0) + (n.t.rts || 0) * 2 + _e(n.t) * 3,
        }))
        .sort((n, i) => i.score - n.score || i.t.createdAt - n.t.createdAt)
        .slice(0, 60);
}
function Gt() {
    const { state: s, patch: a } = me(),
        t = ce(s),
        n = ke(),
        [i, l] = $.useState(""),
        [o, r] = $.useState("For you"),
        c = ye(),
        d = c(Xe(t)),
        w = ["For you", "Trending", "News", "Sports", "Entertainment"],
        v = (t.trends || []).filter(
            (b) => o === "For you" || o === "Trending" || pn(b.category) === o,
        ),
        [x, y] = $.useState("top"),
        m = Kt(i),
        N = $.useMemo(() => (m.length ? Wt(t, s, m, c) : []), [t, s, i]),
        L = $.useMemo(() => (m.length ? Yt(t, s, m) : []), [t, s, i]),
        h =
            x === "latest"
                ? L.slice().sort((b, g) => g.t.createdAt - b.t.createdAt)
                : L,
        f = (b) => (b.npc ? n.openProfile("npc", b.npc) : n.openProfile(b.ref)),
        C = (b) =>
            e.jsxs(
                "div",
                {
                    className: "xa-person xa-sr-person",
                    onClick: () => f(b),
                    children: [
                        e.jsx(fe, { src: b.avatar, name: b.name }),
                        e.jsxs("div", {
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        b.name,
                                        e.jsx(Pe, { on: b.verified }),
                                        b.tag
                                            ? e.jsx("em", {
                                                  className: "xa-acct-tag",
                                                  children: b.tag,
                                              })
                                            : null,
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: ["@", b.handle || "user"],
                                }),
                                b.bio
                                    ? e.jsx("p", {
                                          className: "xa-sr-bio",
                                          children: b.bio,
                                      })
                                    : null,
                            ],
                        }),
                    ],
                },
                b.key,
            );
    return e.jsxs("div", {
        className: "xa-page",
        children: [
            e.jsxs("header", {
                className: "xa-top",
                children: [
                    e.jsxs("div", {
                        className: "xa-top-row",
                        children: [
                            e.jsx(fe, {
                                src: d.avatar,
                                name: d.name,
                                size: 32,
                                onClick: n.drawer,
                            }),
                            e.jsxs("label", {
                                className: "xa-search",
                                children: [
                                    e.jsx(ya, { size: 18 }),
                                    e.jsx("input", {
                                        type: "search",
                                        enterKeyHint: "search",
                                        value: i,
                                        onChange: (b) => l(b.target.value),
                                        onKeyDown: (b) => {
                                            b.key === "Enter" &&
                                                b.currentTarget.blur();
                                        },
                                        placeholder: "Search",
                                    }),
                                    i
                                        ? e.jsx("button", {
                                              className: "xa-search-clear",
                                              onClick: (b) => {
                                                  (b.preventDefault(), l(""));
                                              },
                                              "aria-label": "清除",
                                              children: e.jsx(Ue, {
                                                  size: 12,
                                                  weight: "bold",
                                              }),
                                          })
                                        : null,
                                ],
                            }),
                            e.jsx("button", {
                                className: "xa-icon",
                                onClick: n.openSettings,
                                "aria-label": "设置",
                                children: e.jsx(Ss, { size: 22 }),
                            }),
                        ],
                    }),
                    m.length
                        ? e.jsx("div", {
                              className: "xa-seg",
                              children: [
                                  ["top", "Top"],
                                  ["latest", "Latest"],
                                  ["people", "People"],
                              ].map(([b, g]) =>
                                  e.jsx(
                                      "button",
                                      {
                                          className: x === b ? "on" : "",
                                          onClick: () => y(b),
                                          children: e.jsx("span", {
                                              children: g,
                                          }),
                                      },
                                      b,
                                  ),
                              ),
                          })
                        : e.jsx("div", {
                              className: "xa-seg scroll",
                              children: w.map((b) =>
                                  e.jsx(
                                      "button",
                                      {
                                          className: o === b ? "on" : "",
                                          onClick: () => r(b),
                                          children: e.jsx("span", {
                                              children: b,
                                          }),
                                      },
                                      b,
                                  ),
                              ),
                          }),
                ],
            }),
            m.length
                ? e.jsxs(e.Fragment, {
                      children: [
                          x === "people"
                              ? N.map(C)
                              : e.jsxs(e.Fragment, {
                                    children: [
                                        x === "top" &&
                                            N.length > 0 &&
                                            e.jsxs("section", {
                                                className: "xa-sr-block",
                                                children: [
                                                    e.jsx("h3", {
                                                        className: "xa-h3",
                                                        children: "People",
                                                    }),
                                                    N.slice(0, 3).map(C),
                                                    N.length > 3 &&
                                                        e.jsx("button", {
                                                            className:
                                                                "xa-sr-all",
                                                            onClick: () =>
                                                                y("people"),
                                                            children:
                                                                "View all",
                                                        }),
                                                ],
                                            }),
                                        h.map((b) =>
                                            e.jsx(
                                                gs,
                                                { owner: b.owner, t: b.t },
                                                `${b.owner}:${b.t.id}`,
                                            ),
                                        ),
                                    ],
                                }),
                          (x === "people"
                              ? !N.length
                              : !N.length && !L.length) ||
                          (x === "latest" && !L.length)
                              ? e.jsxs("div", {
                                    className: "xa-empty",
                                    children: [
                                        e.jsxs("b", {
                                            children: [
                                                "未找到与「",
                                                i.trim(),
                                                "」相关的结果",
                                            ],
                                        }),
                                        e.jsx("span", {
                                            children:
                                                "请尝试其他关键词，或检查拼写。",
                                        }),
                                    ],
                                })
                              : null,
                      ],
                  })
                : e.jsxs(e.Fragment, {
                      children: [
                          e.jsx("h3", {
                              className: "xa-h3",
                              children: "Today's News",
                          }),
                          v.length
                              ? v.map((b, g) =>
                                    e.jsxs(
                                        "div",
                                        {
                                            className: "xa-trend",
                                            onClick: () =>
                                                l(b.title.split(/[\s，,]/)[0]),
                                            children: [
                                                e.jsx("b", {
                                                    children: b.title,
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        ls(b.at || Date.now()),
                                                        " · ",
                                                        b.category,
                                                        " · ",
                                                        je(b.posts),
                                                        " posts",
                                                    ],
                                                }),
                                            ],
                                        },
                                        g,
                                    ),
                                )
                              : e.jsx("div", {
                                    className: "xa-empty small",
                                    children: e.jsx("span", {
                                        children:
                                            "刷新一次首页，这里会出现此刻的话题。",
                                    }),
                                }),
                          e.jsx("h3", {
                              className: "xa-h3",
                              children: "Who to follow",
                          }),
                          (s.characters || [])
                              .filter(
                                  (b) => !(t.me.following || []).includes(b.id),
                              )
                              .slice(0, 8)
                              .map((b) => {
                                  var X;
                                  const g = c(b.id),
                                      j = !!(
                                          (X = se(t, b.id)) != null && X.handle
                                      );
                                  return e.jsxs(
                                      "div",
                                      {
                                          className: "xa-person",
                                          onClick: () => n.openProfile(b.id),
                                          children: [
                                              e.jsx(fe, {
                                                  src: g.avatar,
                                                  name: g.name,
                                              }),
                                              e.jsxs("div", {
                                                  children: [
                                                      e.jsxs("b", {
                                                          children: [
                                                              g.name,
                                                              e.jsx(Pe, {
                                                                  on: g.verified,
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx("span", {
                                                          children: j
                                                              ? `@${g.handle}`
                                                              : "还没有 X 账号",
                                                      }),
                                                  ],
                                              }),
                                              j
                                                  ? e.jsx("button", {
                                                        className: "xa-follow",
                                                        onClick: (ie) => {
                                                            (ie.stopPropagation(),
                                                                ae(a, (W) => ({
                                                                    ...W,
                                                                    me: {
                                                                        ...W.me,
                                                                        following:
                                                                            [
                                                                                ...(W
                                                                                    .me
                                                                                    .following ||
                                                                                    []),
                                                                                b.id,
                                                                            ],
                                                                    },
                                                                })));
                                                        },
                                                        children: "Follow",
                                                    })
                                                  : e.jsx("button", {
                                                        className:
                                                            "xa-follow ghost",
                                                        onClick: (ie) => {
                                                            (ie.stopPropagation(),
                                                                n.openProfile(
                                                                    b.id,
                                                                ));
                                                        },
                                                        children: "开号",
                                                    }),
                                          ],
                                      },
                                      b.id,
                                  );
                              }),
                      ],
                  }),
        ],
    });
}
function Vt() {
    const { state: s } = me(),
        a = ce(s),
        t = ke(),
        n = ye(),
        i = n(Xe(a)),
        [l, o] = $.useState("all"),
        r = [];
    for (const { ref: d, acct: w } of Ze(a, "me"))
        for (const v of w.tweets || []) {
            for (const x of v.replies || [])
                x.author !== "me" &&
                    r.push({
                        kind: "reply",
                        at: x.createdAt,
                        t: v,
                        r: x,
                        owner: d,
                    });
            for (const x of v.likedBy || [])
                r.push({
                    kind: "like",
                    at: v.createdAt + 5 * 6e4,
                    t: v,
                    charId: x,
                    owner: d,
                });
        }
    for (const d of s.characters || [])
        for (const { ref: w, acct: v } of [
            { ref: d.id, acct: a.chars[d.id] || {} },
            ...(a.alts[d.id] || []).map((x) => ({
                ref: `alt:${x.id}`,
                acct: x,
            })),
        ])
            for (const x of v.tweets || [])
                for (const y of x.replies || [])
                    y.replyToMe &&
                        r.push({
                            kind: "reply",
                            at: y.createdAt,
                            t: x,
                            r: y,
                            owner: w,
                        });
    r.sort((d, w) => w.at - d.at);
    const c = l === "mentions" ? r.filter((d) => d.kind === "reply") : r;
    return e.jsxs("div", {
        className: "xa-page",
        children: [
            e.jsxs("header", {
                className: "xa-top",
                children: [
                    e.jsxs("div", {
                        className: "xa-top-row",
                        children: [
                            e.jsx(fe, {
                                src: i.avatar,
                                name: i.name,
                                size: 32,
                                onClick: t.drawer,
                            }),
                            e.jsx("b", {
                                className: "xa-title",
                                children: "Notifications",
                            }),
                            e.jsx("button", {
                                className: "xa-icon",
                                onClick: t.openSettings,
                                "aria-label": "设置",
                                children: e.jsx(Ss, { size: 22 }),
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "xa-seg",
                        children: [
                            ["all", "All"],
                            ["mentions", "Mentions"],
                        ].map(([d, w]) =>
                            e.jsx(
                                "button",
                                {
                                    className: l === d ? "on" : "",
                                    onClick: () => o(d),
                                    children: e.jsx("span", { children: w }),
                                },
                                d,
                            ),
                        ),
                    }),
                ],
            }),
            c.length
                ? c.map((d, w) => {
                      if (d.kind === "like") {
                          const m = n(d.charId);
                          return e.jsxs(
                              "div",
                              {
                                  className: "xa-notif",
                                  onClick: () =>
                                      t.openPost(d.owner || "me", d.t.id),
                                  children: [
                                      e.jsx(ds, {
                                          size: 26,
                                          weight: "fill",
                                          className: "like",
                                      }),
                                      e.jsxs("div", {
                                          children: [
                                              e.jsx(fe, {
                                                  src: m.avatar,
                                                  name: m.name,
                                                  size: 32,
                                              }),
                                              e.jsxs("p", {
                                                  children: [
                                                      e.jsx("b", {
                                                          children: m.name,
                                                      }),
                                                      " liked your post",
                                                  ],
                                              }),
                                              e.jsx("span", {
                                                  children: d.t.text,
                                              }),
                                          ],
                                      }),
                                  ],
                              },
                              w,
                          );
                      }
                      const v = d.r,
                          x = Ea(n, a, v),
                          y = Be(a, d.owner)
                              ? n(d.owner).handle
                              : v.replyToName || i.handle;
                      return e.jsxs(
                          "div",
                          {
                              className: "xa-notif reply",
                              onClick: () =>
                                  t.openPost(d.owner || "me", d.t.id),
                              children: [
                                  e.jsx(fe, { src: x.avatar, name: x.name }),
                                  e.jsxs("div", {
                                      children: [
                                          e.jsxs("div", {
                                              className: "xa-tweet-head",
                                              children: [
                                                  e.jsx("b", {
                                                      children: x.name,
                                                  }),
                                                  e.jsx(Pe, { on: x.verified }),
                                                  e.jsxs("span", {
                                                      children: [
                                                          "@",
                                                          x.handle || "user",
                                                          " · ",
                                                          ls(v.createdAt),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("span", {
                                              className: "xa-reply-to",
                                              children: [
                                                  "Replying to ",
                                                  e.jsxs("em", {
                                                      children: ["@", y],
                                                  }),
                                              ],
                                          }),
                                          e.jsx("p", {
                                              className: "xa-text",
                                              children: v.text,
                                          }),
                                      ],
                                  }),
                              ],
                          },
                          w,
                      );
                  })
                : e.jsxs("div", {
                      className: "xa-empty",
                      children: [
                          e.jsx("b", { children: "还没有通知" }),
                          e.jsx("span", {
                              children: "发一条推，或者去回复谁一句。",
                          }),
                      ],
                  }),
        ],
    });
}
function Qt() {
    const { state: s } = me(),
        a = ke(),
        t = ye(),
        n = t(Xe(ce(s))),
        i = (s.characters || [])
            .filter((l) => ts(l))
            .map((l) => {
                var r, c;
                const o =
                    ((c = (r = s.dm) == null ? void 0 : r.x) == null
                        ? void 0
                        : c[l.id]) || [];
                return { c: l, last: o[o.length - 1] || null };
            })
            .sort((l, o) => {
                var r, c;
                return (
                    (((r = o.last) == null ? void 0 : r.createdAt) || 0) -
                    (((c = l.last) == null ? void 0 : c.createdAt) || 0)
                );
            });
    return e.jsxs("div", {
        className: "xa-page",
        children: [
            e.jsx("header", {
                className: "xa-top",
                children: e.jsxs("div", {
                    className: "xa-top-row",
                    children: [
                        e.jsx(fe, {
                            src: n.avatar,
                            name: n.name,
                            size: 32,
                            onClick: a.drawer,
                        }),
                        e.jsx("b", { className: "xa-title", children: "Chat" }),
                        e.jsx("span", { className: "xa-icon" }),
                    ],
                }),
            }),
            i.length
                ? i.map(({ c: l, last: o }) => {
                      const r = t(l.id);
                      return e.jsxs(
                          "div",
                          {
                              className: "xa-person dm",
                              onClick: () => a.openDm(l.id),
                              children: [
                                  e.jsx(fe, {
                                      src: r.avatar,
                                      name: r.name,
                                      size: 52,
                                  }),
                                  e.jsxs("div", {
                                      children: [
                                          e.jsxs("p", {
                                              className: "xa-dm-head",
                                              children: [
                                                  e.jsx("b", {
                                                      children: r.name,
                                                  }),
                                                  e.jsx(Pe, { on: r.verified }),
                                                  r.handle
                                                      ? e.jsxs("span", {
                                                            children: [
                                                                "@",
                                                                r.handle,
                                                            ],
                                                        })
                                                      : null,
                                                  o
                                                      ? e.jsxs("em", {
                                                            children: [
                                                                "· ",
                                                                ls(o.createdAt),
                                                            ],
                                                        })
                                                      : null,
                                              ],
                                          }),
                                          e.jsx("span", {
                                              className: o ? "" : "none",
                                              children: o
                                                  ? `${o.role === "user" ? "You: " : ""}${String(o.content || "").slice(0, 60)}`
                                                  : "Start a conversation",
                                          }),
                                      ],
                                  }),
                              ],
                          },
                          l.id,
                      );
                  })
                : e.jsxs("div", {
                      className: "xa-empty",
                      children: [
                          e.jsx("b", { children: "Welcome to your inbox!" }),
                          e.jsx("span", {
                              children: "加了好友的角色会出现在这里。",
                          }),
                      ],
                  }),
        ],
    });
}
function Zt({ charId: s, onOpenChat: a }) {
    var o;
    const { state: t } = me(),
        n = ke(),
        i = ye()(s),
        l = ((o = se(ce(t), s)) == null ? void 0 : o.joined) || null;
    return e.jsx(Ot, {
        charId: s,
        who: i,
        joined: l,
        onClose: n.pop,
        onProfile: n.openProfile,
        onOpenChat: a,
    });
}
const Ms = (s) => `x:react:${s}`;
async function fl(
    s,
    a,
    t,
    { signal: n, charIds: i = null, passersby: l = !1 } = {},
) {
    var c;
    const o = ce(s.state),
        r = (((c = se(o, a)) == null ? void 0 : c.tweets) || []).find(
            (d) => d.id === t,
        );
    return r
        ? Ws(s.state, s.patch, {
              owner: a,
              t: r,
              exclude: r.mentions || [],
              signal: n,
              charIds: i,
              passersby: l,
          })
        : null;
}
async function Ws(
    s,
    a,
    {
        owner: t,
        t: n,
        exclude: i = [],
        signal: l,
        charIds: o = null,
        passersby: r = !0,
    },
) {
    var ee, R, V;
    const c = qe(s);
    if (!(c != null && c.baseUrl))
        throw new Error("先在 API 设置里配好 Insta 或聊天通道");
    const d = ce(s),
        w = Ae(d),
        v = ((w == null ? void 0 : w.cast) || [])
            .map((p) => p.charId)
            .filter(Boolean),
        x = v.length ? v : null;
    let y = (s.characters || [])
        .filter(
            (p) =>
                (x ? x.includes(p.id) : ts(p)) &&
                !i.includes(p.id) &&
                (!o || o.includes(p.id)),
        )
        .slice(0, 6);
    if (!o) {
        const { nowGroup: p, later: I } = fn(y, `x:${n.id}`);
        (zs(
            a,
            I.map((P) => ({
                id: Ie("sp_"),
                kind: "notice",
                platform: "x",
                ownerId: t,
                postId: n.id,
                charIds: P.chars.map((k) => k.id),
                due: P.at,
            })),
        ),
            (y = p));
    }
    if (!y.length && !r) return { replies: 0, likes: 0 };
    const m = jn(y.length),
        N =
            t === "me"
                ? d.me.name || ks(s.me) || "我"
                : ((ee = se(d, t)) == null ? void 0 : ee.name) || "她",
        L = (n.replies || []).map((p) => ({
            id: p.id,
            author: p.author === "me" ? "me" : p.author,
            charId: p.charId,
            name: p.name || p.handle || "路人",
            text: p.text,
            replyToId: p.replyToId,
        })),
        h = L.map((p) => p.id).filter(Boolean),
        f = y.map((p) => {
            var P, k;
            const I = Ke(s, p);
            return {
                id: p.id,
                ...I,
                persona: String(I.persona || "").slice(0, m.persona),
                relation: String(I.relation || "").slice(0, m.relation),
                ...(Array.isArray(I.recentChat)
                    ? {
                          recentChat: I.recentChat.slice(
                              -Math.max(2, Math.round(m.memory / 3)),
                          ),
                      }
                    : null),
                now: bn(p),
                done: gn(
                    p.id,
                    L,
                    (P = n.noticeLog) == null ? void 0 : P[p.id],
                    { meName: N },
                ),
                altList: (((k = d.alts) == null ? void 0 : k[p.id]) || [])
                    .map((B) => {
                        var le;
                        return `alt:${B.id} @${((le = se(d, `alt:${B.id}`)) == null ? void 0 : le.handle) || B.handle || ""}`;
                    })
                    .join("；"),
            };
        }),
        C = (p) => {
            var I;
            return (
                ((I = se(d, p)) == null ? void 0 : I.name) ||
                xe((s.characters || []).find((P) => P.id === p))
            );
        },
        b = (n.replies || []).map(
            (p) =>
                `${p.author === "char" ? C(p.charId) : p.author === "me" ? "她" : p.name || p.handle || "路人"}：${p.text}`,
        ),
        g = Hs(d, t),
        j =
            t === "me"
                ? d.me.name || ks(s.me) || "我"
                : ((R = se(d, t)) == null ? void 0 : R.name) || "",
        X = (p) => {
            var I;
            return ka({
                mode: "mine",
                tweet: n,
                chars: p,
                meName: j,
                meFollowers:
                    ((I = se(d, t)) == null ? void 0 : I.followers) || 0,
                as: g,
                seen: b,
                ...Ua(d, t),
                notice: !0,
                passersby: r,
                commentSection: Na(L, { meName: j }),
            });
        },
        ie = {
            fallback: (V = s.api) == null ? void 0 : V.chat,
            max_tokens: 2400,
            temperature: 0.9,
            signal: l,
        },
        W = await Oa(
            c,
            (p) => X(p ? f.map((I) => ({ ...Te(I, p), id: I.id })) : f),
            ie,
        ),
        Y = fa(Ye(W == null ? void 0 : W.content), {
            now: Date.now(),
            charIds: f.map((p) => p.id),
            charName: C,
            accounts: ss(s, { preset: w, nameOf: xe }),
        }),
        A = Ps(d),
        z = {},
        q = Y.charReplies.map(({ _as: p, _newAlt: I, ...P }) => {
            var Q;
            const k = [
                ...(((Q = d.alts) == null ? void 0 : Q[P.charId]) || []),
                ...(z[P.charId] || []),
            ];
            let B =
                p != null && p.startsWith("alt:")
                    ? k.find((G) => `alt:${G.id}` === p)
                    : null;
            if (p === "new" && I && k.length < 2) {
                let G = I.handle,
                    oe = 2;
                for (; A.has(G.toLowerCase());)
                    G = `${I.handle.slice(0, 13)}${oe++}`;
                (A.add(G.toLowerCase()),
                    (B = ja({
                        handle: G,
                        name: I.name,
                        followers: 10 + Math.floor(Math.random() * 180),
                        following: 30 + Math.floor(Math.random() * 300),
                        fromReact: !0,
                        linked: !1,
                    })),
                    (z[P.charId] = [...(z[P.charId] || []), B]));
            }
            const le = vn({ replyTo: P._replyTo }, h),
                { _replyTo: F, ...u } = P,
                T = le ? { ...u, replyToId: le } : u;
            if (!B) return T;
            const H = se(d, `alt:${B.id}`) || B;
            return {
                ...T,
                acct: `alt:${B.id}`,
                name: H.name || H.handle,
                handle: H.handle || "",
            };
        });
    {
        const p = Nn(Y.charActs, {
                allowedCharIds: f.map((P) => P.id),
                commentIds: h,
            }),
            I = `X · 她发的推：${String(n.text || "").slice(0, 60) || "（图片）"}`;
        (zs(
            a,
            Object.values(p).flatMap((P) =>
                kn(
                    P,
                    {
                        platform: "x",
                        ownerId: t,
                        postId: n.id,
                        label: I,
                        comments: L,
                    },
                    { uid: () => Ie("sp_") },
                ),
            ),
        ),
            zs(
                a,
                f
                    .filter((P) => !p[P.id])
                    .map((P) => ({
                        id: Ie("sp_"),
                        kind: "seen",
                        platform: "x",
                        ownerId: t,
                        postId: n.id,
                        charId: P.id,
                        due: Date.now(),
                    })),
            ),
            o &&
                q.forEach((P) =>
                    wn({
                        app: "x",
                        charId: P.charId,
                        text: P.replyToId ? "回复了回复区" : "回复了你的推",
                        postId: n.id,
                    }),
                ));
    }
    Object.keys(z).length &&
        ae(a, (p) => ({
            ...p,
            alts: Object.fromEntries(
                [
                    ...new Set([
                        ...Object.keys(p.alts || {}),
                        ...Object.keys(z),
                    ]),
                ].map((I) => [
                    I,
                    [...((p.alts || {})[I] || []), ...(z[I] || [])],
                ]),
            ),
        }));
    const _ = el(q, Y.replies);
    ae(a, (p) =>
        De(p, t, (I) =>
            I.id !== n.id
                ? I
                : {
                      ...I,
                      likes: Math.max(
                          I.likes || 0,
                          (I.likes || 0) +
                              Y.likedBy.filter(
                                  (P) => !(I.likedBy || []).includes(P),
                              ).length,
                          Y.likes + Y.likedBy.length,
                      ),
                      views: Math.max(I.views || 0, Y.views, (Y.likes + 1) * 9),
                      likedBy: [
                          ...new Set([...(I.likedBy || []), ...Y.likedBy]),
                      ],
                  },
        ),
    );
    for (let p = 0; p < _.length; p++) {
        p &&
            !(l != null && l.aborted) &&
            (await Ga(700 + Math.random() * 1500, l));
        const I = Date.now(),
            P = l != null && l.aborted ? _.slice(p) : [_[p]];
        if (
            (ae(a, (k) =>
                De(k, t, (B) =>
                    B.id !== n.id
                        ? B
                        : {
                              ...B,
                              replies: [
                                  ...(B.replies || []),
                                  ...P.map((le, F) => ({
                                      ...le,
                                      createdAt: I + F,
                                  })),
                              ],
                              replyCount: Math.max(
                                  _e(B) + P.length,
                                  (B.replies || []).length + P.length,
                              ),
                          },
                ),
            ),
            P.length > 1)
        )
            break;
    }
    return { replies: _.length, likes: Y.likedBy.length };
}
const Ga = (s, a) =>
    new Promise((t) => {
        var i;
        const n = setTimeout(t, s);
        (i = a == null ? void 0 : a.addEventListener) == null ||
            i.call(
                a,
                "abort",
                () => {
                    (clearTimeout(n), t());
                },
                { once: !0 },
            );
    });
function el(s, a) {
    const t = [];
    for (let n = 0; n < Math.max(s.length, a.length); n++)
        (n < s.length && t.push(s[n]), n < a.length && t.push(a[n]));
    return t;
}
function Va() {
    const { state: s, patch: a } = me(),
        t = $e();
    return $.useCallback(
        (n, i) => {
            const l = Ms(i.id);
            if (ba(l)) {
                yn(l);
                return;
            }
            ga(
                l,
                (o) =>
                    Ws(s, a, {
                        owner: n,
                        t: i,
                        exclude: i.mentions || [],
                        signal: o,
                    }),
                { label: "X 反响" },
            ).then((o) => {
                o != null && o.error
                    ? t(
                          `互动没生成出来：${o.error.message || o.error}`,
                          "error",
                      )
                    : o != null &&
                      o.value &&
                      t(
                          o.value.replies || o.value.likes
                              ? `新增 ${o.value.replies} 条回复${o.value.likes ? `、${o.value.likes} 个角色点赞` : ""}`
                              : "这一轮没人回复",
                      );
            });
        },
        [s, a, t],
    );
}
function sl({ onClose: s, quote: a = null }) {
    var le;
    const { state: t, patch: n } = me(),
        i = $e(),
        [l, o] = $.useState(""),
        [r, c] = $.useState(null),
        [d, w] = $.useState(!1),
        [v, x] = $.useState(""),
        [y, m] = $.useState(null),
        [N, L] = $.useState(!1),
        [h, f] = $.useState(""),
        C = ye(),
        b = ce(t),
        g = Xe(b),
        j = C(g),
        [X, ie] = $.useState(!1),
        [W, Y] = $.useState(null),
        A = (((le = Ae(b)) == null ? void 0 : le.npcs) || []).filter(
            (F) => F.handle || F.name,
        ),
        z = W ? A.find((F) => F.id === W) : null,
        q = $.useRef(null),
        _ = $.useRef(null),
        ee = _s(),
        R = Ia({
            value: l,
            setValue: o,
            candidates: ee,
            inputRef: q,
            skin: "x",
            emptyHint: "还没有开了 X 号的角色 —— 去 TA 的主页生成一下资料",
        }),
        V = It("x"),
        p = async (F) => {
            var H;
            const u = (H = F.target.files) == null ? void 0 : H[0];
            if (((F.target.value = ""), !u)) return;
            const T = await wa(u, { note: "X 帖子" });
            T && c(T);
        },
        I = !!(l.trim() || r || v.trim()),
        P = a ? qs(b, a.owner).find((F) => F.id === a.id) : null,
        k = () => {
            const F = l.trim(),
                u = d ? v.trim().slice(0, 300) : "";
            if (!F && !r && !u) return null;
            const T = {
                id: Ie("xt_"),
                createdAt: Date.now(),
                text: F.slice(0, 560),
                likes: 0,
                rts: 0,
                quotes: 0,
                bookmarks: 0,
                views: 0,
                replies: [],
                ...(r
                    ? { photoRef: r, photoByMe: !0 }
                    : !r && u && y != null && y.ref
                      ? {
                            photoRef: y.ref,
                            ...(y.brief ? { photoBrief: y.brief } : null),
                        }
                      : {}),
                ...(u ? { photoDesc: u } : {}),
                ...(N && h.trim() ? { place: h.trim().slice(0, 40) } : {}),
                ...(P
                    ? {
                          quoteRef: { owner: a.owner, id: a.id },
                          quote: _a(C(a.owner, P), P),
                      }
                    : {}),
            };
            P &&
                ae(n, (G) =>
                    De(G, a.owner, (oe) =>
                        oe.id !== a.id
                            ? oe
                            : { ...oe, quotes: (oe.quotes || 0) + 1 },
                    ),
                );
            const H = La(b, Ta(F, ee));
            if (
                (H.length && (T.mentions = H),
                b.activePreset && Ae(b) && (T.pre = b.activePreset),
                z)
            )
                return (
                    (T.npc = {
                        pid: z.id,
                        name: z.name || z.handle,
                        handle: z.handle || "",
                        verified: !!z.verified,
                    }),
                    (T.accountId = t.activeAccountId),
                    delete T.mentions,
                    ae(n, (G) => ({ ...G, feed: [T, ...(G.feed || [])] })),
                    s(),
                    u &&
                        !r &&
                        !T.photoRef &&
                        as(t, n, [{ owner: "npc", t: T }]),
                    null
                );
            const Q = Hs(b, g);
            return (
                ae(n, (G) =>
                    $s(G, g, (oe) => ({
                        ...oe,
                        tweets: [T, ...(oe.tweets || [])],
                    })),
                ),
                s(),
                u && !r && !T.photoRef && as(t, n, [{ owner: g, t: T }]),
                H.length &&
                    V({
                        ids: H,
                        where: "post",
                        userText: [
                            Q && `（用账号 @${Q.handle} 发的）`,
                            F,
                            u && `（配图：${u}）`,
                        ].filter(Boolean).join(`
`),
                        target: { owner: "her" },
                        nameOf: (G) => C(G).name,
                        onReply: (G, oe) =>
                            ae(n, (ue) =>
                                De(ue, g, (E) =>
                                    E.id !== T.id
                                        ? E
                                        : {
                                              ...E,
                                              replies: [
                                                  ...(E.replies || []),
                                                  {
                                                      id: Ie("xr_"),
                                                      author: "char",
                                                      charId: G,
                                                      name: C(G).name,
                                                      handle: "",
                                                      text: oe,
                                                      likes: 0,
                                                      createdAt: Date.now(),
                                                  },
                                              ],
                                              replyCount: _e(E) + 1,
                                          },
                                ),
                            ),
                        onLike: (G) =>
                            ae(n, (oe) =>
                                De(oe, g, (ue) =>
                                    ue.id !== T.id
                                        ? ue
                                        : {
                                              ...ue,
                                              likedBy: [
                                                  ...new Set([
                                                      ...(ue.likedBy || []),
                                                      G,
                                                  ]),
                                              ],
                                              likes: (ue.likes || 0) + 1,
                                          },
                                ),
                            ),
                    }),
                T
            );
        },
        B = () => {
            const F = k();
            F &&
                ga(
                    Ms(F.id),
                    (u) =>
                        Ws(t, n, {
                            owner: g,
                            t: F,
                            exclude: F.mentions || [],
                            signal: u,
                        }),
                    { label: "X 反响" },
                ).then((u) => {
                    u != null &&
                        u.error &&
                        i(
                            `反响没生成出来：${u.error.message || u.error}`,
                            "error",
                        );
                });
        };
    return e.jsxs("div", {
        className: "xa-compose",
        children: [
            e.jsxs("header", {
                children: [
                    e.jsx("button", { onClick: s, children: "Cancel" }),
                    e.jsx("button", {
                        className: "post",
                        disabled: !I,
                        onClick: B,
                        children: "Post",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "xa-compose-body",
                children: [
                    z
                        ? e.jsx(fe, {
                              src: z.avatar || null,
                              name: z.name || z.handle,
                              onClick: () => ie(!0),
                          })
                        : e.jsx(fe, {
                              src: j.avatar,
                              name: j.name,
                              onClick: () => ie(!0),
                          }),
                    e.jsxs("div", {
                        className: "xa-compose-col",
                        children: [
                            e.jsx("textarea", {
                                ref: q,
                                autoFocus: !0,
                                value: l,
                                maxLength: 560,
                                ...R.bind,
                                onKeyDown: R.keyDown(),
                                placeholder: a
                                    ? "Add a comment"
                                    : "What's happening?",
                            }),
                            R.panel &&
                                e.jsx("div", {
                                    className: "xa-mention-down",
                                    children: R.panel,
                                }),
                            r &&
                                e.jsxs("div", {
                                    className: "xa-compose-photo",
                                    children: [
                                        e.jsx(We, { src: r, alt: "" }),
                                        e.jsx("button", {
                                            onClick: () => c(null),
                                            "aria-label": "移除图片",
                                            children: e.jsx(Ue, {
                                                size: 14,
                                                weight: "bold",
                                            }),
                                        }),
                                    ],
                                }),
                            d &&
                                e.jsxs("div", {
                                    className: "xa-compose-att",
                                    children: [
                                        e.jsxs("span", {
                                            children: [
                                                e.jsx(ea, {
                                                    size: 14,
                                                    weight: "bold",
                                                }),
                                                r
                                                    ? "图片描述（给角色看的，可选）"
                                                    : "文字图：写这张图拍了什么",
                                            ],
                                        }),
                                        e.jsx("textarea", {
                                            rows: 3,
                                            value: v,
                                            maxLength: 300,
                                            onChange: (F) => x(F.target.value),
                                            placeholder: r
                                                ? "例如：窗边的一杯冰美式"
                                                : "例如：窗边的一杯冰美式，下午的光斜着照进来",
                                        }),
                                        e.jsx("button", {
                                            onClick: () => {
                                                (w(!1), x(""), m(null));
                                            },
                                            "aria-label": "移除文字图",
                                            children: e.jsx(Ue, {
                                                size: 14,
                                                weight: "bold",
                                            }),
                                        }),
                                        !r &&
                                            e.jsx(Cn, {
                                                desc: v,
                                                context: { text: l },
                                                onChange: m,
                                            }),
                                    ],
                                }),
                            P &&
                                e.jsx(Ha, {
                                    t: {
                                        quoteRef: { owner: a.owner, id: a.id },
                                    },
                                    compose: !0,
                                }),
                            N &&
                                e.jsxs("div", {
                                    className: "xa-compose-att place",
                                    children: [
                                        e.jsx(ps, { size: 15, weight: "fill" }),
                                        e.jsx("input", {
                                            value: h,
                                            maxLength: 40,
                                            onChange: (F) => f(F.target.value),
                                            placeholder:
                                                "位置 / IP 属地，例如 上海",
                                            autoFocus: !0,
                                        }),
                                        e.jsx("button", {
                                            onClick: () => {
                                                (L(!1), f(""));
                                            },
                                            "aria-label": "移除位置",
                                            children: e.jsx(Ue, {
                                                size: 14,
                                                weight: "bold",
                                            }),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            e.jsx("input", {
                ref: _,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: p,
            }),
            X &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("div", {
                            className: "xa-acs-bg",
                            onClick: () => ie(!1),
                        }),
                        e.jsxs("div", {
                            className: "xa-acs",
                            role: "dialog",
                            "aria-label": "选择发帖账号",
                            children: [
                                e.jsx("div", { className: "xa-acs-grab" }),
                                e.jsx("h4", { children: "选择发帖账号" }),
                                bs(b).map((F) => {
                                    const u = C(F.ref),
                                        T = !z && F.ref === g;
                                    return e.jsxs(
                                        "button",
                                        {
                                            className: "xa-acs-row",
                                            onClick: () => {
                                                (Y(null),
                                                    ae(n, (H) => ({
                                                        ...H,
                                                        activeMe: F.ref,
                                                    })),
                                                    ie(!1));
                                            },
                                            children: [
                                                e.jsx(fe, {
                                                    src: u.avatar,
                                                    name: u.name,
                                                    size: 40,
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        e.jsx("b", {
                                                            children: u.name,
                                                        }),
                                                        e.jsxs("small", {
                                                            children: [
                                                                "@",
                                                                u.handle,
                                                                F.main
                                                                    ? ""
                                                                    : " · 小号",
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                T
                                                    ? e.jsx(Fe, {
                                                          size: 18,
                                                          weight: "bold",
                                                          className: "xs-on",
                                                      })
                                                    : null,
                                            ],
                                        },
                                        F.ref,
                                    );
                                }),
                                A.length > 0 &&
                                    e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("div", {
                                                className: "xa-acs-cap",
                                                children:
                                                    "论坛 NPC · 不是你本人",
                                            }),
                                            A.map((F) =>
                                                e.jsxs(
                                                    "button",
                                                    {
                                                        className: "xa-acs-row",
                                                        onClick: () => {
                                                            (Y(F.id), ie(!1));
                                                        },
                                                        children: [
                                                            e.jsx(fe, {
                                                                src:
                                                                    F.avatar ||
                                                                    null,
                                                                name:
                                                                    F.name ||
                                                                    F.handle,
                                                                size: 40,
                                                            }),
                                                            e.jsxs("span", {
                                                                children: [
                                                                    e.jsx("b", {
                                                                        children:
                                                                            F.name ||
                                                                            F.handle,
                                                                    }),
                                                                    e.jsxs(
                                                                        "small",
                                                                        {
                                                                            children:
                                                                                [
                                                                                    "@",
                                                                                    F.handle ||
                                                                                        "",
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            W === F.id
                                                                ? e.jsx(Fe, {
                                                                      size: 18,
                                                                      weight: "bold",
                                                                      className:
                                                                          "xs-on",
                                                                  })
                                                                : null,
                                                        ],
                                                    },
                                                    F.id,
                                                ),
                                            ),
                                        ],
                                    }),
                            ],
                        }),
                    ],
                }),
            z
                ? e.jsxs("div", {
                      className: "xa-compose-as",
                      children: [
                          "以论坛 NPC @",
                          z.handle,
                          " 发布 · 该账号不是你本人",
                      ],
                  })
                : g !== "me" &&
                  e.jsxs("div", {
                      className: "xa-compose-as",
                      children: ["以 @", j.handle, " 发布 · 小号"],
                  }),
            e.jsxs("footer", {
                children: [
                    e.jsxs("div", {
                        className: "xa-compose-tools",
                        children: [
                            e.jsx("button", {
                                onClick: () => {
                                    var F;
                                    return (F = _.current) == null
                                        ? void 0
                                        : F.click();
                                },
                                "aria-label": "添加图片",
                                children: e.jsx(vt, { size: 22 }),
                            }),
                            e.jsx("button", {
                                className: d ? "on" : "",
                                onClick: () => w(!0),
                                "aria-label": "文字图",
                                children: e.jsx(ea, { size: 22 }),
                            }),
                            e.jsx("button", {
                                className: N ? "on" : "",
                                onClick: () => L(!0),
                                "aria-label": "添加位置",
                                children: e.jsx(ps, { size: 22 }),
                            }),
                            e.jsx("button", {
                                className: R.open ? "on" : "",
                                onClick: R.trigger,
                                "aria-label": "提到别人",
                                children: e.jsx(Pa, { size: 22 }),
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        className: l.length > 280 ? "over" : "",
                        children: [l.length, "/280"],
                    }),
                ],
            }),
        ],
    });
}
function Qa(s) {
    return s.me.followingCount != null
        ? s.me.followingCount
        : (s.me.following || []).length;
}
function Ns(s, a, t) {
    ae(s, (n) => xs(n, a, t));
}
const al = (s) => {
        const a = new Date(s);
        return `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}`;
    },
    Os = (s) => {
        const a = String(s ?? "").replace(/[,，\s]/g, "");
        if (a === "") return null;
        const t = Math.max(0, Math.round(Number(a)));
        return Number.isFinite(t) ? t : null;
    };
function be({
    label: s,
    value: a,
    onChange: t,
    max: n,
    multiline: i = !1,
    type: l = "text",
    inputMode: o,
    placeholder: r = "",
}) {
    const [c, d] = $.useState(!1),
        w = i ? "textarea" : "input";
    return e.jsxs("label", {
        className: `xe-field ${c ? "on" : ""}`,
        children: [
            e.jsxs("span", {
                className: "xe-field-top",
                children: [
                    e.jsx("span", { className: "xe-field-label", children: s }),
                    n && c
                        ? e.jsxs("span", {
                              className: "xe-field-count",
                              children: [String(a || "").length, " / ", n],
                          })
                        : null,
                ],
            }),
            l === "month"
                ? e.jsxs("span", {
                      className: `xe-month${a ? "" : " empty"}`,
                      children: [
                          a
                              ? a.replace(
                                    /^(\d{4})-(\d{2})$/,
                                    (v, x, y) => `${x} 年 ${Number(y)} 月`,
                                )
                              : r || "未设置",
                          e.jsx("input", {
                              type: "month",
                              value: a,
                              onFocus: () => d(!0),
                              onBlur: () => d(!1),
                              onChange: (v) => t(v.target.value),
                          }),
                      ],
                  })
                : e.jsx(w, {
                      className: "xe-field-input",
                      type: i ? void 0 : l,
                      inputMode: o,
                      value: a,
                      maxLength: n,
                      placeholder: r,
                      rows: i ? 2 : void 0,
                      onFocus: () => d(!0),
                      onBlur: () => d(!1),
                      onChange: (v) => t(v.target.value),
                  }),
        ],
    });
}
function nl({ owner: s, onClose: a }) {
    var P;
    const { state: t, patch: n } = me(),
        i = ce(t),
        l = String(s || "").startsWith("new:") ? String(s).slice(4) : null,
        o = l ? null : s,
        r = !!s,
        c = l ? l === "me" : Be(i, o),
        d = l ? (l === "me" ? null : l) : Qe(i, o),
        w = !!l || Ne(o),
        v = d ? (t.characters || []).find((k) => k.id === d) : null,
        x = !r || l ? {} : se(i, o) || {},
        [y, m] = $.useState(null),
        [N, L] = $.useState(!1),
        h = $.useRef(null),
        f = $.useRef(null),
        [C, b] = $.useState({});
    if (
        ($.useEffect(() => {
            (m(null), b({}));
        }, [s]),
        !r)
    )
        return null;
    const j =
            y ||
            (() => ({
                name: x.name || (w ? "" : c ? ks(t.me) : xe(v)) || "",
                handle: x.handle || "",
                bio: x.bio || "",
                category: x.category || "",
                location: x.location || "",
                website: x.website || "",
                joined: x.joined ? al(x.joined) : "",
                followers: x.followers != null ? String(x.followers) : "",
                followingCount:
                    x.followingCount != null ? String(x.followingCount) : "",
                verified: !!x.verified,
                direction: x.direction || "",
                persona: x.persona || "",
                isUser: x.isUser !== !1,
                knownBy: x.knownBy || [],
            }))(),
        X = (k, B) => m({ ...j, [k]: B }),
        ie =
            C.avatar ||
            (o === "me"
                ? x.avatar || ((P = t.me) == null ? void 0 : P.avatar) || null
                : w
                  ? x.avatar || null
                  : x.avatar || (v == null ? void 0 : v.avatar) || null),
        W = C.banner || x.banner || null,
        Y =
            [...String(j.name || "")].reduce((k, B) => k + B.charCodeAt(0), 0) %
            360,
        A = async (k, B) => {
            var u, T, H;
            const le = (u = k.target.files) == null ? void 0 : u[0];
            if (((k.target.value = ""), !le)) return;
            const F = await Hn(
                le,
                B === "avatar"
                    ? { aspect: 1, shape: "circle", title: "头像" }
                    : {
                          aspect: _n(
                              (H = (T = k.target).closest) == null
                                  ? void 0
                                  : H.call(T, '[class*="banner"]'),
                              3,
                          ),
                          shape: "square",
                      },
                { note: `x-${B}` },
            );
            F &&
                (l
                    ? b((Q) => ({ ...Q, [B]: F }))
                    : Ns(n, o, (Q) => ({ ...Q, [B]: F })));
        },
        z = (k) => {
            l
                ? b((B) => ({ ...B, banner: k }))
                : Ns(n, o, (B) => ({ ...B, banner: k }));
        },
        q = () => {
            (m(null), b({}), a());
        },
        _ = j.handle.replace(/[^A-Za-z0-9_]/g, "").slice(0, 15),
        ee =
            _ &&
            Ps(i).has(_.toLowerCase()) &&
            _.toLowerCase() !== String(x.handle || "").toLowerCase(),
        R = () => {
            if (ee) {
                window.alert(`@${_} 已经被别的号用了`);
                return;
            }
            const [k, B] = String(j.joined || "")
                    .split("-")
                    .map(Number),
                le =
                    k && B
                        ? new Date(k, B - 1, 1).getTime()
                        : x.joined || (o === "me" ? null : Date.now()),
                F = (u) => ({
                    ...u,
                    name: j.name.trim() || null,
                    handle: _ || (o === "me" ? null : u.handle || null),
                    bio: j.bio.slice(0, 160),
                    ...(j.bio.slice(0, 160) !== (x.bio || "")
                        ? { bioTr: "" }
                        : null),
                    category: j.category.trim().slice(0, 30),
                    location: j.location.slice(0, 30),
                    website: j.website
                        .trim()
                        .replace(/^https?:\/\//, "")
                        .slice(0, 60),
                    joined: le,
                    followers: Os(j.followers),
                    followingCount: Os(j.followingCount),
                    verified: !!j.verified,
                    direction: j.direction.trim().slice(0, 400),
                    ...(c && w
                        ? {
                              isUser: !!j.isUser,
                              knownBy: j.isUser ? j.knownBy : [],
                              persona: j.persona.trim().slice(0, 800),
                          }
                        : null),
                    ...(_ ? { draft: !1 } : null),
                });
            if (l) {
                const u = F(ja({ ...C }));
                ae(n, (T) => ({
                    ...T,
                    alts: { ...T.alts, [l]: [...(T.alts[l] || []), u] },
                }));
            } else Ns(n, o, F);
            q();
        },
        V = () => {
            !Ne(o) ||
                !window.confirm(
                    `删除 @${x.handle || x.name || "这个号"}？它发过的推一起删掉。`,
                ) ||
                (ae(n, (k) => {
                    const B = rs(k, o);
                    return {
                        ...k,
                        alts: {
                            ...k.alts,
                            [B]: (k.alts[B] || []).filter(
                                (le) => `alt:${le.id}` !== o,
                            ),
                        },
                        activeMe: k.activeMe === o ? "me" : k.activeMe,
                    };
                }),
                q());
        },
        p = t.characters || [],
        I = l ? (d ? `给 ${xe(v)} 开新号` : "创建新账号") : "Edit profile";
    return e.jsxs("div", {
        className: "xe",
        role: "dialog",
        "aria-label": "Edit profile",
        children: [
            e.jsxs("header", {
                className: "xe-top",
                children: [
                    e.jsx("button", {
                        className: "xe-cancel",
                        onClick: q,
                        children: "Cancel",
                    }),
                    e.jsx("b", { className: "xe-title", children: I }),
                    e.jsx("button", {
                        className: "xe-save",
                        onClick: R,
                        children: "Save",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "xe-body",
                children: [
                    e.jsxs("button", {
                        type: "button",
                        className: "btn-plain xe-banner",
                        style: W
                            ? void 0
                            : {
                                  background: `linear-gradient(135deg, hsl(${Y} 32% 78%), hsl(${(Y + 40) % 360} 28% 62%))`,
                              },
                        onClick: async () => {
                            var B;
                            const k = await $n({ current: W });
                            k === "file"
                                ? (B = f.current) == null || B.click()
                                : k != null && k.url && z(k.url);
                        },
                        children: [
                            W ? e.jsx(We, { src: W, alt: "" }) : null,
                            e.jsx("span", {
                                className: "xe-cam",
                                "aria-label": "换横幅",
                                children: e.jsx(sa, { size: 22 }),
                            }),
                        ],
                    }),
                    e.jsx("input", {
                        ref: f,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: (k) => A(k, "banner"),
                    }),
                    e.jsxs("button", {
                        type: "button",
                        className: "btn-plain xe-avatar",
                        onClick: () => L(!0),
                        children: [
                            e.jsx("span", {
                                className: "xe-avatar-img",
                                children: ie
                                    ? e.jsx(We, { src: ie, alt: "" })
                                    : e.jsx("i", {
                                          style: {
                                              background: `hsl(${Y} 30% 78%)`,
                                          },
                                          children: String(j.name || "?")
                                              .slice(0, 1)
                                              .toUpperCase(),
                                      }),
                            }),
                            e.jsx("span", {
                                className: "xe-cam",
                                "aria-label": "换头像",
                                children: e.jsx(sa, { size: 20 }),
                            }),
                        ],
                    }),
                    e.jsx("input", {
                        ref: h,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: (k) => A(k, "avatar"),
                    }),
                    e.jsx(Sn, {
                        open: N,
                        onClose: () => L(!1),
                        title: "X 头像",
                        ownerId: c ? "me" : d,
                        current: ie || "",
                        onPick: (k) => {
                            l
                                ? b((B) => ({ ...B, avatar: k }))
                                : Ns(n, o, (B) => ({ ...B, avatar: k }));
                        },
                        onUpload: () => {
                            var k;
                            return (k = h.current) == null ? void 0 : k.click();
                        },
                    }),
                    e.jsxs("div", {
                        className: "xe-fields",
                        children: [
                            c &&
                                w &&
                                !l &&
                                x.isUser === !1 &&
                                e.jsxs("div", {
                                    className: "xe-seg",
                                    role: "radiogroup",
                                    "aria-label": "这个号是谁",
                                    children: [
                                        e.jsxs("button", {
                                            type: "button",
                                            className: j.isUser ? "on" : "",
                                            onClick: () => X("isUser", !0),
                                            children: [
                                                e.jsx("b", {
                                                    children: "我的小号",
                                                }),
                                                e.jsx("small", {
                                                    children:
                                                        "是我，换了个名字",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("button", {
                                            type: "button",
                                            className: j.isUser ? "" : "on",
                                            onClick: () => X("isUser", !1),
                                            children: [
                                                e.jsx("b", {
                                                    children: "NPC 号",
                                                }),
                                                e.jsx("small", {
                                                    children:
                                                        "我操控，但不是我",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            e.jsx("div", {
                                className: "xe-sec",
                                children: "基本资料",
                            }),
                            e.jsx(be, {
                                label: "名称",
                                value: j.name,
                                max: 50,
                                onChange: (k) => X("name", k),
                            }),
                            e.jsx(be, {
                                label: "用户名",
                                value: j.handle,
                                max: 15,
                                placeholder:
                                    o === "me" ? "" : "填写后即开通此账号",
                                onChange: (k) => X("handle", k),
                            }),
                            ee
                                ? e.jsxs("p", {
                                      className: "xe-note warn",
                                      children: ["@", _, " 已被其他账号使用。"],
                                  })
                                : null,
                            e.jsx(be, {
                                label: "简介",
                                value: j.bio,
                                max: 160,
                                multiline: !0,
                                placeholder: "添加简介",
                                onChange: (k) => X("bio", k),
                            }),
                            e.jsx("div", {
                                className: "xe-sec",
                                children: "主页信息",
                            }),
                            e.jsxs("div", {
                                className: "xe-pair",
                                children: [
                                    e.jsx(be, {
                                        label: "粉丝数",
                                        value: j.followers,
                                        inputMode: "numeric",
                                        placeholder: "留空不显示",
                                        onChange: (k) => X("followers", k),
                                    }),
                                    e.jsx(be, {
                                        label: "关注数",
                                        value: j.followingCount,
                                        inputMode: "numeric",
                                        placeholder:
                                            o === "me"
                                                ? `留空为 ${(i.me.following || []).length}`
                                                : "留空不显示",
                                        onChange: (k) => X("followingCount", k),
                                    }),
                                ],
                            }),
                            e.jsx(be, {
                                label: "职业类别",
                                value: j.category,
                                max: 30,
                                placeholder: "添加职业类别",
                                onChange: (k) => X("category", k),
                            }),
                            e.jsxs("div", {
                                className: "xe-pair",
                                children: [
                                    e.jsx(be, {
                                        label: "所在地",
                                        value: j.location,
                                        max: 30,
                                        placeholder: "添加所在地",
                                        onChange: (k) => X("location", k),
                                    }),
                                    e.jsx(be, {
                                        label: "注册时间",
                                        value: j.joined,
                                        type: "month",
                                        onChange: (k) => X("joined", k),
                                    }),
                                ],
                            }),
                            e.jsx(be, {
                                label: "网站",
                                value: j.website,
                                max: 60,
                                inputMode: "url",
                                placeholder: "添加网站",
                                onChange: (k) => X("website", k),
                            }),
                            e.jsxs("button", {
                                type: "button",
                                className: "xe-switch-row",
                                onClick: () => X("verified", !j.verified),
                                children: [
                                    e.jsxs("span", {
                                        children: [
                                            e.jsx("b", {
                                                children: "认证标记",
                                            }),
                                            e.jsx("small", {
                                                children:
                                                    "名称后显示蓝色认证标记",
                                            }),
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: `xe-switch ${j.verified ? "on" : ""}`,
                                        "aria-checked": j.verified,
                                        role: "switch",
                                        children: e.jsx("i", {}),
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "xe-sec",
                                children: "内容方向",
                            }),
                            e.jsx(be, {
                                label: "这个账号发什么",
                                value: j.direction,
                                max: 400,
                                multiline: !0,
                                placeholder: "留空时按人设判断",
                                onChange: (k) => X("direction", k),
                            }),
                            e.jsx("p", {
                                className: "xe-note",
                                children: "仅供生成参考，不显示在主页上。",
                            }),
                            c &&
                                w &&
                                !j.isUser &&
                                e.jsx(e.Fragment, {
                                    children: e.jsx(be, {
                                        label: "这个号是谁",
                                        value: j.persona,
                                        max: 800,
                                        multiline: !0,
                                        placeholder: "身份、背景与说话方式",
                                        onChange: (k) => X("persona", k),
                                    }),
                                }),
                            c &&
                                w &&
                                j.isUser &&
                                p.length > 0 &&
                                e.jsxs("div", {
                                    className: "xe-known",
                                    children: [
                                        e.jsx("span", {
                                            className: "xe-field-label",
                                            children: "知道这个号是你的人",
                                        }),
                                        e.jsx("div", {
                                            className: "xe-chips",
                                            children: p.map((k) => {
                                                const B = j.knownBy.includes(
                                                    k.id,
                                                );
                                                return e.jsxs(
                                                    "button",
                                                    {
                                                        type: "button",
                                                        className: B
                                                            ? "on"
                                                            : "",
                                                        onClick: () =>
                                                            X(
                                                                "knownBy",
                                                                B
                                                                    ? j.knownBy.filter(
                                                                          (
                                                                              le,
                                                                          ) =>
                                                                              le !==
                                                                              k.id,
                                                                      )
                                                                    : [
                                                                          ...j.knownBy,
                                                                          k.id,
                                                                      ],
                                                            ),
                                                        children: [
                                                            B
                                                                ? e.jsx(Fe, {
                                                                      size: 13,
                                                                      weight: "bold",
                                                                  })
                                                                : null,
                                                            xe(k),
                                                        ],
                                                    },
                                                    k.id,
                                                );
                                            }),
                                        }),
                                        e.jsx("p", {
                                            className: "xe-note",
                                            children:
                                                "未勾选的角色会把它当作陌生账号。",
                                        }),
                                    ],
                                }),
                            Ne(o) &&
                                e.jsx("button", {
                                    type: "button",
                                    className: "xe-danger",
                                    onClick: V,
                                    children: "删除这个号",
                                }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Ee({
    title: s,
    sub: a,
    onClick: t,
    right: n = null,
    avatar: i = null,
}) {
    return e.jsxs("button", {
        className: "xs-row",
        onClick: t,
        children: [
            i,
            e.jsxs("span", {
                className: "xs-row-t",
                children: [
                    e.jsx("b", { children: s }),
                    a ? e.jsx("small", { children: a }) : null,
                ],
            }),
            n || e.jsx(kt, { size: 16, className: "xs-row-go" }),
        ],
    });
}
function tl() {
    const { state: s, patch: a } = me(),
        t = ce(s),
        n = ke();
    $e();
    const i = ye(),
        l = Js(),
        o = Xe(t),
        r = () => {
            const c = Jn({ name: `预设 ${t.presets.length + 1}` });
            (ae(a, (d) => ({ ...d, presets: [...(d.presets || []), c] })),
                n.openPreset(c.id));
        };
    return e.jsxs("div", {
        className: "xa-page xs-page",
        children: [
            e.jsx(Ve, { title: "Settings" }),
            e.jsx("h3", { className: "xs-h", children: "我的账号" }),
            e.jsx("p", {
                className: "xs-foot",
                children: "发帖时点按头像也可切换账号。",
            }),
            e.jsxs("div", {
                className: "xs-group",
                children: [
                    bs(t).map((c) => {
                        const d = i(c.ref);
                        return e.jsx(
                            Ee,
                            {
                                avatar: e.jsx(fe, {
                                    src: d.avatar,
                                    name: d.name,
                                    size: 36,
                                }),
                                title: e.jsxs(e.Fragment, {
                                    children: [
                                        d.name,
                                        c.ref === o
                                            ? e.jsx("em", {
                                                  className: "xa-acct-tag",
                                                  children: "正在用",
                                              })
                                            : null,
                                    ],
                                }),
                                sub: `@${d.handle}${c.main ? " · 主号" : ` · 小号${(c.acct.knownBy || []).length ? ` · ${c.acct.knownBy.length} 人知道是我` : ""}`}`,
                                onClick: () => n.openProfile(c.ref),
                                right:
                                    c.ref === o
                                        ? e.jsx(Fe, {
                                              size: 18,
                                              weight: "bold",
                                              className: "xs-on",
                                          })
                                        : e.jsx("span", {
                                              className: "xs-use",
                                              onClick: (w) => {
                                                  (w.stopPropagation(),
                                                      ae(a, (v) => ({
                                                          ...v,
                                                          activeMe: c.ref,
                                                      })));
                                              },
                                              children: "切换",
                                          }),
                            },
                            c.ref,
                        );
                    }),
                    e.jsx(Ee, {
                        avatar: e.jsx("span", {
                            className: "xs-plus",
                            children: e.jsx(ns, { size: 18 }),
                        }),
                        title: "创建小号",
                        sub: "仍然是你本人，换一个名字",
                        onClick: () => n.editProfile("new:me"),
                    }),
                ],
            }),
            da(t).length > 0 &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("h3", {
                            className: "xs-h4",
                            children: "以前建的 NPC 号",
                        }),
                        e.jsx("p", {
                            className: "xs-foot",
                            children:
                                "不再作为你的账号使用。可在资料中改回小号，或删除。",
                        }),
                        e.jsx("div", {
                            className: "xs-group",
                            children: da(t).map((c) => {
                                const d = i(c.ref);
                                return e.jsx(
                                    Ee,
                                    {
                                        avatar: e.jsx(fe, {
                                            src: d.avatar,
                                            name: d.name,
                                            size: 36,
                                        }),
                                        title: d.name,
                                        sub: `@${d.handle}`,
                                        onClick: () => n.editProfile(c.ref),
                                    },
                                    c.ref,
                                );
                            }),
                        }),
                    ],
                }),
            e.jsx("h3", { className: "xs-h", children: "角色的账号" }),
            e.jsx("p", {
                className: "xs-foot",
                children: "每位角色可以有多个账号。",
            }),
            e.jsxs("div", {
                className: "xs-group",
                children: [
                    (s.characters || []).map((c) => {
                        const d = Ze(t, c.id);
                        return e.jsx(
                            Ee,
                            {
                                avatar: e.jsx(fe, {
                                    src: i(c.id).avatar,
                                    name: i(c.id).name,
                                    size: 36,
                                }),
                                title: xe(c),
                                sub: d.length
                                    ? d
                                          .map(
                                              (w) =>
                                                  `@${w.acct.handle || "（待生成）"}`,
                                          )
                                          .join("  ")
                                    : "还没有 X 账号",
                                onClick: () => n.openProfile(c.id),
                                right: e.jsx("span", {
                                    className: "xs-use",
                                    onClick: (w) => {
                                        (w.stopPropagation(),
                                            n.editProfile(`new:${c.id}`));
                                    },
                                    children: "添加",
                                }),
                            },
                            c.id,
                        );
                    }),
                    !(s.characters || []).length &&
                        e.jsx("div", {
                            className: "xs-empty",
                            children: "还没有角色",
                        }),
                ],
            }),
            e.jsx("h3", { className: "xs-h", children: "论坛预设" }),
            e.jsx("p", {
                className: "xs-foot",
                children:
                    "一份预设即一个世界观，包含背景、首页内容与 NPC 账号。切换后首页仅显示该世界的内容。",
            }),
            e.jsxs("div", {
                className: "xs-group",
                children: [
                    e.jsx(Ee, {
                        title: "默认首页",
                        sub: "不用预设：好友们随手发的日常",
                        onClick: () => l(null),
                        right: t.activePreset
                            ? e.jsx("span", {
                                  className: "xs-use",
                                  children: "使用",
                              })
                            : e.jsx(Fe, {
                                  size: 18,
                                  weight: "bold",
                                  className: "xs-on",
                              }),
                    }),
                    t.presets.map((c) =>
                        e.jsx(
                            Ee,
                            {
                                title: c.name,
                                sub: [
                                    c.world
                                        ? String(c.world).slice(0, 28)
                                        : "还没写背景",
                                    `${(c.npcs || []).length} 个 NPC 号`,
                                ].join(" · "),
                                onClick: () => n.openPreset(c.id),
                                right:
                                    t.activePreset === c.id
                                        ? e.jsx(Fe, {
                                              size: 18,
                                              weight: "bold",
                                              className: "xs-on",
                                          })
                                        : e.jsx("span", {
                                              className: "xs-use",
                                              onClick: (d) => {
                                                  (d.stopPropagation(),
                                                      l(c.id));
                                              },
                                              children: "使用",
                                          }),
                            },
                            c.id,
                        ),
                    ),
                    e.jsx(Ee, {
                        avatar: e.jsx("span", {
                            className: "xs-plus",
                            children: e.jsx(ns, { size: 18 }),
                        }),
                        title: "新建预设",
                        onClick: r,
                    }),
                    e.jsx(Ee, {
                        avatar: e.jsx("span", {
                            className: "xs-plus",
                            children: e.jsx(Ra, { size: 18 }),
                        }),
                        title: "导入 / 导出",
                        sub: "图片（数据藏在图里）或 .json",
                        onClick: n.openPresetIO,
                    }),
                ],
            }),
        ],
    });
}
function ll() {
    const { state: s, patch: a } = me(),
        t = ce(s),
        n = $e();
    return e.jsxs("div", {
        className: "xa-page xs-page xs-io",
        children: [
            e.jsx(Ve, { title: "导入 / 导出论坛预设" }),
            e.jsx(Pn, {
                kind: "xpreset",
                items: t.presets.map((i) => ({
                    ...Qs(i),
                    id: i.id,
                    desc: `${(i.npcs || []).length} 个 NPC 号`,
                })),
                normalize: (i) => {
                    const l = Qs(i);
                    return l ? { ...l, desc: void 0 } : null;
                },
                onImport: (i) =>
                    ae(a, (l) => ({
                        ...l,
                        presets: Kn(l.presets, i, {
                            pool: (s.characters || []).filter((o) => ts(o)),
                            nameOf: xe,
                        }),
                    })),
                toast: (i, l) => n(i, l),
                emptyHint: "还没有预设 —— 先新建一个",
            }),
        ],
    });
}
function il({ id: s }) {
    const { state: a, patch: t } = me(),
        n = ce(a),
        i = ke(),
        l = ye(),
        o = Js(),
        r = n.presets.find((h) => h.id === s);
    if (!r)
        return e.jsxs("div", {
            className: "xa-page",
            children: [
                e.jsx(Ve, { title: "论坛预设" }),
                e.jsx("div", {
                    className: "xa-empty",
                    children: e.jsx("b", { children: "这份预设不在了" }),
                }),
            ],
        });
    const c = (h) =>
            ae(t, (f) => ({
                ...f,
                presets: (f.presets || []).map((C) => (C.id === s ? h(C) : C)),
            })),
        d = (h, f) => c((C) => ({ ...C, [h]: f })),
        w = a.characters || [],
        v = (h, f) =>
            c((C) => ({
                ...C,
                cast: C.cast.map((b) =>
                    b === h || (b.id && b.id === h.id)
                        ? {
                              ...b,
                              ...f,
                              ...("charId" in f
                                  ? {
                                        name: f.charId
                                            ? xe(
                                                  w.find(
                                                      (g) => g.id === f.charId,
                                                  ),
                                              )
                                            : b.name,
                                    }
                                  : null),
                          }
                        : b,
                ),
            })),
        x = (h, f) =>
            c((C) => ({
                ...C,
                npcs: C.npcs.map((b) => (b.id === h ? f(b) : b)),
            })),
        y = () =>
            c((h) => ({
                ...h,
                npcs: [
                    ...(h.npcs || []),
                    {
                        id: Ie("xn_"),
                        name: "",
                        handle: `npc${(h.npcs || []).length + 1}`,
                        persona: "",
                        verified: !1,
                        followers: 0,
                    },
                ],
            })),
        m = async (h, f) => {
            var g;
            const C = (g = h.target.files) == null ? void 0 : g[0];
            if (((h.target.value = ""), !C)) return;
            const b = await wa(C, { note: "x-npc" });
            x(f, (j) => ({ ...j, avatar: b }));
        },
        N = () => {
            window.confirm(
                `删除预设「${r.name}」？在它下面刷出来的推会留着，但回到默认首页看不到它们。`,
            ) &&
                (ae(t, (h) => ({
                    ...h,
                    presets: h.presets.filter((f) => f.id !== s),
                    activePreset: h.activePreset === s ? null : h.activePreset,
                })),
                i.pop());
        },
        L = n.activePreset === s;
    return e.jsxs("div", {
        className: "xa-page xs-page",
        children: [
            e.jsx(Ve, {
                title: "论坛预设",
                right: e.jsx("button", {
                    className: "xs-top-use",
                    onClick: () => o(L ? null : s),
                    children: L ? "停用" : "使用",
                }),
            }),
            e.jsx("h3", { className: "xs-h", children: "世界观" }),
            e.jsx("p", {
                className: "xs-foot",
                children: "整份预设可导出分享，导入方的角色会自动对上角色位。",
            }),
            e.jsxs("div", {
                className: "xe-fields xs-fields",
                children: [
                    e.jsx(be, {
                        label: "名字",
                        value: r.name,
                        max: 30,
                        onChange: (h) => d("name", h),
                    }),
                    e.jsx(be, {
                        label: "背景 / 世界观",
                        value: r.world,
                        max: 3e3,
                        multiline: !0,
                        placeholder: "年代、行业、圈子里的势力、最近关心的事",
                        onChange: (h) => d("world", h),
                    }),
                    e.jsx(be, {
                        label: "首页刷什么",
                        value: r.feed,
                        max: 600,
                        multiline: !0,
                        placeholder:
                            "如 八卦、同好讨论、新闻、应援；留空按背景判断",
                        onChange: (h) => d("feed", h),
                    }),
                    e.jsx(be, {
                        label: "陌生账号默认条数",
                        value: String(r.strangers ?? 6),
                        inputMode: "numeric",
                        onChange: (h) =>
                            d(
                                "strangers",
                                Number(String(h).replace(/\D/g, "")) || 0,
                            ),
                    }),
                ],
            }),
            e.jsx("h4", {
                className: "xs-h4",
                children: "这个世界里固定出现的 NPC 号",
            }),
            e.jsx("p", {
                className: "xs-foot",
                children:
                    "站姐、营销号、爆料号等，刷新首页时由它们发帖；不是你本人。",
            }),
            (r.npcs || []).map((h) =>
                e.jsxs(
                    "div",
                    {
                        className: "xs-cast",
                        children: [
                            e.jsxs("div", {
                                className: "xs-cast-head",
                                children: [
                                    e.jsxs("label", {
                                        className: "xs-npc-av",
                                        children: [
                                            e.jsx(fe, {
                                                src: h.avatar,
                                                name: h.name || h.handle,
                                                size: 34,
                                            }),
                                            e.jsx("input", {
                                                type: "file",
                                                accept: "image/*",
                                                hidden: !0,
                                                onChange: (f) => m(f, h.id),
                                            }),
                                        ],
                                    }),
                                    e.jsx("b", {
                                        children: h.name || `@${h.handle}`,
                                    }),
                                    e.jsx("button", {
                                        className: "xs-del",
                                        onClick: () =>
                                            c((f) => ({
                                                ...f,
                                                npcs: f.npcs.filter(
                                                    (C) => C.id !== h.id,
                                                ),
                                            })),
                                        "aria-label": "删除",
                                        children: e.jsx(ws, { size: 16 }),
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "xe-pair",
                                children: [
                                    e.jsx(be, {
                                        label: "名字",
                                        value: h.name,
                                        max: 40,
                                        onChange: (f) =>
                                            x(h.id, (C) => ({ ...C, name: f })),
                                    }),
                                    e.jsx(be, {
                                        label: "@handle",
                                        value: h.handle,
                                        max: 15,
                                        onChange: (f) =>
                                            x(h.id, (C) => ({
                                                ...C,
                                                handle: Wn(f),
                                            })),
                                    }),
                                ],
                            }),
                            e.jsx(be, {
                                label: "这个号是谁",
                                value: h.persona,
                                max: 800,
                                multiline: !0,
                                placeholder: "身份、立场、说话方式",
                                onChange: (f) =>
                                    x(h.id, (C) => ({ ...C, persona: f })),
                            }),
                            e.jsxs("div", {
                                className: "xe-pair",
                                children: [
                                    e.jsx(be, {
                                        label: "粉丝数",
                                        value: h.followers
                                            ? String(h.followers)
                                            : "",
                                        inputMode: "numeric",
                                        onChange: (f) =>
                                            x(h.id, (C) => ({
                                                ...C,
                                                followers: Os(f) || 0,
                                            })),
                                    }),
                                    e.jsxs("button", {
                                        type: "button",
                                        className: "xe-switch-row",
                                        onClick: () =>
                                            x(h.id, (f) => ({
                                                ...f,
                                                verified: !f.verified,
                                            })),
                                        children: [
                                            e.jsx("span", {
                                                children: e.jsx("b", {
                                                    children: "蓝标",
                                                }),
                                            }),
                                            e.jsx("span", {
                                                className: `xe-switch ${h.verified ? "on" : ""}`,
                                                role: "switch",
                                                "aria-checked": h.verified,
                                                children: e.jsx("i", {}),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    },
                    h.id,
                ),
            ),
            e.jsxs("button", {
                className: "xs-add",
                onClick: y,
                children: [e.jsx(ns, { size: 16 }), "添加 NPC 号"],
            }),
            e.jsx("h3", { className: "xs-h", children: "角色位" }),
            e.jsx("p", {
                className: "xs-foot",
                children:
                    "不添加时，所有好友按各自人设参与。「由谁来」只在本机生效。",
            }),
            (r.cast || []).map((h, f) => {
                const C = w.find((g) => g.id === h.charId),
                    b = C
                        ? [
                              {
                                  ref: C.id,
                                  main: !0,
                                  acct: n.chars[C.id] || {},
                              },
                              ...(n.alts[C.id] || []).map((g) => ({
                                  ref: `alt:${g.id}`,
                                  main: !1,
                                  acct: g,
                              })),
                          ]
                        : [];
                return e.jsxs(
                    "div",
                    {
                        className: "xs-cast",
                        children: [
                            e.jsxs("div", {
                                className: "xs-cast-head",
                                children: [
                                    e.jsx("b", {
                                        children: h.slot || `位置 ${f + 1}`,
                                    }),
                                    e.jsx("button", {
                                        className: "xs-del",
                                        onClick: () =>
                                            c((g) => ({
                                                ...g,
                                                cast: g.cast.filter(
                                                    (j) => j !== h,
                                                ),
                                            })),
                                        "aria-label": "删除",
                                        children: e.jsx(ws, { size: 16 }),
                                    }),
                                ],
                            }),
                            e.jsx(be, {
                                label: "位置名",
                                value: h.slot || "",
                                max: 30,
                                placeholder: "位置名称",
                                onChange: (g) => v(h, { slot: g }),
                            }),
                            e.jsx(be, {
                                label: "这个位置的背景",
                                value: h.role || "",
                                max: 600,
                                multiline: !0,
                                placeholder:
                                    "身份、处境、与他人的关系；留空按人设",
                                onChange: (g) => v(h, { role: g }),
                            }),
                            e.jsxs("div", {
                                className: "xs-chips small",
                                children: [
                                    e.jsx("span", { children: "由谁来：" }),
                                    w.map((g) =>
                                        e.jsx(
                                            "button",
                                            {
                                                className:
                                                    h.charId === g.id
                                                        ? "on"
                                                        : "",
                                                onClick: () =>
                                                    v(h, {
                                                        charId:
                                                            h.charId === g.id
                                                                ? ""
                                                                : g.id,
                                                        refs: [],
                                                    }),
                                                children: xe(g),
                                            },
                                            g.id,
                                        ),
                                    ),
                                ],
                            }),
                            !C &&
                                e.jsxs("p", {
                                    className: "xe-note warn",
                                    children: [
                                        h.name
                                            ? `导出方这里是「${h.name}」，`
                                            : "",
                                        "还没选你这边由谁来 —— 没人的位置刷新时跳过。",
                                    ],
                                }),
                            b.length > 1 &&
                                e.jsxs("div", {
                                    className: "xs-chips small",
                                    children: [
                                        e.jsx("span", {
                                            children:
                                                "用哪几个号（不选 = 都用）：",
                                        }),
                                        b.map((g) => {
                                            const j = (h.refs || []).includes(
                                                g.ref,
                                            );
                                            return e.jsx(
                                                "button",
                                                {
                                                    className: j ? "on" : "",
                                                    onClick: () =>
                                                        v(h, {
                                                            refs: j
                                                                ? h.refs.filter(
                                                                      (X) =>
                                                                          X !==
                                                                          g.ref,
                                                                  )
                                                                : [
                                                                      ...(h.refs ||
                                                                          []),
                                                                      g.ref,
                                                                  ],
                                                        }),
                                                    children: g.acct.handle
                                                        ? `@${g.acct.handle}`
                                                        : g.main
                                                          ? "主号（待生成）"
                                                          : "小号（待生成）",
                                                },
                                                g.ref,
                                            );
                                        }),
                                    ],
                                }),
                        ],
                    },
                    h.id || f,
                );
            }),
            e.jsxs("button", {
                className: "xs-add",
                onClick: () =>
                    c((h) => ({
                        ...h,
                        cast: [
                            ...(h.cast || []),
                            {
                                id: Ie("xc_"),
                                slot: "",
                                role: "",
                                charId: "",
                                name: "",
                                refs: [],
                            },
                        ],
                    })),
                children: [e.jsx(ns, { size: 16 }), "添加角色位"],
            }),
            (r.cast || []).some((h) => !w.some((f) => f.id === h.charId)) &&
                e.jsx("button", {
                    className: "xs-add",
                    onClick: () =>
                        c((h) =>
                            Yn(
                                h,
                                w.filter((f) => ts(f)),
                                xe,
                            ),
                        ),
                    children: "空着的位置自动对上我的角色",
                }),
            e.jsx("h3", { className: "xs-h", children: "我的位置" }),
            e.jsx("div", {
                className: "xe-fields xs-fields",
                children: e.jsx(be, {
                    label: "我在这个世界里是谁",
                    value: r.meRole || "",
                    max: 600,
                    multiline: !0,
                    placeholder: "留空时不设定",
                    onChange: (h) => d("meRole", h),
                }),
            }),
            e.jsx("h4", {
                className: "xs-h4",
                children: "切换到此预设时使用的账号",
            }),
            e.jsx("div", {
                className: "xs-chips",
                children: [
                    { ref: "", label: "不换" },
                    ...bs(n).map((h) => ({
                        ref: h.ref,
                        label: `@${l(h.ref).handle}`,
                    })),
                ].map((h) =>
                    e.jsx(
                        "button",
                        {
                            className: (r.meRef || "") === h.ref ? "on" : "",
                            onClick: () => d("meRef", h.ref),
                            children: h.label,
                        },
                        h.ref || "none",
                    ),
                ),
            }),
            e.jsx("button", {
                className: "xe-danger xs-del-preset",
                onClick: N,
                children: "删除这份预设",
            }),
        ],
    });
}
export { pl as default, fl as performXNotice };
