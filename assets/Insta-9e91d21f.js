import { r as x, j as e, R as Ks, a as Gs } from "./vendor-react-95fb27ea.js";
import {
    u as le,
    ce as Vs,
    fb as de,
    fc as ve,
    fd as qs,
    fe as Ss,
    ff as Ys,
    fg as Te,
    l as Se,
    fh as Js,
    bh as Qs,
    ax as Xs,
    ay as Zs,
    fi as pe,
    cv as xs,
    ea as et,
    dS as Ue,
    fj as ss,
    cA as qe,
    dR as Ie,
    cC as ze,
    fk as ts,
    a as ye,
    bc as ns,
    bi as Re,
    fl as st,
    fm as Ee,
    fn as tt,
    A as Ye,
    fo as nt,
    fp as as,
    fq as is,
    fr as js,
    fs as bs,
    cV as He,
    dW as As,
    ft as Fe,
    aJ as ls,
    d4 as at,
    fu as it,
    fv as lt,
    dH as gs,
    cN as rt,
    cO as Ve,
    f as we,
    cP as ct,
    fw as ot,
    cR as dt,
    cS as mt,
    dk as ht,
    fx as Is,
    fy as Ms,
    cX as ks,
    c_ as ut,
    cY as ft,
    cZ as pt,
    n as xt,
    o as jt,
    fz as bt,
    d2 as gt,
    dZ as kt,
    fA as vt,
    c8 as Nt,
    cE as yt,
    d9 as wt,
    aY as Ct,
    dG as vs,
    f8 as St,
    bq as $s,
    bo as At,
    dv as It,
    p as Mt,
    fB as rs,
    aK as Ps,
    fC as $t,
    dn as Pt,
    fD as Tt,
    fE as zt,
    fF as Rt,
    ds as Dt,
    d7 as Bt,
    dj as Ft,
    fG as Ot,
} from "./app-8da4ef6d.js";
import {
    d as _t,
    b as Ts,
    t as Wt,
    c as Et,
    A as Lt,
    m as zs,
    M as Ut,
} from "./AltKnown-1b1749fb.js";
import {
    D as Ht,
    s as Rs,
    S as Kt,
    b as Gt,
    v as Vt,
    m as qt,
} from "./platformDm-ae9f1acf.js";
import { A as Yt } from "./DmPress-b2bf40f3.js";
import {
    aO as Je,
    P as Ds,
    b4 as Bs,
    bx as Jt,
    a as Me,
    c as Qe,
    V as Ke,
    Z as Fs,
    bJ as Os,
    a$ as Xe,
    N as Qt,
    T as Xt,
    aY as Zt,
    b as en,
    e5 as sn,
    bo as tn,
} from "./vendor-icons-9b064e5e.js";
import { A as nn, m as an } from "./vendor-motion-cedbdf27.js";
import "./vendor-eedc30bc.js";
import "./vendor-leaflet-2a0c090c.js";
const Ce = Xs(Zs, "Insta"),
    _s = x.createContext(null),
    he = () => x.useContext(_s),
    Ws = x.createContext({ v: "me", readOnly: !1 }),
    ge = () => x.useContext(Ws);
function _n({
    onBack: s,
    viewerId: t = "me",
    readOnly: n = !1,
    phoneFeed: l = null,
    ghostDm: a = null,
    onPostAsOwner: d = null,
}) {
    const { state: i } = le(),
        r = t || "me",
        [h, m] = x.useState("home"),
        [g, I] = x.useState([]),
        [A, y] = x.useState(!1),
        [C, $] = x.useState(null),
        [k, c] = x.useState(null),
        [O, p] = x.useState(null),
        o = g[g.length - 1] || null,
        u = x.useCallback((f) => I((R) => [...R, f]), []),
        v = x.useRef(!1),
        [N, z] = x.useState(!1),
        F = x.useCallback((f) => {
            ((v.current = f), z(f));
        }, []),
        M = x.useRef(g);
    M.current = g;
    const B = x.useCallback(() => {
            if (v.current && M.current.length <= 1) {
                (F(!1), s == null || s());
                return;
            }
            I((f) => f.slice(0, -1));
        }, [s, F]),
        j = x.useCallback(
            (f) => {
                (F(!1), m(f), I([]));
            },
            [F],
        );
    Vs(g.length > 0, B);
    const [P, J] = x.useState(r);
    x.useEffect(() => {
        J(r);
    }, [r]);
    const V = x.useCallback(
            (f) => {
                if ((de(f) ? ve(i, "insta", f) : f) === r) {
                    (F(!1), J(f), m("me"), I([]));
                    return;
                }
                u({ name: "profile", ownerId: f });
            },
            [u, r, i, F],
        ),
        w = x.useCallback(
            (f, R) => u({ name: "thread", ownerId: f, postId: R }),
            [u],
        ),
        T = x.useCallback((f) => u({ name: "people", mode: f }), [u]),
        E = x.useCallback((f) => u({ name: "dm", charId: f }), [u]);
    (x.useEffect(() => {
        if (a) {
            if ((F(!1), String(a).startsWith("s:"))) {
                const f = String(a).slice(2);
                I((R) => {
                    const D = R[R.length - 1];
                    return (D == null ? void 0 : D.name) === "stranger" &&
                        D.convId === f
                        ? R
                        : [{ name: "stranger", accountRef: "me", convId: f }];
                });
                return;
            }
            I((f) => {
                const R = f[f.length - 1];
                return (R == null ? void 0 : R.name) === "dm" && R.charId === a
                    ? f
                    : [{ name: "dm", charId: a }];
            });
        }
    }, [a]),
        x.useEffect(() => {
            if (r !== "me") return;
            const f = (D) => {
                var W, Z, K, ne, me, ae, ke, Ae, De, We;
                if (!D) return;
                if (D.kind === "profile") {
                    (F(!!D.solo),
                        m("home"),
                        I([{ name: "profile", ownerId: D.ownerId }]));
                    return;
                }
                const X =
                        (D.ownerId === "me"
                            ? (Z = (W = i.insta) == null ? void 0 : W.me) ==
                              null
                                ? void 0
                                : Z.posts
                            : String(D.ownerId).startsWith("pub:")
                              ? (me =
                                    (ne =
                                        (K = i.insta) == null
                                            ? void 0
                                            : K.publics) == null
                                        ? void 0
                                        : ne[String(D.ownerId).slice(4)]) ==
                                null
                                  ? void 0
                                  : me.posts
                              : String(D.ownerId).startsWith("alt:")
                                ? (ae = pe(i, "insta", D.ownerId)) == null
                                    ? void 0
                                    : ae.posts
                                : (De =
                                        (Ae =
                                            (ke = i.insta) == null
                                                ? void 0
                                                : ke.chars) == null
                                            ? void 0
                                            : Ae[D.ownerId]) == null
                                  ? void 0
                                  : De.posts) || [],
                    te =
                        D.postId && X.some((hs) => hs.id === D.postId)
                            ? D.postId
                            : (We = X[0]) == null
                              ? void 0
                              : We.id;
                te &&
                    (F(!!D.solo),
                    m("home"),
                    I([{ name: "thread", ownerId: D.ownerId, postId: te }]));
            };
            f(xs("insta"));
            const R = (D) => {
                var X;
                ((X = D.detail) == null ? void 0 : X.app) === "insta" &&
                    f(xs("insta"));
            };
            return (
                window.addEventListener("litot:focus-post", R),
                () => window.removeEventListener("litot:focus-post", R)
            );
        }, []));
    const Q = x.useCallback(
            (f, R) => u({ name: "stranger", accountRef: f, convId: R }),
            [u],
        ),
        H = x.useCallback((f) => u({ name: "accounts", ownerId: f }), [u]),
        U = x.useCallback((f) => u({ name: "newalt", ownerId: f }), [u]),
        [q, oe] = x.useState(null),
        ue = x.useMemo(
            () => ({
                push: u,
                pop: B,
                rootTab: j,
                openProfile: V,
                openThread: w,
                openPeople: T,
                openDm: E,
                openStranger: Q,
                openAccounts: H,
                openNewAlt: U,
                onBack: s,
                openLightbox: $,
                editPost: (f, R) => c({ ownerId: f, post: R }),
                compose: () => y(!0),
                openAlt: (f, R, D) => (D ? oe({ ref: f, owner: R }) : V(f)),
                quote: (f, R) => y({ quote: { ownerId: f, postId: R.id } }),
                share: (f, R = null) => p({ card: f, defaultCharId: R }),
            }),
            [u, B, j, V, w, T, E, Q, H, U, s],
        ),
        je = x.useMemo(() => ({ v: r, readOnly: n, phoneFeed: l }), [r, n, l]),
        S =
            h === "home"
                ? e.jsx(rn, {})
                : h === "search"
                  ? e.jsx(dn, {})
                  : h === "activity"
                    ? e.jsx(mn, {})
                    : e.jsx(ws, { ownerId: P, root: !0 });
    return e.jsx(Ws.Provider, {
        value: je,
        children: e.jsx(_s.Provider, {
            value: ue,
            children: e.jsxs("div", {
                className: "insta-shell",
                children: [
                    e.jsxs("div", {
                        className: "insta-body",
                        children: [
                            o
                                ? o.name === "profile"
                                    ? e.jsx(
                                          ws,
                                          { ownerId: o.ownerId },
                                          o.ownerId,
                                      )
                                    : o.name === "thread"
                                      ? e.jsx(
                                            jn,
                                            {
                                                ownerId: o.ownerId,
                                                postId: o.postId,
                                            },
                                            o.postId,
                                        )
                                      : o.name === "dm"
                                        ? e.jsx(
                                              Ht,
                                              {
                                                  charId: o.charId,
                                                  platform: "insta",
                                                  onClose: B,
                                                  avatarOf: (f) => ce(i, f),
                                                  nameOf: (f) => G(i, f).name,
                                                  handleOf: (f) =>
                                                      G(i, f).handle,
                                                  onProfile: (f) => V(f),
                                                  mirror: n,
                                                  mirrorName: G(i, "me").name,
                                                  mirrorAvatar: ce(i, "me"),
                                              },
                                              o.charId,
                                          )
                                        : o.name === "stranger"
                                          ? e.jsx(hn, {
                                                accountRef: o.accountRef,
                                                convId: o.convId,
                                                onClose: B,
                                            })
                                          : o.name === "people"
                                            ? e.jsx(un, { mode: o.mode })
                                            : o.name === "accounts"
                                              ? e.jsx(yn, {
                                                    ownerId: o.ownerId,
                                                })
                                              : o.name === "newalt"
                                                ? e.jsx(wn, {
                                                      ownerId: o.ownerId,
                                                  })
                                                : null
                                : null,
                            e.jsx("div", {
                                style: { display: o ? "none" : "contents" },
                                children: S,
                            }),
                        ],
                    }),
                    N &&
                        e.jsx("div", {
                            "aria-hidden": !0,
                            style: { flexShrink: 0, height: "var(--sab, 0px)" },
                        }),
                    !N &&
                        e.jsxs("nav", {
                            className: "insta-bottom",
                            children: [
                                e.jsx(Be, {
                                    on: h === "home" && !o,
                                    onClick: () => j("home"),
                                    label: "首页",
                                    children: e.jsx(qs, {
                                        filled: h === "home" && !o,
                                    }),
                                }),
                                e.jsx(Be, {
                                    on: h === "search" && !o,
                                    onClick: () => j("search"),
                                    label: "搜索",
                                    children: e.jsx(Ss, {
                                        filled: h === "search" && !o,
                                    }),
                                }),
                                (!n || d) &&
                                    e.jsx(Be, {
                                        onClick: () => y(!0),
                                        label: "发布",
                                        children: e.jsx(Ys, {}),
                                    }),
                                e.jsx(Be, {
                                    on: h === "activity" && !o,
                                    onClick: () => j("activity"),
                                    label: "动态",
                                    children: e.jsx(Te, {
                                        filled: h === "activity" && !o,
                                    }),
                                }),
                                e.jsx(Be, {
                                    on: h === "me" && !o,
                                    onClick: () => j("me"),
                                    label: "我",
                                    children: ce(i, r)
                                        ? e.jsx("span", {
                                              className: `insta-tab-av ${h === "me" && !o ? "on" : ""}`,
                                              children: e.jsx(Se, {
                                                  src: ce(i, r),
                                                  alt: "",
                                              }),
                                          })
                                        : e.jsx(Js, {
                                              filled: h === "me" && !o,
                                          }),
                                }),
                            ],
                        }),
                    e.jsx(Cs, {
                        open: !!A,
                        onClose: () => y(!1),
                        initial: null,
                        owner: n ? r : P,
                        quote: (A == null ? void 0 : A.quote) || null,
                        onPosted: n ? d : null,
                    }),
                    e.jsx(Cs, {
                        open: !!k,
                        onClose: () => c(null),
                        initial: k == null ? void 0 : k.post,
                        owner: k == null ? void 0 : k.ownerId,
                    }),
                    e.jsx(Nn, {
                        src: C == null ? void 0 : C.src,
                        onClose: () => $(null),
                    }),
                    e.jsx(_t, {
                        platform: "insta",
                        target: q,
                        onClose: () => oe(null),
                        onOpen: (f) => {
                            (oe(null), V(f));
                        },
                    }),
                    !n &&
                        e.jsx(Qs, {
                            open: !!O,
                            onClose: () => p(null),
                            card: O == null ? void 0 : O.card,
                            defaultCharId: O == null ? void 0 : O.defaultCharId,
                        }),
                ],
            }),
        }),
    });
}
function Be({ on: s, onClick: t, label: n, children: l }) {
    return e.jsx("button", {
        className: `insta-tab ${s ? "on" : ""}`,
        onClick: t,
        "aria-label": n,
        title: n,
        children: l,
    });
}
function cs({ right: s, account: t }) {
    const n = he();
    return e.jsxs("header", {
        className: `insta-topbar ${t ? "profile" : ""}`,
        children: [
            t
                ? e.jsxs("button", {
                      className: `insta-account-title btn-plain ${t.onClick ? "can-switch" : ""}`,
                      onClick: t.onClick,
                      disabled: !t.onClick,
                      "aria-label": t.onClick ? "切换账号" : void 0,
                      children: [
                          e.jsxs("span", { children: ["@", t.handle] }),
                          t.onClick &&
                              e.jsx(Zt, { size: 17, strokeWidth: 2.4 }),
                      ],
                  })
                : e.jsxs("div", {
                      className: "insta-logo",
                      children: [
                          e.jsx("span", { children: "Insta" }),
                          e.jsx("small", { children: "social / now" }),
                      ],
                  }),
            e.jsxs("div", {
                className: "insta-topbar-right",
                children: [
                    s,
                    e.jsx("button", {
                        className: "insta-icon-button",
                        onClick: n.onBack,
                        "aria-label": "退出",
                        children: e.jsx(Me, { size: 19 }),
                    }),
                ],
            }),
        ],
    });
}
function $e({ title: s, right: t }) {
    const n = he();
    return e.jsxs("header", {
        className: "insta-subbar",
        children: [
            e.jsx("button", {
                className: "insta-icon-button",
                onClick: n.pop,
                "aria-label": "返回",
                children: e.jsx(en, { size: 22 }),
            }),
            e.jsx("span", { children: s }),
            e.jsx("div", { className: "insta-topbar-right", children: t }),
        ],
    });
}
function ln(s) {
    const t = [];
    for (const n of s) {
        const l = n.replyToName
            ? [...t].reverse().find((a) => a.name === n.replyToName)
            : null;
        t.push(l ? { ...n, replyToId: l.id } : n);
    }
    return t;
}
function Ze(s) {
    const t = Math.max(2, Math.min(12, Number(s) || 6));
    return [Math.max(1, t - 2), Math.min(12, t + 2)];
}
function Es(s = "insta:batch") {
    const {
            state: t,
            instaAppendPost: n,
            instaUpdatePost: l,
            instaUpsertPublic: a,
        } = le(),
        d = ye(),
        i = yt(s),
        r = Ce.usableLane(t.api.insta, t.api.chat);
    return {
        run: async (
            m,
            {
                count: g = 3,
                quota: I = null,
                strangers: A = 0,
                comments: y = [3, 8],
            } = {},
        ) => {
            if (!(r != null && r.baseUrl))
                return (d("先在 API 设置里配好聊天或 Insta 通道", "error"), 0);
            const C = !0,
                $ = Ps(t, "insta");
            let k = 0;
            const c = await i.run(async (O) => {
                var M, B;
                const p = m.map(({ char: j, ref: P }) => ({
                        ...is(t, j, { ref: P }),
                        id: P || j.id,
                    })),
                    o = $t(
                        t,
                        m.map(({ char: j, ref: P }) => ({
                            ...j,
                            __id: P || j.id,
                        })),
                        (j) => j.__id,
                    ),
                    u =
                        p.length > 0 &&
                        p.every(
                            (j) => j.alt && (Number(j.followers) || 0) < 50,
                        ),
                    v = m.some(({ char: j }) => {
                        var P;
                        return (
                            ((P = j == null ? void 0 : j.autonomy) == null
                                ? void 0
                                : P.platformActs) === !0
                        );
                    }),
                    N = await Ce.insta(
                        r,
                        Pt(
                            Tt(p, {
                                count: g,
                                allowPhoto: C,
                                quota: I,
                                strangers: A,
                                comments: u ? [0, 1] : y,
                                shots: v,
                            }),
                            o,
                        ),
                        {
                            fallback: t.api.chat,
                            signal: O,
                            max_tokens: Math.min(
                                16e3,
                                1500 + (g + A) * (500 + y[1] * 70),
                            ),
                        },
                    ),
                    z = Date.now(),
                    F = zt(He(N.content), {
                        allowedCharIds: p.map((j) => j.id),
                        now: z,
                        allowStrangers: A > 0,
                    });
                if (!F.length)
                    throw new Error(
                        "这一批格式不合格，已丢弃；不会为修格式二次调用",
                    );
                for (const j of F.slice().sort(
                    (P, J) => P.createdAt - J.createdAt,
                )) {
                    const P = p.find((U) => U.id === j.charId),
                        J = j.author
                            ? j.author.followers || 300
                            : P != null && P.alt
                              ? Number(P.followers) || 0
                              : Number(P == null ? void 0 : P.followers) || 500,
                        V = j.author
                            ? null
                            : (M = m.find(
                                    (U) => (U.ref || U.char.id) === j.charId,
                                )) == null
                              ? void 0
                              : M.char,
                        w = j.pics ? V : null,
                        T =
                            V &&
                            j.shot &&
                            ((B = V.autonomy) == null
                                ? void 0
                                : B.platformActs) === !0
                                ? await Rt(t, V, j.shot, {
                                      before: j.createdAt,
                                  })
                                : [],
                        E = [...T, ...(w ? Dt(t, w, j.pics) : [])].slice(0, 4),
                        Q = {
                            id: we("p_"),
                            kind: j.kind,
                            body: j.body,
                            caption: j.caption,
                            location: j.location,
                            ...(j.tr ? { tr: j.tr } : null),
                            ...(j.photoDesc
                                ? {
                                      photoDesc: j.photoDesc,
                                      media: (
                                          j.photoDescs || [j.photoDesc]
                                      ).map((U) => ({ ref: null, desc: U })),
                                  }
                                : null),
                            ...(E.length
                                ? {
                                      kind: "photo",
                                      body: "",
                                      caption: j.caption || j.body || "",
                                      photoDesc: void 0,
                                      photoDescs: void 0,
                                      media: E.map((U) => ({
                                          ref: U.src,
                                          desc: U.label || "",
                                      })),
                                      photoByMe: !0,
                                  }
                                : null),
                            createdAt: j.createdAt,
                            likes: J
                                ? Math.floor(J * (0.02 + Math.random() * 0.08))
                                : Math.round(Math.random()),
                            ...(T.length ? { chatShot: !0 } : null),
                            comments: ln(
                                j.comments.map((U, q) => ({
                                    id: we("cc_"),
                                    name: U.name,
                                    text: U.text,
                                    author: "ai",
                                    ...(U.tr ? { tr: U.tr } : null),
                                    ...(U.replyToName
                                        ? { replyToName: U.replyToName }
                                        : null),
                                    createdAt:
                                        j.createdAt +
                                        (q + 1) *
                                            Math.floor(Math.random() * 40 + 5) *
                                            6e4,
                                })),
                            ),
                        },
                        H = j.author ? `pub:${j.author.handle}` : j.charId;
                    (j.author &&
                        a(j.author.handle, {
                            nickname: j.author.name,
                            bio: j.author.bio,
                            followers: j.author.followers,
                        }),
                        n(H, Q),
                        $ && rs(t, l, H, Q) && (k += 1));
                }
                return F.length;
            });
            return c != null && c.skipped
                ? (d("上一次刷新仍在进行"), 0)
                : c != null && c.aborted
                  ? (d("已停止生成"), 0)
                  : c != null && c.error
                    ? (d(c.error.message, "error"), 0)
                    : (typeof (c == null ? void 0 : c.value) == "number" &&
                          d(
                              `Insta 新发了 ${c.value} 条${k ? `，${k} 张配图在后台生成` : ""}`,
                          ),
                      typeof (c == null ? void 0 : c.value) == "number" &&
                          Bt({
                              title: "Insta 已刷新",
                              text: `新发了 ${c.value} 条`,
                              app: "insta",
                          }),
                      (c == null ? void 0 : c.value) || 0);
        },
        busy: i.busy,
        stop: i.stop,
    };
}
function rn() {
    const { state: s } = le(),
        t = he(),
        { v: n, readOnly: l } = ge(),
        [a, d] = x.useState("all"),
        i = Es(),
        [r, h] = x.useState(!1),
        m = (s.characters || []).filter((c) => {
            var O;
            return (O = s.insta.chars[c.id]) == null ? void 0 : O.username;
        }),
        g = m.length ? m : s.characters || [],
        I = (c = {}) => {
            const { count: O = 8 } = c,
                p = Math.max(0, Number(c.strangers ?? 3)),
                o = Ze(c.comments),
                u = wt(c, g);
            if (u) {
                i.run(
                    u.map(({ char: N }) => ({ char: N })),
                    {
                        count: u.reduce((N, z) => N + z.count, 0),
                        quota: Object.fromEntries(
                            u.map((N) => [N.char.id, N.count]),
                        ),
                        strangers: p,
                        comments: o,
                    },
                );
                return;
            }
            const v = g
                .slice()
                .sort(() => Math.random() - 0.5)
                .slice(0, Math.min(8, Math.max(1, Math.ceil(O / 2))));
            (!v.length && !p) ||
                i.run(
                    v.map((N) => ({ char: N })),
                    {
                        count: Math.min(12, Math.max(O, 0)),
                        strangers: p,
                        comments: o,
                    },
                );
        },
        A = l && n !== "me",
        y = A ? (s.characters || []).find((c) => c.id === n) : null,
        C = x.useMemo(() => (y ? et(y).feeds.insta || [] : []), [y]),
        $ = x.useMemo(() => {
            var p, o, u;
            const c = [];
            if (A) {
                (c.push(
                    ...(s.insta.me.posts || []).map((v) => ({
                        ...v,
                        ownerKind: "me",
                        ownerId: "me",
                    })),
                ),
                    c.push(
                        ...(
                            ((p = s.insta.chars[n]) == null
                                ? void 0
                                : p.posts) || []
                        ).map((v) => ({ ...v, ownerKind: "char", ownerId: n })),
                    ));
                for (const v of Ue(s, n))
                    v === "me" ||
                        v === n ||
                        c.push(
                            ...(
                                ((o = s.insta.chars[v]) == null
                                    ? void 0
                                    : o.posts) || []
                            ).map((N) => ({
                                ...N,
                                ownerKind: "char",
                                ownerId: v,
                            })),
                        );
                return (
                    c.push(
                        ...C.filter(
                            (v) => a === "all" || v.who !== "suggested",
                        ).map((v) => ({ ...v, createdAt: v.at, gen: !0 })),
                    ),
                    c.sort((v, N) => Le(N) - Le(v))
                );
            }
            c.push(
                ...(s.insta.me.posts || []).map((v) => ({
                    ...v,
                    ownerKind: "me",
                    ownerId: "me",
                })),
            );
            for (const v of s.characters)
                c.push(
                    ...(
                        ((u = s.insta.chars[v.id]) == null
                            ? void 0
                            : u.posts) || []
                    ).map((N) => ({ ...N, ownerKind: "char", ownerId: v.id })),
                );
            for (const [v, N] of Object.entries(s.insta.publics || {}))
                c.push(
                    ...(N.posts || []).map((z) => ({
                        ...z,
                        ownerKind: "pub",
                        ownerId: `pub:${v}`,
                    })),
                );
            if ((c.sort((v, N) => Le(N) - Le(v)), a === "all")) return c;
            const O =
                n === "me"
                    ? new Set([...(s.insta.me.following || []), "me"])
                    : new Set(["me", n]);
            return c.filter(
                (v) => O.has(v.ownerId) || (n === "me" && v.repostedByMe),
            );
        }, [s.insta, s.characters, s.relations, a, n, A, C]),
        { phoneFeed: k } = ge();
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(cs, {
                right: l
                    ? A && k
                        ? e.jsx("button", {
                              className: `insta-icon-button ${k.busy ? "is-busy" : ""}`,
                              onClick: k.busy ? void 0 : k.onGen,
                              disabled: k.busy,
                              "aria-label": "刷新他的首页",
                              children: e.jsx(Je, {
                                  size: 18,
                                  className: k.busy ? "spin" : "",
                              }),
                          })
                        : null
                    : e.jsx("button", {
                          className: `insta-icon-button ${i.busy ? "is-busy" : ""}`,
                          onClick: i.busy ? i.stop : () => h(!0),
                          "aria-label": i.busy ? "停止" : "刷新首页",
                          children: i.busy
                              ? e.jsx(ss, { size: 18 })
                              : e.jsx(Je, { size: 18 }),
                      }),
            }),
            e.jsx(qe, {
                open: r,
                onClose: () => h(!1),
                app: "insta",
                title: "刷新首页",
                fields: [
                    {
                        key: "count",
                        label: "联系人动态",
                        hint: "通讯录中角色发布的动态",
                        min: 1,
                        max: 12,
                        def: 8,
                        randomOnly: !0,
                    },
                    {
                        key: "strangers",
                        label: "推荐动态",
                        hint: "非联系人用户发布的动态",
                        min: 0,
                        max: 8,
                        def: 3,
                    },
                    {
                        key: "comments",
                        label: "评论数量",
                        hint: "每条动态的评论条数（约）",
                        min: 2,
                        max: 12,
                        def: 6,
                    },
                ],
                people: g.map((c) => {
                    var O, p;
                    return {
                        id: c.id,
                        name:
                            ((O = s.insta.chars[c.id]) == null
                                ? void 0
                                : O.nickname) || Ie(c),
                        avatar:
                            ((p = s.insta.chars[c.id]) == null
                                ? void 0
                                : p.avatar) || c.avatar,
                    };
                }),
                perMax: 4,
                maxTotal: 12,
                onStart: I,
            }),
            e.jsxs("div", {
                className: "insta-scroll",
                children: [
                    e.jsxs("div", {
                        className: "insta-scope",
                        children: [
                            e.jsx("button", {
                                className: a === "all" ? "on" : "",
                                onClick: () => d("all"),
                                children: "推荐",
                            }),
                            e.jsx("button", {
                                className: a === "following" ? "on" : "",
                                onClick: () => d("following"),
                                children: "关注中",
                            }),
                        ],
                    }),
                    !A && e.jsx(cn, { posts: $ }),
                    !l &&
                        e.jsxs("button", {
                            className: "ig-prompt btn-plain",
                            onClick: t.compose,
                            children: [
                                e.jsx(se, {
                                    src: ce(s, n),
                                    name: G(s, n).name,
                                    size: 36,
                                }),
                                e.jsxs("span", {
                                    className: "ig-prompt-main",
                                    children: [
                                        e.jsx("b", { children: G(s, n).name }),
                                        e.jsx("span", {
                                            children: "有什么新鲜事？",
                                        }),
                                    ],
                                }),
                                e.jsx("span", {
                                    className: "ig-prompt-btn",
                                    children: "发布",
                                }),
                            ],
                        }),
                    A &&
                        !C.length &&
                        e.jsx("div", {
                            className: "ig-gen-hint",
                            children:
                                k != null && k.busy
                                    ? "正在生成他首页刷到的东西…"
                                    : "这里现在只有你们俩发的。点右上角，看看他平时首页刷到的是什么。",
                        }),
                    $.length === 0
                        ? e.jsx(fe, {
                              title:
                                  a === "following"
                                      ? "关注的人还没发过什么"
                                      : "还没有动态",
                              hint:
                                  a === "following"
                                      ? "去搜索里关注几个人"
                                      : void 0,
                              action:
                                  a === "following"
                                      ? {
                                            label: "去看看",
                                            onClick: () => t.rootTab("search"),
                                        }
                                      : l
                                        ? void 0
                                        : {
                                              label: "发第一条",
                                              onClick: t.compose,
                                          },
                          })
                        : $.map((c) =>
                              c.gen
                                  ? e.jsx(
                                        on,
                                        {
                                            post: c,
                                            hisName: y ? G(s, n).name : "他",
                                            hisAvatar: ce(s, n),
                                        },
                                        c.id,
                                    )
                                  : e.jsx(
                                        _e,
                                        {
                                            post: c,
                                            repostLine: c.ownerId !== "me",
                                        },
                                        c.id,
                                    ),
                          ),
                ],
            }),
        ],
    });
}
function Le(s) {
    return Math.max(
        s.createdAt || 0,
        (s.repostedByMe && s.ownerId !== "me" && s.repostAt) || 0,
    );
}
function cn({ posts: s }) {
    const { state: t } = le(),
        n = he(),
        { v: l } = ge(),
        a = x.useMemo(() => {
            const i = new Map();
            for (const r of s)
                r.ownerId === l ||
                    i.has(r.ownerId) ||
                    i.set(r.ownerId, r.createdAt || 0);
            return [...i.entries()]
                .slice(0, 14)
                .map(([r, h]) => ({
                    id: r,
                    at: h,
                    who: G(t, r),
                    fresh: Date.now() - h < 24 * 36e5,
                }));
        }, [s, t, l]);
    if (!a.length) return null;
    const d = G(t, l);
    return e.jsxs("div", {
        className: "ig-stories",
        role: "list",
        children: [
            e.jsxs("button", {
                className: "btn-plain ig-story me",
                onClick: n.compose,
                role: "listitem",
                children: [
                    e.jsxs("span", {
                        className: "ig-story-ring",
                        children: [
                            e.jsx(se, {
                                src: ce(t, l),
                                name: d.name,
                                size: 56,
                            }),
                            e.jsx("i", {
                                className: "ig-story-plus",
                                children: e.jsx(Ds, {
                                    size: 12,
                                    strokeWidth: 3,
                                }),
                            }),
                        ],
                    }),
                    e.jsx("em", { children: "你的动态" }),
                ],
            }),
            a.map((i) =>
                e.jsxs(
                    "button",
                    {
                        className: `btn-plain ig-story ${i.fresh ? "fresh" : ""}`,
                        onClick: () => n.openProfile(i.id),
                        role: "listitem",
                        children: [
                            e.jsx("span", {
                                className: "ig-story-ring",
                                children: e.jsx(se, {
                                    src: i.who.avatar,
                                    name: i.who.name,
                                    size: 56,
                                }),
                            }),
                            e.jsx("em", { children: i.who.name }),
                        ],
                    },
                    i.id,
                ),
            ),
        ],
    });
}
const Ns = { friend: "", follow: "", suggested: "为你推荐" };
function on({ post: s, hisName: t, hisAvatar: n }) {
    const [l, a] = x.useState(!1),
        d = s.comments || [],
        i = l
            ? d
            : d
                  .filter((r) => r.byHim)
                  .concat(d.filter((r) => !r.byHim))
                  .slice(0, 2);
    return e.jsxs("article", {
        className: "th-item ig-gen",
        children: [
            e.jsx("div", {
                className: "th-gutter",
                children: e.jsx(se, { name: s.name, size: 38 }),
            }),
            e.jsxs("div", {
                className: "th-main",
                children: [
                    e.jsxs("header", {
                        className: "th-head",
                        children: [
                            e.jsx("span", {
                                className: "th-name",
                                children: s.name,
                            }),
                            e.jsxs("span", {
                                className: "th-time",
                                children: [
                                    Ns[s.who] ? `${Ns[s.who]} · ` : "",
                                    be(s.createdAt),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("div", { className: "th-text", children: s.text }),
                    e.jsx(ze, {
                        className: "th-trans",
                        text: s.text,
                        known: s.tr,
                    }),
                    s.photo
                        ? e.jsxs("div", {
                              className: "ig-gen-photo",
                              children: [
                                  e.jsx(Bs, { size: 16 }),
                                  e.jsx("span", { children: s.photo }),
                              ],
                          })
                        : null,
                    e.jsxs("div", {
                        className: "th-actions counts",
                        children: [
                            e.jsxs("span", {
                                className: s.liked ? "on liked" : "",
                                children: [
                                    e.jsx(Te, { size: 19, filled: s.liked }),
                                    s.likes > 0 &&
                                        e.jsx("span", {
                                            children: Ne(s.likes),
                                        }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [
                                    e.jsx(ts, { size: 19 }),
                                    d.length > 0 &&
                                        e.jsx("span", { children: d.length }),
                                ],
                            }),
                            s.saved &&
                                e.jsxs("span", {
                                    className: "ig-gen-saved",
                                    children: [
                                        e.jsx(Jt, {
                                            size: 17,
                                            fill: "currentColor",
                                        }),
                                        "已收藏",
                                    ],
                                }),
                        ],
                    }),
                    i.length > 0 &&
                        e.jsxs("div", {
                            className: "ig-gen-comments",
                            children: [
                                i.map((r) =>
                                    e.jsxs(
                                        "div",
                                        {
                                            className: `ig-gen-c ${r.byHim ? "him" : ""}`,
                                            children: [
                                                r.byHim
                                                    ? e.jsx(se, {
                                                          src: n,
                                                          name: t,
                                                          size: 18,
                                                      })
                                                    : null,
                                                e.jsx("b", {
                                                    children: r.byHim
                                                        ? t
                                                        : r.name,
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        r.text,
                                                        e.jsx(ze, {
                                                            className:
                                                                "th-trans",
                                                            text: r.text,
                                                            known: r.tr,
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        r.id,
                                    ),
                                ),
                                d.length > i.length &&
                                    e.jsxs("button", {
                                        className: "btn-plain ig-gen-more",
                                        onClick: () => a(!0),
                                        children: [
                                            "查看全部 ",
                                            d.length,
                                            " 条回复",
                                        ],
                                    }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
function dn() {
    const { state: s, instaToggleFollow: t } = le(),
        n = he(),
        { v: l } = ge(),
        [a, d] = x.useState(""),
        i = a.trim().toLowerCase(),
        r = x.useMemo(() => {
            const m =
                    l === "me"
                        ? s.characters.map((A) => A.id)
                        : [...Ue(s, l)].filter((A) => A !== l),
                g =
                    l === "me"
                        ? s.characters.flatMap((A) => {
                              var y;
                              return (
                                  ((y = s.insta.alts) == null
                                      ? void 0
                                      : y[A.id]) || []
                              )
                                  .filter((C) => C.fromChat && C.handle)
                                  .map((C) => `alt:${C.id}`);
                          })
                        : [],
                I = [...m, ...g].map((A) => ({ id: A, ...G(s, A) }));
            return i
                ? I.filter(
                      (A) =>
                          A.name.toLowerCase().includes(i) ||
                          A.handle.includes(i),
                  )
                : I;
        }, [s, i, l]),
        h = x.useMemo(() => {
            var A;
            if (!i) return [];
            const m = [],
                g = (y, C) => {
                    var $, k;
                    for (const c of y || [])
                        [
                            c.body,
                            c.caption,
                            ($ = c.card) == null ? void 0 : $.title,
                            (k = c.card) == null ? void 0 : k.body,
                        ]
                            .filter(Boolean)
                            .join(" ")
                            .toLowerCase()
                            .includes(i) &&
                            m.push({
                                ...c,
                                ownerId: C,
                                ownerKind: C === "me" ? "me" : "char",
                            });
                };
            g(s.insta.me.posts, "me");
            const I = l === "me" ? null : Ue(s, l);
            for (const y of s.characters)
                (!I || I.has(y.id)) &&
                    g(
                        (A = s.insta.chars[y.id]) == null ? void 0 : A.posts,
                        y.id,
                    );
            return m.sort((y, C) => C.createdAt - y.createdAt);
        }, [s, i, l]);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "insta-topbar search",
                children: [
                    e.jsxs("div", {
                        className: "insta-search-field",
                        children: [
                            e.jsx(Ss, { size: 16 }),
                            e.jsx("input", {
                                value: a,
                                onChange: (m) => d(m.target.value),
                                placeholder: "搜昵称、@ID 或内容",
                            }),
                            a &&
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => d(""),
                                    "aria-label": "清空",
                                    children: e.jsx(Me, { size: 15 }),
                                }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "insta-icon-button",
                        onClick: n.onBack,
                        "aria-label": "退出",
                        children: e.jsx(Me, { size: 19 }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "insta-scroll",
                children: [
                    e.jsx("div", {
                        className: "insta-sec",
                        children: i ? "账号" : "为你推荐",
                    }),
                    r.length === 0 &&
                        e.jsx(fe, { title: `没有叫「${a}」的账号` }),
                    r.map((m) => {
                        const g = (s.insta.me.following || []).includes(m.id);
                        return e.jsxs(
                            "div",
                            {
                                className: "insta-person",
                                children: [
                                    e.jsxs("button", {
                                        className:
                                            "insta-person-main btn-plain",
                                        onClick: () => n.openProfile(m.id),
                                        children: [
                                            e.jsx(se, {
                                                src: m.avatar,
                                                name: m.name,
                                                size: 44,
                                            }),
                                            e.jsxs("div", {
                                                children: [
                                                    e.jsx("div", {
                                                        className:
                                                            "insta-person-name",
                                                        children: m.name,
                                                    }),
                                                    e.jsxs("div", {
                                                        className:
                                                            "insta-person-sub",
                                                        children: [
                                                            "@",
                                                            m.handle,
                                                            m.followers != null
                                                                ? ` · ${Ne(m.followers)} 位关注者`
                                                                : "",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    l === "me" &&
                                        e.jsx("button", {
                                            className: `th-btn tight ${g ? "" : "solid"}`,
                                            onClick: () => t(m.id),
                                            children: g ? "已关注" : "关注",
                                        }),
                                ],
                            },
                            m.id,
                        );
                    }),
                    i &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsx("div", {
                                    className: "insta-sec",
                                    children: "内容",
                                }),
                                h.length === 0
                                    ? e.jsx(fe, { title: "没有匹配的动态" })
                                    : h.map((m) =>
                                          e.jsx(_e, { post: m }, m.id),
                                      ),
                            ],
                        }),
                ],
            }),
        ],
    });
}
function mn() {
    const { state: s, socialSetInbox: t, dmAppend: n } = le(),
        l = he(),
        a = ye(),
        d = ns(),
        { v: i, readOnly: r } = ge(),
        [h, m] = x.useState("comments"),
        g = i,
        I = x.useMemo(() => {
            const p = [],
                o = (M) =>
                    i === "me"
                        ? M.author === "me"
                        : M.author === "char" && M.charId === i,
                u = new Set(),
                v = (M) => {
                    for (const B of M.comments || []) o(B) && u.add(B.id);
                },
                N = i === "me" ? null : Ue(s, i),
                z = [
                    ...(s.insta.me.posts || []).map((M) => ({
                        post: M,
                        ownerId: "me",
                    })),
                    ...s.characters
                        .filter((M) => !N || N.has(M.id))
                        .flatMap((M) => {
                            var B;
                            return (
                                ((B = s.insta.chars[M.id]) == null
                                    ? void 0
                                    : B.posts) || []
                            ).map((j) => ({ post: j, ownerId: M.id }));
                        }),
                ];
            z.forEach(({ post: M }) => v(M));
            for (const { post: M, ownerId: B } of z) {
                if (B === i)
                    for (const j of M.comments || [])
                        o(j) ||
                            p.push({
                                id: `c_${j.id}`,
                                at: j.createdAt,
                                kind: "comment",
                                comment: j,
                                post: M,
                                ownerId: B,
                            });
                for (const j of M.comments || [])
                    o(j) ||
                        (j.replyToId &&
                            u.has(j.replyToId) &&
                            p.push({
                                id: `r_${j.id}`,
                                at: j.createdAt,
                                kind: "reply",
                                comment: j,
                                post: M,
                                ownerId: B,
                            }));
                B !== i &&
                    (i !== "me" || (s.insta.me.following || []).includes(B)) &&
                    p.push({
                        id: `p_${M.id}`,
                        at: M.createdAt,
                        kind: "post",
                        post: M,
                        ownerId: B,
                    });
            }
            const F = new Set();
            return p
                .filter((M) => (F.has(M.id) ? !1 : F.add(M.id)))
                .sort((M, B) => (B.at || 0) - (M.at || 0))
                .slice(0, 80);
        }, [s.insta, s.characters, s.relations, i]),
        A = Rs(s, "insta", g),
        y = x.useMemo(() => {
            var p, o;
            if (i !== "me") {
                const u =
                    ((o = (p = s.dm) == null ? void 0 : p.insta) == null
                        ? void 0
                        : o[i]) || [];
                if (!u.length) return [];
                const v = G(s, "me");
                return [
                    {
                        id: `char:${i}`,
                        charId: i,
                        real: !0,
                        mirror: !0,
                        name: v.name,
                        handle: v.handle,
                        avatar: ce(s, "me"),
                        relation: "你们在这儿说过话",
                        unread: 0,
                        last: u[u.length - 1],
                    },
                ];
            }
            return (s.characters || [])
                .map((u) => {
                    var v, N;
                    return {
                        c: u,
                        msgs:
                            ((N = (v = s.dm) == null ? void 0 : v.insta) == null
                                ? void 0
                                : N[u.id]) || [],
                    };
                })
                .filter((u) => u.msgs.length)
                .map((u) => ({
                    id: `char:${u.c.id}`,
                    charId: u.c.id,
                    real: !0,
                    mirror: !1,
                    name: G(s, u.c.id).name,
                    handle: G(s, u.c.id).handle,
                    avatar: ce(s, u.c.id),
                    relation: "你们认识",
                    unread: 0,
                    last: u.msgs[u.msgs.length - 1],
                }));
        }, [i, s.characters, s.dm, s.insta]),
        C = x.useMemo(() => {
            const p = (A.strangers || []).map((o) => {
                var u, v;
                return {
                    id: o.id,
                    stranger: o,
                    name: o.name,
                    handle: o.handle,
                    avatar: null,
                    relation: o.relation,
                    unread: o.unread,
                    last: {
                        content:
                            (u = o.msgs[o.msgs.length - 1]) == null
                                ? void 0
                                : u.text,
                        createdAt:
                            (v = o.msgs[o.msgs.length - 1]) == null
                                ? void 0
                                : v.at,
                    },
                };
            });
            return [...y, ...p].sort((o, u) => {
                var v, N;
                return (
                    (((v = u.last) == null ? void 0 : v.createdAt) || 0) -
                    (((N = o.last) == null ? void 0 : N.createdAt) || 0)
                );
            });
        }, [y, A.strangers]),
        $ = x.useMemo(
            () =>
                i !== "me"
                    ? []
                    : (s.characters || []).map((p) => {
                          var u, v, N;
                          const o =
                              ((v = (u = s.dm) == null ? void 0 : u.insta) ==
                              null
                                  ? void 0
                                  : v[p.id]) || [];
                          return {
                              id: p.id,
                              name: G(s, p.id).name,
                              recent:
                                  (N = o[o.length - 1]) == null
                                      ? void 0
                                      : N.content,
                          };
                      }),
            [i, s.characters, s.dm, s.insta],
        ),
        k = async () => {
            const p = Ce.usableLane(s.api.insta, s.api.chat);
            if (!(p != null && p.baseUrl)) {
                a("先在 API 设置里配好聊天或 Insta 通道", "error");
                return;
            }
            const o = as(s, "insta", i, { all: !0 }).find(
                    (M) => M.ref === g,
                ) || { handle: "", main: !0 },
                u = pe(s, "insta", g),
                v = (u.posts || []).slice(0, 10),
                N = (s.characters || [])
                    .flatMap((M) => Ct(s, M) || [])
                    .sort((M, B) => (B.at || 0) - (M.at || 0))
                    .slice(0, 20)
                    .reverse()
                    .map(
                        (M) =>
                            `${vs(M.at)}${M.source ? `[${M.source}] ` : ""}${String(M.line).slice(0, 140)}`,
                    ),
                z = await d.run(async (M) => {
                    const B = await Ce.insta(
                            p,
                            Gt({
                                platform: "insta",
                                account: { ...o, bio: u.bio, why: u.why },
                                posts: v.map((P) => {
                                    var J;
                                    return `${vs(P.createdAt || P.at)}${P.body || P.caption || ((J = P.card) == null ? void 0 : J.title) || "[图片]"}`;
                                }),
                                stream: N,
                                followers: u.followers ?? 0,
                                nowText: St(),
                                existing: A.strangers,
                                chars: $,
                            }),
                            {
                                fallback: s.api.chat,
                                signal: M,
                                max_tokens: 3e3,
                            },
                        ),
                        j = Vt(He(B.content), {
                            postIds: v.map((P) => P.id),
                            charIds: $.map((P) => P.id),
                        });
                    if (!j) throw new Error("这一次没解析出可用的内容，作废");
                    return j;
                });
            if ((z != null && z.aborted) || (z != null && z.skipped)) return;
            if (z != null && z.error) {
                a(z.error.message, "error");
                return;
            }
            t("insta", g, qt(A, z.value));
            for (const M of z.value.known || [])
                for (const B of M.msgs)
                    n("insta", M.charId, {
                        role: "assistant",
                        content: B.text,
                        createdAt: B.at,
                    });
            const F = (z.value.known || []).reduce(
                (M, B) => M + B.msgs.length,
                0,
            );
            (a(
                `赞 ${z.value.likes.length} · 陌生人 ${z.value.strangers.length} 条${F ? ` · 认识的人 ${F} 条` : ""}`,
            ),
                (z.value.strangers.length || F) && m("dm"));
        },
        c = C.reduce((p, o) => p + (o.unread || 0), 0),
        O = [
            ["likes", "点赞"],
            ["comments", "评论"],
            ["dm", "私信"],
        ];
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(cs, {}),
            e.jsxs("div", {
                className: "insta-acttabs",
                children: [
                    O.map(([p, o]) =>
                        e.jsxs(
                            "button",
                            {
                                className: h === p ? "on" : "",
                                onClick: () => m(p),
                                children: [
                                    o,
                                    p === "dm" && c
                                        ? e.jsx("i", { children: c })
                                        : null,
                                ],
                            },
                            p,
                        ),
                    ),
                    e.jsx("button", {
                        className: "insta-actrefresh",
                        onClick: k,
                        disabled: d.busy,
                        "aria-label": "刷新",
                        children: e.jsx(Je, {
                            size: 16,
                            className: d.busy ? "insta-spin" : "",
                        }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "insta-scroll",
                children: [
                    h === "likes" &&
                        ((A.likes || []).length === 0
                            ? e.jsx(fe, {
                                  title: "还没有人点赞",
                                  hint: "点右上角刷新，看看这段时间谁来过",
                                  action: { label: "刷新", onClick: k },
                              })
                            : (A.likes || []).map((p) => {
                                  var v;
                                  const o = (
                                          pe(s, "insta", g).posts || []
                                      ).find((N) => N.id === p.postId),
                                      u = o
                                          ? o.body ||
                                            o.caption ||
                                            ((v = o.card) == null
                                                ? void 0
                                                : v.title) ||
                                            "[图片]"
                                          : "";
                                  return e.jsxs(
                                      "button",
                                      {
                                          className: "insta-act btn-plain",
                                          disabled: !o,
                                          onClick: () =>
                                              o && l.openThread(g, o.id),
                                          children: [
                                              e.jsx(se, {
                                                  src: null,
                                                  name: p.name,
                                                  size: 38,
                                              }),
                                              e.jsxs("div", {
                                                  className: "insta-act-copy",
                                                  children: [
                                                      e.jsxs("div", {
                                                          className:
                                                              "insta-act-head",
                                                          children: [
                                                              e.jsx("b", {
                                                                  children:
                                                                      p.name,
                                                              }),
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "insta-act-what",
                                                                  children: [
                                                                      "赞了",
                                                                      r
                                                                          ? "他"
                                                                          : "你",
                                                                      "的动态",
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  children: be(
                                                                      p.at,
                                                                  ),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx("div", {
                                                          className:
                                                              "insta-act-body",
                                                          children: u
                                                              ? `「${String(u).slice(0, 40)}」`
                                                              : `@${p.handle}`,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      },
                                      p.id,
                                  );
                              })),
                    h === "dm" &&
                        (C.length === 0
                            ? e.jsx(fe, {
                                  title: "还没有私信",
                                  hint: "认识的人可以从他主页发消息；陌生人要刷新才会来",
                                  action: { label: "刷新", onClick: k },
                              })
                            : C.map((p) => {
                                  var o, u;
                                  return e.jsxs(
                                      "button",
                                      {
                                          className: "insta-act btn-plain",
                                          onClick: () =>
                                              p.charId
                                                  ? l.openDm(p.charId)
                                                  : l.openStranger(
                                                        g,
                                                        p.stranger.id,
                                                    ),
                                          children: [
                                              e.jsx(se, {
                                                  src: p.avatar,
                                                  name: p.name,
                                                  size: 38,
                                              }),
                                              e.jsxs("div", {
                                                  className: "insta-act-copy",
                                                  children: [
                                                      e.jsxs("div", {
                                                          className:
                                                              "insta-act-head",
                                                          children: [
                                                              e.jsx("b", {
                                                                  children:
                                                                      p.name,
                                                              }),
                                                              p.charId
                                                                  ? e.jsx(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "insta-act-known",
                                                                            children:
                                                                                "认识",
                                                                        },
                                                                    )
                                                                  : e.jsx(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "insta-act-what",
                                                                            children:
                                                                                p.relation,
                                                                        },
                                                                    ),
                                                              e.jsx("i", {
                                                                  children: be(
                                                                      (o =
                                                                          p.last) ==
                                                                          null
                                                                          ? void 0
                                                                          : o.createdAt,
                                                                  ),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx("div", {
                                                          className:
                                                              "insta-act-body",
                                                          children: String(
                                                              ((u = p.last) ==
                                                              null
                                                                  ? void 0
                                                                  : u.content) ||
                                                                  "",
                                                          ).slice(0, 60),
                                                      }),
                                                  ],
                                              }),
                                              p.unread
                                                  ? e.jsx("em", {
                                                        className:
                                                            "insta-act-unread",
                                                        children: p.unread,
                                                    })
                                                  : e.jsx(Qe, {
                                                        size: 16,
                                                        className:
                                                            "insta-act-chev",
                                                    }),
                                          ],
                                      },
                                      p.id,
                                  );
                              })),
                    h === "comments" &&
                        (I.length === 0
                            ? e.jsx(fe, {
                                  title: "还没有人评论",
                                  hint: "别人评论你、回复你，或者你关注的人更新时会出现在这里",
                              })
                            : I.map((p) => {
                                  var N;
                                  const o =
                                          p.kind === "post"
                                              ? G(s, p.ownerId)
                                              : Oe(s, p.comment),
                                      u =
                                          p.kind === "post"
                                              ? "发布了新动态"
                                              : p.kind === "reply"
                                                ? "回复了你"
                                                : "评论了你的动态",
                                      v =
                                          p.kind === "post"
                                              ? p.post.body ||
                                                p.post.caption ||
                                                ((N = p.post.card) == null
                                                    ? void 0
                                                    : N.title) ||
                                                "[图片]"
                                              : p.comment.text;
                                  return e.jsxs(
                                      "button",
                                      {
                                          className: "insta-act btn-plain",
                                          onClick: () =>
                                              l.openThread(
                                                  p.ownerId,
                                                  p.post.id,
                                              ),
                                          children: [
                                              e.jsx(se, {
                                                  src: o.avatar,
                                                  name: o.name,
                                                  size: 38,
                                              }),
                                              e.jsxs("div", {
                                                  className: "insta-act-copy",
                                                  children: [
                                                      e.jsxs("div", {
                                                          className:
                                                              "insta-act-head",
                                                          children: [
                                                              e.jsx("b", {
                                                                  children:
                                                                      o.name,
                                                              }),
                                                              e.jsx("span", {
                                                                  children: u,
                                                              }),
                                                              e.jsx("i", {
                                                                  children: be(
                                                                      p.at,
                                                                  ),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx("div", {
                                                          className:
                                                              "insta-act-body",
                                                          children: String(
                                                              v,
                                                          ).slice(0, 60),
                                                      }),
                                                  ],
                                              }),
                                              e.jsx(Qe, {
                                                  size: 16,
                                                  className: "insta-act-chev",
                                              }),
                                          ],
                                      },
                                      p.id,
                                  );
                              })),
                ],
            }),
        ],
    });
}
function hn({ accountRef: s, convId: t, onClose: n }) {
    const { state: l, socialSetInbox: a } = le(),
        { readOnly: d } = ge(),
        i = Rs(l, "insta", s),
        r = (i.strangers || []).find((h) => h.id === t);
    return (
        x.useEffect(() => {
            !r ||
                !r.unread ||
                a("insta", s, {
                    ...i,
                    strangers: i.strangers.map((h) =>
                        h.id === t ? { ...h, unread: 0 } : h,
                    ),
                });
        }, [t]),
        r
            ? e.jsxs(e.Fragment, {
                  children: [
                      e.jsx($e, { title: r.name }),
                      e.jsxs("div", {
                          className: "insta-scroll",
                          children: [
                              e.jsxs("div", {
                                  className: "insta-stranger-head",
                                  children: [
                                      e.jsx(se, {
                                          src: null,
                                          name: r.name,
                                          size: 64,
                                      }),
                                      e.jsx("b", { children: r.name }),
                                      e.jsxs("span", {
                                          children: ["@", r.handle],
                                      }),
                                      r.relation
                                          ? e.jsx("em", {
                                                children: r.relation,
                                            })
                                          : null,
                                  ],
                              }),
                              e.jsx("div", {
                                  className: "insta-stranger-thread",
                                  children: r.msgs.map((h, m) => {
                                      const g = r.msgs[m - 1],
                                          I = !g || h.at - g.at > 36e5;
                                      return e.jsxs(
                                          Ks.Fragment,
                                          {
                                              children: [
                                                  I
                                                      ? e.jsx("div", {
                                                            className:
                                                                "insta-stranger-when",
                                                            children: be(h.at),
                                                        })
                                                      : null,
                                                  e.jsxs("div", {
                                                      className: `insta-stranger-msg ${h.dir === "out" ? "out" : ""}`,
                                                      children: [
                                                          e.jsx("span", {
                                                              className:
                                                                  "selectable",
                                                              children: h.text,
                                                          }),
                                                          e.jsx(ze, {
                                                              className:
                                                                  "dm-trans",
                                                              text: h.text,
                                                              open: !0,
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          },
                                          h.id,
                                      );
                                  }),
                              }),
                              e.jsx("div", {
                                  className: "insta-stranger-note",
                                  children: d
                                      ? "他这边收到的记录，只读。"
                                      : "陌生人发来的记录，只读。想真的认识这个人，得先在他主页加上 —— 那是另一件事。",
                              }),
                          ],
                      }),
                  ],
              })
            : e.jsxs(e.Fragment, {
                  children: [
                      e.jsx($e, { title: "私信" }),
                      e.jsx("div", {
                          className: "insta-scroll",
                          children: e.jsx(fe, { title: "这条不在了" }),
                      }),
                  ],
              })
    );
}
function un({ mode: s = "following" }) {
    const { state: t, instaToggleFollow: n } = le(),
        l = he(),
        [a, d] = x.useState(s),
        i = t.insta.me.following || [],
        r =
            a === "following"
                ? t.characters.filter((h) => i.includes(h.id))
                : t.characters.filter((h) => !i.includes(h.id));
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, { title: "关注" }),
            e.jsxs("div", {
                className: "insta-scroll",
                children: [
                    e.jsxs("div", {
                        className: "insta-people-switch",
                        children: [
                            e.jsx("button", {
                                className: a === "following" ? "on" : "",
                                onClick: () => d("following"),
                                children: "正在关注",
                            }),
                            e.jsx("button", {
                                className: a === "suggest" ? "on" : "",
                                onClick: () => d("suggest"),
                                children: "为你推荐",
                            }),
                        ],
                    }),
                    r.length === 0
                        ? e.jsx(fe, {
                              title:
                                  a === "following"
                                      ? "还没有关注任何人"
                                      : "没有可推荐的账号了",
                          })
                        : r.map((h) => {
                              const m = G(t, h.id),
                                  g = i.includes(h.id);
                              return e.jsxs(
                                  "div",
                                  {
                                      className: "insta-person",
                                      children: [
                                          e.jsxs("button", {
                                              className:
                                                  "insta-person-main btn-plain",
                                              onClick: () =>
                                                  l.openProfile(h.id),
                                              children: [
                                                  e.jsx(se, {
                                                      src: m.avatar,
                                                      name: m.name,
                                                      size: 44,
                                                  }),
                                                  e.jsxs("div", {
                                                      children: [
                                                          e.jsx("div", {
                                                              className:
                                                                  "insta-person-name",
                                                              children: m.name,
                                                          }),
                                                          e.jsxs("div", {
                                                              className:
                                                                  "insta-person-sub",
                                                              children: [
                                                                  "@",
                                                                  m.handle,
                                                                  m.bio
                                                                      ? ` · ${String(m.bio).slice(0, 18)}`
                                                                      : "",
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          e.jsx("button", {
                                              className: `th-btn tight ${g ? "" : "solid"}`,
                                              onClick: () => n(h.id),
                                              children: g ? "已关注" : "关注",
                                          }),
                                      ],
                                  },
                                  h.id,
                              );
                          }),
                ],
            }),
        ],
    });
}
function Oe(s, t) {
    var n, l;
    if ((t == null ? void 0 : t.author) === "char" && t.charId && de(t.acct)) {
        const a = pe(s, "insta", t.acct) || {};
        return a.id
            ? {
                  name: a.nickname || a.handle || t.name,
                  avatar: a.avatar || null,
                  handle: a.handle || null,
                  known: !1,
                  charId: null,
                  altRef: t.acct,
                  altOwner: t.charId,
                  suspect: a.linked !== !0 && !!a.fromGen,
              }
            : {
                  name: t.name || "anon",
                  avatar: null,
                  handle: null,
                  known: !1,
                  charId: null,
              };
    }
    if ((t == null ? void 0 : t.author) === "char" && t.charId) {
        const a = s.characters.find((d) => d.id === t.charId);
        return {
            name:
                ((n = s.insta.chars[t.charId]) == null ? void 0 : n.nickname) ||
                Ie(a),
            avatar: ce(s, t.charId),
            handle: Pe(
                (l = s.insta.chars[t.charId]) == null ? void 0 : l.username,
                Ie(a),
            ),
            known: !0,
            charId: t.charId,
        };
    }
    return (t == null ? void 0 : t.author) === "me"
        ? {
              name: s.insta.me.nickname || Re(s.me),
              avatar: ce(s, "me"),
              handle: Pe(s.insta.me.username, Re(s.me)),
              known: !0,
              charId: "me",
          }
        : {
              name: (t == null ? void 0 : t.name) || "anon",
              avatar: (t == null ? void 0 : t.avatar) || null,
              handle: null,
              known: !1,
              charId: null,
          };
}
function G(s, t) {
    var i;
    if (String(t).startsWith("pub:")) {
        const r = String(t).slice(4),
            h = ((i = s.insta.publics) == null ? void 0 : i[r]) || {};
        return {
            name: h.nickname || r,
            username: r,
            avatar: null,
            handle: r,
            bio: h.bio || "",
            followers: h.followers || 0,
            stranger: !0,
        };
    }
    if (de(t)) {
        const r = pe(s, "insta", t),
            h = r.nickname || r.handle || "小号";
        return {
            name: h,
            username: r.handle,
            avatar: r.avatar || null,
            handle: Pe(r.handle, h),
            bio: r.bio || "",
            bioTr: r.bioTr || "",
            followers: r.followers || 0,
            alt: !0,
            why: r.why || "",
        };
    }
    if (t === "me") {
        const r = s.insta.me.nickname || Re(s.me);
        return {
            name: r,
            username: s.insta.me.username,
            avatar: ce(s, "me"),
            handle: Pe(s.insta.me.username, r),
            bio: s.insta.me.bio ?? s.me.signature ?? "",
            followers: s.insta.me.followers || 0,
        };
    }
    const l = s.characters.find((r) => r.id === t),
        a = s.insta.chars[t],
        d = (a == null ? void 0 : a.nickname) || Ie(l);
    return {
        name: d,
        username: a == null ? void 0 : a.username,
        avatar: ce(s, t),
        handle: Pe(a == null ? void 0 : a.username, d),
        bio:
            (a == null ? void 0 : a.bio) ??
            (l == null ? void 0 : l.signature) ??
            "",
        bioTr: (a != null && a.bio && a.bioTr) || "",
        followers: (a == null ? void 0 : a.followers) ?? null,
    };
}
function os() {
    const { state: s } = le();
    return x.useMemo(
        () =>
            (s.characters || []).map((t) => {
                const n = s.insta.chars[t.id],
                    l = (n == null ? void 0 : n.nickname) || Ie(t);
                return {
                    id: t.id,
                    name: l,
                    handle: Pe(n == null ? void 0 : n.username, l),
                    avatar: ce(s, t.id),
                };
            }),
        [s.characters, s.insta.chars],
    );
}
function es({ text: s }) {
    const t = he(),
        n = os();
    return e.jsx(Ut, {
        text: s,
        candidates: n,
        onOpen: t.openProfile,
        skin: "insta",
    });
}
function se({ src: s, name: t, size: n = 36, className: l = "" }) {
    return e.jsx("span", {
        className: `th-av ${l}`,
        style: { width: n, height: n, fontSize: Math.round(n * 0.42) },
        children: s
            ? e.jsx(Se, { src: s, alt: "" })
            : e.jsx("i", { children: String(t || "·").slice(0, 1) }),
    });
}
function ds(s, t, n) {
    var a;
    const l =
        t === "me"
            ? s.insta.me
            : String(t).startsWith("pub:")
              ? (a = s.insta.publics) == null
                  ? void 0
                  : a[String(t).slice(4)]
              : String(t).startsWith("alt:")
                ? pe(s, "insta", t)
                : s.insta.chars[t];
    return (
        ((l == null ? void 0 : l.posts) || []).find((d) => d.id === n) || null
    );
}
function Ls(s, t, n) {
    var d, i;
    const l = G(s, t),
        a = Fe(n)[0];
    return {
        ownerId: t,
        postId: n.id,
        name: l.name,
        avatar: l.avatar || null,
        createdAt: n.createdAt,
        text: (n.kind === "textcard"
            ? [
                  (d = n.card) == null ? void 0 : d.title,
                  (i = n.card) == null ? void 0 : i.body,
              ]
                  .filter(Boolean)
                  .join(" ")
            : n.body || n.caption || ""
        ).slice(0, 400),
        thumb: (a == null ? void 0 : a.ref) || null,
        thumbDesc: (a == null ? void 0 : a.desc) || "",
        count: Fe(n).length,
    };
}
function Us({ quote: s, onOpen: t }) {
    const { state: n } = le(),
        l = s ? ds(n, s.ownerId, s.postId) : null;
    if (!s) return null;
    const a = l ? Ls(n, s.ownerId, l) : s,
        d = !l;
    return e.jsxs("div", {
        role: "button",
        tabIndex: 0,
        className: `th-qcard${d ? " gone" : ""}`,
        onClick: (i) => {
            (i.stopPropagation(), d || t == null || t(s.ownerId, s.postId));
        },
        children: [
            e.jsxs("div", {
                className: "th-qhead",
                children: [
                    e.jsx(se, { src: a.avatar, name: a.name, size: 20 }),
                    e.jsx("b", { children: a.name }),
                    e.jsx("span", {
                        children: a.createdAt ? be(a.createdAt) : "",
                    }),
                ],
            }),
            a.text
                ? e.jsx("div", { className: "th-qtext", children: a.text })
                : null,
            a.thumb || a.thumbDesc
                ? e.jsxs("div", {
                      className: "th-qmedia",
                      children: [
                          a.thumb
                              ? e.jsx(Se, { src: a.thumb, alt: "" })
                              : e.jsx(ls, { desc: a.thumbDesc }),
                          a.count > 1
                              ? e.jsx("i", { children: a.count })
                              : null,
                      ],
                  })
                : null,
            d
                ? e.jsx("div", {
                      className: "th-qgone",
                      children: "原帖已删除",
                  })
                : null,
        ],
    });
}
function fe({ title: s, hint: t, action: n }) {
    return e.jsxs("div", {
        className: "insta-empty",
        children: [
            e.jsx("div", { className: "insta-empty-title", children: s }),
            t && e.jsx("div", { className: "insta-empty-hint", children: t }),
            n &&
                e.jsx("button", {
                    className: "insta-empty-action",
                    onClick: n.onClick,
                    children: n.label,
                }),
        ],
    });
}
function Hs({ post: s, item: t, index: n = 0, className: l = "th-descimg" }) {
    const { state: a, instaUpdatePost: d } = le(),
        i = s.ownerId || (s.ownerKind === "me" ? "me" : null),
        r = i && Ps(a, "insta", i) ? () => rs(a, d, i, s) : void 0;
    return e.jsx(Ft, {
        className: l,
        src: null,
        desc: (t == null ? void 0 : t.desc) ?? s.photoDesc,
        genKey: Ot(s, n),
        onRegen: r,
    });
}
function fn({ post: s, items: t, onOpenLightbox: n }) {
    return e.jsx("div", {
        className: "th-carousel",
        onClick: (l) => l.stopPropagation(),
        children: t.map((l, a) =>
            e.jsx(
                "div",
                {
                    className: `th-slide ${l.ref ? "is-img" : "is-desc"}`,
                    children: l.ref
                        ? e.jsx(Se, {
                              src: l.ref,
                              alt: "",
                              onClick: () =>
                                  n == null ? void 0 : n({ src: l.ref }),
                          })
                        : e.jsx(Hs, {
                              post: s,
                              item: l,
                              index: a,
                              className: "th-slide-desc",
                          }),
                },
                a,
            ),
        ),
    });
}
function pn({ src: s, onOpenLightbox: t }) {
    const [n, l] = x.useState(!1);
    return e.jsx("div", {
        className: `th-media${n ? " is-tall" : ""}`,
        children: e.jsx(Se, {
            src: s,
            alt: "",
            onLoad: (a) => {
                const { naturalWidth: d, naturalHeight: i } = a.currentTarget;
                l(d > 0 && i / d > 1.25);
            },
            onClick: (a) => {
                (a.stopPropagation(), t == null || t({ src: s }));
            },
        }),
    });
}
function xn({ post: s, onOpenLightbox: t }) {
    var I, A, y, C;
    const { readOnly: n } = ge(),
        { state: l } = le(),
        a = he(),
        d = s.ownerId && de(s.ownerId) ? ve(l, "insta", s.ownerId) : s.ownerId,
        i = s.kind === "textcard",
        r = i
            ? [
                  (I = s.card) == null ? void 0 : I.title,
                  (A = s.card) == null ? void 0 : A.body,
                  s.caption,
              ].filter(Boolean).join(`
`)
            : s.body,
        h = $s(s.kind === "pure_text" || i ? r : s.caption, s.tr),
        m = Fe(s),
        g =
            d && d !== "me" && h.text
                ? e.jsx(ze, {
                      className: "th-trans",
                      charId: d,
                      known: h.tr,
                      text: h.text,
                      open: n || !!s.trOpen,
                  })
                : null;
    return e.jsxs(e.Fragment, {
        children: [
            (s.kind === "pure_text" || i) &&
                e.jsx("div", {
                    className: "th-text",
                    children: h.text ? e.jsx(es, { text: h.text }) : "(空)",
                }),
            (s.kind === "pure_text" || i) && g,
            s.kind === "photo" &&
                e.jsxs(e.Fragment, {
                    children: [
                        h.text &&
                            e.jsx("div", {
                                className: "th-text",
                                children: e.jsx(es, { text: h.text }),
                            }),
                        g,
                        m.length > 1
                            ? e.jsx(fn, {
                                  post: s,
                                  items: m,
                                  onOpenLightbox: t,
                              })
                            : (y = m[0]) != null && y.ref
                              ? e.jsx(pn, { src: m[0].ref, onOpenLightbox: t })
                              : (C = m[0]) != null && C.desc
                                ? e.jsx("div", {
                                      className: "th-media",
                                      children: e.jsx(Hs, {
                                          post: s,
                                          item: m[0],
                                      }),
                                  })
                                : null,
                    ],
                }),
            s.location &&
                e.jsxs("div", {
                    className: "th-place",
                    children: [e.jsx(Xe, { size: 11 }), s.location],
                }),
            s.quoteOf && e.jsx(Us, { quote: s.quoteOf, onOpen: a.openThread }),
        ],
    });
}
function _e({ post: s, root: t = !1, repostLine: n = !1 }) {
    var w;
    const { state: l, instaRemovePost: a, instaUpdatePost: d } = le(),
        i = he(),
        r = ye(),
        [h, m] = x.useState(!!s.likedByMe),
        g = (T) => {
            const E = typeof T == "function" ? T(h) : T;
            m(E);
            try {
                d(s.ownerId, s.id, {
                    likedByMe: E,
                    likedAt: E ? Date.now() : 0,
                    __silent: !0,
                });
            } catch {}
        },
        I = !!s.repostedByMe,
        [A, y] = x.useState(null),
        C = () =>
            d(s.ownerId, s.id, {
                repostedByMe: !I,
                repostAt: I ? 0 : Date.now(),
                __silent: !0,
            }),
        $ = (s.reposts || 0) + (I ? 1 : 0),
        [k, c] = x.useState(!1),
        [O, p] = x.useState(!1),
        o = ms(),
        u = G(l, s.ownerId),
        v = s.comments || [],
        N = x.useMemo(() => st(l.characters, s.id), [l.characters, s.id]),
        z = x.useMemo(() => {
            const T = new Set(),
                E = [];
            for (const Q of v) {
                const H = Oe(l, Q);
                if (!T.has(H.name) && (T.add(H.name), E.push(H), E.length >= 3))
                    break;
            }
            return E;
        }, [v, l]),
        F = () => i.openThread(s.ownerId, s.id),
        { readOnly: M } = ge(),
        B = (s.likes || 0) + (h ? 1 : 0),
        j = () =>
            i.share(
                An(l, s),
                s.ownerId !== "me" && !de(s.ownerId) ? s.ownerId : null,
            ),
        P = n === !0 ? "me" : n,
        J =
            P && (P === "me" ? I : (s.repostedBy || []).includes(P))
                ? G(l, P)
                : null,
        V =
            P === "me"
                ? s.repostAt
                : (w = s.repostAtBy) == null
                  ? void 0
                  : w[P];
    return e.jsxs("article", {
        className: `th-item ${t ? "is-root" : ""}${J ? " has-rp" : ""}`,
        children: [
            J &&
                e.jsxs("div", {
                    className: "th-rpline",
                    children: [
                        e.jsx("i", {
                            className: "th-rpico",
                            "aria-hidden": "true",
                            children: e.jsx(Ee, { size: 14, strokeWidth: 2 }),
                        }),
                        e.jsxs("span", { children: [J.name, " 转发了"] }),
                        e.jsx("em", { children: be(V || s.createdAt) }),
                    ],
                }),
            e.jsxs("div", {
                className: "th-gutter",
                children: [
                    e.jsx("button", {
                        className: "btn-plain",
                        onClick: () => i.openProfile(s.ownerId),
                        "aria-label": "打开主页",
                        children: e.jsx(se, {
                            src: u.avatar,
                            name: u.name,
                            size: 38,
                        }),
                    }),
                    v.length > 0 &&
                        !t &&
                        e.jsx("span", { className: "th-line" }),
                    z.length > 0 &&
                        !t &&
                        e.jsx("span", {
                            className: "th-faces",
                            children: z.map((T, E) =>
                                e.jsx(
                                    se,
                                    {
                                        src: T.avatar,
                                        name: T.name,
                                        size: 18,
                                        className: `th-face i${E}`,
                                    },
                                    E,
                                ),
                            ),
                        }),
                ],
            }),
            e.jsxs("div", {
                className: "th-main",
                children: [
                    e.jsxs("header", {
                        className: "th-head",
                        children: [
                            e.jsx("button", {
                                className: "th-name btn-plain",
                                onClick: () => i.openProfile(s.ownerId),
                                children: u.name,
                            }),
                            u.stranger &&
                                e.jsx("span", {
                                    className: "th-rec",
                                    children: "推荐",
                                }),
                            e.jsxs("span", {
                                className: "th-time",
                                children: [
                                    be(s.createdAt),
                                    s.editedAt ? " · 已编辑" : "",
                                ],
                            }),
                            s.deletedAt
                                ? e.jsx("span", {
                                      className: "th-flag",
                                      children: "已删除",
                                  })
                                : s.onlyMe
                                  ? e.jsx("span", {
                                        className: "th-flag",
                                        children: "仅自己可见",
                                    })
                                  : null,
                            e.jsx("button", {
                                className: "th-more btn-plain",
                                onClick: (T) => {
                                    (T.stopPropagation(), c(!0));
                                },
                                "aria-label": "更多操作",
                                children: e.jsx(Ke, { size: 17 }),
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: t ? "" : "th-tap",
                        onClick: t ? void 0 : F,
                        children: e.jsx(xn, {
                            post: s,
                            onOpenLightbox: i.openLightbox,
                        }),
                    }),
                    e.jsxs("div", {
                        className: "th-actions counts",
                        children: [
                            e.jsxs("button", {
                                onClick: (T) => {
                                    (T.stopPropagation(), g((E) => !E));
                                },
                                "aria-label": "点赞",
                                className: h ? "on liked" : "",
                                children: [
                                    e.jsx(Te, { size: 19, filled: h }),
                                    B > 0 && e.jsx("span", { children: Ne(B) }),
                                ],
                            }),
                            e.jsxs("button", {
                                onClick: (T) => {
                                    (T.stopPropagation(), F());
                                },
                                "aria-label": "回复",
                                children: [
                                    e.jsx(ts, { size: 19 }),
                                    v.length > 0 &&
                                        e.jsx("span", { children: v.length }),
                                ],
                            }),
                            e.jsxs("button", {
                                onClick: (T) => {
                                    (T.stopPropagation(),
                                        M || y(T.currentTarget));
                                },
                                "aria-label": I ? "已转发" : "转发",
                                "aria-haspopup": "menu",
                                className: I ? "on reposted" : "",
                                children: [
                                    e.jsx(Ee, {
                                        size: 20,
                                        strokeWidth: I ? 2.1 : 1.7,
                                    }),
                                    $ > 0 && e.jsx("span", { children: Ne($) }),
                                ],
                            }),
                            !M &&
                                e.jsx("button", {
                                    onClick: (T) => {
                                        (T.stopPropagation(), j());
                                    },
                                    "aria-label": "分享到聊天",
                                    children: e.jsx(Fs, {
                                        size: 18,
                                        strokeWidth: 1.9,
                                    }),
                                }),
                        ],
                    }),
                    s.reacting &&
                        e.jsx("div", {
                            className: "th-meta",
                            children: "正在扩散到时间线…",
                        }),
                ],
            }),
            A &&
                e.jsx(Yt, {
                    theme: "ig",
                    anchor: A,
                    onClose: () => y(null),
                    items: [
                        I
                            ? {
                                  key: "rp",
                                  label: "移除",
                                  icon: e.jsx(Ee, { size: 20 }),
                                  onClick: C,
                              }
                            : {
                                  key: "rp",
                                  label: "转发",
                                  icon: e.jsx(Ee, { size: 20 }),
                                  onClick: C,
                              },
                        {
                            key: "q",
                            label: "引用",
                            icon: e.jsx(tt, { size: 20 }),
                            onClick: () => i.quote(s.ownerId, s),
                        },
                    ],
                }),
            e.jsx(Ye, {
                open: k,
                onClose: () => c(!1),
                title: "这条动态",
                actions: [
                    !M && { label: "分享到聊天", onClick: j },
                    {
                        label: o.busy
                            ? "停止生成反响"
                            : "让大家看到这条 · 生成一轮反响",
                        onClick: () =>
                            o.busy ? o.stop() : o.run(s.ownerId, s),
                    },
                    { label: "编辑", onClick: () => i.editPost(s.ownerId, s) },
                    {
                        label: "删除",
                        destructive: !0,
                        onClick: () => {
                            N ? p(!0) : a(s.ownerId, s.id);
                        },
                    },
                ].filter(Boolean),
            }),
            e.jsx(Ye, {
                open: O,
                onClose: () => p(!1),
                title: `这条动态关联 ${N} 条记忆`,
                actions: [
                    {
                        label: "仅删除动态 · 保留记忆",
                        destructive: !0,
                        onClick: () => {
                            (a(s.ownerId, s.id),
                                r("动态已删除，关联记忆已保留"));
                        },
                    },
                    {
                        label: "动态与关联记忆一起删除",
                        destructive: !0,
                        onClick: () => {
                            (a(s.ownerId, s.id, { removeDerived: !0 }),
                                r(`已删除动态与 ${N} 条关联记忆`));
                        },
                    },
                ],
            }),
        ],
    });
}
function ys({
    c: s,
    child: t = !1,
    rootName: n = "",
    lineBelow: l = !1,
    replies: a = 0,
    state: d,
    nav: i,
    onReply: r,
    onMore: h,
    onLike: m,
}) {
    var y;
    const g = Oe(d, s),
        I = $s(s.text, s.tr),
        A = s.replyToName && (!t || s.replyToName !== n) ? s.replyToName : "";
    return e.jsxs("article", {
        className: `th-item th-reply ${t ? "is-child" : ""}`,
        children: [
            e.jsxs("div", {
                className: "th-gutter",
                children: [
                    e.jsx("button", {
                        className: "btn-plain",
                        onClick: () =>
                            g.altRef
                                ? i.openAlt(g.altRef, g.altOwner, g.suspect)
                                : g.charId && i.openProfile(g.charId),
                        "aria-label": "打开主页",
                        children: e.jsx(se, {
                            src: g.avatar,
                            name: g.name,
                            size: t ? 26 : 36,
                        }),
                    }),
                    l && e.jsx("span", { className: "th-line" }),
                ],
            }),
            e.jsxs("div", {
                className: "th-main",
                children: [
                    e.jsxs("header", {
                        className: "th-head",
                        children: [
                            e.jsx("span", {
                                className: "th-name",
                                children: g.name,
                            }),
                            e.jsx("span", {
                                className: "th-time",
                                children: be(s.createdAt),
                            }),
                            e.jsx("button", {
                                className: "th-more btn-plain",
                                onClick: () => h(s),
                                "aria-label": "更多操作",
                                children: e.jsx(Ke, { size: 15 }),
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "th-text",
                        children: [
                            A &&
                                e.jsxs("span", {
                                    className: "th-at",
                                    children: ["@", A, " "],
                                }),
                            e.jsx(es, { text: I.text }),
                        ],
                    }),
                    s.author !== "me" &&
                        e.jsx(ze, {
                            className: "th-trans",
                            charId: g.charId || null,
                            text: I.text,
                            known: I.tr,
                        }),
                    (y = s.likedBy) != null && y.length
                        ? e.jsxs("div", {
                              className: "th-liked-by",
                              children: [
                                  e.jsx(Te, { size: 11, filled: !0 }),
                                  s.likedBy.map((C) => G(d, C).name).join("、"),
                                  " 赞了",
                              ],
                          })
                        : null,
                    e.jsxs("div", {
                        className: "th-actions counts th-reply-acts",
                        children: [
                            e.jsxs("button", {
                                className: s.likedByMe ? "on liked" : "",
                                onClick: () => m(s),
                                "aria-label": "点赞",
                                children: [
                                    e.jsx(Te, {
                                        size: 17,
                                        filled: !!s.likedByMe,
                                    }),
                                    s.likes > 0 &&
                                        e.jsx("span", {
                                            children: Ne(s.likes),
                                        }),
                                ],
                            }),
                            e.jsxs("button", {
                                onClick: () => r(s),
                                "aria-label": "回复",
                                children: [
                                    e.jsx(ts, { size: 17 }),
                                    a > 0 && e.jsx("span", { children: a }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function jn({ ownerId: s, postId: t }) {
    var V;
    const {
            state: n,
            instaAppendComment: l,
            instaRemoveComment: a,
            instaUpdatePost: d,
        } = le(),
        i = he(),
        r = ye(),
        h = ms(),
        [m, g] = x.useState(""),
        [I, A] = x.useState(() => new Set()),
        [y, C] = x.useState(null),
        [$, k] = x.useState(null),
        c = x.useRef(null),
        O = x.useRef(null),
        p = os(),
        o = Ts({
            value: m,
            setValue: g,
            candidates: p,
            inputRef: c,
            skin: "insta",
        }),
        u = x.useRef(null);
    x.useEffect(() => {
        if (h.busy || !u.current) return;
        const { post: w, opts: T } = u.current;
        ((u.current = null), h.run(s, w, T));
    }, [h.busy]);
    const N = (
            (s === "me"
                ? n.insta.me
                : String(s).startsWith("pub:")
                  ? ((V = n.insta.publics) == null
                        ? void 0
                        : V[String(s).slice(4)]) || { posts: [] }
                  : String(s).startsWith("alt:")
                    ? pe(n, "insta", s) || { posts: [] }
                    : n.insta.chars[s] || { posts: [] }
            ).posts || []
        ).find((w) => w.id === t),
        z = x.useMemo(
            () => Wt((N == null ? void 0 : N.comments) || []),
            [N == null ? void 0 : N.comments],
        ),
        F = ((N == null ? void 0 : N.comments) || []).length,
        M = (w) =>
            d(s, t, {
                comments: ((N == null ? void 0 : N.comments) || []).map((T) =>
                    T.id === w.id
                        ? {
                              ...T,
                              likedByMe: !T.likedByMe,
                              likes: Math.max(
                                  0,
                                  (T.likes || 0) + (T.likedByMe ? -1 : 1),
                              ),
                          }
                        : T,
                ),
                __silent: !0,
            }),
        B = G(n, s),
        j =
            s === "me" || String(s).startsWith("pub:")
                ? ""
                : de(s)
                  ? n.characters.some((w) => w.id === ve(n, "insta", s))
                      ? ve(n, "insta", s)
                      : ""
                  : n.characters.some((w) => w.id === s)
                    ? s
                    : "",
        P = (w) => {
            const T = Oe(n, w);
            (C({ id: w.id, name: T.name }), requestAnimationFrame(() => At(c)));
        },
        J = () => {
            if (!m.trim() || !N) return;
            const w = m.trim(),
                T = n.insta.me.nickname || Re(n.me),
                E = we("cc_"),
                Q = zs(w, p);
            l(s, t, {
                id: E,
                name: T,
                text: w,
                avatar: ce(n, "me"),
                author: "me",
                replyToId: (y == null ? void 0 : y.id) || null,
                replyToName: (y == null ? void 0 : y.name) || null,
                ...(Q.length ? { mentions: Q } : null),
            });
            const H = {};
            j && (H[j] = "她在你的帖子下评论了");
            const U = y
                ? (N.comments || []).find((ue) => ue.id === y.id)
                : null;
            (U == null ? void 0 : U.author) === "char" &&
                U.charId &&
                (H[U.charId] = "她回复了你的评论");
            for (const ue of Q)
                (n.characters || []).some((je) => je.id === ue) &&
                    (H[ue] = "她在评论里 @ 了你");
            const q = {
                    id: E,
                    text: w,
                    replyToName: (y == null ? void 0 : y.name) || "",
                },
                oe = {
                    ...N,
                    comments: [
                        ...(N.comments || []),
                        {
                            id: E,
                            name: T,
                            text: w,
                            author: "me",
                            replyToId: (y == null ? void 0 : y.id) || null,
                            replyToName: (y == null ? void 0 : y.name) || null,
                        },
                    ],
                };
            (h.busy
                ? ((u.current = { post: oe, opts: { focus: q, notify: H } }),
                  h.stop())
                : h.run(s, oe, { focus: q, notify: H }),
                g(""),
                C(null),
                requestAnimationFrame(() => {
                    O.current && (O.current.scrollTop = O.current.scrollHeight);
                }));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, {
                title: "帖子",
                right: N
                    ? e.jsx("button", {
                          className: `insta-icon-button ${h.busy ? "is-busy" : ""}`,
                          onClick: () => (h.busy ? h.stop() : h.run(s, N)),
                          "aria-label": h.busy ? "停止生成" : "生成一轮反响",
                          title: h.busy ? "停止生成" : "生成一轮反响",
                          children: h.busy
                              ? e.jsx(ss, { size: 18 })
                              : e.jsx(nt, { size: 18 }),
                      })
                    : null,
            }),
            e.jsx("div", {
                className: "th-page-scroll",
                ref: O,
                children: N
                    ? e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(_e, {
                                  post: { ...N, ownerId: s },
                                  root: !0,
                              }),
                              e.jsx("div", {
                                  className: "th-replies-head",
                                  children: F ? `${F} 条回复` : "还没有人回复",
                              }),
                              z.map((w) => {
                                  const T = I.has(w.id),
                                      E = T ? w.replies : w.replies.slice(0, 2),
                                      Q = w.replies.length - E.length,
                                      H = Oe(n, w).name,
                                      U = {
                                          state: n,
                                          nav: i,
                                          onReply: P,
                                          onMore: k,
                                          onLike: M,
                                      };
                                  return e.jsxs(
                                      "div",
                                      {
                                          className: "th-group",
                                          children: [
                                              e.jsx(ys, {
                                                  c: w,
                                                  replies: w.replies.length,
                                                  ...U,
                                              }),
                                              (E.length > 0 || Q > 0) &&
                                                  e.jsxs("div", {
                                                      className: "th-children",
                                                      children: [
                                                          E.map((q) =>
                                                              e.jsx(
                                                                  ys,
                                                                  {
                                                                      c: q,
                                                                      child: !0,
                                                                      rootName:
                                                                          H,
                                                                      ...U,
                                                                  },
                                                                  q.id,
                                                              ),
                                                          ),
                                                          Q > 0 &&
                                                              e.jsxs("button", {
                                                                  className:
                                                                      "th-more-replies btn-plain",
                                                                  onClick: () =>
                                                                      A(
                                                                          (q) =>
                                                                              new Set(
                                                                                  [
                                                                                      ...q,
                                                                                      w.id,
                                                                                  ],
                                                                              ),
                                                                      ),
                                                                  children: [
                                                                      e.jsx(
                                                                          "i",
                                                                          {
                                                                              className:
                                                                                  "th-more-dash",
                                                                          },
                                                                      ),
                                                                      "查看另外 ",
                                                                      Q,
                                                                      " 条回复",
                                                                  ],
                                                              }),
                                                          T &&
                                                              w.replies.length >
                                                                  2 &&
                                                              e.jsxs("button", {
                                                                  className:
                                                                      "th-more-replies btn-plain",
                                                                  onClick: () =>
                                                                      A((q) => {
                                                                          const oe =
                                                                              new Set(
                                                                                  q,
                                                                              );
                                                                          return (
                                                                              oe.delete(
                                                                                  w.id,
                                                                              ),
                                                                              oe
                                                                          );
                                                                      }),
                                                                  children: [
                                                                      e.jsx(
                                                                          "i",
                                                                          {
                                                                              className:
                                                                                  "th-more-dash",
                                                                          },
                                                                      ),
                                                                      "收起回复",
                                                                  ],
                                                              }),
                                                      ],
                                                  }),
                                          ],
                                      },
                                      w.id,
                                  );
                              }),
                          ],
                      })
                    : e.jsx("div", {
                          className: "th-gone",
                          children: "这条动态已经删掉了",
                      }),
            }),
            y &&
                e.jsxs("div", {
                    className: "th-replying",
                    children: [
                        e.jsxs("span", { children: ["回复 @", y.name] }),
                        e.jsx("button", {
                            className: "btn-plain",
                            onClick: () => C(null),
                            "aria-label": "取消回复",
                            children: e.jsx(Me, { size: 14 }),
                        }),
                    ],
                }),
            o.panel,
            h.busy &&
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
                                onClick: () => {
                                    ((u.current = null), h.stop());
                                },
                                children: "停止",
                            }),
                        ],
                    }),
                }),
            e.jsxs("div", {
                className: "th-compose",
                children: [
                    e.jsx(se, { src: ce(n, "me"), name: "我", size: 30 }),
                    e.jsx("input", {
                        ref: c,
                        value: m,
                        ...o.bind,
                        onKeyDown: o.keyDown((w) => {
                            w.key === "Enter" && J();
                        }),
                        placeholder: y ? `回复 ${y.name}…` : `回复 ${B.name}…`,
                    }),
                    e.jsx("button", {
                        className: "th-at-btn btn-plain",
                        onClick: o.trigger,
                        "aria-label": "提到别人",
                        children: e.jsx(Os, { size: 18 }),
                    }),
                    e.jsx("button", {
                        className: "th-send",
                        onClick: J,
                        disabled: !m.trim(),
                        "aria-label": "发送",
                        children: e.jsx(Fs, { size: 18 }),
                    }),
                ],
            }),
            e.jsx(Ye, {
                open: !!$,
                onClose: () => k(null),
                title: "这条回复",
                message: $ ? String($.text).slice(0, 40) : void 0,
                actions: [
                    { label: "回复 TA", onClick: () => P($) },
                    {
                        label: "删除",
                        destructive: !0,
                        onClick: () => {
                            (a(s, t, $.id),
                                r(
                                    $.replyCount > 0
                                        ? "已删除；它下面的回复升成了独立评论"
                                        : "已删除",
                                ));
                        },
                    },
                ],
            }),
        ],
    });
}
const bn = [
    ["posts", "动态"],
    ["replies", "回复"],
    ["media", "媒体"],
    ["reposts", "转发"],
];
function ws({ ownerId: s, root: t = !1 }) {
    var us;
    const {
            state: n,
            instaSetMe: l,
            instaSetChar: a,
            instaToggleFollow: d,
            instaAppendPost: i,
            socialAddAlt: r,
            socialPatchAlt: h,
        } = le(),
        m = he(),
        g = ye(),
        I = ns(),
        A = Es(`insta:batch:${s}`),
        { v: y, readOnly: C } = ge(),
        $ = de(s),
        k = $ ? ve(n, "insta", s) : s,
        c = k === "me",
        O = k === y,
        p = c && !C,
        o = c ? null : n.characters.find((b) => b.id === k),
        u = String(s).startsWith("pub:"),
        v = u
            ? ((us = n.insta.publics) == null
                  ? void 0
                  : us[String(s).slice(4)]) || { posts: [] }
            : $
              ? pe(n, "insta", s)
              : c
                ? n.insta.me
                : n.insta.chars[k] || {
                      nickname: null,
                      username: null,
                      bio: null,
                      avatar: null,
                      followers: null,
                      posts: [],
                  },
        [N, z] = x.useState(!1),
        F = x.useRef(null),
        [M, B] = x.useState(!1),
        [j, P] = x.useState("posts"),
        [J, V] = x.useState(!1),
        w = G(n, s),
        T = C && k === y,
        E = x.useMemo(
            () =>
                as(n, "insta", k, {
                    all: T,
                    nameOf: (b) =>
                        b === "me"
                            ? Re(n.me)
                            : Ie(n.characters.find((_) => _.id === b) || {}),
                }),
            [n.insta, n.characters, n.me, k, T],
        ),
        Q = !O && (n.insta.me.following || []).includes($ ? s : k),
        H = (b) => {
            const _ = "bio" in b && !("bioTr" in b) ? { ...b, bioTr: "" } : b;
            if ($) {
                const { username: Y, ...ee } = _;
                h("insta", k, $, "username" in _ ? { ...ee, handle: Y } : ee);
                return;
            }
            c ? l(_) : a(k, _);
        },
        U = async (b) => {
            var ee;
            const _ = (ee = b.target.files) == null ? void 0 : ee[0];
            if (((b.target.value = ""), !_)) return;
            const Y = await It(
                _,
                { aspect: 1, shape: "circle", title: "头像" },
                { note: "Insta 头像" },
            );
            Y && H({ avatar: Y });
        },
        q = Ce.usableLane(n.api.insta, n.api.chat),
        oe = o ? is(n, o, { ref: s }) : null,
        ue = (b, _) =>
            b != null && b.aborted
                ? (g("已停止生成"), !1)
                : b != null && b.skipped
                  ? !1
                  : b != null && b.error
                    ? (g(b.error.message, "error"), !1)
                    : (_ && g(_), !0),
        je = async (b = {}) => {
            var ee, L;
            if (((X.current = b), !o)) return;
            if (!(q != null && q.baseUrl)) {
                g("先在 API 设置里配好聊天或 Insta 通道", "error");
                return;
            }
            const _ = await I.run(async (re) => {
                    const ie = await Ce.insta(q, js(oe), {
                            fallback: n.api.chat,
                            signal: re,
                        }),
                        xe = bs(He(ie.content), {
                            forbiddenUsernames: [o.wechatId],
                        });
                    if (!xe)
                        throw new Error(
                            "主页结果格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    return (
                        H({
                            nickname: xe.nickname,
                            username: xe.username,
                            bio: xe.bio,
                            bioTr: xe.bioTr,
                            followers: xe.followers,
                            ...(xe.direction
                                ? { direction: xe.direction }
                                : {}),
                        }),
                        !0
                    );
                }),
                Y = Number(((ee = X.current) == null ? void 0 : ee.posts) ?? 3);
            ue(_, "主页已刷新") &&
                Y > 0 &&
                (await A.run([{ char: o, ref: s !== o.id ? s : void 0 }], {
                    count: Y,
                    comments: Ze((L = X.current) == null ? void 0 : L.comments),
                }));
        },
        [S, f] = x.useState(!1),
        [R, D] = x.useState(!1),
        X = x.useRef(null),
        te = async (b = {}) => {
            o &&
                (await A.run([{ char: o, ref: s !== o.id ? s : void 0 }], {
                    count: Math.max(1, Number(b.count) || 5),
                    comments: Ze(b.comments),
                }));
        },
        W = x.useRef(!1);
    x.useEffect(() => {
        c ||
            W.current ||
            !o ||
            v.followers != null ||
            !(q != null && q.baseUrl) ||
            ((W.current = !0),
            I.run(async (b) => {
                const _ = await Ce.insta(q, js(oe), {
                        fallback: n.api.chat,
                        signal: b,
                    }),
                    Y = bs(He(_.content), { forbiddenUsernames: [o.wechatId] });
                if (!Y) throw new Error("主页资料格式不合格");
                return (
                    H({
                        nickname: Y.nickname,
                        username: Y.username,
                        bio: Y.bio,
                        bioTr: Y.bioTr,
                        followers: Y.followers,
                        ...(Y.direction ? { direction: Y.direction } : {}),
                    }),
                    !0
                );
            }).then((b) => {
                if (b != null && b.error) {
                    console.warn("[insta] 自动补主页资料失败", b.error);
                    return;
                }
                b != null &&
                    b.value &&
                    !(v.posts || []).length &&
                    A.run([{ char: o }], { count: 3 });
            }));
    }, [s, c, v.followers, q == null ? void 0 : q.baseUrl]);
    const Z = y === "me" && de(s) && v.private === !0 && v.approvedHer !== !0,
        K = x.useMemo(
            () =>
                (Z ? [] : v.posts || [])
                    .filter((b) => T || !(b.onlyMe || b.deletedAt))
                    .map((b) => ({
                        ...b,
                        ownerId: s,
                        ownerKind: c ? "me" : u ? "pub" : "char",
                    }))
                    .sort((b, _) => (_.createdAt || 0) - (b.createdAt || 0)),
            [v.posts, s, c, T, Z],
        ),
        ne = x.useMemo(
            () =>
                Mn(
                    [...(v.posts || [])].sort(
                        (b, _) => (_.createdAt || 0) - (b.createdAt || 0),
                    ),
                ),
            [v.posts],
        ),
        me = x.useMemo(() => {
            var Y;
            const b = [],
                _ = (ee, L) => {
                    for (const re of L || [])
                        for (const ie of re.comments || [])
                            (c
                                ? ie.author === "me"
                                : ie.author === "char" && ie.charId === s) &&
                                b.push({ comment: ie, post: re, hostId: ee });
                };
            _("me", n.insta.me.posts);
            for (const ee of n.characters)
                _(ee.id, (Y = n.insta.chars[ee.id]) == null ? void 0 : Y.posts);
            return b.sort(
                (ee, L) =>
                    (L.comment.createdAt || 0) - (ee.comment.createdAt || 0),
            );
        }, [n.insta, n.characters, s, c]),
        ae = x.useMemo(() => {
            var ee;
            if ($ || u) return [];
            const b = [],
                _ = (L, re) => {
                    for (const ie of re || [])
                        (c
                            ? ie.repostedByMe
                            : (ie.repostedBy || []).includes(k)) &&
                            b.push({
                                ...ie,
                                ownerId: L,
                                ownerKind: L === "me" ? "me" : "char",
                            });
                };
            _("me", n.insta.me.posts);
            for (const L of n.characters)
                _(L.id, (ee = n.insta.chars[L.id]) == null ? void 0 : ee.posts);
            for (const [L, re] of Object.entries(n.insta.publics || {}))
                _(`pub:${L}`, re.posts);
            const Y = (L) => {
                var re;
                return (
                    (c
                        ? L.repostAt
                        : (re = L.repostAtBy) == null
                          ? void 0
                          : re[k]) ||
                    L.createdAt ||
                    0
                );
            };
            return b.sort((L, re) => Y(re) - Y(L));
        }, [n.insta, n.characters, k, c, $, u]),
        ke = (n.insta.me.following || []).length,
        Ae = x.useMemo(
            () =>
                c
                    ? (n.characters || []).slice(0, 3).map((b) => G(n, b.id))
                    : u
                      ? Q
                          ? [G(n, "me")]
                          : []
                      : [G(n, "me")],
            [c, u, Q, n],
        ),
        De = () => m.share(In(w, K.length, s), c || $ ? null : k),
        We = I.busy || A.busy,
        Ge = (
            c || u
                ? []
                : [
                      {
                          title: "内容生成",
                          foot: "只影响这个号在 Insta 上的内容，不会发到聊天里",
                          items: (We
                              ? [
                                    {
                                        label: "停止生成",
                                        destructive: !0,
                                        onClick: () =>
                                            A.busy ? A.stop() : I.stop(),
                                    },
                                ]
                              : [
                                    {
                                        label: "让 TA 发一批动态",
                                        sub: "可设置动态与评论数量",
                                        onClick: () => f(!0),
                                    },
                                    {
                                        label: "重新生成主页资料",
                                        sub: "昵称、简介、粉丝数，可同时发布动态",
                                        onClick: () => D(!0),
                                    },
                                    !C && {
                                        label: "资料 / 生成方向",
                                        sub: "看或改模型往哪个方向写这个号",
                                        onClick: () => z(!0),
                                    },
                                ]
                          ).filter(Boolean),
                      },
                      !C && {
                          title: "分享",
                          items: [{ label: "分享到聊天", onClick: De }],
                      },
                      !C &&
                          $ &&
                          (() => {
                              const b = As(n, "insta", k).find(
                                  (_) => _.id === $,
                              );
                              return (
                                  !!(b != null && b.fromGen) && b.linked === !0
                              );
                          })() && {
                              title: "账号",
                              foot: "解除后，这个账号不再出现在 TA 的资料与查手机中；再次点到时会重新询问。",
                              items: [
                                  {
                                      label: "解除绑定",
                                      destructive: !0,
                                      onClick: () => {
                                          (h("insta", k, $, { linked: !1 }),
                                              g("已解除绑定"),
                                              m.pop());
                                      },
                                  },
                              ],
                          },
                  ]
        ).filter((b) => b && b.items.length);
    return e.jsxs(e.Fragment, {
        children: [
            t
                ? e.jsx(cs, {
                      account: {
                          handle: w.handle,
                          onClick:
                              E.length > 1 || (O && !C)
                                  ? () => m.openAccounts(s)
                                  : null,
                      },
                      right: Ge.length
                          ? e.jsx("button", {
                                className: "insta-icon-button",
                                onClick: () => V(!0),
                                "aria-label": "更多操作",
                                children: e.jsx(Ke, { size: 19 }),
                            })
                          : null,
                  })
                : e.jsx($e, {
                      title: `@${w.handle}`,
                      right: Ge.length
                          ? e.jsx("button", {
                                className: "insta-icon-button",
                                onClick: () => V(!0),
                                "aria-label": "更多操作",
                                children: e.jsx(Ke, { size: 19 }),
                            })
                          : null,
                  }),
            e.jsxs("div", {
                className: "insta-scroll",
                children: [
                    w.alt &&
                        w.why &&
                        e.jsxs("div", {
                            className: "insta-accwhy",
                            children: [
                                e.jsx("b", { children: "这个号是干嘛的：" }),
                                w.why,
                            ],
                        }),
                    e.jsxs("div", {
                        className: "th-profile ig-prof",
                        children: [
                            e.jsxs("div", {
                                className: "ig-prof-top",
                                children: [
                                    e.jsx("button", {
                                        className: "btn-plain ig-prof-av",
                                        onClick: () => p && B(!0),
                                        "aria-label": "头像",
                                        children: e.jsx(se, {
                                            src: w.avatar,
                                            name: w.name,
                                            size: 84,
                                        }),
                                    }),
                                    e.jsxs("div", {
                                        className: "ig-prof-stats",
                                        children: [
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx("b", {
                                                        children: K.length,
                                                    }),
                                                    e.jsx("em", {
                                                        children: "动态",
                                                    }),
                                                ],
                                            }),
                                            e.jsxs("button", {
                                                className: "btn-plain",
                                                onClick: () => p && z(!0),
                                                children: [
                                                    e.jsx("b", {
                                                        children: Ne(
                                                            w.followers ?? "—",
                                                        ),
                                                    }),
                                                    e.jsx("em", {
                                                        children: "关注者",
                                                    }),
                                                ],
                                            }),
                                            c &&
                                                e.jsxs("button", {
                                                    className: "btn-plain",
                                                    onClick: () =>
                                                        m.openPeople(
                                                            "following",
                                                        ),
                                                    children: [
                                                        e.jsx("b", {
                                                            children: ke,
                                                        }),
                                                        e.jsx("em", {
                                                            children:
                                                                "正在关注",
                                                        }),
                                                    ],
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "ig-prof-id",
                                children: [
                                    e.jsx("button", {
                                        className: "th-profile-name btn-plain",
                                        onClick: () => p && z(!0),
                                        children: w.name,
                                    }),
                                    e.jsxs("button", {
                                        className:
                                            "th-profile-handle btn-plain",
                                        onClick: () => p && z(!0),
                                        children: [
                                            "@",
                                            w.handle,
                                            e.jsx("span", {
                                                className: "th-domain",
                                                children: "litot.social",
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsx("button", {
                                className: "th-profile-bio btn-plain",
                                onClick: () => p && z(!0),
                                children:
                                    w.bio || (p ? "添加个人简介" : "暂无简介"),
                            }),
                            !c &&
                                !u &&
                                w.bio &&
                                e.jsx(ze, {
                                    className: "th-trans th-profile-trans",
                                    charId: (o == null ? void 0 : o.id) || null,
                                    text: w.bio,
                                    known: w.bioTr,
                                }),
                            c &&
                                Ae.length > 0 &&
                                e.jsxs("div", {
                                    className: "ig-prof-known",
                                    children: [
                                        e.jsx("span", {
                                            className: "th-follower-faces",
                                            children: Ae.map((b, _) =>
                                                e.jsx(
                                                    se,
                                                    {
                                                        src: b.avatar,
                                                        name: b.name,
                                                        size: 20,
                                                    },
                                                    _,
                                                ),
                                            ),
                                        }),
                                        e.jsx("span", {
                                            children: `${Ae.map((b) => b.name)
                                                .slice(0, 2)
                                                .join(
                                                    "、",
                                                )}${Ae.length > 2 ? " 等人" : ""} 关注了你`,
                                        }),
                                    ],
                                }),
                            e.jsx("div", {
                                className: "th-profile-actions",
                                children: O
                                    ? C
                                        ? null
                                        : e.jsxs(e.Fragment, {
                                              children: [
                                                  e.jsx("button", {
                                                      className: "th-btn",
                                                      onClick: () => z(!0),
                                                      children: "编辑个人资料",
                                                  }),
                                                  e.jsx("button", {
                                                      className: "th-btn",
                                                      onClick: De,
                                                      children: "分享个人主页",
                                                  }),
                                              ],
                                          })
                                    : e.jsxs(e.Fragment, {
                                          children: [
                                              !C &&
                                                  e.jsx("button", {
                                                      className: `th-btn ${Q ? "" : "solid"}`,
                                                      onClick: () => d(s),
                                                      children: Q
                                                          ? "已关注"
                                                          : "关注",
                                                  }),
                                              !u &&
                                                  !$ &&
                                                  e.jsx("button", {
                                                      className: "th-btn",
                                                      onClick: () =>
                                                          m.openDm(
                                                              s === "me"
                                                                  ? y
                                                                  : s,
                                                          ),
                                                      children: "发消息",
                                                  }),
                                          ],
                                      }),
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "th-tabs",
                        children: bn.map(([b, _]) =>
                            e.jsx(
                                "button",
                                {
                                    className: j === b ? "on" : "",
                                    onClick: () => P(b),
                                    children: _,
                                },
                                b,
                            ),
                        ),
                    }),
                    j === "posts" &&
                        (K.length === 0
                            ? Z
                                ? e.jsx(fe, {
                                      title: "这是私密账户",
                                      hint: "对方同意后才能看到动态。",
                                  })
                                : e.jsx(fe, {
                                      title: "还没有动态",
                                      hint:
                                          c || C
                                              ? void 0
                                              : "在右上角 ⋯ 里可以让 TA 发一条",
                                  })
                            : K.map((b) => e.jsx(_e, { post: b }, b.id))),
                    j === "reposts" &&
                        (ae.length === 0
                            ? e.jsx(fe, { title: "还没有转发" })
                            : ae.map((b) =>
                                  e.jsx(
                                      _e,
                                      { post: b, repostLine: c ? "me" : k },
                                      `${b.ownerId}:${b.id}`,
                                  ),
                              )),
                    j === "replies" &&
                        (me.length === 0
                            ? e.jsx(fe, { title: "还没有在别人那里说过话" })
                            : me.map(({ comment: b, post: _, hostId: Y }) => {
                                  var L;
                                  const ee = G(n, Y);
                                  return e.jsxs(
                                      "button",
                                      {
                                          className:
                                              "th-item th-reply-card btn-plain",
                                          onClick: () => m.openThread(Y, _.id),
                                          children: [
                                              e.jsx("div", {
                                                  className: "th-gutter",
                                                  children: e.jsx(se, {
                                                      src: w.avatar,
                                                      name: w.name,
                                                      size: 34,
                                                  }),
                                              }),
                                              e.jsxs("div", {
                                                  className: "th-main",
                                                  children: [
                                                      e.jsxs("header", {
                                                          className: "th-head",
                                                          children: [
                                                              e.jsx("span", {
                                                                  className:
                                                                      "th-name",
                                                                  children:
                                                                      w.name,
                                                              }),
                                                              e.jsx("span", {
                                                                  className:
                                                                      "th-time",
                                                                  children: be(
                                                                      b.createdAt,
                                                                  ),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("div", {
                                                          className: "th-text",
                                                          children: [
                                                              b.replyToName &&
                                                                  e.jsxs(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "th-at",
                                                                          children:
                                                                              [
                                                                                  "@",
                                                                                  b.replyToName,
                                                                                  " ",
                                                                              ],
                                                                      },
                                                                  ),
                                                              b.text,
                                                          ],
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "th-quoted",
                                                          children: [
                                                              "回复 ",
                                                              ee.name,
                                                              " 的动态：",
                                                              (_.kind ===
                                                              "textcard"
                                                                  ? (L =
                                                                        _.card) ==
                                                                    null
                                                                      ? void 0
                                                                      : L.title
                                                                  : _.body ||
                                                                    _.caption) ||
                                                                  "[图片]",
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      },
                                      b.id,
                                  );
                              })),
                    j === "media" &&
                        (ne.length === 0
                            ? e.jsx(fe, { title: "还没有图片或文字" })
                            : e.jsx("div", {
                                  className: "ig-media",
                                  children: ne.map(({ label: b, posts: _ }) => {
                                      var ee;
                                      const Y = new Date(
                                          ((ee = _[0]) == null
                                              ? void 0
                                              : ee.createdAt) || Date.now(),
                                      );
                                      return e.jsxs(
                                          "section",
                                          {
                                              className: "ig-media-sec",
                                              children: [
                                                  e.jsxs("header", {
                                                      className: "ig-media-h",
                                                      children: [
                                                          e.jsx("b", {
                                                              children: String(
                                                                  Y.getDate(),
                                                              ).padStart(
                                                                  2,
                                                                  "0",
                                                              ),
                                                          }),
                                                          e.jsxs("span", {
                                                              children: [
                                                                  e.jsxs("em", {
                                                                      children:
                                                                          [
                                                                              Y.getMonth() +
                                                                                  1,
                                                                              " 月",
                                                                              Y.getFullYear() !==
                                                                              new Date().getFullYear()
                                                                                  ? ` · ${Y.getFullYear()}`
                                                                                  : "",
                                                                          ],
                                                                  }),
                                                                  e.jsx("i", {
                                                                      children:
                                                                          b,
                                                                  }),
                                                              ],
                                                          }),
                                                          e.jsxs("small", {
                                                              children: [
                                                                  _.length,
                                                                  " 条",
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                                  e.jsx("div", {
                                                      className:
                                                          "ig-media-grid",
                                                      children: _.map((L) => {
                                                          var fs, ps;
                                                          const re = Fe(L),
                                                              ie = re[0],
                                                              xe =
                                                                  L.kind ===
                                                                  "textcard"
                                                                      ? [
                                                                            (fs =
                                                                                L.card) ==
                                                                            null
                                                                                ? void 0
                                                                                : fs.title,
                                                                            (ps =
                                                                                L.card) ==
                                                                            null
                                                                                ? void 0
                                                                                : ps.body,
                                                                        ]
                                                                            .filter(
                                                                                Boolean,
                                                                            )
                                                                            .join(
                                                                                " ",
                                                                            )
                                                                      : L.body ||
                                                                        L.caption ||
                                                                        "";
                                                          return e.jsxs(
                                                              "button",
                                                              {
                                                                  className: `btn-plain ig-media-cell ${L.kind === "photo" ? "is-photo" : "is-text"}`,
                                                                  onClick:
                                                                      () => {
                                                                          L.kind ===
                                                                              "photo" &&
                                                                          re.length ===
                                                                              1 &&
                                                                          ie !=
                                                                              null &&
                                                                          ie.ref
                                                                              ? m.openLightbox(
                                                                                    {
                                                                                        src: ie.ref,
                                                                                    },
                                                                                )
                                                                              : m.openThread(
                                                                                    s,
                                                                                    L.id,
                                                                                );
                                                                      },
                                                                  children: [
                                                                      L.kind ===
                                                                      "photo"
                                                                          ? ie !=
                                                                                null &&
                                                                            ie.ref
                                                                              ? e.jsx(
                                                                                    Se,
                                                                                    {
                                                                                        src: ie.ref,
                                                                                        alt: "",
                                                                                    },
                                                                                )
                                                                              : e.jsx(
                                                                                    ls,
                                                                                    {
                                                                                        desc: "",
                                                                                    },
                                                                                )
                                                                          : e.jsx(
                                                                                "span",
                                                                                {
                                                                                    className:
                                                                                        "ig-media-text",
                                                                                    children:
                                                                                        xe.slice(
                                                                                            0,
                                                                                            90,
                                                                                        ),
                                                                                },
                                                                            ),
                                                                      re.length >
                                                                          1 &&
                                                                          e.jsxs(
                                                                              "span",
                                                                              {
                                                                                  className:
                                                                                      "ig-media-multi",
                                                                                  "aria-label": `${re.length} 张`,
                                                                                  children:
                                                                                      [
                                                                                          e.jsx(
                                                                                              "i",
                                                                                              {},
                                                                                          ),
                                                                                          e.jsx(
                                                                                              "i",
                                                                                              {},
                                                                                          ),
                                                                                      ],
                                                                              },
                                                                          ),
                                                                      e.jsxs(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "ig-media-likes",
                                                                              children:
                                                                                  [
                                                                                      e.jsx(
                                                                                          Te,
                                                                                          {
                                                                                              size: 10,
                                                                                              filled: !0,
                                                                                          },
                                                                                      ),
                                                                                      Ne(
                                                                                          L.likes ||
                                                                                              0,
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      ),
                                                                  ],
                                                              },
                                                              L.id,
                                                          );
                                                      }),
                                                  }),
                                              ],
                                          },
                                          b,
                                      );
                                  }),
                              })),
                ],
            }),
            e.jsx(Sn, {
                open: J,
                onClose: () => V(!1),
                title: c ? "我的主页" : w.name,
                message: I.busy || A.busy ? "正在生成，可以随时停止" : void 0,
                groups: Ge,
            }),
            e.jsx(qe, {
                open: S,
                onClose: () => f(!1),
                app: "insta-profile-posts",
                title: "发布动态",
                fields: [
                    {
                        key: "count",
                        label: "动态数量",
                        min: 1,
                        max: 10,
                        def: 5,
                    },
                    {
                        key: "comments",
                        label: "评论数量",
                        hint: "每条动态的评论条数（约）",
                        min: 2,
                        max: 12,
                        def: 6,
                    },
                ],
                onStart: te,
            }),
            e.jsx(qe, {
                open: R,
                onClose: () => D(!1),
                app: "insta-profile-page",
                title: "重新生成主页资料",
                fields: [
                    {
                        key: "posts",
                        label: "同时发布动态",
                        hint: "设为 0 时仅更新资料",
                        min: 0,
                        max: 10,
                        def: 3,
                    },
                    {
                        key: "comments",
                        label: "评论数量",
                        hint: "每条动态的评论条数（约）",
                        min: 2,
                        max: 12,
                        def: 6,
                    },
                ],
                onStart: je,
            }),
            I.busy &&
                e.jsxs("button", {
                    className: "insta-busy-bar",
                    onClick: I.stop,
                    children: [
                        e.jsx(ss, { size: 16 }),
                        e.jsx("span", { children: "正在生成 · 点这里停下" }),
                    ],
                }),
            e.jsx("input", {
                ref: F,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: U,
            }),
            e.jsx(at, {
                open: M,
                onClose: () => B(!1),
                title: "Insta 头像",
                ownerId: c ? "me" : k,
                current: w.avatar || "",
                onPick: (b) => H({ avatar: b }),
                onUpload: () => {
                    var b;
                    return (b = F.current) == null ? void 0 : b.click();
                },
            }),
            e.jsx(Kt, {
                open: N && !C,
                onClose: () => z(!1),
                platform: "insta",
                data: v,
                isMe: c,
                isAlt: !!$,
                title: `@${w.handle}`,
                avatarNode: e.jsx(se, {
                    src: w.avatar,
                    name: w.name,
                    size: 52,
                }),
                onPickAvatar: () => B(!0),
                onSave: (b) => H(b),
            }),
        ],
    });
}
function gn(s) {
    var n;
    const t = [(n = s.insta.me) == null ? void 0 : n.username];
    for (const l of Object.values(s.insta.chars || {}))
        t.push(l == null ? void 0 : l.username);
    for (const l of Object.values(s.insta.alts || {}))
        for (const a of l || []) t.push(a == null ? void 0 : a.handle);
    for (const [l] of Object.entries(s.insta.publics || {})) t.push(l);
    return t.filter(Boolean).map((l) => String(l).toLowerCase());
}
function kn(s, t) {
    var a;
    const n = (a = s.insta.chars[t]) == null ? void 0 : a.username,
        l = Is(s, "insta", t);
    return [
        n ? `主号 @${n}` : "主号（未开）",
        ...l.map(
            (d) =>
                `小号 id=alt:${d.id} @${d.handle || d.nickname}${d.direction ? `（${String(d.direction).slice(0, 40)}）` : ""}`,
        ),
    ].join("；");
}
async function vn(
    s,
    t,
    n,
    {
        signal: l,
        charIds: a = null,
        passersby: d = !0,
        hint: i = null,
        focus: r = null,
        notify: h = null,
    } = {},
) {
    var U, q, oe, ue, je;
    const {
        state: m,
        instaUpdatePost: g,
        instaAppendComment: I,
        socialAddAlt: A,
        patch: y,
    } = s;
    let C = ds(m, t, n) || i;
    if (!C) return null;
    r &&
        !(C.comments || []).some((S) => S.id === r.id) &&
        (C = {
            ...C,
            comments: [...(C.comments || []), { ...r, author: "me" }],
        });
    const $ = String(t).startsWith("pub:"),
        k =
            t === "me"
                ? m.insta.me.nickname || m.me.nickname || "我"
                : $ || de(t)
                  ? G(m, t).name
                  : ((U = m.insta.chars[t]) == null ? void 0 : U.nickname) ||
                    ((q = m.characters.find((S) => S.id === t)) == null
                        ? void 0
                        : q.name) ||
                    "TA",
        c = de(t) ? pe(m, "insta", t) : null,
        O =
            t === "me"
                ? m.insta.me.followers || 800
                : $
                  ? G(m, t).followers || 300
                  : c
                    ? Number(c.followers) || 0
                    : ((oe = m.insta.chars[t]) == null
                          ? void 0
                          : oe.followers) || 800,
        p = !!c && c.private === !0 && ve(m, "insta", t) !== "me";
    p && (d = !1);
    const o =
            !$ && t !== "me"
                ? m.characters.find(
                      (S) => S.id === (de(t) ? ve(m, "insta", t) : t),
                  )
                : null,
        u = it(m, "insta", t),
        v = o ? lt(o, { meName: gs(m.me) }) : "",
        N = de(t) && ve(m, "insta", t) === "me" ? pe(m, "insta", t) : null,
        z = t === "me" || !!N;
    let F = m.characters.filter(
        (S) => S.id !== t && !(C.mentions || []).includes(S.id),
    );
    a && (F = F.filter((S) => a.includes(S.id)));
    const M = h && typeof h == "object" ? h : {};
    if (!a) {
        const S = [
            o,
            ...Object.keys(M).map((f) => m.characters.find((R) => R.id === f)),
        ].filter(Boolean);
        F = [...new Map([...S, ...F].map((f) => [f.id, f])).values()];
    }
    if (((F = F.slice(0, 6)), p && (F = o ? [o] : []), z && !a)) {
        const { nowGroup: S, later: f } = rt(F, `insta:${C.id}`);
        (Ve(
            y,
            f.map((R) => ({
                id: we("sp_"),
                kind: "notice",
                platform: "insta",
                ownerId: t,
                postId: C.id,
                charIds: R.chars.map((D) => D.id),
                due: R.at,
            })),
        ),
            (F = S));
    }
    if (!F.length && !d) return null;
    const B = ct(F.length),
        j = (C.comments || []).map((S) => ({
            ...S,
            author: S.author === "me" || S.author === "user" ? "me" : S.author,
        })),
        P = j.map((S) => S.id).filter(Boolean),
        J = gs(m.me),
        V = F.map((S) => {
            var R, D;
            const f = is(m, S);
            return {
                id: S.id,
                name:
                    ((R = m.insta.chars[S.id]) == null ? void 0 : R.nickname) ||
                    S.name,
                gender: f.gender,
                persona: String(f.persona || "").slice(0, B.persona),
                relation: String(f.relation || "").slice(0, B.relation),
                mood: f.mood,
                memory: [
                    ...f.moments,
                    ...f.living,
                    ...f.threads,
                    ...f.schedule,
                    ...f.recentChat,
                ]
                    .slice(-B.memory)
                    .join("；")
                    .slice(0, B.memoryChars),
                accounts: kn(m, S.id),
                ownerNote: N
                    ? ot(N, S.id)
                        ? `这条是她用小号 @${N.handle || N.nickname} 发的，你知道这个号是她。`
                        : `这条来自账号 @${N.handle || N.nickname}。你不认识这个账号，不知道背后是谁；在你眼里它是一个陌生账号。可以猜，但猜测不当成事实。`
                    : "",
                ...(z
                    ? {
                          now: dt(S),
                          done: mt(
                              S.id,
                              j,
                              (D = C.noticeLog) == null ? void 0 : D[S.id],
                              { meName: J },
                          ),
                      }
                    : null),
                ...(o && S.id === o.id ? { isOwner: !0 } : null),
                ...(M[S.id] ? { notified: M[S.id] } : null),
            };
        }),
        w = await Ce.reactToPost(m.api.insta, m.api.chat, {
            post: C,
            ownerName: k,
            chars: V,
            followers: O,
            direction: u,
            publicity: v,
            signal: l,
            notice: z,
            passersby: d,
            commentSection: ht(j, { meName: J }),
            focus: r,
            meName: J,
        });
    if (!w) return (g(t, C.id, { reacting: !1 }), null);
    g(t, C.id, (S) => ({
        likes: d
            ? Math.max(
                  Number(S.likes) || 0,
                  w.likes || Math.floor(O * (0.02 + Math.random() * 0.08)),
              )
            : S.likes,
        reacting: !1,
        __silent: !0,
    }));
    const T = new Set(gn(m)),
        E = {},
        Q = new Map(j.map((S) => [S.id, S]));
    for (const S of w.charComments) {
        const f = m.characters.find((te) => te.id === S.charId);
        if (!f) continue;
        const R = Is(m, "insta", f.id);
        let D = null;
        if ((ue = S.as) != null && ue.startsWith("alt:"))
            D =
                R.find((te) => `alt:${te.id}` === S.as) ||
                (E[f.id] || []).find((te) => `alt:${te.id}` === S.as) ||
                null;
        else if (
            S.as === "new" &&
            S.newAlt &&
            R.length + (E[f.id] || []).length < 2
        ) {
            let te = S.newAlt.handle,
                W = 2;
            for (; T.has(te);) te = `${S.newAlt.handle.slice(0, 26)}${W++}`;
            (T.add(te),
                (D = {
                    ...Ms("insta", {
                        handle: te,
                        nickname: S.newAlt.nickname,
                        bio: S.newAlt.bio,
                    }),
                    followers: 20 + Math.floor(Math.random() * 260),
                    fromGen: !0,
                    linked: !1,
                    fromReact: !0,
                }),
                A("insta", f.id, D),
                (E[f.id] = [...(E[f.id] || []), D]));
        }
        const X = ks(S, P) ? Q.get(ks(S, P)) : null;
        (I(t, C.id, {
            name: D
                ? D.nickname || D.handle
                : ((je = m.insta.chars[f.id]) == null ? void 0 : je.nickname) ||
                  f.name,
            text: S.text,
            ...(S.tr ? { tr: S.tr } : null),
            avatar: D ? D.avatar || null : ce(m, f.id),
            author: "char",
            charId: f.id,
            ...(D ? { acct: `alt:${D.id}` } : null),
            ...(X
                ? {
                      replyToId: X.id,
                      replyToName: X.author === "me" ? J : X.name,
                  }
                : null),
        }),
            (a || (r && (X == null ? void 0 : X.id) === r.id)) &&
                ut({
                    app: "insta",
                    charId: f.id,
                    text:
                        (X == null ? void 0 : X.id) ===
                        (r == null ? void 0 : r.id)
                            ? "回复了你的评论"
                            : X
                              ? "回复了评论区"
                              : "评论了你的帖子",
                    postId: C.id,
                }));
    }
    if (z) {
        const S = ft(w.charActs, {
                allowedCharIds: V.map((R) => R.id),
                commentIds: P,
            }),
            f = `Insta · 她发的帖子：${String(C.body || C.caption || "").slice(0, 60) || "（图片）"}`;
        (Ve(
            y,
            Object.values(S).flatMap((R) =>
                pt(
                    R,
                    {
                        platform: "insta",
                        ownerId: t,
                        postId: C.id,
                        label: f,
                        comments: j,
                    },
                    { uid: () => we("sp_") },
                ),
            ),
        ),
            Ve(
                y,
                V.filter((R) => !S[R.id]).map((R) => ({
                    id: we("sp_"),
                    kind: "seen",
                    platform: "insta",
                    ownerId: t,
                    postId: C.id,
                    charId: R.id,
                    due: Date.now(),
                })),
            ));
    }
    const H = [...(C.comments || [])];
    for (const S of w.comments) {
        const f = S.replyToName
                ? H.find((D) => D.id === S.replyToName) ||
                  [...H]
                      .reverse()
                      .find(
                          (D) =>
                              D.name === S.replyToName ||
                              (D.author === "me" && S.replyToName === J),
                      )
                : null,
            R = {
                id: we("cc_"),
                name: S.name,
                text: S.text,
                author: "ai",
                ...(S.tr ? { tr: S.tr } : null),
                ...(f ? { replyToId: f.id, replyToName: f.name } : null),
                createdAt: Date.now() + Math.floor(Math.random() * 6e4),
            };
        (H.push(R), I(t, C.id, R));
    }
    return w;
}
function ms() {
    const s = le(),
        { instaUpdatePost: t } = s,
        n = x.useRef(s);
    n.current = s;
    const l = ye(),
        a = ns(),
        d = (r, h, m, g = {}) =>
            vn(n.current, r, h.id, { signal: m, hint: h, ...g }),
        i = async (r, h, m = {}) => {
            const g = await a.run((A) => d(r, h, A, m));
            if (g != null && g.aborted)
                return (t(r, h.id, { reacting: !1 }), l("已停止生成"), null);
            if (g != null && g.skipped) return null;
            if (g != null && g.error)
                return (
                    t(r, h.id, { reacting: !1 }),
                    l(g.error.message, "error"),
                    null
                );
            const I = g == null ? void 0 : g.value;
            return I
                ? (l(
                      `点赞 ${I.likes} · 评论 ${I.charComments.length + I.comments.length} 条`,
                  ),
                  I)
                : (l("没生成出来，检查一下 API 设置", "error"), null);
        };
    return { busy: a.busy, stop: a.stop, run: i, perform: d };
}
function Cs({
    open: s,
    onClose: t,
    owner: n = "me",
    initial: l = null,
    quote: a = null,
    onPosted: d = null,
}) {
    const {
            state: i,
            instaAppendPost: r,
            instaUpdatePost: h,
            instaAppendComment: m,
        } = le(),
        g = ms(),
        I = ye(),
        A = !!l,
        [y, C] = x.useState(!1),
        [$, k] = x.useState(""),
        [c, O] = x.useState(""),
        [p, o] = x.useState(!1),
        [u, v] = x.useState([]),
        [N, z] = x.useState(null),
        [F, M] = x.useState(""),
        [B, j] = x.useState(""),
        [P, J] = x.useState(null),
        V = 6,
        w = u.length ? "photo" : "pure_text",
        T = x.useRef(null),
        E = x.useRef(null),
        Q = os(),
        H = Ts({
            value: $,
            setValue: k,
            candidates: Q,
            inputRef: E,
            skin: "insta",
        }),
        U = Et("insta");
    x.useEffect(() => {
        var W, Z;
        if (s)
            if ((z(null), M(""), j(""), J(null), l)) {
                const K = l.kind === "textcard";
                (k(
                    K
                        ? [
                              (W = l.card) == null ? void 0 : W.title,
                              (Z = l.card) == null ? void 0 : Z.body,
                          ].filter(Boolean).join(`
`)
                        : l.kind === "photo"
                          ? l.caption || ""
                          : l.body || "",
                ),
                    O(l.location || ""),
                    o(!!l.location),
                    v(Fe(l)));
            } else (k(""), O(""), o(!1), v([]));
    }, [s, l]);
    const q = async (W) => {
            const Z = [...(W.target.files || [])].slice(0, V - u.length);
            W.target.value = "";
            const K = [];
            for (const ne of Z) {
                const me = await Mt(ne, { note: "Insta 帖子" });
                me && K.push({ ref: me, desc: "" });
            }
            K.length && v((ne) => [...ne, ...K].slice(0, V));
        },
        oe = () => {
            const W = F.trim();
            W &&
                (v((Z) =>
                    [...Z, { ref: null, desc: W.slice(0, 300) }].slice(0, V),
                ),
                M(""),
                z(null));
        },
        ue = () => {
            P != null &&
                P.ref &&
                (v((W) =>
                    [
                        ...W,
                        {
                            ref: P.ref,
                            desc: B.trim().slice(0, 300),
                            ...(P.brief ? { brief: P.brief } : null),
                        },
                    ].slice(0, V),
                ),
                J(null),
                j(""),
                z(null));
        },
        je = (W) => v((Z) => Z.filter((K, ne) => ne !== W)),
        S = async () => {
            if (y || (w === "pure_text" && !$.trim() && !a)) return;
            const W = a ? ds(i, a.ownerId, a.postId) : null,
                Z = W ? Ls(i, a.ownerId, W) : void 0,
                K =
                    w === "photo"
                        ? {
                              kind: "photo",
                              caption: $.trim(),
                              location: c.trim(),
                              media: u,
                              imgDataUrl: u[0].ref || void 0,
                              photoDesc: u[0].desc || void 0,
                              ...(u[0].brief
                                  ? { photoBrief: u[0].brief }
                                  : null),
                              card: void 0,
                              body: void 0,
                          }
                        : {
                              kind: "pure_text",
                              caption: "",
                              location: c.trim(),
                              body: $.trim(),
                              card: void 0,
                              media: void 0,
                              imgDataUrl: void 0,
                              photoDesc: void 0,
                          };
            if ((Z && (K.quoteOf = Z), A)) {
                (h(n, l.id, K), t());
                return;
            }
            const ne = we("p_"),
                me =
                    n === "me"
                        ? zs(
                              [K.body, K.caption].filter(Boolean).join(`
`),
                              Q,
                          )
                        : [];
            (me.length && (K.mentions = me),
                d && (K.byHer = !0),
                r(n, {
                    ...K,
                    id: ne,
                    likes: 0,
                    comments: [],
                    reacting: !0,
                    ownerKind: n === "me" ? "me" : "char",
                    ownerId: n,
                }),
                d == null ||
                    d({
                        postId: ne,
                        text: [K.body, K.caption].filter(Boolean).join(`
`),
                        images: u.length,
                    }),
                w === "photo" &&
                    u.some((ae) => !ae.ref && ae.desc) &&
                    rs(i, h, n, { ...K, id: ne, createdAt: Date.now() }),
                t(),
                me.length &&
                    U({
                        ids: me,
                        where: "post",
                        target: { owner: "her" },
                        userText:
                            [K.body, K.caption].filter(Boolean).join(`
`) +
                            (K.kind === "photo"
                                ? `
（附 ${u.length} 张图）`
                                : ""),
                        nameOf: (ae) => G(i, ae).name,
                        onReply: (ae, ke) =>
                            m(n, ne, {
                                name: G(i, ae).name,
                                text: ke,
                                avatar: ce(i, ae),
                                author: "char",
                                charId: ae,
                                createdAt: Date.now() + 6e4,
                            }),
                        onLike: (ae) =>
                            h(n, ne, (ke) => ({
                                likes: (ke.likes || 0) + 1,
                                likedBy: [
                                    ...new Set([...(ke.likedBy || []), ae]),
                                ],
                                __silent: !0,
                            })),
                    }),
                C(!0));
            try {
                await g.run(n, { ...K, id: ne });
            } catch (ae) {
                I(ae.message || "生成反响失败", "error");
            }
            C(!1);
        },
        f = G(i, n),
        R = w === "photo" ? u.length > 0 : !!$.trim() || !!a,
        D = xt(jt(i)),
        X = u.length >= V,
        te = (W, Z, K, ne, me = !1, ae = !1) =>
            e.jsx(
                "button",
                {
                    type: "button",
                    className: `btn-plain igc-tool${me ? " on" : ""}`,
                    onClick: ne,
                    disabled: ae,
                    "aria-label": K,
                    title: K,
                    children: e.jsx(Z, { size: 20, strokeWidth: 1.7 }),
                },
                W,
            );
    return typeof document > "u"
        ? null
        : Gs.createPortal(
              e.jsx(nn, {
                  children:
                      s &&
                      e.jsxs(an.div, {
                          className: "igc",
                          role: "dialog",
                          "aria-modal": "true",
                          "aria-label": A ? "编辑帖子" : a ? "引用" : "新帖子",
                          initial: { y: "100%" },
                          animate: { y: 0 },
                          exit: { y: "100%" },
                          transition: {
                              type: "spring",
                              damping: 36,
                              stiffness: 380,
                          },
                          children: [
                              e.jsxs("header", {
                                  className: "igc-bar",
                                  children: [
                                      e.jsx("button", {
                                          type: "button",
                                          className: "btn-plain igc-cancel",
                                          onClick: t,
                                          children: "取消",
                                      }),
                                      e.jsx("b", {
                                          children: A
                                              ? "编辑帖子"
                                              : a
                                                ? "引用"
                                                : "新帖子",
                                      }),
                                      e.jsx("span", {}),
                                  ],
                              }),
                              e.jsxs("div", {
                                  className: "igc-scroll",
                                  children: [
                                      d &&
                                          e.jsx(bt, {
                                              name: f.name,
                                              avatar: f.avatar,
                                          }),
                                      e.jsxs("div", {
                                          className: "igc-row",
                                          children: [
                                              e.jsxs("div", {
                                                  className: "igc-gutter",
                                                  children: [
                                                      e.jsx(se, {
                                                          src: f.avatar,
                                                          name: f.name,
                                                          size: 36,
                                                      }),
                                                      e.jsx("span", {
                                                          className: "igc-line",
                                                      }),
                                                  ],
                                              }),
                                              e.jsxs("div", {
                                                  className: "igc-main",
                                                  children: [
                                                      e.jsx("div", {
                                                          className: "igc-name",
                                                          children:
                                                              f.handle ||
                                                              f.name,
                                                      }),
                                                      e.jsx("textarea", {
                                                          ref: E,
                                                          rows:
                                                              u.length || a
                                                                  ? 2
                                                                  : 3,
                                                          value: $,
                                                          ...H.bind,
                                                          onKeyDown:
                                                              H.keyDown(),
                                                          className:
                                                              "igc-input",
                                                          placeholder: a
                                                              ? "说点什么…"
                                                              : u.length
                                                                ? "添加配文…"
                                                                : "有什么新鲜事？",
                                                      }),
                                                      H.panel &&
                                                          e.jsx("div", {
                                                              className:
                                                                  "igc-mention",
                                                              children: H.panel,
                                                          }),
                                                      u.length > 0 &&
                                                          e.jsx("div", {
                                                              className:
                                                                  "igc-strip",
                                                              children: u.map(
                                                                  (W, Z) =>
                                                                      e.jsxs(
                                                                          "div",
                                                                          {
                                                                              className:
                                                                                  "igc-thumb",
                                                                              children:
                                                                                  [
                                                                                      W.ref
                                                                                          ? e.jsx(
                                                                                                Se,
                                                                                                {
                                                                                                    src: W.ref,
                                                                                                    alt: "",
                                                                                                },
                                                                                            )
                                                                                          : e.jsx(
                                                                                                ls,
                                                                                                {
                                                                                                    desc: W.desc,
                                                                                                },
                                                                                            ),
                                                                                      e.jsx(
                                                                                          "button",
                                                                                          {
                                                                                              type: "button",
                                                                                              className:
                                                                                                  "btn-plain",
                                                                                              onClick:
                                                                                                  () =>
                                                                                                      je(
                                                                                                          Z,
                                                                                                      ),
                                                                                              "aria-label":
                                                                                                  "移除",
                                                                                              children:
                                                                                                  e.jsx(
                                                                                                      Me,
                                                                                                      {
                                                                                                          size: 13,
                                                                                                          strokeWidth: 2.6,
                                                                                                      },
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                          Z,
                                                                      ),
                                                              ),
                                                          }),
                                                      N === "desc" &&
                                                          e.jsxs("div", {
                                                              className:
                                                                  "igc-card",
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "igc-card-h",
                                                                          children:
                                                                              "文字图",
                                                                      },
                                                                  ),
                                                                  e.jsx(
                                                                      "textarea",
                                                                      {
                                                                          rows: 2,
                                                                          value: F,
                                                                          onChange:
                                                                              (
                                                                                  W,
                                                                              ) =>
                                                                                  M(
                                                                                      W
                                                                                          .target
                                                                                          .value,
                                                                                  ),
                                                                          placeholder:
                                                                              "描述图片内容",
                                                                          autoFocus:
                                                                              !0,
                                                                      },
                                                                  ),
                                                                  e.jsxs(
                                                                      "div",
                                                                      {
                                                                          className:
                                                                              "igc-card-acts",
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      "button",
                                                                                      {
                                                                                          type: "button",
                                                                                          className:
                                                                                              "btn-plain",
                                                                                          onClick:
                                                                                              () =>
                                                                                                  z(
                                                                                                      null,
                                                                                                  ),
                                                                                          children:
                                                                                              "取消",
                                                                                      },
                                                                                  ),
                                                                                  e.jsx(
                                                                                      "button",
                                                                                      {
                                                                                          type: "button",
                                                                                          className:
                                                                                              "btn-plain solid",
                                                                                          onClick:
                                                                                              oe,
                                                                                          disabled:
                                                                                              !F.trim(),
                                                                                          children:
                                                                                              "添加",
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                      N === "gen" &&
                                                          e.jsxs("div", {
                                                              className:
                                                                  "igc-card",
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "igc-card-h",
                                                                          children:
                                                                              "生成图片",
                                                                      },
                                                                  ),
                                                                  e.jsx(
                                                                      "textarea",
                                                                      {
                                                                          rows: 2,
                                                                          value: B,
                                                                          onChange:
                                                                              (
                                                                                  W,
                                                                              ) =>
                                                                                  j(
                                                                                      W
                                                                                          .target
                                                                                          .value,
                                                                                  ),
                                                                          placeholder:
                                                                              "描述画面，或粘贴标签",
                                                                          autoFocus:
                                                                              !0,
                                                                      },
                                                                  ),
                                                                  e.jsx(gt, {
                                                                      desc: B,
                                                                      context: {
                                                                          text: $,
                                                                          place: c,
                                                                      },
                                                                      onChange:
                                                                          J,
                                                                  }),
                                                                  e.jsxs(
                                                                      "div",
                                                                      {
                                                                          className:
                                                                              "igc-card-acts",
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      "button",
                                                                                      {
                                                                                          type: "button",
                                                                                          className:
                                                                                              "btn-plain",
                                                                                          onClick:
                                                                                              () =>
                                                                                                  z(
                                                                                                      null,
                                                                                                  ),
                                                                                          children:
                                                                                              "取消",
                                                                                      },
                                                                                  ),
                                                                                  e.jsx(
                                                                                      "button",
                                                                                      {
                                                                                          type: "button",
                                                                                          className:
                                                                                              "btn-plain solid",
                                                                                          onClick:
                                                                                              ue,
                                                                                          disabled:
                                                                                              !(
                                                                                                  P !=
                                                                                                      null &&
                                                                                                  P.ref
                                                                                              ),
                                                                                          children:
                                                                                              "添加",
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                      a &&
                                                          e.jsx(Us, {
                                                              quote: a,
                                                          }),
                                                      (p || c) &&
                                                          e.jsxs("label", {
                                                              className:
                                                                  "igc-loc",
                                                              children: [
                                                                  e.jsx(Xe, {
                                                                      size: 14,
                                                                      strokeWidth: 2,
                                                                  }),
                                                                  e.jsx(
                                                                      "input",
                                                                      {
                                                                          value: c,
                                                                          onChange:
                                                                              (
                                                                                  W,
                                                                              ) =>
                                                                                  O(
                                                                                      W
                                                                                          .target
                                                                                          .value,
                                                                                  ),
                                                                          placeholder:
                                                                              "添加位置",
                                                                          autoFocus:
                                                                              !c,
                                                                      },
                                                                  ),
                                                                  e.jsx(
                                                                      "button",
                                                                      {
                                                                          type: "button",
                                                                          className:
                                                                              "btn-plain",
                                                                          onClick:
                                                                              () => {
                                                                                  (O(
                                                                                      "",
                                                                                  ),
                                                                                      o(
                                                                                          !1,
                                                                                      ));
                                                                              },
                                                                          "aria-label":
                                                                              "移除位置",
                                                                          children:
                                                                              e.jsx(
                                                                                  Me,
                                                                                  {
                                                                                      size: 13,
                                                                                      strokeWidth: 2.4,
                                                                                  },
                                                                              ),
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "igc-tools",
                                                          children: [
                                                              te(
                                                                  "pick",
                                                                  Bs,
                                                                  "相册",
                                                                  () => {
                                                                      var W;
                                                                      return (W =
                                                                          T.current) ==
                                                                          null
                                                                          ? void 0
                                                                          : W.click();
                                                                  },
                                                                  !1,
                                                                  X,
                                                              ),
                                                              te(
                                                                  "desc",
                                                                  sn,
                                                                  "文字图",
                                                                  () =>
                                                                      z(
                                                                          N ===
                                                                              "desc"
                                                                              ? null
                                                                              : "desc",
                                                                      ),
                                                                  N === "desc",
                                                                  X,
                                                              ),
                                                              D &&
                                                                  te(
                                                                      "gen",
                                                                      tn,
                                                                      "生成图片",
                                                                      () =>
                                                                          z(
                                                                              N ===
                                                                                  "gen"
                                                                                  ? null
                                                                                  : "gen",
                                                                          ),
                                                                      N ===
                                                                          "gen",
                                                                      X,
                                                                  ),
                                                              te(
                                                                  "loc",
                                                                  Xe,
                                                                  "位置",
                                                                  () => o(!0),
                                                                  p || !!c,
                                                              ),
                                                              !A &&
                                                                  te(
                                                                      "at",
                                                                      Os,
                                                                      "提到别人",
                                                                      () =>
                                                                          H.trigger(),
                                                                  ),
                                                              u.length > 0 &&
                                                                  e.jsxs(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "igc-count",
                                                                          children:
                                                                              [
                                                                                  u.length,
                                                                                  " / ",
                                                                                  V,
                                                                              ],
                                                                      },
                                                                  ),
                                                          ],
                                                      }),
                                                      e.jsx("input", {
                                                          ref: T,
                                                          type: "file",
                                                          accept: "image/*",
                                                          multiple: !0,
                                                          hidden: !0,
                                                          onChange: q,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                              e.jsxs("footer", {
                                  className: "igc-foot",
                                  children: [
                                      e.jsx("span", {
                                          children: A
                                              ? "仅修改本条内容，不重新生成互动。"
                                              : "发布后将生成一轮点赞与回复。",
                                      }),
                                      e.jsx("button", {
                                          type: "button",
                                          className: "btn-plain igc-post",
                                          onClick: S,
                                          disabled: !R || y,
                                          children: A
                                              ? "保存"
                                              : y
                                                ? "发布中…"
                                                : "发布",
                                      }),
                                  ],
                              }),
                          ],
                      }),
              }),
              document.body,
          );
}
function Nn({ src: s, onClose: t }) {
    return s
        ? e.jsxs("div", {
              onClick: t,
              style: {
                  position: "absolute",
                  inset: 0,
                  zIndex: 300,
                  background: "rgba(0,0,0,0.92)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 16,
              },
              children: [
                  e.jsx(Se, {
                      src: s,
                      alt: "",
                      style: {
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                      },
                  }),
                  e.jsx("button", {
                      className: "btn-plain",
                      onClick: t,
                      style: {
                          position: "absolute",
                          top: "calc(var(--sat) + 12px)",
                          right: 12,
                          width: 34,
                          height: 34,
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.12)",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                      },
                      children: e.jsx(Me, { size: 18 }),
                  }),
              ],
          })
        : null;
}
function yn({ ownerId: s }) {
    const { state: t, socialRemoveAlt: n, socialPatchAlt: l } = le(),
        { v: a, readOnly: d } = ge(),
        i = he(),
        r = ye(),
        [h, m] = x.useState(null),
        g = de(s) ? ve(t, "insta", s) : s,
        I = g === a,
        y = as(t, "insta", g, {
            all: d && g === a,
            nameOf: (k) =>
                k === "me"
                    ? Re(t.me)
                    : Ie(t.characters.find((c) => c.id === k) || {}),
        }),
        C = (k) => {
            (i.pop(), i.openProfile(k));
        },
        $ = (k) => {
            const c = As(t, "insta", g).find((O) => O.id === de(k));
            return !!(c != null && c.fromGen) && c.linked === !0;
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, { title: "账号" }),
            e.jsxs("div", {
                className: "insta-scroll insta-accpage",
                children: [
                    e.jsxs("p", {
                        className: "insta-accpage-hint",
                        children: [
                            "同一人在本平台的全部账号。更换人设请前往",
                            e.jsx("b", { children: "设置 → 人设" }),
                            "。",
                        ],
                    }),
                    e.jsx("div", {
                        className: "insta-acclist",
                        children: y.map((k) => {
                            const c = k.ref === s;
                            return e.jsxs(
                                "div",
                                {
                                    className: `insta-accrow ${c ? "on" : ""}`,
                                    children: [
                                        e.jsxs("button", {
                                            className:
                                                "insta-accrow-main btn-plain",
                                            onClick: () =>
                                                c ? i.pop() : C(k.ref),
                                            children: [
                                                e.jsx(se, {
                                                    src: k.avatar,
                                                    name: k.nickname,
                                                    size: 44,
                                                }),
                                                e.jsxs("span", {
                                                    className:
                                                        "insta-accrow-text",
                                                    children: [
                                                        e.jsx("b", {
                                                            children:
                                                                k.nickname ||
                                                                k.handle,
                                                        }),
                                                        e.jsxs("small", {
                                                            children: [
                                                                "@",
                                                                k.handle,
                                                                k.main
                                                                    ? " · 主号"
                                                                    : "",
                                                                k.pending
                                                                    ? e.jsx(
                                                                          "em",
                                                                          {
                                                                              className:
                                                                                  "insta-accrow-pending",
                                                                              children:
                                                                                  "未接入线上",
                                                                          },
                                                                      )
                                                                    : null,
                                                            ],
                                                        }),
                                                        e.jsxs("small", {
                                                            children: [
                                                                kt(
                                                                    pe(
                                                                        t,
                                                                        "insta",
                                                                        k.ref,
                                                                    )
                                                                        .followers ||
                                                                        0,
                                                                ),
                                                                " · ",
                                                                k.count,
                                                                " 条内容",
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                c &&
                                                    e.jsx(Qt, {
                                                        size: 18,
                                                        strokeWidth: 2.6,
                                                        className:
                                                            "insta-accrow-tick",
                                                    }),
                                            ],
                                        }),
                                        I &&
                                            !d &&
                                            !k.main &&
                                            e.jsx("button", {
                                                className:
                                                    "insta-accrow-del btn-plain",
                                                onClick: () => m(k.ref),
                                                "aria-label": "删除这个号",
                                                children: e.jsx(Xt, {
                                                    size: 16,
                                                    strokeWidth: 2.2,
                                                }),
                                            }),
                                        !I &&
                                            !d &&
                                            !k.main &&
                                            $(k.ref) &&
                                            e.jsx("button", {
                                                className:
                                                    "insta-accrow-unlink btn-plain",
                                                onClick: () => {
                                                    (l("insta", g, de(k.ref), {
                                                        linked: !1,
                                                    }),
                                                        k.ref === s &&
                                                            (i.pop(),
                                                            i.openProfile(g)),
                                                        r("已解除绑定"));
                                                },
                                                children: "解除绑定",
                                            }),
                                        I &&
                                            !d &&
                                            !k.main &&
                                            g === "me" &&
                                            e.jsx(Lt, {
                                                platform: "insta",
                                                altRef: k.ref,
                                            }),
                                    ],
                                },
                                k.ref,
                            );
                        }),
                    }),
                    I &&
                        !d &&
                        e.jsxs("button", {
                            className: "insta-accnew",
                            onClick: () => i.openNewAlt(g),
                            children: [
                                e.jsx("span", {
                                    className: "insta-accnew-icon",
                                    children: e.jsx(Ds, {
                                        size: 18,
                                        strokeWidth: 2.6,
                                    }),
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", { children: "新建小号" }),
                                        e.jsx("small", {
                                            children:
                                                "同一人在本平台的另一个账号",
                                        }),
                                    ],
                                }),
                                e.jsx(Qe, { size: 17, strokeWidth: 2.4 }),
                            ],
                        }),
                ],
            }),
            h &&
                e.jsx(Cn, {
                    title: "删掉这个小号？",
                    body: "该账号发布的内容将一并删除，主号不受影响。",
                    danger: "删掉",
                    onCancel: () => m(null),
                    onOk: () => {
                        const k = de(h);
                        (n("insta", g, k),
                            m(null),
                            h === s && (i.pop(), i.openProfile(g)),
                            r("删掉了"));
                    },
                }),
        ],
    });
}
function wn({ ownerId: s }) {
    const { state: t, socialAddAlt: n } = le(),
        l = he(),
        a = ye(),
        [d, i] = x.useState(""),
        [r, h] = x.useState(""),
        [m, g] = x.useState(""),
        [I, A] = x.useState(""),
        y = d ? vt(t, "insta", d) : { ok: !1, err: "" },
        C = () => {
            if (!y.ok) {
                a(y.err || "先起个账号名", "error");
                return;
            }
            const $ = Ms("insta", {
                handle: y.handle,
                nickname: r,
                bio: m,
                why: I,
            });
            (n("insta", s, $),
                l.pop(),
                l.pop(),
                l.openProfile(`alt:${$.id}`),
                a("小号开好了"));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, { title: "新建小号" }),
            e.jsxs("div", {
                className: "insta-scroll insta-form",
                children: [
                    e.jsxs("div", {
                        className: "insta-form-group",
                        children: [
                            e.jsxs("label", {
                                className: "insta-form-row",
                                children: [
                                    e.jsx("span", { children: "账号名" }),
                                    e.jsx("input", {
                                        value: d,
                                        onChange: ($) => i($.target.value),
                                        placeholder:
                                            "小写字母、数字、下划线、点",
                                        autoCapitalize: "none",
                                        autoCorrect: "off",
                                        spellCheck: !1,
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                className: "insta-form-row",
                                children: [
                                    e.jsx("span", { children: "显示名" }),
                                    e.jsx("input", {
                                        value: r,
                                        onChange: ($) => h($.target.value),
                                        placeholder: "不填就用账号名",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("p", {
                        className: `insta-form-note ${d && !y.ok ? "bad" : ""}`,
                        children: d
                            ? y.ok
                                ? `@${y.handle} 可以用`
                                : y.err
                            : "3–30 位，只能用小写字母、数字、下划线和点",
                    }),
                    e.jsxs("div", {
                        className: "insta-form-group",
                        children: [
                            e.jsxs("label", {
                                className: "insta-form-row col",
                                children: [
                                    e.jsx("span", { children: "简介" }),
                                    e.jsx("textarea", {
                                        value: m,
                                        onChange: ($) => g($.target.value),
                                        placeholder: "陌生人也会看到，可以空着",
                                        rows: 2,
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                className: "insta-form-row col",
                                children: [
                                    e.jsx("span", {
                                        children: "这个号是干嘛的",
                                    }),
                                    e.jsx("textarea", {
                                        value: I,
                                        onChange: ($) => A($.target.value),
                                        placeholder:
                                            "只给自己看，也会告诉 AI —— 它靠这句话决定这个号上该发什么",
                                        rows: 2,
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "insta-form-go",
                        onClick: C,
                        disabled: !y.ok,
                        children: "开号",
                    }),
                ],
            }),
        ],
    });
}
function Cn({ title: s, body: t, danger: n, onCancel: l, onOk: a }) {
    return e.jsx("div", {
        className: "insta-confirm",
        onClick: l,
        children: e.jsxs("div", {
            className: "insta-confirm-card",
            onClick: (d) => d.stopPropagation(),
            children: [
                e.jsx("b", { children: s }),
                e.jsx("p", { children: t }),
                e.jsxs("div", {
                    className: "insta-confirm-btns",
                    children: [
                        e.jsx("button", {
                            className: "th-btn",
                            onClick: l,
                            children: "取消",
                        }),
                        e.jsx("button", {
                            className: "th-btn danger",
                            onClick: a,
                            children: n,
                        }),
                    ],
                }),
            ],
        }),
    });
}
function Sn({ open: s, onClose: t, title: n, message: l, groups: a }) {
    return e.jsx(Nt, {
        open: s,
        onClose: t,
        children: e.jsxs("div", {
            className: "ig-menu",
            children: [
                n && e.jsx("div", { className: "ig-menu-title", children: n }),
                l && e.jsx("div", { className: "ig-menu-msg", children: l }),
                a.map((d) =>
                    e.jsxs(
                        "section",
                        {
                            className: "ig-menu-group",
                            children: [
                                d.title &&
                                    e.jsx("div", {
                                        className: "ig-menu-head",
                                        children: d.title,
                                    }),
                                e.jsx("div", {
                                    className: "ig-menu-card",
                                    children: d.items.map((i) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className: `ig-menu-row btn-plain ${i.destructive ? "danger" : ""}`,
                                                onClick: () => {
                                                    var r;
                                                    (t == null || t(),
                                                        (r = i.onClick) ==
                                                            null || r.call(i));
                                                },
                                                children: [
                                                    e.jsx("span", {
                                                        children: i.label,
                                                    }),
                                                    i.sub &&
                                                        e.jsx("small", {
                                                            children: i.sub,
                                                        }),
                                                ],
                                            },
                                            i.label,
                                        ),
                                    ),
                                }),
                                d.foot &&
                                    e.jsx("div", {
                                        className: "ig-menu-foot",
                                        children: d.foot,
                                    }),
                            ],
                        },
                        d.title,
                    ),
                ),
            ],
        }),
    });
}
function An(s, t) {
    var d, i;
    const n = G(s, t.ownerId),
        l =
            t.kind === "pure_text"
                ? t.body
                : t.kind === "textcard"
                  ? [
                        (d = t.card) == null ? void 0 : d.title,
                        (i = t.card) == null ? void 0 : i.body,
                        t.caption,
                    ].filter(Boolean).join(`
`)
                  : t.caption,
        a = (t.comments || []).length;
    return {
        platform: "insta",
        kind: "post",
        text: l || (t.kind === "photo" ? "[图片]" : ""),
        author: { name: n.name, handle: n.handle, avatar: n.avatar },
        image: t.kind === "photo" ? t.imgDataUrl : "",
        meta: [`${Ne(t.likes || 0)} 赞`, a ? `${a} 条回复` : "", t.location]
            .filter(Boolean)
            .join(" · "),
        refId: t.id,
        ownerId: t.ownerId,
    };
}
function In(s, t, n) {
    return {
        platform: "insta",
        kind: "profile",
        title: s.name,
        text: s.bio || "",
        author: { name: s.name, handle: s.handle, avatar: s.avatar },
        meta: [
            s.followers != null ? `${Ne(s.followers)} 位关注者` : "",
            `${t} 条动态`,
        ]
            .filter(Boolean)
            .join(" · "),
        ownerId: n,
    };
}
function ce(s, t) {
    if (String(t).startsWith("pub:")) return null;
    if (de(t)) return pe(s, "insta", t).avatar || null;
    if (t === "me") return s.insta.me.avatar || s.me.avatar || null;
    const n = s.insta.chars[t],
        l = s.characters.find((a) => a.id === t);
    return (
        (n == null ? void 0 : n.avatar) ||
        (l == null ? void 0 : l.avatar) ||
        null
    );
}
function Pe(s, t) {
    const n = String(s || "")
        .trim()
        .replace(/^@/, "");
    if (n) return n;
    const l = String(t || "")
        .toLowerCase()
        .replace(/\s+/g, ".")
        .replace(/[^a-z0-9._]/g, "")
        .replace(/^[._]+|[._]+$/g, "")
        .slice(0, 24);
    return l.length >= 3
        ? l
        : `litot.${[...String(t || "user")]
              .reduce((d, i) => (d * 33 + i.charCodeAt(0)) >>> 0, 5381)
              .toString(36)
              .slice(-6)}`;
}
function Ne(s) {
    const t = Number(s);
    return Number.isFinite(t)
        ? t < 1e3
            ? String(t)
            : t < 1e6
              ? (t / 1e3).toFixed(1).replace(/\.0$/, "") + "K"
              : (t / 1e6).toFixed(1).replace(/\.0$/, "") + "M"
        : "—";
}
function be(s) {
    if (!s) return "";
    const t = Math.max(1, Math.floor((Date.now() - s) / 1e3));
    if (t < 60) return `${t} 秒前`;
    const n = Math.floor(t / 60);
    if (n < 60) return `${n} 分钟前`;
    const l = Math.floor(n / 60);
    if (l < 24) return `${l} 小时前`;
    const a = Math.floor(l / 24);
    return a < 7 ? `${a} 天前` : new Date(s).toLocaleDateString("zh-CN");
}
function Mn(s) {
    const t = new Map(),
        n = new Date(),
        l = n.toDateString(),
        a = new Date(n.getTime() - 864e5).toDateString();
    for (const d of s) {
        const i = new Date(d.createdAt);
        let r;
        (i.toDateString() === l
            ? (r = "今天")
            : i.toDateString() === a
              ? (r = "昨天")
              : n - i < 7 * 864e5
                ? (r = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][
                      i.getDay()
                  ])
                : i.getFullYear() === n.getFullYear()
                  ? (r = `${i.getMonth() + 1} 月 ${i.getDate()} 日`)
                  : (r = `${i.getFullYear()} 年 ${i.getMonth() + 1} 月`),
            t.has(r) || t.set(r, []),
            t.get(r).push(d));
    }
    return Array.from(t, ([d, i]) => ({ label: d, posts: i }));
}
export {
    _n as default,
    Ot as mediaKey,
    Fe as mediaOf,
    vn as performInstaReaction,
    rs as queueInstaImage,
};
