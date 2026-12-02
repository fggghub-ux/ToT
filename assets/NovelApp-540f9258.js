import { r as d, j as e } from "./vendor-react-95fb27ea.js";
import {
    u as He,
    a as je,
    j4 as Re,
    cE as we,
    j5 as pe,
    j6 as he,
    A as gs,
    bh as Us,
    j7 as Ft,
    j8 as Ee,
    j9 as be,
    ja as Hn,
    jb as Bs,
    jc as Rt,
    dH as ge,
    jd as Et,
    je as ue,
    jf as Ws,
    jg as Ce,
    jh as Bt,
    ji as Tn,
    jj as Dt,
    f as us,
    jk as Lt,
    jl as An,
    jm as Pt,
    jn as Ot,
    jo as Ht,
    jp as qt,
    jq as Ge,
    jr as ss,
    js as As,
    jt as Xe,
    ju as _t,
    jv as Ut,
    jw as zn,
    a3 as xs,
    bg as qe,
    jx as Wt,
    jy as Kt,
    jz as Vt,
    jA as js,
    jB as vs,
    jC as Ks,
    jD as Gt,
    jE as K,
    jF as Xt,
    jG as Je,
    jH as ns,
    jI as Ke,
    jJ as qn,
    jK as Vs,
    jL as Yt,
    jM as Gs,
    jN as ts,
    jO as Ds,
    jP as Ns,
    jQ as Mn,
    d5 as Jt,
    gL as Qt,
    gj as Xs,
    gk as _n,
    gl as Ys,
    jR as fs,
    jS as Js,
    jT as Zt,
    jU as zs,
    jV as ea,
    jW as sa,
    jX as na,
    jY as ta,
    jZ as aa,
    j_ as la,
    j$ as Un,
    k0 as ia,
    k1 as ra,
    k2 as ca,
    k3 as oa,
    k4 as Ve,
    d1 as Qs,
    k5 as da,
    k6 as ha,
    k7 as Ye,
    k8 as Zs,
    dv as Wn,
    k9 as ma,
    ka as ua,
    kb as en,
    kc as pa,
    kd as xa,
    ke as ja,
    kf as va,
    kg as fa,
    kh as ba,
    ki as ga,
    kj as Na,
    kk as ka,
    kl as ya,
    km as Fn,
    kn as Rn,
    ko as En,
    kp as Bn,
    p as wa,
    kq as Ca,
    kr as Sa,
    cv as $a,
} from "./app-8da4ef6d.js";
import {
    ab as Ia,
    d8 as Kn,
    dn as Ta,
    ev as sn,
    ew as Aa,
    cD as Dn,
    a4 as Ze,
    ex as Ls,
    aA as za,
    ac as Vn,
    a7 as Ps,
    cj as Ma,
    cF as Ln,
    ey as Fa,
    $ as Pn,
    aD as Gn,
    ez as Ra,
    eA as Ea,
    eB as Ba,
    av as Xn,
    cf as Fe,
    eC as Os,
    dF as Da,
    cm as Yn,
    ad as bs,
    dE as La,
    aa as Pa,
    aT as Oa,
} from "./vendor-icons-9b064e5e.js";
import { u as Ha, a as qa } from "./vendor-eedc30bc.js";
import { m as te, A as me } from "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const _a = new Set([
        "p",
        "div",
        "br",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "li",
        "tr",
        "blockquote",
        "section",
        "article",
        "header",
        "footer",
        "pre",
        "hr",
        "dd",
        "dt",
        "figcaption",
        "aside",
    ]),
    Ua = new Set(["script", "style", "head", "title", "svg", "math"]);
function Ms(s, a) {
    const p = decodeURIComponent(String(a || "").split("#")[0]);
    if (!p) return "";
    const c = (s.includes("/") ? s.slice(0, s.lastIndexOf("/") + 1) : "")
            .concat(p)
            .split("/"),
        u = [];
    for (const x of c) x === ".." ? u.pop() : x && x !== "." && u.push(x);
    return u.join("/");
}
function es(s, a = "application/xml") {
    const p = new DOMParser().parseFromString(s, a);
    return p.getElementsByTagName("parsererror").length && a !== "text/html"
        ? new DOMParser().parseFromString(s, "text/html")
        : p;
}
const fe = (s, a) =>
    [...s.getElementsByTagName("*")].filter(
        (p) => (p.localName || p.nodeName).toLowerCase() === a,
    );
function Wa(s) {
    let a = "";
    const p = {},
        c = () => {
            a &&
                !a.endsWith(`
`) &&
                (a += `
`);
        },
        u = (t) => {
            var C, y;
            if (t.nodeType === 3) {
                a += t.nodeValue.replace(/\s+/g, " ");
                return;
            }
            if (t.nodeType !== 1) return;
            const l = (t.localName || t.nodeName).toLowerCase();
            if (Ua.has(l)) return;
            const k =
                ((C = t.getAttribute) == null ? void 0 : C.call(t, "id")) ||
                ((y = t.getAttribute) == null ? void 0 : y.call(t, "name"));
            if (
                (k && p[k] == null && (p[k] = a.length),
                l === "img" || l === "image")
            )
                return;
            const f = _a.has(l);
            f && c();
            for (const z of t.childNodes) u(z);
            f && c();
        };
    u(s.body || s.documentElement);
    let x = "";
    const h = [];
    let b = 0;
    for (const t of a.split(`
`)) {
        (h.push([b, x.length]), (b += t.length + 1));
        const l = t.trim();
        l &&
            (x += `${l}
`);
    }
    const v = (t) => {
        let l = 0;
        for (const [k, f] of h) {
            if (k > t) break;
            l = f;
        }
        return l;
    };
    return {
        text: x.trim(),
        ids: Object.fromEntries(Object.entries(p).map(([t, l]) => [t, v(l)])),
    };
}
function Ka(s) {
    var a;
    for (const p of ["h1", "h2", "h3", "title"]) {
        const c = s.getElementsByTagName(p)[0],
            u =
                (a = c == null ? void 0 : c.textContent) == null
                    ? void 0
                    : a.replace(/\s+/g, " ").trim();
        if (u) return u.slice(0, 60);
    }
    return "";
}
function Va(s) {
    var S, U, P, ae, se;
    const a = Ha(s instanceof Uint8Array ? s : new Uint8Array(s)),
        p = (r) => (a[r] ? qa(a[r]) : ""),
        c = es(p("META-INF/container.xml")),
        u =
            ((S = fe(c, "rootfile")[0]) == null
                ? void 0
                : S.getAttribute("full-path")) ||
            Object.keys(a).find((r) => r.endsWith(".opf"));
    if (!u || !a[u]) throw new Error("不是有效的 EPUB 文件");
    const x = es(p(u)),
        h = (r) => {
            var M, $;
            return (
                (($ = (M = fe(x, r)[0]) == null ? void 0 : M.textContent) ==
                null
                    ? void 0
                    : $.trim()) || ""
            );
        },
        b = h("title"),
        v = h("creator"),
        t = {};
    for (const r of fe(x, "item"))
        t[r.getAttribute("id")] = {
            href: Ms(u, r.getAttribute("href")),
            type: r.getAttribute("media-type") || "",
            props: r.getAttribute("properties") || "",
        };
    const l = fe(x, "spine")[0],
        k = fe(x, "itemref")
            .map((r) => t[r.getAttribute("idref")])
            .filter((r) => r && /html|xml/i.test(r.type) && a[r.href]);
    let f = null;
    const C =
            (U = fe(x, "meta").find(
                (r) => r.getAttribute("name") === "cover",
            )) == null
                ? void 0
                : U.getAttribute("content"),
        y =
            Object.values(t).find((r) => /cover-image/.test(r.props)) ||
            (C && t[C]);
    y &&
        a[y.href] &&
        /^image\//.test(y.type) &&
        (f = new Blob([a[y.href]], { type: y.type }));
    let z = "";
    const D = {},
        N = {},
        G = {};
    for (const r of k) {
        const M = es(p(r.href), "application/xhtml+xml"),
            { text: $, ids: j } = Wa(M);
        (z &&
            $ &&
            (z += `

`),
            (D[r.href] = z.length),
            (N[r.href] = j),
            (G[r.href] = Ka(M)),
            (z += $));
    }
    const o = [],
        E = Object.values(t).find((r) => /\bnav\b/.test(r.props));
    if (E && a[E.href]) {
        const r = es(p(E.href), "application/xhtml+xml"),
            M = fe(r, "nav"),
            $ =
                M.find((j) => {
                    var F;
                    return /toc/.test(
                        j.getAttribute("epub:type") ||
                            ((F = j.getAttributeNS) == null
                                ? void 0
                                : F.call(
                                      j,
                                      "http://www.idpf.org/2007/ops",
                                      "type",
                                  )) ||
                            "",
                    );
                }) || M[0];
        for (const j of $ ? fe($, "a") : []) {
            const F = j.getAttribute("href");
            F &&
                o.push({
                    title: j.textContent.replace(/\s+/g, " ").trim(),
                    path: Ms(E.href, F),
                    frag: F.split("#")[1] || "",
                });
        }
    }
    if (!o.length) {
        const r =
            ((l == null ? void 0 : l.getAttribute("toc")) &&
                t[l.getAttribute("toc")]) ||
            Object.values(t).find((M) => /ncx/.test(M.type));
        if (r && a[r.href]) {
            const M = es(p(r.href));
            for (const $ of fe(M, "navpoint")) {
                const j =
                        ((ae =
                            (P = fe($, "text")[0]) == null
                                ? void 0
                                : P.textContent) == null
                            ? void 0
                            : ae.replace(/\s+/g, " ").trim()) || "",
                    F =
                        ((se = fe($, "content")[0]) == null
                            ? void 0
                            : se.getAttribute("src")) || "";
                F &&
                    o.push({
                        title: j,
                        path: Ms(r.href, F),
                        frag: F.split("#")[1] || "",
                    });
            }
        }
    }
    let A = o
        .map((r) => {
            var M;
            return D[r.path] == null
                ? null
                : {
                      title: (r.title || G[r.path] || "").slice(0, 60),
                      start:
                          D[r.path] +
                          (r.frag &&
                          ((M = N[r.path]) == null ? void 0 : M[r.frag]) != null
                              ? N[r.path][r.frag]
                              : 0),
                  };
        })
        .filter(Boolean);
    A.length < 2 &&
        (A = k.map((r, M) => ({
            title: G[r.href] || `第 ${M + 1} 篇`,
            start: D[r.href],
        })));
    const H = new Set();
    A = A.sort((r, M) => r.start - M.start).filter((r) =>
        H.has(r.start) ? !1 : (H.add(r.start), !0),
    );
    const B = [];
    return (
        A.length &&
            z.slice(0, A[0].start).trim().length > 80 &&
            B.push({ title: "前言", start: 0, end: A[0].start }),
        A.forEach((r, M) => {
            const $ = M + 1 < A.length ? A[M + 1].start : z.length;
            z.slice(r.start, $).trim() &&
                B.push({
                    title: r.title || `第 ${B.length + 1} 章`,
                    start: r.start,
                    end: $,
                });
        }),
        {
            title: b,
            author: v,
            text: z,
            chapters: B.length
                ? B
                : [{ title: b || "正文", start: 0, end: z.length }],
            cover: f,
        }
    );
}
const Ga = Ee;
function Xa({ name: s, size: a = 30 }) {
    const p = String(s || "读"),
        c = [...p].reduce((u, x) => u + x.charCodeAt(0), 0) % 4;
    return e.jsx("span", {
        className: `nv-face rd g${c}`,
        style: { width: a, height: a, fontSize: a * 0.42 },
        children: p.slice(0, 1),
    });
}
function Ya({
    kind: s,
    work: a,
    chapterTitle: p,
    chapterText: c,
    list: u,
    onChange: x,
    speakers: h,
    onSpeakers: b,
    castIds: v = [],
    taskKey: t,
    onClose: l,
}) {
    var W;
    const { state: k } = He(),
        f = je(),
        C = Re(),
        y = we(t),
        z = k.me,
        D = k.characters || [],
        [N, G] = d.useState(""),
        [o, E] = d.useState(null),
        [A, H] = d.useState(null),
        [B, S] = d.useState(null),
        [U, P] = d.useState(!1),
        ae = d.useRef(null),
        se = d.useRef(u);
    se.current = u;
    const r = d.useMemo(
            () =>
                ((h == null ? void 0 : h.charIds) || [])
                    .map((T) => D.find((q) => q.id === T))
                    .filter(Boolean),
            [h, D],
        ),
        M = { readers: (h == null ? void 0 : h.readers) !== !1, chars: r },
        $ = !!b,
        j = async () => {
            const T = C();
            if (!T) return;
            if (!M.readers && !M.chars.length) {
                f("先在发言设置里选择谁来评论", "error");
                return;
            }
            const q = await y.run(
                (oe) =>
                    be(
                        T,
                        Hn({
                            kind: s === "book" ? "book" : "fic",
                            work: a,
                            chapterTitle: p,
                            chapterText: c,
                            speakers: M,
                            me: z,
                            count: 8,
                            existing: se.current,
                        }),
                        oe,
                    ),
                { label: "评论区" },
            );
            if (q.aborted || q.skipped) return;
            if (q.error) {
                f(q.error.message || "没刷出来，再试一次", "error");
                return;
            }
            const ne = Bs(q.value, { chars: M.chars, existing: se.current });
            if (!ne.length) {
                f("没读出评论，再试一次", "error");
                return;
            }
            x([...se.current, ...ne]);
        },
        F = async () => {
            const T = N.trim();
            if (!T) return;
            const q = Rt({
                    who: "me",
                    name: ge(z),
                    text: T,
                    replyTo: o ? { id: o.id, name: o.name } : null,
                }),
                ne = [...se.current, q];
            (x(ne), G(""));
            const oe = o;
            E(null);
            const m = C();
            if (!m || (!M.readers && !M.chars.length)) return;
            const I = await y.run(
                (L) =>
                    be(
                        m,
                        Et({
                            kind: s === "book" ? "book" : "fic",
                            work: a,
                            chapterTitle: p,
                            chapterText: c,
                            speakers: M,
                            me: z,
                            mine: q,
                            target: oe,
                            existing: ne,
                        }),
                        L,
                    ),
                { label: "评论区" },
            );
            if (I.value) {
                const L = Bs(I.value, { chars: M.chars, existing: ne }).map(
                    (V) => ({
                        ...V,
                        replyTo: V.replyTo || { id: q.id, name: q.name },
                    }),
                );
                L.length && x([...se.current, ...L]);
            }
        },
        O = (T) =>
            x(
                se.current.map((q) =>
                    q.id === T.id
                        ? {
                              ...q,
                              liked: !q.liked,
                              likes: (q.likes || 0) + (q.liked ? -1 : 1),
                          }
                        : q,
                ),
            ),
        le = (T) => x(se.current.filter((q) => q.id !== T.id)),
        Y = d.useMemo(() => {
            const T = new Map(u.map((m) => [m.id, m])),
                q = (m) => {
                    let I = m,
                        L = 0;
                    for (
                        ;
                        I != null && I.replyTo && T.get(I.replyTo.id) && L < 8;
                    )
                        ((I = T.get(I.replyTo.id)), (L += 1));
                    return I;
                },
                ne = [],
                oe = new Map();
            for (const m of u) {
                const I = q(m);
                I.id === m.id
                    ? (oe.set(m.id, ne.length), ne.push({ c: m, replies: [] }))
                    : oe.has(I.id)
                      ? ne[oe.get(I.id)].replies.push(m)
                      : (oe.set(m.id, ne.length),
                        ne.push({ c: m, replies: [] }));
            }
            return ne;
        }, [u]),
        Z = (T, q = !1) => {
            const ne = D.find((m) => m.id === T.who),
                oe = T.who === "me";
            return e.jsxs(
                "div",
                {
                    className: `nv-cm${q ? " sub" : ""}`,
                    children: [
                        ne
                            ? e.jsx(ue, { char: ne, size: q ? 24 : 32 })
                            : oe
                              ? e.jsx(ue, {
                                    char: {
                                        avatar: z == null ? void 0 : z.avatar,
                                        name: ge(z),
                                    },
                                    size: q ? 24 : 32,
                                })
                              : e.jsx(Xa, { name: T.name, size: q ? 24 : 32 }),
                        e.jsxs("div", {
                            className: "nv-cm-main",
                            onClick: () => H(T),
                            children: [
                                e.jsxs("div", {
                                    className: "nv-cm-head",
                                    children: [
                                        e.jsx("b", { children: T.name }),
                                        ne &&
                                            e.jsx("i", {
                                                className: "nv-tag dark",
                                                children:
                                                    s === "book"
                                                        ? "共读"
                                                        : "本人",
                                            }),
                                        oe &&
                                            e.jsx("i", {
                                                className: "nv-tag",
                                                children: "我",
                                            }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "nv-cm-text",
                                    children: [
                                        T.replyTo && q
                                            ? e.jsxs("span", {
                                                  className: "nv-cm-re",
                                                  children: [
                                                      "回复 ",
                                                      T.replyTo.name,
                                                      "：",
                                                  ],
                                              })
                                            : null,
                                        T.text,
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "nv-cm-foot",
                                    children: [
                                        e.jsx("span", { children: Ws(T.at) }),
                                        e.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: (m) => {
                                                var I;
                                                (m.stopPropagation(),
                                                    E(T),
                                                    (I = ae.current) == null ||
                                                        I.focus({
                                                            preventScroll: !0,
                                                        }));
                                            },
                                            children: [
                                                e.jsx(Ta, { size: 13 }),
                                                "回复",
                                            ],
                                        }),
                                        ne &&
                                            e.jsxs("button", {
                                                className: "btn-plain",
                                                onClick: (m) => {
                                                    (m.stopPropagation(), S(T));
                                                },
                                                children: [
                                                    e.jsx(sn, { size: 13 }),
                                                    "分享给 TA",
                                                ],
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsxs("button", {
                            className: `nv-cm-like btn-plain${T.liked ? " on" : ""}`,
                            onClick: () => O(T),
                            children: [
                                e.jsx(Aa, {
                                    size: 15,
                                    weight: T.liked ? "fill" : "regular",
                                }),
                                e.jsx("span", { children: T.likes || "" }),
                            ],
                        }),
                    ],
                },
                T.id,
            );
        },
        R = B ? D.find((T) => T.id === B.who) : null;
    return e.jsxs(te.div, {
        className: "nv-layer nv-comments",
        ...Ga,
        children: [
            e.jsx(pe, {
                onBack: l,
                title: "评论",
                sub: p,
                right: $
                    ? e.jsx("button", {
                          className: "nv-text-btn btn-plain",
                          onClick: () => P(!0),
                          children: "发言",
                      })
                    : null,
            }),
            e.jsxs("div", {
                className: "nv-scroll",
                children: [
                    e.jsxs("div", {
                        className: "nv-cm-bar",
                        children: [
                            e.jsx("span", {
                                children: u.length
                                    ? `${u.length} 条评论`
                                    : "还没有评论",
                            }),
                            e.jsx("button", {
                                className: `nv-pill${y.busy ? " busy" : " solid"} btn-plain`,
                                onClick: y.busy ? y.stop : j,
                                children: y.busy
                                    ? e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsx("span", {
                                                  className: "nv-spin light",
                                              }),
                                              "停止",
                                          ],
                                      })
                                    : e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsx(Ia, {
                                                  size: 14,
                                                  weight: "bold",
                                              }),
                                              u.length
                                                  ? "刷新评论"
                                                  : "生成评论",
                                          ],
                                      }),
                            }),
                        ],
                    }),
                    $ &&
                        e.jsxs("div", {
                            className: "nv-cm-who",
                            children: [
                                e.jsx("span", { children: "发言：" }),
                                M.readers && e.jsx("i", { children: "读者" }),
                                M.chars.map((T) =>
                                    e.jsx("i", { children: he(T) }, T.id),
                                ),
                                !M.readers &&
                                    !M.chars.length &&
                                    e.jsx("i", {
                                        className: "off",
                                        children: "未设置",
                                    }),
                            ],
                        }),
                    !u.length &&
                        !y.busy &&
                        e.jsxs("div", {
                            className: "nv-empty sm",
                            children: [
                                "点「生成评论」，会按这一章的内容写出评论区。",
                                e.jsx("br", {}),
                                "你发的评论也会有人回复。",
                            ],
                        }),
                    Y.map(({ c: T, replies: q }) =>
                        e.jsxs(
                            "div",
                            {
                                className: "nv-cm-thread",
                                children: [
                                    Z(T),
                                    q.length > 0 &&
                                        e.jsx("div", {
                                            className: "nv-cm-replies",
                                            children: q.map((ne) => Z(ne, !0)),
                                        }),
                                ],
                            },
                            T.id,
                        ),
                    ),
                ],
            }),
            e.jsxs("div", {
                className: "nv-cm-input",
                children: [
                    o &&
                        e.jsxs("div", {
                            className: "nv-cm-replying",
                            children: [
                                "回复 ",
                                o.name,
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => E(null),
                                    children: "取消",
                                }),
                            ],
                        }),
                    e.jsxs("div", {
                        className: "nv-cm-field",
                        children: [
                            e.jsx("input", {
                                ref: ae,
                                value: N,
                                onChange: (T) => G(T.target.value),
                                placeholder: "写下你的评论",
                                onKeyDown: (T) => {
                                    T.key === "Enter" &&
                                        !T.nativeEvent.isComposing &&
                                        F();
                                },
                            }),
                            e.jsx("button", {
                                className: "nv-send btn-plain",
                                disabled: !N.trim(),
                                onClick: F,
                                "aria-label": "发送",
                                children: e.jsx(Kn, {
                                    size: 18,
                                    weight: "fill",
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(gs, {
                open: !!A,
                onClose: () => H(null),
                title: A == null ? void 0 : A.name,
                message:
                    (W = A == null ? void 0 : A.text) == null
                        ? void 0
                        : W.slice(0, 60),
                actions: A
                    ? [
                          {
                              label: "回复",
                              onClick: () => {
                                  (E(A),
                                      setTimeout(() => {
                                          var T;
                                          return (T = ae.current) == null
                                              ? void 0
                                              : T.focus({ preventScroll: !0 });
                                      }, 50));
                              },
                          },
                          {
                              label: "复制",
                              onClick: () => {
                                  var T;
                                  (T = navigator.clipboard) == null ||
                                      T.writeText(A.text)
                                          .then(() => f("已复制", "success"))
                                          .catch(() => {});
                              },
                          },
                          ...(D.some((T) => T.id === A.who)
                              ? [{ label: "分享给 TA", onClick: () => S(A) }]
                              : []),
                          {
                              label: "删除",
                              destructive: !0,
                              onClick: () => le(A),
                          },
                      ]
                    : [],
            }),
            $ &&
                e.jsx(Ja, {
                    open: U,
                    onClose: () => P(!1),
                    value: h,
                    onChange: b,
                    chars: D,
                    castIds: v,
                }),
            e.jsx(Us, {
                open: !!B && !!R,
                onClose: () => S(null),
                defaultCharId: R == null ? void 0 : R.id,
                card:
                    B && R
                        ? Ft({
                              work: a,
                              chapterTitle: p,
                              comment: B,
                              char: R,
                              kind: s === "book" ? "book" : "fic",
                          })
                        : null,
                onSent: () => {
                    (S(null), f("已分享到聊天，TA 会记得这条评论", "success"));
                },
            }),
        ],
    });
}
function Ja({
    open: s,
    onClose: a,
    value: p,
    onChange: c,
    chars: u,
    castIds: x,
}) {
    const h = {
            readers: (p == null ? void 0 : p.readers) !== !1,
            charIds: (p == null ? void 0 : p.charIds) || [],
        },
        b = (l) =>
            c({
                ...h,
                charIds: h.charIds.includes(l)
                    ? h.charIds.filter((k) => k !== l)
                    : [...h.charIds, l],
            }),
        v = u.filter((l) => x.includes(l.id)),
        t = u.filter((l) => !x.includes(l.id) && !l.deleted);
    return s
        ? e.jsx("div", {
              className: "nv-modal",
              onClick: a,
              children: e.jsxs(te.div, {
                  className: "nv-sheet",
                  initial: { y: "100%" },
                  animate: { y: 0 },
                  transition: { type: "spring", damping: 32, stiffness: 340 },
                  onClick: (l) => l.stopPropagation(),
                  children: [
                      e.jsx("div", { className: "nv-sheet-grip" }),
                      e.jsx("div", {
                          className: "nv-sheet-title",
                          children: "谁在评论区发言",
                      }),
                      e.jsx("div", {
                          className: "nv-sheet-sub",
                          children: "选中的人会按这一章的内容写评论、回复你。",
                      }),
                      e.jsxs("button", {
                          className: `nv-pick btn-plain${h.readers ? " on" : ""}`,
                          onClick: () => c({ ...h, readers: !h.readers }),
                          children: [
                              e.jsx("span", {
                                  className: "nv-face rd g1",
                                  style: {
                                      width: 34,
                                      height: 34,
                                      fontSize: 14,
                                  },
                                  children: "读",
                              }),
                              e.jsxs("span", {
                                  className: "nv-pick-t",
                                  children: [
                                      e.jsx("b", { children: "读者" }),
                                      e.jsx("small", {
                                          children: "网站上的普通读者",
                                      }),
                                  ],
                              }),
                              e.jsx("span", { className: "nv-check" }),
                          ],
                      }),
                      v.length > 0 &&
                          e.jsx("div", {
                              className: "nv-sheet-group",
                              children: "作品里的人",
                          }),
                      v.map((l) =>
                          e.jsxs(
                              "button",
                              {
                                  className: `nv-pick btn-plain${h.charIds.includes(l.id) ? " on" : ""}`,
                                  onClick: () => b(l.id),
                                  children: [
                                      e.jsx(ue, { char: l, size: 34 }),
                                      e.jsxs("span", {
                                          className: "nv-pick-t",
                                          children: [
                                              e.jsx("b", { children: he(l) }),
                                              e.jsx("small", {
                                                  children:
                                                      "以本人的身份读这篇",
                                              }),
                                          ],
                                      }),
                                      e.jsx("span", { className: "nv-check" }),
                                  ],
                              },
                              l.id,
                          ),
                      ),
                      t.length > 0 &&
                          e.jsx("div", {
                              className: "nv-sheet-group",
                              children: "其他联系人",
                          }),
                      t.map((l) =>
                          e.jsxs(
                              "button",
                              {
                                  className: `nv-pick btn-plain${h.charIds.includes(l.id) ? " on" : ""}`,
                                  onClick: () => b(l.id),
                                  children: [
                                      e.jsx(ue, { char: l, size: 34 }),
                                      e.jsx("span", {
                                          className: "nv-pick-t",
                                          children: e.jsx("b", {
                                              children: he(l),
                                          }),
                                      }),
                                      e.jsx("span", { className: "nv-check" }),
                                  ],
                              },
                              l.id,
                          ),
                      ),
                      e.jsx("button", {
                          className: "nv-btn block",
                          onClick: a,
                          children: "完成",
                      }),
                  ],
              }),
          })
        : null;
}
const ps = {
        white: {
            bg: "#ffffff",
            ink: "#1b1b1b",
            sub: "#8d8d8d",
            line: "rgba(0,0,0,.08)",
            bar: "#ffffff",
            mark: "rgba(0,0,0,.07)",
        },
        paper: {
            bg: "#f5f2eb",
            ink: "#2a2824",
            sub: "#9b968b",
            line: "rgba(60,50,30,.12)",
            bar: "#f8f6f0",
            mark: "rgba(60,50,30,.09)",
        },
        grey: {
            bg: "#e8e8e6",
            ink: "#1e1e1e",
            sub: "#7b7b79",
            line: "rgba(0,0,0,.09)",
            bar: "#efefed",
            mark: "rgba(0,0,0,.08)",
        },
        night: {
            bg: "#141414",
            ink: "#cfcfcb",
            sub: "#6e6e6b",
            line: "rgba(255,255,255,.09)",
            bar: "#1c1c1c",
            mark: "rgba(255,255,255,.08)",
        },
    },
    Qa = [
        ["white", "白"],
        ["paper", "纸"],
        ["grey", "灰"],
        ["night", "夜"],
    ],
    Fs = [
        ["#111111", "墨黑"],
        ["#3c3c3c", "深灰"],
        ["#6b6b68", "中灰"],
        ["#4a4038", "暖灰"],
        ["#3a4048", "冷灰"],
        ["#d9d9d5", "月白"],
    ],
    Jn = {
        initial: { y: "100%" },
        animate: { y: 0 },
        exit: { y: "100%" },
        transition: { type: "spring", damping: 34, stiffness: 360 },
    };
function Za({ kind: s, id: a, onClose: p }) {
    var gn, Nn, kn, yn, wn, Cn, Sn, $n;
    const { state: c } = He(),
        { nv: u, update: x, putItem: h } = Ce(),
        b = je(),
        v = Re(),
        t = s === "book",
        l = t
            ? u.books.find((n) => n.id === a)
            : u.fics.find((n) => n.id === a),
        k = t ? "books" : "fics",
        f = u.prefs,
        C = ps[f.theme] || ps.paper,
        y = c.me,
        [z, D] = d.useState(t ? null : ""),
        [N, G] = d.useState(() => {
            var n, i, g;
            return Math.min(
                ((n = l == null ? void 0 : l.progress) == null
                    ? void 0
                    : n.ch) || 0,
                Math.max(
                    0,
                    (t
                        ? (i = l == null ? void 0 : l.chapters) == null
                            ? void 0
                            : i.length
                        : (g = l == null ? void 0 : l.chapters) == null
                          ? void 0
                          : g.length) - 1 || 0,
                ),
            );
        }),
        [o, E] = d.useState(!1),
        [A, H] = d.useState(null),
        [B, S] = d.useState(null),
        [U, P] = d.useState(null),
        [ae, se] = d.useState(!1),
        r = d.useRef(null),
        M = d.useRef(!1),
        $ = f.turn === "page",
        [j, F] = d.useState(0),
        [O, le] = d.useState(1),
        [Y, Z] = d.useState({ w: 0, h: 0 }),
        R = d.useRef(!1),
        [W, T] = d.useState(!0),
        q = d.useRef(!0);
    q.current = W;
    const [ne, oe] = d.useState("");
    (d.useLayoutEffect(() => {
        const n = r.current;
        if (!n) return;
        const i = () =>
            Z((w) =>
                w.w === n.clientWidth && w.h === n.clientHeight
                    ? w
                    : { w: n.clientWidth, h: n.clientHeight },
            );
        i();
        const g = new ResizeObserver(i);
        return (g.observe(n), () => g.disconnect());
    }, []),
        d.useEffect(() => {
            if (!t || !l) return;
            let n = !0;
            return (
                Bt(l.textRef).then((i) => {
                    n && D(i || "");
                }),
                () => {
                    n = !1;
                }
            );
        }, [t, l == null ? void 0 : l.textRef]));
    const m = d.useMemo(
            () => (l == null ? void 0 : l.chapters) || [],
            [l == null ? void 0 : l.chapters],
        ),
        I = m[N],
        L = (I == null ? void 0 : I.title) || "",
        V = d.useMemo(
            () =>
                I
                    ? t
                        ? z == null
                            ? []
                            : Tn(z.slice(I.start, I.end), I.title)
                        : Tn(I.text || "")
                    : [],
            [I, z, t],
        ),
        Se = d.useMemo(
            () =>
                V.join(`
`),
            [V],
        );
    (d.useLayoutEffect(() => {
        var _, ee;
        const n = r.current;
        if (!$ || !n || !V.length || !Y.w) return;
        const i = n.querySelector(".nv-rd-page"),
            g = Math.max(
                1,
                Math.round(
                    (((i == null ? void 0 : i.scrollWidth) || n.scrollWidth) +
                        26) /
                        Y.w,
                ),
            );
        le(g);
        let w = 0;
        (M.current
            ? R.current
                ? (w = g - 1)
                : (w = Math.min(j, g - 1))
            : ((M.current = !0),
              (w =
                  ((_ = l == null ? void 0 : l.progress) == null
                      ? void 0
                      : _.ch) === N
                      ? Math.round(
                            (((ee = l == null ? void 0 : l.progress) == null
                                ? void 0
                                : ee.ratio) || 0) *
                                (g - 1),
                        )
                      : 0)),
            (R.current = !1),
            F(w),
            (n.scrollLeft = 0),
            requestAnimationFrame(() => requestAnimationFrame(() => T(!1))));
    }, [$, V, Y.w, Y.h, f.size, f.leading, f.serif, N]),
        d.useEffect(() => {
            !$ && r.current && (r.current.scrollLeft = 0);
        }, [$]),
        d.useEffect(() => {
            if ($ || !V.length) return;
            let n = 0,
                i = 0;
            return (
                (n = requestAnimationFrame(() => {
                    i = requestAnimationFrame(() => T(!1));
                })),
                () => {
                    (cancelAnimationFrame(n), cancelAnimationFrame(i));
                }
            );
        }, [$, V.length]),
        d.useLayoutEffect(() => {
            var i, g;
            const n = r.current;
            if (!($ || !n || !V.length) && !M.current) {
                M.current = !0;
                const w =
                    (((i = l == null ? void 0 : l.progress) == null
                        ? void 0
                        : i.ch) === N &&
                        ((g = l == null ? void 0 : l.progress) == null
                            ? void 0
                            : g.ratio)) ||
                    0;
                requestAnimationFrame(() => {
                    n.scrollTop =
                        w * Math.max(0, n.scrollHeight - n.clientHeight);
                });
            }
        }, [V.length]));
    const Ie = d.useRef(0),
        Be = () => {
            const n = r.current;
            n &&
                (clearTimeout(Ie.current),
                (Ie.current = setTimeout(() => {
                    const i =
                        n.scrollHeight > n.clientHeight
                            ? n.scrollTop / (n.scrollHeight - n.clientHeight)
                            : 0;
                    h(k, a, {
                        progress: { ch: N, ratio: Math.round(i * 1e3) / 1e3 },
                        readAt: Date.now(),
                    });
                }, 400)));
        },
        xe = (n, { last: i = !1 } = {}) => {
            n < 0 ||
                n >= m.length ||
                ((R.current = i),
                $ && n !== N && (T(!0), oe(n > N ? "next" : "prev")),
                i || F(0),
                G(n),
                H(null),
                h(k, a, { progress: { ch: n, ratio: 0 }, readAt: Date.now() }),
                requestAnimationFrame(() => {
                    r.current && (r.current.scrollTop = 0);
                }));
        },
        de = (n) => {
            const i = j + n;
            if (i < 0) {
                N > 0 && xe(N - 1, { last: !0 });
                return;
            }
            if (i >= O) {
                N < m.length - 1 && xe(N + 1);
                return;
            }
            (F(i),
                h(k, a, {
                    progress: {
                        ch: N,
                        ratio:
                            O > 1 ? Math.round((i / (O - 1)) * 1e3) / 1e3 : 0,
                    },
                    readAt: Date.now(),
                }));
        },
        De = d.useRef(null),
        ls = (n) => {
            var w;
            if (n.target.closest("button, input, textarea, a")) return;
            if ((w = De.current) != null && w.moved) {
                De.current = null;
                return;
            }
            if (A) return;
            if (o) {
                E(!1);
                return;
            }
            if (!$) {
                E(!0);
                return;
            }
            const i = r.current.getBoundingClientRect(),
                g = (n.clientX - i.left) / i.width;
            g < 0.3 ? de(-1) : g > 0.7 ? de(1) : E(!0);
        },
        Le = (n) => {
            De.current = { x: n.clientX, y: n.clientY, moved: !1 };
        },
        _e = (n) => {
            mn();
            const i = De.current;
            if (!$ || !i || A) return;
            const g = n.clientX - i.x,
                w = n.clientY - i.y;
            Math.abs(g) > 40 &&
                Math.abs(g) > Math.abs(w) &&
                ((i.moved = !0), de(g < 0 ? 1 : -1));
        },
        X = t
            ? (c.characters || []).find((n) => {
                  var i;
                  return (
                      n.id ===
                      ((i = l == null ? void 0 : l.companion) == null
                          ? void 0
                          : i.charId)
                  );
              })
            : null,
        Pe = t ? (l == null ? void 0 : l.notes) || [] : [],
        tn = t ? (l == null ? void 0 : l.marks) || [] : [],
        is = Pe.filter((n) => n.ch === N),
        ht = d.useMemo(() => {
            const n = new Map();
            for (const i of is) {
                const g = i.paras[i.paras.length - 1];
                (n.has(g) || n.set(g, []), n.get(g).push(i));
            }
            return n;
        }, [is]),
        mt = d.useMemo(() => new Set(is.flatMap((n) => n.paras)), [is]),
        an = d.useMemo(
            () => new Set(tn.filter((n) => n.ch === N).flatMap((n) => n.paras)),
            [tn, N],
        ),
        rs = t && X ? X.id : "",
        [ln, rn] = d.useState(0),
        Te = d.useRef(null),
        Qe = d.useRef(Date.now()),
        Ue = d.useRef(null);
    Ue.current = {
        ch: N,
        title: ((gn = m[N]) == null ? void 0 : gn.title) || "",
        ratio:
            (((Nn = l == null ? void 0 : l.progress) == null
                ? void 0
                : Nn.ch) === N &&
                ((kn = l == null ? void 0 : l.progress) == null
                    ? void 0
                    : kn.ratio)) ||
            0,
    };
    const ks = () => {
        Qe.current = Date.now();
    };
    d.useEffect(() => {
        if (!rs) return;
        const n = (_) =>
            h("books", a, (ee) => ({ coSessions: Kt(ee.coSessions, _) }));
        ((Te.current = Dt({
            id: us("crs_"),
            charId: rs,
            ch: Ue.current.ch,
            title: Ue.current.title,
        })),
            (Qe.current = Date.now()),
            rn(0));
        const i = (_ = document.visibilityState === "visible") => {
                const ee = An(Te.current, {
                    lastActive: Qe.current,
                    visible: _,
                    pos: Ue.current,
                });
                ((Te.current = ee), rn(ee.ms), ee.ms >= 6e4 && n(ee));
            },
            g = setInterval(() => i(), Lt),
            w = () => {
                document.visibilityState === "hidden"
                    ? i(!0)
                    : ((Te.current = { ...Te.current, end: Date.now() }),
                      (Qe.current = Date.now()));
            };
        return (
            document.addEventListener("visibilitychange", w),
            () => {
                (clearInterval(g),
                    document.removeEventListener("visibilitychange", w));
                const _ = {
                    ...An(Te.current, {
                        lastActive: Qe.current,
                        visible: document.visibilityState === "visible",
                        pos: Ue.current,
                    }),
                    done: !0,
                };
                ((Te.current = null), n(_));
            }
        );
    }, [rs, a]);
    const ut = Pt(l)
            .filter((n) => {
                var i;
                return (
                    n.done ||
                    n.id !== ((i = Te.current) == null ? void 0 : i.id)
                );
            })
            .slice(-3)
            .reverse(),
        cn = we(`novel-note-${a}`),
        ys = (n, i) =>
            h("books", a, (g) => ({
                notes: (g.notes || []).map((w) =>
                    w.id === n ? { ...w, ...i(w) } : w,
                ),
            })),
        on = (n) => {
            let i = V.slice(0, n).join(`
`);
            if (i.length < 1200 && N > 0 && z) {
                const g = m[N - 1];
                i = `${g.title}
${z.slice(Math.max(g.start, g.end - (1600 - i.length)), g.end).trim()}

${L}
${i}`;
            }
            return i;
        },
        dn = (n) => {
            const i = Pe.filter((g) => {
                var w;
                return (
                    g.id !== n &&
                    ((w = g.thread) == null
                        ? void 0
                        : w.some((_) => _.who === "char"))
                );
            }).slice(-6);
            return i.length
                ? [
                      "[Your earlier notes in this book (stay consistent; do not repeat yourself)]",
                      ...i.map((g) => {
                          var w;
                          return `- ${((w = m[g.ch]) == null ? void 0 : w.title) || ""} · "${g.quote.slice(0, 60)}" → ${g.thread
                              .filter((_) => _.who === "char")
                              .map((_) => _.text.slice(0, 140))
                              .join(" / ")}`;
                      }),
                  ].join(`
`)
                : "";
        },
        ws = async (n, i = "") => {
            var ce;
            const g = v();
            if (!g || !X) return;
            const w = n.paras[0],
                _ = n.paras[n.paras.length - 1],
                ee = Vt({
                    char: X,
                    me: y,
                    book: l,
                    chapterTitle: (ce = m[n.ch]) == null ? void 0 : ce.title,
                    before: n.ch === N ? on(w) : "",
                    passage: n.quote,
                    after:
                        n.ch === N
                            ? V.slice(_ + 1, _ + 3).join(`
`)
                            : "",
                    thread: (n.thread || []).filter(
                        (ie) =>
                            !(
                                i &&
                                ie === n.thread[n.thread.length - 1] &&
                                ie.who === "me"
                            ),
                    ),
                    ask: i,
                    priorNotes: dn(n.id),
                });
            ys(n.id, () => ({ pending: !0 }));
            const re = await cn.run((ie) => be(g, ee, ie), { label: "批注" });
            (ys(n.id, (ie) => ({
                pending: !1,
                ...(re.value
                    ? {
                          thread: [
                              ...(ie.thread || []),
                              {
                                  who: "char",
                                  text: re.value.trim(),
                                  at: Date.now(),
                              },
                          ],
                      }
                    : {}),
            })),
                re.error &&
                    b(re.error.message || "TA 没回上来，再试一次", "error"));
        },
        pt = () => {
            if (!(A != null && A.size)) return;
            if (!X) {
                (S("co"), b("先选一个一起读的人", "info"));
                return;
            }
            const n = [...A].sort((g, w) => g - w),
                i = {
                    id: us("nn_"),
                    ch: N,
                    paras: n,
                    quote: n.map((g) => V[g]).join(`
`),
                    by: "me",
                    charId: X.id,
                    thread: [],
                    at: Date.now(),
                };
            (h("books", a, (g) => ({ notes: [...(g.notes || []), i] })),
                H(null),
                P(i.id),
                ws(i));
        },
        xt = () => {
            const n = [...A].sort((g, w) => g - w),
                i = n.every((g) => an.has(g));
            (h("books", a, (g) => ({
                marks: i
                    ? (g.marks || [])
                          .map((w) =>
                              w.ch === N
                                  ? {
                                        ...w,
                                        paras: w.paras.filter(
                                            (_) => !n.includes(_),
                                        ),
                                    }
                                  : w,
                          )
                          .filter((w) => w.paras.length)
                    : [
                          ...(g.marks || []),
                          { id: us("nm_"), ch: N, paras: n, at: Date.now() },
                      ],
            })),
                H(null));
        },
        jt = () => {
            var i;
            const n = [...A].sort((g, w) => g - w).map((g) => V[g]).join(`
`);
            ((i = navigator.clipboard) == null ||
                i
                    .writeText(n)
                    .then(() => b("已复制", "success"))
                    .catch(() => b("复制失败", "error")),
                H(null));
        },
        Ne = d.useRef({ ch: -1, max: -1, since: 0 }),
        We = d.useRef(new Set()),
        cs = d.useRef(null),
        hn =
            ((yn = l == null ? void 0 : l.companion) == null
                ? void 0
                : yn.random) || "off",
        os = t && X ? Ot(hn) : 0;
    (d.useEffect(() => {
        if (!os || !V.length) return;
        const n = r.current;
        if (!n) return;
        Ne.current.ch !== N &&
            ((Ne.current = { ch: N, max: -1, since: 0 }),
            (We.current = new Set()));
        const i = new IntersectionObserver(
            (g) => {
                for (const _ of g) {
                    const ee = Number(_.target.dataset.i);
                    _.isIntersecting
                        ? We.current.add(ee)
                        : We.current.delete(ee);
                }
                if (q.current || !We.current.size) return;
                const w = Math.max(...We.current);
                if (Ne.current.max < 0) {
                    Ne.current.max = w;
                    return;
                }
                (w > Ne.current.max &&
                    ((Ne.current.since += w - Ne.current.max),
                    (Ne.current.max = w)),
                    Ne.current.since >= os &&
                        !cs.current &&
                        ((Ne.current.since = 0), vt(w)));
            },
            { root: n, threshold: 0.6 },
        );
        return (
            n.querySelectorAll(".nv-p").forEach((g) => i.observe(g)),
            () => i.disconnect()
        );
    }, [os, V, N]),
        d.useEffect(
            () => () => {
                var n;
                return (n = cs.current) == null ? void 0 : n.abort();
            },
            [],
        ));
    const [ds, hs] = d.useState(null),
        vt = async (n) => {
            const i = v();
            if (!i || !X) return;
            const g = Math.max(0, n - Math.min(os, 10) + 1),
                w = V.slice(g, n + 1);
            if (!w.join("").trim()) return;
            const _ = new AbortController();
            cs.current = _;
            try {
                const ee = await be(
                        i,
                        Ht({
                            char: X,
                            me: y,
                            book: l,
                            chapterTitle: L,
                            before: on(g),
                            paragraphs: w,
                            priorNotes: dn(""),
                        }),
                        _.signal,
                    ),
                    re = qt(ee, w);
                if (!re) return;
                const ce = {
                    id: us("nn_"),
                    ch: N,
                    paras: [g + re.para],
                    quote: re.quote,
                    by: "char",
                    charId: X.id,
                    thread: [{ who: "char", text: re.say, at: Date.now() }],
                    at: Date.now(),
                };
                (h("books", a, (ie) => ({ notes: [...(ie.notes || []), ce] })),
                    hs(ce.id),
                    setTimeout(
                        () => hs((ie) => (ie === ce.id ? null : ie)),
                        7e3,
                    ));
            } catch {
            } finally {
                cs.current = null;
            }
        },
        Ae = d.useRef(null),
        ft = (n, i) => {
            if (!t) return;
            const g = i.clientX,
                w = i.clientY;
            Ae.current = {
                i: n,
                x: g,
                y: w,
                fired: !1,
                t: setTimeout(() => {
                    var _;
                    ((Ae.current.fired = !0),
                        (_ = navigator.vibrate) == null || _.call(navigator, 8),
                        E(!1),
                        H((ee) => new Set([...(ee || []), n])));
                }, 420),
            };
        },
        bt = (n) => {
            const i = Ae.current;
            i &&
                !i.fired &&
                (Math.abs(n.clientX - i.x) > 8 ||
                    Math.abs(n.clientY - i.y) > 8) &&
                (clearTimeout(i.t), (Ae.current = null));
        },
        mn = () => {
            const n = Ae.current;
            n && !n.fired && clearTimeout(n.t);
        },
        gt = (n, i) => {
            var g;
            if ((g = Ae.current) != null && g.fired) {
                ((Ae.current = null), i.stopPropagation());
                return;
            }
            if (((Ae.current = null), A)) {
                i.stopPropagation();
                const w = new Set(A);
                (w.has(n) ? w.delete(n) : w.add(n), H(w.size ? w : null));
            }
        },
        J = t ? null : l,
        un = J ? Ge(c, J.charIds) : [],
        ke = we(`fic-${a}`),
        pn = J && N === m.length - 1,
        ye = J ? ss.find((n) => n.k === J.length) || ss[1] : null,
        [$e, Cs] = d.useState({ pick: -1, own: "" }),
        [Nt, Ss] = d.useState(!1),
        [kt, $s] = d.useState(!1),
        [xn, jn] = d.useState(""),
        [yt, vn] = d.useState(!1);
    d.useEffect(() => {
        Cs({ pick: -1, own: "" });
    }, [N]);
    const [Oe, wt] = d.useState(1),
        Ct = async (n, i, g) => {
            var _, ee;
            const w = {
                readers:
                    (((_ = i.commentSpeakers) == null ? void 0 : _.readers) ??
                        !0) !== !1,
                chars: Ge(
                    c,
                    ((ee = i.commentSpeakers) == null ? void 0 : ee.charIds) ||
                        [],
                ),
            };
            if (!(!w.readers && !w.chars.length))
                try {
                    const re = await be(
                            n,
                            Hn({
                                kind: "fic",
                                work: i,
                                chapterTitle: g.title,
                                chapterText: g.text,
                                speakers: w,
                                me: y,
                                count: 6,
                                existing: [],
                            }),
                            void 0,
                            { _keepAlive: !0 },
                        ),
                        ce = Bs(re, { chars: w.chars, existing: [] });
                    ce.length &&
                        h("fics", a, (ie) => ({
                            comments: {
                                ...(ie.comments || {}),
                                [g.id]: [
                                    ...((ie.comments || {})[g.id] || []),
                                    ...ce,
                                ],
                            },
                        }));
                } catch {}
        },
        St = async () => {
            var _, ee;
            const n = v();
            if (!n || !J) return;
            const i =
                $e.own.trim() ||
                ($e.pick >= 0 &&
                    ((_ = I == null ? void 0 : I.next) == null
                        ? void 0
                        : _[$e.pick])) ||
                "";
            let g = J,
                w = 0;
            for (let re = 0; re < Oe; re++) {
                const ce = g.chapters.length + 1,
                    ie = re === 0 ? i : "",
                    ze = await ke.run(
                        (ms) =>
                            be(
                                n,
                                js({
                                    fic: g,
                                    chars: un,
                                    me: y,
                                    n: ce,
                                    direction: ie,
                                }),
                                ms,
                                { _keepAlive: !0 },
                            ),
                        {
                            label:
                                Oe > 1
                                    ? `写第 ${ce} 章（${re + 1} / ${Oe}）`
                                    : "写下一章",
                        },
                    );
                if (ze.aborted || ze.skipped) break;
                const Me = ze.value ? vs(ze.value) : null;
                if (!Me) {
                    b(
                        ((ee = ze.error) == null ? void 0 : ee.message) ||
                            (w
                                ? `已写至第 ${ce - 1} 章，生成中断，请重试`
                                : "本章生成失败，请重试"),
                        "error",
                    );
                    break;
                }
                const Ts = Ks(Me, ie),
                    In = !!(ye.chapters && ce >= ye.chapters);
                if (
                    (h("fics", a, (ms) => ({
                        chapters: [...ms.chapters, Ts],
                        ...(Me.outline ? { outline: Me.outline } : null),
                        status: In ? "done" : "ongoing",
                        progress: { ch: ms.chapters.length, ratio: 0 },
                    })),
                    (g = {
                        ...g,
                        chapters: [...g.chapters, Ts],
                        ...(Me.outline ? { outline: Me.outline } : null),
                    }),
                    w++,
                    Ct(n, g, Ts),
                    re === 0 &&
                        (G(ce - 1),
                        requestAnimationFrame(() => {
                            r.current && (r.current.scrollTop = 0);
                        })),
                    In)
                )
                    break;
            }
            w > 1 && b(`已生成 ${w} 章`, "success");
        },
        $t = async () => {
            var ce;
            const n = v();
            if (!n || !J || !I) return;
            Ss(!1);
            const i = N + 1,
                g = { ...J, chapters: m.slice(0, N) },
                w = await ke.run(
                    (ie) =>
                        be(
                            n,
                            js({
                                fic: g,
                                chars: un,
                                me: y,
                                n: i,
                                direction: I.direction || "",
                                rewrite: { note: xn.trim(), old: I.text },
                            }),
                            ie,
                            { _keepAlive: !0 },
                        ),
                    { label: "重写" },
                );
            if (w.aborted || w.skipped) return;
            const _ = w.value ? vs(w.value) : null;
            if (!_) {
                b(
                    ((ce = w.error) == null ? void 0 : ce.message) ||
                        "没重写出来，再试一次",
                    "error",
                );
                return;
            }
            const { outline: ee, ...re } = _;
            (h("fics", a, (ie) => ({
                chapters: ie.chapters.map((ze, Me) =>
                    Me === N ? { ...ze, ...re, at: Date.now() } : ze,
                ),
            })),
                jn(""),
                requestAnimationFrame(() => {
                    r.current && (r.current.scrollTop = 0);
                }));
        },
        fn = t ? String(N) : I == null ? void 0 : I.id,
        bn = ((l == null ? void 0 : l.comments) || {})[fn] || [],
        It = (n) =>
            h(k, a, (i) => ({ comments: { ...(i.comments || {}), [fn]: n } })),
        Tt = t
            ? { readers: !0, charIds: X ? [X.id] : [] }
            : (J == null ? void 0 : J.commentSpeakers) || {
                  readers: !0,
                  charIds: [],
              },
        [At, Is] = d.useState(!1);
    if (!l) return null;
    const ve = Pe.find((n) => n.id === U),
        zt = {
            "--rd-bg": C.bg,
            "--rd-ink": C.ink,
            "--rd-sub": C.sub,
            "--rd-line": C.line,
            "--rd-bar": C.bar,
            "--rd-mark": C.mark,
            "--rd-size": `${f.size}px`,
            "--rd-lead": f.leading,
            "--rd-text": f.ink || C.ink,
        },
        Mt =
            $ && Y.w
                ? {
                      height: Y.h,
                      columnWidth: Y.w - 52,
                      columnGap: 52,
                      columnFill: "auto",
                      transform: `translate3d(${-j * Y.w}px,0,0)`,
                  }
                : void 0;
    return e.jsxs(te.div, {
        className: `nv-reader ${f.serif ? "serif" : "sans"} th-${f.theme}`,
        style: zt,
        onPointerDownCapture: ks,
        onScrollCapture: ks,
        onKeyDownCapture: ks,
        ...Ee,
        children: [
            e.jsxs("div", {
                className: "nv-rd-status",
                children: [
                    e.jsx("span", { children: L }),
                    e.jsxs("span", {
                        children: [
                            rs
                                ? e.jsxs(e.Fragment, {
                                      children: ["共读 ", As(ln), " · "],
                                  })
                                : null,
                            $ ? `${j + 1} / ${O} 页 · ` : "",
                            N + 1,
                            " / ",
                            m.length,
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: `nv-rd-scroll${$ ? " paged" : ""}${ne ? ` enter-${ne}` : ""}`,
                ref: r,
                onAnimationEnd: () => oe(""),
                onScroll: $ ? void 0 : Be,
                onClick: ls,
                onPointerDown: Le,
                onPointerMove: bt,
                onPointerUp: _e,
                onPointerCancel: mn,
                children:
                    t && z == null
                        ? e.jsx("div", {
                              className: "nv-rd-loading",
                              children: e.jsx("span", { className: "nv-spin" }),
                          })
                        : e.jsxs("article", {
                              className: `nv-rd-page${W ? " no-anim" : ""}`,
                              style: Mt,
                              children: [
                                  e.jsxs("header", {
                                      className: "nv-rd-head",
                                      children: [
                                          e.jsx("small", {
                                              children: t
                                                  ? `chapter ${N + 1}`
                                                  : `第 ${N + 1} 章`,
                                          }),
                                          e.jsx("h1", {
                                              children: L || "正文",
                                          }),
                                          !t &&
                                              e.jsxs("span", {
                                                  className: "nv-rd-meta",
                                                  children: [
                                                      Xe(
                                                          (I == null
                                                              ? void 0
                                                              : I.text) || "",
                                                      ),
                                                      " 字",
                                                      I != null && I.direction
                                                          ? " · 按你选的走向"
                                                          : "",
                                                  ],
                                              }),
                                      ],
                                  }),
                                  V.map((n, i) => {
                                      const g = ht.get(i);
                                      return e.jsxs(
                                          "p",
                                          {
                                              "data-i": i,
                                              className: `nv-p${A != null && A.has(i) ? " sel" : ""}${mt.has(i) ? " noted" : ""}${an.has(i) ? " marked" : ""}`,
                                              onPointerDown: (w) => ft(i, w),
                                              onClick: (w) => gt(i, w),
                                              onContextMenu: (w) =>
                                                  w.preventDefault(),
                                              children: [
                                                  n,
                                                  g &&
                                                      g.map((w) =>
                                                          e.jsx(
                                                              "button",
                                                              {
                                                                  className: `nv-p-note btn-plain${ds === w.id ? " peek" : ""}${w.pending ? " wait" : ""}`,
                                                                  onClick: (
                                                                      _,
                                                                  ) => {
                                                                      (_.stopPropagation(),
                                                                          P(
                                                                              w.id,
                                                                          ),
                                                                          hs(
                                                                              null,
                                                                          ));
                                                                  },
                                                                  "aria-label":
                                                                      "查看批注",
                                                                  children:
                                                                      (() => {
                                                                          const _ =
                                                                              (
                                                                                  c.characters ||
                                                                                  []
                                                                              ).find(
                                                                                  (
                                                                                      ee,
                                                                                  ) =>
                                                                                      ee.id ===
                                                                                      w.charId,
                                                                              );
                                                                          return _
                                                                              ? e.jsx(
                                                                                    ue,
                                                                                    {
                                                                                        char: _,
                                                                                        size: 18,
                                                                                    },
                                                                                )
                                                                              : e.jsx(
                                                                                    "span",
                                                                                    {
                                                                                        className:
                                                                                            "nv-p-note-dot",
                                                                                    },
                                                                                );
                                                                      })(),
                                                              },
                                                              w.id,
                                                          ),
                                                      ),
                                              ],
                                          },
                                          i,
                                      );
                                  }),
                                  e.jsxs("footer", {
                                      className: "nv-rd-end",
                                      children: [
                                          e.jsx("div", {
                                              className: "nv-rd-endline",
                                              children: e.jsx("span", {
                                                  children:
                                                      pn &&
                                                      (J == null
                                                          ? void 0
                                                          : J.status) === "done"
                                                          ? "全文完"
                                                          : "本章完",
                                              }),
                                          }),
                                          e.jsxs("button", {
                                              className: "nv-rd-cm btn-plain",
                                              onClick: () => se(!0),
                                              children: [
                                                  e.jsx(Dn, { size: 17 }),
                                                  e.jsx("span", {
                                                      children: "本章评论",
                                                  }),
                                                  e.jsx("b", {
                                                      children: bn.length || "",
                                                  }),
                                                  e.jsx(Ze, { size: 14 }),
                                              ],
                                          }),
                                          J &&
                                              !ke.busy &&
                                              e.jsxs("button", {
                                                  className:
                                                      "nv-rd-cm btn-plain",
                                                  onClick: () => $s(!0),
                                                  children: [
                                                      e.jsx(Ls, { size: 17 }),
                                                      e.jsx("span", {
                                                          children:
                                                              "编辑这一章",
                                                      }),
                                                      e.jsx("b", {}),
                                                      e.jsx(Ze, { size: 14 }),
                                                  ],
                                              }),
                                          J &&
                                              pn &&
                                              J.status !== "done" &&
                                              e.jsxs("div", {
                                                  className: "nv-dir",
                                                  children: [
                                                      e.jsxs("div", {
                                                          className:
                                                              "nv-dir-head",
                                                          children: [
                                                              e.jsx("b", {
                                                                  children:
                                                                      "剧情走向",
                                                              }),
                                                              e.jsx("small", {
                                                                  children:
                                                                      "选一个，或者写下你想看的",
                                                              }),
                                                          ],
                                                      }),
                                                      (
                                                          (I == null
                                                              ? void 0
                                                              : I.next) || []
                                                      ).map((n, i) =>
                                                          e.jsxs(
                                                              "button",
                                                              {
                                                                  className: `nv-dir-opt btn-plain${$e.pick === i && !$e.own.trim() ? " on" : ""}`,
                                                                  onClick: () =>
                                                                      Cs({
                                                                          pick:
                                                                              $e.pick ===
                                                                              i
                                                                                  ? -1
                                                                                  : i,
                                                                          own: "",
                                                                      }),
                                                                  children: [
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "nv-dir-n",
                                                                              children:
                                                                                  String(
                                                                                      i +
                                                                                          1,
                                                                                  ).padStart(
                                                                                      2,
                                                                                      "0",
                                                                                  ),
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  n,
                                                                          },
                                                                      ),
                                                                  ],
                                                              },
                                                              i,
                                                          ),
                                                      ),
                                                      e.jsx("textarea", {
                                                          className:
                                                              "nv-dir-own",
                                                          rows: 2,
                                                          value: $e.own,
                                                          onChange: (n) =>
                                                              Cs({
                                                                  pick: -1,
                                                                  own: n.target
                                                                      .value,
                                                              }),
                                                          placeholder:
                                                              "自己写：下一章发生什么、谁做了什么选择",
                                                      }),
                                                      !ke.busy &&
                                                          e.jsxs("div", {
                                                              className:
                                                                  "nv-dir-batch",
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          children:
                                                                              "每次生成",
                                                                      },
                                                                  ),
                                                                  [1, 2, 3, 5]
                                                                      .filter(
                                                                          (n) =>
                                                                              !(
                                                                                  ye !=
                                                                                      null &&
                                                                                  ye.chapters
                                                                              ) ||
                                                                              n <=
                                                                                  Math.max(
                                                                                      1,
                                                                                      ye.chapters -
                                                                                          m.length,
                                                                                  ),
                                                                      )
                                                                      .map(
                                                                          (n) =>
                                                                              e.jsxs(
                                                                                  "button",
                                                                                  {
                                                                                      className: `btn-plain${Oe === n ? " on" : ""}`,
                                                                                      onClick:
                                                                                          () =>
                                                                                              wt(
                                                                                                  n,
                                                                                              ),
                                                                                      children:
                                                                                          [
                                                                                              n,
                                                                                              " 章",
                                                                                          ],
                                                                                  },
                                                                                  n,
                                                                              ),
                                                                      ),
                                                              ],
                                                          }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "nv-dir-act",
                                                          children: [
                                                              e.jsx("button", {
                                                                  className: `nv-btn${ke.busy ? " busy" : ""}`,
                                                                  onClick:
                                                                      ke.busy
                                                                          ? ke.stop
                                                                          : St,
                                                                  children:
                                                                      ke.busy
                                                                          ? e.jsxs(
                                                                                e.Fragment,
                                                                                {
                                                                                    children:
                                                                                        [
                                                                                            e.jsx(
                                                                                                "span",
                                                                                                {
                                                                                                    className:
                                                                                                        "nv-spin light",
                                                                                                },
                                                                                            ),
                                                                                            "正在写第 ",
                                                                                            m.length +
                                                                                                1,
                                                                                            " 章 · 停止",
                                                                                        ],
                                                                                },
                                                                            )
                                                                          : e.jsxs(
                                                                                e.Fragment,
                                                                                {
                                                                                    children:
                                                                                        [
                                                                                            e.jsx(
                                                                                                Ls,
                                                                                                {
                                                                                                    size: 16,
                                                                                                    weight: "bold",
                                                                                                },
                                                                                            ),
                                                                                            Oe >
                                                                                            1
                                                                                                ? `写第 ${m.length + 1}—${m.length + Oe} 章`
                                                                                                : `写第 ${m.length + 1} 章`,
                                                                                        ],
                                                                                },
                                                                            ),
                                                              }),
                                                              !ke.busy &&
                                                                  e.jsxs(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "nv-text-btn btn-plain",
                                                                          onClick:
                                                                              () =>
                                                                                  Ss(
                                                                                      !0,
                                                                                  ),
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      za,
                                                                                      {
                                                                                          size: 14,
                                                                                      },
                                                                                  ),
                                                                                  "重写这一章",
                                                                              ],
                                                                      },
                                                                  ),
                                                              !ke.busy &&
                                                                  e.jsxs(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "nv-text-btn btn-plain",
                                                                          onClick:
                                                                              () =>
                                                                                  vn(
                                                                                      !0,
                                                                                  ),
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      Vn,
                                                                                      {
                                                                                          size: 14,
                                                                                      },
                                                                                  ),
                                                                                  "完结",
                                                                              ],
                                                                      },
                                                                  ),
                                                          ],
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "nv-dir-hint",
                                                          children: [
                                                              $e.own.trim()
                                                                  ? "按你写的走向"
                                                                  : $e.pick >= 0
                                                                    ? "按选中的走向"
                                                                    : "不选就按原来的走向继续",
                                                              Oe > 1
                                                                  ? "（走向用在第一章，后面按大纲）"
                                                                  : "",
                                                              ye != null &&
                                                              ye.chapters
                                                                  ? ` · 计划约 ${ye.chapters} 章`
                                                                  : "",
                                                              " · 每章写好自带几条评论",
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                          J &&
                                              e.jsxs("button", {
                                                  className:
                                                      "nv-rd-cm btn-plain",
                                                  onClick: () => Is(!0),
                                                  children: [
                                                      e.jsx(sn, { size: 17 }),
                                                      e.jsx("span", {
                                                          children:
                                                              "把这一章分享给 TA",
                                                      }),
                                                      e.jsx(Ze, { size: 14 }),
                                                  ],
                                              }),
                                          e.jsxs("div", {
                                              className: "nv-rd-nav",
                                              children: [
                                                  e.jsxs("button", {
                                                      className: "btn-plain",
                                                      disabled: N <= 0,
                                                      onClick: () => xe(N - 1),
                                                      children: [
                                                          e.jsx(Ps, {
                                                              size: 15,
                                                              weight: "bold",
                                                          }),
                                                          "上一章",
                                                      ],
                                                  }),
                                                  e.jsxs("button", {
                                                      className: "btn-plain",
                                                      disabled:
                                                          N >= m.length - 1,
                                                      onClick: () => xe(N + 1),
                                                      children: [
                                                          "下一章",
                                                          e.jsx(Ze, {
                                                              size: 15,
                                                              weight: "bold",
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          }),
            }),
            e.jsx(me, {
                children:
                    o &&
                    !A &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsxs(
                                te.div,
                                {
                                    className: "nv-rd-top",
                                    initial: { y: -80 },
                                    animate: { y: 0 },
                                    exit: { y: -80 },
                                    transition: { duration: 0.22 },
                                    children: [
                                        e.jsx("button", {
                                            className: "nv-rd-icon btn-plain",
                                            onClick: p,
                                            "aria-label": "返回",
                                            children: e.jsx(Ps, {
                                                size: 22,
                                                weight: "bold",
                                            }),
                                        }),
                                        e.jsxs("div", {
                                            className: "nv-rd-top-t",
                                            children: [
                                                e.jsx("b", {
                                                    children: l.title,
                                                }),
                                                e.jsx("small", { children: L }),
                                            ],
                                        }),
                                        e.jsx("span", { style: { width: 40 } }),
                                    ],
                                },
                                "top",
                            ),
                            e.jsxs(
                                te.div,
                                {
                                    className: "nv-rd-bot",
                                    initial: { y: 140 },
                                    animate: { y: 0 },
                                    exit: { y: 140 },
                                    transition: { duration: 0.22 },
                                    children: [
                                        e.jsxs("div", {
                                            className: "nv-rd-prog",
                                            children: [
                                                e.jsx("button", {
                                                    className: "btn-plain",
                                                    disabled: N <= 0,
                                                    onClick: () => xe(N - 1),
                                                    children: "上一章",
                                                }),
                                                e.jsx("input", {
                                                    type: "range",
                                                    min: 0,
                                                    max: Math.max(
                                                        0,
                                                        m.length - 1,
                                                    ),
                                                    value: N,
                                                    onChange: (n) =>
                                                        xe(
                                                            Number(
                                                                n.target.value,
                                                            ),
                                                        ),
                                                }),
                                                e.jsx("button", {
                                                    className: "btn-plain",
                                                    disabled: N >= m.length - 1,
                                                    onClick: () => xe(N + 1),
                                                    children: "下一章",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            className: "nv-rd-tools",
                                            children: [
                                                e.jsxs("button", {
                                                    className: "btn-plain",
                                                    onClick: () => S("toc"),
                                                    children: [
                                                        e.jsx(Ma, { size: 21 }),
                                                        e.jsx("span", {
                                                            children: "目录",
                                                        }),
                                                    ],
                                                }),
                                                t &&
                                                    e.jsxs("button", {
                                                        className: "btn-plain",
                                                        onClick: () => S("co"),
                                                        children: [
                                                            X
                                                                ? e.jsx(ue, {
                                                                      char: X,
                                                                      size: 21,
                                                                  })
                                                                : e.jsx(Ln, {
                                                                      size: 21,
                                                                  }),
                                                            e.jsx("span", {
                                                                children: X
                                                                    ? "共读中"
                                                                    : "一起读",
                                                            }),
                                                        ],
                                                    }),
                                                e.jsxs("button", {
                                                    className: "btn-plain",
                                                    onClick: () => se(!0),
                                                    children: [
                                                        e.jsx(Dn, { size: 21 }),
                                                        e.jsx("span", {
                                                            children: "评论",
                                                        }),
                                                    ],
                                                }),
                                                e.jsxs("button", {
                                                    className: "btn-plain",
                                                    onClick: () => S("aa"),
                                                    children: [
                                                        e.jsx(Fa, { size: 21 }),
                                                        e.jsx("span", {
                                                            children: "设置",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                "bot",
                            ),
                        ],
                    }),
            }),
            e.jsx(me, {
                children:
                    A &&
                    e.jsxs(te.div, {
                        className: "nv-selbar",
                        initial: { y: 120 },
                        animate: { y: 0 },
                        exit: { y: 120 },
                        transition: {
                            type: "spring",
                            damping: 30,
                            stiffness: 380,
                        },
                        children: [
                            e.jsxs("div", {
                                className: "nv-selbar-head",
                                children: [
                                    e.jsxs("span", {
                                        children: ["已选 ", A.size, " 段"],
                                    }),
                                    e.jsx("button", {
                                        className: "btn-plain",
                                        onClick: () => H(null),
                                        "aria-label": "取消",
                                        children: e.jsx(Pn, {
                                            size: 16,
                                            weight: "bold",
                                        }),
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "nv-selbar-acts",
                                children: [
                                    e.jsxs("button", {
                                        className: "btn-plain",
                                        onClick: jt,
                                        children: [
                                            e.jsx(Gn, { size: 19 }),
                                            e.jsx("span", { children: "复制" }),
                                        ],
                                    }),
                                    e.jsxs("button", {
                                        className: "btn-plain",
                                        onClick: xt,
                                        children: [
                                            e.jsx(Ra, { size: 19 }),
                                            e.jsx("span", { children: "划线" }),
                                        ],
                                    }),
                                    e.jsxs("button", {
                                        className: "btn-plain main",
                                        onClick: pt,
                                        children: [
                                            X
                                                ? e.jsx(ue, {
                                                      char: X,
                                                      size: 20,
                                                  })
                                                : e.jsx(Ln, { size: 19 }),
                                            e.jsx("span", {
                                                children: X
                                                    ? `请 ${he(X)} 批注`
                                                    : "选一个人一起读",
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
            }),
            e.jsx(me, {
                children:
                    ds &&
                    X &&
                    !A &&
                    e.jsxs(te.button, {
                        className: "nv-peek btn-plain",
                        initial: { y: 40, opacity: 0 },
                        animate: { y: 0, opacity: 1 },
                        exit: { y: 40, opacity: 0 },
                        onClick: () => {
                            (P(ds), hs(null));
                        },
                        children: [
                            e.jsx(ue, { char: X, size: 24 }),
                            e.jsxs("span", {
                                children: [
                                    he(X),
                                    " ",
                                    (() => {
                                        const n = Pe.find((i) => i.id === ds);
                                        return n &&
                                            n.ch === N &&
                                            n.paras.some((i) =>
                                                We.current.has(i),
                                            )
                                            ? "在这一页留了批注"
                                            : "在前面读过的地方留了批注";
                                    })(),
                                ],
                            }),
                            e.jsx(Ze, { size: 13, weight: "bold" }),
                        ],
                    }),
            }),
            e.jsxs(me, {
                children: [
                    B === "toc" &&
                        e.jsxs(
                            Rs,
                            {
                                onClose: () => S(null),
                                children: [
                                    e.jsxs("div", {
                                        className: "nv-sheet-title",
                                        children: [
                                            "目录",
                                            e.jsxs("small", {
                                                children: [m.length, " 章"],
                                            }),
                                        ],
                                    }),
                                    e.jsx(el, {
                                        chapters: m,
                                        cur: N,
                                        notes: Pe,
                                        onPick: (n) => {
                                            (xe(n), S(null), E(!1));
                                        },
                                    }),
                                ],
                            },
                            "toc",
                        ),
                    B === "aa" &&
                        e.jsxs(
                            Rs,
                            {
                                onClose: () => S(null),
                                children: [
                                    e.jsx("div", {
                                        className: "nv-sheet-title",
                                        children: "阅读设置",
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", { children: "背景" }),
                                            e.jsx("div", {
                                                className: "nv-swatches",
                                                children: Qa.map(([n, i]) =>
                                                    e.jsx(
                                                        "button",
                                                        {
                                                            className: `btn-plain nv-swatch${f.theme === n ? " on" : ""}`,
                                                            style: {
                                                                background:
                                                                    ps[n].bg,
                                                                color: ps[n]
                                                                    .ink,
                                                            },
                                                            onClick: () =>
                                                                x((g) => ({
                                                                    prefs: {
                                                                        ...g.prefs,
                                                                        theme: n,
                                                                    },
                                                                })),
                                                            children: i,
                                                        },
                                                        n,
                                                    ),
                                                ),
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", { children: "字号" }),
                                            e.jsxs("div", {
                                                className: "nv-stepper",
                                                children: [
                                                    e.jsx("button", {
                                                        className: "btn-plain",
                                                        onClick: () =>
                                                            x((n) => ({
                                                                prefs: {
                                                                    ...n.prefs,
                                                                    size: Math.max(
                                                                        14,
                                                                        n.prefs
                                                                            .size -
                                                                            1,
                                                                    ),
                                                                },
                                                            })),
                                                        children: "A−",
                                                    }),
                                                    e.jsx("b", {
                                                        children: f.size,
                                                    }),
                                                    e.jsx("button", {
                                                        className: "btn-plain",
                                                        onClick: () =>
                                                            x((n) => ({
                                                                prefs: {
                                                                    ...n.prefs,
                                                                    size: Math.min(
                                                                        26,
                                                                        n.prefs
                                                                            .size +
                                                                            1,
                                                                    ),
                                                                },
                                                            })),
                                                        children: "A+",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", {
                                                children: "文字颜色",
                                            }),
                                            e.jsxs("div", {
                                                className: "nv-inks",
                                                children: [
                                                    e.jsx("button", {
                                                        className: `btn-plain nv-ink def${f.ink ? "" : " on"}`,
                                                        style: { "--c": C.ink },
                                                        onClick: () =>
                                                            x((n) => ({
                                                                prefs: {
                                                                    ...n.prefs,
                                                                    ink: "",
                                                                },
                                                            })),
                                                        "aria-label":
                                                            "跟随背景",
                                                        children: "A",
                                                    }),
                                                    Fs.map(([n, i]) =>
                                                        e.jsx(
                                                            "button",
                                                            {
                                                                className: `btn-plain nv-ink${f.ink === n ? " on" : ""}`,
                                                                style: {
                                                                    "--c": n,
                                                                },
                                                                onClick: () =>
                                                                    x((g) => ({
                                                                        prefs: {
                                                                            ...g.prefs,
                                                                            ink: n,
                                                                        },
                                                                    })),
                                                                "aria-label": i,
                                                            },
                                                            n,
                                                        ),
                                                    ),
                                                    e.jsx("label", {
                                                        className: `nv-ink custom${f.ink && !Fs.some(([n]) => n === f.ink) ? " on" : ""}`,
                                                        style: {
                                                            "--c":
                                                                f.ink &&
                                                                !Fs.some(
                                                                    ([n]) =>
                                                                        n ===
                                                                        f.ink,
                                                                )
                                                                    ? f.ink
                                                                    : "transparent",
                                                        },
                                                        "aria-label":
                                                            "自定义颜色",
                                                        children: e.jsx(
                                                            "input",
                                                            {
                                                                type: "color",
                                                                value:
                                                                    f.ink ||
                                                                    C.ink,
                                                                onChange: (n) =>
                                                                    x((i) => ({
                                                                        prefs: {
                                                                            ...i.prefs,
                                                                            ink: n
                                                                                .target
                                                                                .value,
                                                                        },
                                                                    })),
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", { children: "翻页" }),
                                            e.jsx("div", {
                                                className: "nv-glyphs",
                                                children: [
                                                    ["scroll", "上下滚动", Ea],
                                                    ["page", "左右翻页", Ba],
                                                ].map(([n, i, g]) =>
                                                    e.jsxs(
                                                        "button",
                                                        {
                                                            className: `btn-plain nv-glyph wide${(f.turn || "scroll") === n ? " on" : ""}`,
                                                            onClick: () =>
                                                                x((w) => ({
                                                                    prefs: {
                                                                        ...w.prefs,
                                                                        turn: n,
                                                                    },
                                                                })),
                                                            children: [
                                                                e.jsx(g, {
                                                                    size: 20,
                                                                }),
                                                                e.jsx("small", {
                                                                    children: i,
                                                                }),
                                                            ],
                                                        },
                                                        n,
                                                    ),
                                                ),
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", { children: "行距" }),
                                            e.jsx("div", {
                                                className: "nv-glyphs",
                                                children: [
                                                    [1.7, "紧凑", 3],
                                                    [1.9, "标准", 5],
                                                    [2.2, "宽松", 7],
                                                ].map(([n, i, g]) =>
                                                    e.jsxs(
                                                        "button",
                                                        {
                                                            className: `btn-plain nv-glyph${f.leading === n ? " on" : ""}`,
                                                            onClick: () =>
                                                                x((w) => ({
                                                                    prefs: {
                                                                        ...w.prefs,
                                                                        leading:
                                                                            n,
                                                                    },
                                                                })),
                                                            children: [
                                                                e.jsxs("span", {
                                                                    className:
                                                                        "nv-glyph-lines",
                                                                    style: {
                                                                        gap: g,
                                                                    },
                                                                    children: [
                                                                        e.jsx(
                                                                            "i",
                                                                            {},
                                                                        ),
                                                                        e.jsx(
                                                                            "i",
                                                                            {},
                                                                        ),
                                                                        e.jsx(
                                                                            "i",
                                                                            {},
                                                                        ),
                                                                    ],
                                                                }),
                                                                e.jsx("small", {
                                                                    children: i,
                                                                }),
                                                            ],
                                                        },
                                                        n,
                                                    ),
                                                ),
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-aa-row",
                                        children: [
                                            e.jsx("span", { children: "字体" }),
                                            e.jsx("div", {
                                                className: "nv-glyphs",
                                                children: [
                                                    [!0, "宋体", "serif"],
                                                    [!1, "黑体", "sans"],
                                                ].map(([n, i, g]) =>
                                                    e.jsxs(
                                                        "button",
                                                        {
                                                            className: `btn-plain nv-glyph${f.serif === n ? " on" : ""}`,
                                                            onClick: () =>
                                                                x((w) => ({
                                                                    prefs: {
                                                                        ...w.prefs,
                                                                        serif: n,
                                                                    },
                                                                })),
                                                            children: [
                                                                e.jsx("span", {
                                                                    className: `nv-glyph-type ${g}`,
                                                                    children:
                                                                        "永",
                                                                }),
                                                                e.jsx("small", {
                                                                    children: i,
                                                                }),
                                                            ],
                                                        },
                                                        i,
                                                    ),
                                                ),
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            "aa",
                        ),
                    B === "co" &&
                        t &&
                        e.jsxs(
                            Rs,
                            {
                                onClose: () => S(null),
                                children: [
                                    e.jsx("div", {
                                        className: "nv-sheet-title",
                                        children: "一起读",
                                    }),
                                    e.jsx("div", {
                                        className: "nv-sheet-sub",
                                        children:
                                            "选一个人和你读这本书。勾选段落可以请 TA 批注；打开随机批注，TA 读到有感觉的地方会自己留话。",
                                    }),
                                    e.jsxs("div", {
                                        className: "nv-co-list",
                                        children: [
                                            e.jsxs("button", {
                                                className: `nv-pick btn-plain${X ? "" : " on"}`,
                                                onClick: () =>
                                                    h("books", a, (n) => ({
                                                        companion: {
                                                            ...(n.companion ||
                                                                {}),
                                                            charId: "",
                                                        },
                                                    })),
                                                children: [
                                                    e.jsx("span", {
                                                        className: "nv-face",
                                                        style: {
                                                            width: 34,
                                                            height: 34,
                                                        },
                                                        children: e.jsx(Pn, {
                                                            size: 14,
                                                        }),
                                                    }),
                                                    e.jsx("span", {
                                                        className: "nv-pick-t",
                                                        children: e.jsx("b", {
                                                            children: "自己读",
                                                        }),
                                                    }),
                                                    e.jsx("span", {
                                                        className: "nv-check",
                                                    }),
                                                ],
                                            }),
                                            (c.characters || [])
                                                .filter((n) => !n.deleted)
                                                .map((n) =>
                                                    e.jsxs(
                                                        "button",
                                                        {
                                                            className: `nv-pick btn-plain${(X == null ? void 0 : X.id) === n.id ? " on" : ""}`,
                                                            onClick: () =>
                                                                h(
                                                                    "books",
                                                                    a,
                                                                    (i) => ({
                                                                        companion:
                                                                            {
                                                                                ...(i.companion ||
                                                                                    {}),
                                                                                charId: n.id,
                                                                            },
                                                                    }),
                                                                ),
                                                            children: [
                                                                e.jsx(ue, {
                                                                    char: n,
                                                                    size: 34,
                                                                }),
                                                                e.jsxs("span", {
                                                                    className:
                                                                        "nv-pick-t",
                                                                    children: [
                                                                        e.jsx(
                                                                            "b",
                                                                            {
                                                                                children:
                                                                                    he(
                                                                                        n,
                                                                                    ),
                                                                            },
                                                                        ),
                                                                        Pe.some(
                                                                            (
                                                                                i,
                                                                            ) =>
                                                                                i.charId ===
                                                                                n.id,
                                                                        ) &&
                                                                            e.jsxs(
                                                                                "small",
                                                                                {
                                                                                    children:
                                                                                        [
                                                                                            Pe.filter(
                                                                                                (
                                                                                                    i,
                                                                                                ) =>
                                                                                                    i.charId ===
                                                                                                    n.id,
                                                                                            )
                                                                                                .length,
                                                                                            " 条批注",
                                                                                        ],
                                                                                },
                                                                            ),
                                                                    ],
                                                                }),
                                                                e.jsx("span", {
                                                                    className:
                                                                        "nv-check",
                                                                }),
                                                            ],
                                                        },
                                                        n.id,
                                                    ),
                                                ),
                                        ],
                                    }),
                                    X &&
                                        e.jsxs("div", {
                                            className: "nv-aa-row col",
                                            children: [
                                                e.jsxs("span", {
                                                    children: [
                                                        "随机批注",
                                                        e.jsx("small", {
                                                            children:
                                                                "读过一些段落后，TA 会自己挑一句说说想法；没有想说的就不说",
                                                        }),
                                                    ],
                                                }),
                                                e.jsx(_t, {
                                                    items: Ut.map(([n, i]) => [
                                                        n,
                                                        i,
                                                    ]),
                                                    value: hn,
                                                    onChange: (n) =>
                                                        h("books", a, (i) => ({
                                                            companion: {
                                                                ...(i.companion ||
                                                                    {}),
                                                                random: n,
                                                            },
                                                        })),
                                                }),
                                            ],
                                        }),
                                    X &&
                                        e.jsxs("div", {
                                            className: "nv-aa-row nv-co-mem",
                                            children: [
                                                e.jsxs("span", {
                                                    children: [
                                                        "接入线上记忆",
                                                        e.jsxs("small", {
                                                            children: [
                                                                "每次共读结束后，读了多久、读到哪里以及这一次的批注会进入 ",
                                                                he(X),
                                                                " 的记忆。",
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                e.jsx("button", {
                                                    className: `nv-toggle btn-plain${((wn = l.companion) == null ? void 0 : wn.memory) !== !1 ? " on" : ""}`,
                                                    role: "switch",
                                                    "aria-checked":
                                                        ((Cn = l.companion) ==
                                                        null
                                                            ? void 0
                                                            : Cn.memory) !== !1,
                                                    onClick: () =>
                                                        h("books", a, (n) => {
                                                            var i;
                                                            return {
                                                                companion: {
                                                                    ...(n.companion ||
                                                                        {}),
                                                                    memory:
                                                                        ((i =
                                                                            n.companion) ==
                                                                        null
                                                                            ? void 0
                                                                            : i.memory) ===
                                                                        !1,
                                                                },
                                                            };
                                                        }),
                                                    children: e.jsx("i", {}),
                                                }),
                                            ],
                                        }),
                                    X &&
                                        e.jsxs("div", {
                                            className: "nv-co-log",
                                            children: [
                                                e.jsx("div", {
                                                    className: "nv-sheet-group",
                                                    children: "共读记录",
                                                }),
                                                e.jsxs("div", {
                                                    className:
                                                        "nv-co-log-row now",
                                                    children: [
                                                        e.jsx("b", {
                                                            children: "这一次",
                                                        }),
                                                        e.jsxs("span", {
                                                            children: [
                                                                As(ln),
                                                                " · 读到",
                                                                zn(Ue.current),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                ut.map((n) => {
                                                    const i = (
                                                        c.characters || []
                                                    ).find(
                                                        (g) =>
                                                            g.id === n.charId,
                                                    );
                                                    return e.jsxs(
                                                        "div",
                                                        {
                                                            className:
                                                                "nv-co-log-row",
                                                            children: [
                                                                e.jsxs("b", {
                                                                    children: [
                                                                        new Date(
                                                                            n.start,
                                                                        ).toLocaleDateString(
                                                                            "zh-CN",
                                                                            {
                                                                                month: "numeric",
                                                                                day: "numeric",
                                                                            },
                                                                        ),
                                                                        i &&
                                                                        i.id !==
                                                                            X.id
                                                                            ? ` · ${he(i)}`
                                                                            : "",
                                                                    ],
                                                                }),
                                                                e.jsxs("span", {
                                                                    children: [
                                                                        As(
                                                                            n.ms,
                                                                        ),
                                                                        " · 读到",
                                                                        zn(
                                                                            n.to,
                                                                        ),
                                                                    ],
                                                                }),
                                                            ],
                                                        },
                                                        n.id,
                                                    );
                                                }),
                                            ],
                                        }),
                                ],
                            },
                            "co",
                        ),
                ],
            }),
            e.jsx(me, {
                children:
                    ve &&
                    e.jsx(
                        sl,
                        {
                            note: ve,
                            char: (c.characters || []).find(
                                (n) => n.id === ve.charId,
                            ),
                            me: y,
                            book: l,
                            chapterTitle:
                                (Sn = m[ve.ch]) == null ? void 0 : Sn.title,
                            busy: !!ve.pending,
                            onClose: () => P(null),
                            onAsk: (n) => {
                                const i = [
                                    ...(ve.thread || []),
                                    { who: "me", text: n, at: Date.now() },
                                ];
                                (ys(ve.id, () => ({ thread: i })),
                                    ws({ ...ve, thread: i }, n));
                            },
                            onRetry: () => ws(ve),
                            onStop: cn.stop,
                            onDelete: () => {
                                (h("books", a, (n) => ({
                                    notes: (n.notes || []).filter(
                                        (i) => i.id !== ve.id,
                                    ),
                                })),
                                    P(null));
                            },
                        },
                        ve.id,
                    ),
            }),
            e.jsx(me, {
                children:
                    ae &&
                    e.jsx(
                        Ya,
                        {
                            kind: t ? "book" : "fic",
                            work: l,
                            chapterTitle: t ? L : `第${N + 1}章 ${L}`,
                            chapterText: Se,
                            list: bn,
                            onChange: It,
                            speakers: Tt,
                            onSpeakers: t
                                ? null
                                : (n) => h("fics", a, { commentSpeakers: n }),
                            castIds: (J == null ? void 0 : J.charIds) || [],
                            taskKey: `novel-cm-${a}`,
                            onClose: () => se(!1),
                        },
                        "cm",
                    ),
            }),
            e.jsx(me, {
                children:
                    kt &&
                    J &&
                    I &&
                    e.jsx(
                        nl,
                        {
                            chapter: I,
                            n: N + 1,
                            onClose: () => $s(!1),
                            onSave: (n) => {
                                (h("fics", a, (i) => ({
                                    chapters: i.chapters.map((g, w) =>
                                        w === N
                                            ? {
                                                  ...g,
                                                  ...n,
                                                  edited: !0,
                                                  at: Date.now(),
                                              }
                                            : g,
                                    ),
                                })),
                                    $s(!1),
                                    b("已保存"));
                            },
                        },
                        "edit",
                    ),
            }),
            e.jsx(xs, {
                open: Nt,
                onClose: () => Ss(!1),
                title: "重写这一章",
                footer: e.jsx("button", {
                    className: "nv-btn block",
                    onClick: $t,
                    children: "重写",
                }),
                children: e.jsxs("div", {
                    className: "nv-cs",
                    children: [
                        e.jsx("div", {
                            className: "nv-form-hint",
                            children:
                                "写下想怎么改（可以不写，换一种写法）。重写会替换现在这一章。",
                        }),
                        e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 4,
                            value: xn,
                            onChange: (n) => jn(n.target.value),
                            placeholder: "例如：节奏放慢、多写两个人的对话",
                        }),
                    ],
                }),
            }),
            e.jsx(qe, {
                open: yt,
                onClose: () => vn(!1),
                title: "标记为完结？",
                message:
                    "完结后不再显示剧情走向。之后仍可以在作品页重新开启连载。",
                confirm: {
                    label: "完结",
                    onClick: () => h("fics", a, { status: "done" }),
                },
            }),
            e.jsx(Us, {
                open: At,
                onClose: () => Is(!1),
                defaultCharId:
                    ($n = J == null ? void 0 : J.charIds) == null
                        ? void 0
                        : $n[0],
                card: J && I ? Wt({ fic: J, chapter: I, index: N }) : null,
                onSent: () => {
                    (Is(!1), b("已分享到聊天", "success"));
                },
            }),
        ],
    });
}
function Rs({ children: s, onClose: a }) {
    return e.jsx(te.div, {
        className: "nv-modal",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: a,
        children: e.jsxs(te.div, {
            className: "nv-sheet",
            ...Jn,
            onClick: (p) => p.stopPropagation(),
            children: [e.jsx("div", { className: "nv-sheet-grip" }), s],
        }),
    });
}
function el({ chapters: s, cur: a, notes: p, onPick: c }) {
    const u = d.useRef(null);
    d.useEffect(() => {
        const h = u.current,
            b = h == null ? void 0 : h.querySelector(".on");
        b &&
            (h.scrollTop =
                b.offsetTop -
                h.offsetTop -
                (h.clientHeight - b.offsetHeight) / 2);
    }, []);
    const x = d.useMemo(() => {
        const h = new Map();
        for (const b of p) h.set(b.ch, (h.get(b.ch) || 0) + 1);
        return h;
    }, [p]);
    return e.jsx("div", {
        className: "nv-toc",
        ref: u,
        children: s.map((h, b) =>
            e.jsxs(
                "button",
                {
                    className: `nv-toc-row btn-plain${b === a ? " on" : ""}${b < a ? " read" : ""}`,
                    onClick: () => c(b),
                    children: [
                        e.jsx("span", {
                            className: "nv-toc-n",
                            children: String(b + 1).padStart(2, "0"),
                        }),
                        e.jsx("span", {
                            className: "nv-toc-t",
                            children: h.title,
                        }),
                        x.get(b) ? e.jsx("i", { children: x.get(b) }) : null,
                    ],
                },
                b,
            ),
        ),
    });
}
function sl({
    note: s,
    char: a,
    me: p,
    book: c,
    chapterTitle: u,
    busy: x,
    onClose: h,
    onAsk: b,
    onRetry: v,
    onStop: t,
    onDelete: l,
}) {
    var H;
    const [k, f] = d.useState(""),
        [C, y] = d.useState(!1),
        [z, D] = d.useState(!1),
        N = je(),
        G = d.useRef(null);
    d.useEffect(() => {
        const B = G.current;
        B && (B.scrollTop = B.scrollHeight);
    }, [(H = s.thread) == null ? void 0 : H.length, x]);
    const o = !x && !(s.thread || []).some((B) => B.who === "char"),
        E = () => {
            const B = k.trim();
            !B || x || (f(""), b(B));
        },
        A = () =>
            setTimeout(() => {
                var S;
                if (Xt(document.activeElement)) return;
                window.scrollY && window.scrollTo(0, 0);
                const B =
                    (S = G.current) == null ? void 0 : S.closest(".nv-reader");
                B != null && B.scrollTop && (B.scrollTop = 0);
            }, 320);
    return e.jsx(te.div, {
        className: "nv-modal",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: h,
        children: e.jsxs(te.div, {
            className: "nv-sheet tall nv-thread",
            ...Jn,
            onClick: (B) => B.stopPropagation(),
            children: [
                e.jsx("div", { className: "nv-sheet-grip" }),
                e.jsxs("div", {
                    className: "nv-thread-head",
                    children: [
                        e.jsx("span", { children: u }),
                        e.jsxs("div", {
                            children: [
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => y(!0),
                                    "aria-label": "分享到聊天",
                                    children: e.jsx(sn, { size: 18 }),
                                }),
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => D(!0),
                                    "aria-label": "删除",
                                    children: e.jsx(Xn, { size: 18 }),
                                }),
                            ],
                        }),
                    ],
                }),
                e.jsx("blockquote", {
                    className: "nv-quote",
                    children: s.quote,
                }),
                e.jsxs("div", {
                    className: "nv-thread-list",
                    ref: G,
                    children: [
                        (s.thread || []).map((B, S) =>
                            e.jsxs(
                                "div",
                                {
                                    className: `nv-bub ${B.who === "me" ? "me" : "ta"}`,
                                    children: [
                                        B.who !== "me" &&
                                            e.jsx(ue, { char: a, size: 26 }),
                                        e.jsx("div", {
                                            className: "nv-bub-text",
                                            children: B.text,
                                        }),
                                    ],
                                },
                                S,
                            ),
                        ),
                        x &&
                            e.jsxs("div", {
                                className: "nv-bub ta",
                                children: [
                                    e.jsx(ue, { char: a, size: 26 }),
                                    e.jsxs("div", {
                                        className: "nv-bub-text typing",
                                        children: [
                                            e.jsx("i", {}),
                                            e.jsx("i", {}),
                                            e.jsx("i", {}),
                                        ],
                                    }),
                                ],
                            }),
                        o &&
                            e.jsxs("div", {
                                className: "nv-thread-fail",
                                children: [
                                    "没有收到 ",
                                    he(a),
                                    " 的批注",
                                    e.jsx("button", {
                                        className: "btn-plain",
                                        onClick: v,
                                        children: "再请一次",
                                    }),
                                ],
                            }),
                    ],
                }),
                e.jsxs("div", {
                    className: "nv-cm-field in-sheet",
                    children: [
                        e.jsx("input", {
                            value: k,
                            onChange: (B) => f(B.target.value),
                            onBlur: A,
                            placeholder: `和 ${he(a)} 聊聊这段`,
                            onKeyDown: (B) => {
                                B.key === "Enter" &&
                                    !B.nativeEvent.isComposing &&
                                    E();
                            },
                        }),
                        x
                            ? e.jsx("button", {
                                  className: "nv-send btn-plain",
                                  onClick: t,
                                  "aria-label": "停止",
                                  children: e.jsx("span", {
                                      className: "nv-spin",
                                  }),
                              })
                            : e.jsx("button", {
                                  className: "nv-send btn-plain",
                                  disabled: !k.trim(),
                                  onClick: E,
                                  "aria-label": "发送",
                                  children: e.jsx(Kn, {
                                      size: 18,
                                      weight: "fill",
                                  }),
                              }),
                    ],
                }),
                e.jsx(Us, {
                    open: C,
                    onClose: () => y(!1),
                    defaultCharId: a == null ? void 0 : a.id,
                    card: Gt({ book: c, chapterTitle: u, note: s, char: a }),
                    onSent: () => {
                        (y(!1),
                            N(`已分享到聊天，${he(a)} 会记得这段`, "success"));
                    },
                }),
                e.jsx(qe, {
                    open: z,
                    onClose: () => D(!1),
                    title: "删除这条批注？",
                    message: "批注和里面的对话都会删除。",
                    confirm: { label: "删除", destructive: !0, onClick: l },
                }),
            ],
        }),
    });
}
function nl({ chapter: s, n: a, onSave: p, onClose: c }) {
    const [u, x] = d.useState((s == null ? void 0 : s.title) || ""),
        [h, b] = d.useState((s == null ? void 0 : s.text) || ""),
        v =
            u !== ((s == null ? void 0 : s.title) || "") ||
            h !== ((s == null ? void 0 : s.text) || "");
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...Ee,
        children: [
            e.jsx(pe, {
                onBack: c,
                title: "编辑这一章",
                sub: `第 ${a} 章`,
                right: e.jsx("button", {
                    className: "nv-text-btn strong btn-plain",
                    disabled: !v || !h.trim(),
                    onClick: () =>
                        p({ title: u.trim(), text: h.replace(/\r/g, "") }),
                    children: "保存",
                }),
            }),
            e.jsx("div", {
                className: "nv-scroll",
                children: e.jsxs("div", {
                    className: "nv-cs",
                    style: { padding: "8px 16px 32px" },
                    children: [
                        e.jsx(K, { children: "章节标题" }),
                        e.jsx("input", {
                            className: "nv-input",
                            value: u,
                            onChange: (t) => x(t.target.value),
                            placeholder: "章节标题",
                        }),
                        e.jsx(K, {
                            right: e.jsxs("span", {
                                className: "nv-label-r",
                                children: [h.replace(/\s/g, "").length, " 字"],
                            }),
                            children: "正文",
                        }),
                        e.jsx("textarea", {
                            className: "nv-input area blurb",
                            rows: 20,
                            value: h,
                            onChange: (t) => b(t.target.value),
                        }),
                        e.jsx("div", {
                            className: "nv-form-hint",
                            children:
                                "保存后替换这一章的内容；之后写新章节时按改过的内容接着写。",
                        }),
                    ],
                }),
            }),
        ],
    });
}
const as = Ee;
function Qn({ w: s, on: a, onClick: p, compact: c = !1 }) {
    var u;
    return e.jsxs("button", {
        className: `nv-wcard btn-plain${a ? " on" : ""}${c ? " compact" : ""}`,
        onClick: p,
        children: [
            e.jsxs("div", {
                className: "nv-wcard-top",
                children: [
                    e.jsx("b", { children: s.name }),
                    e.jsx("span", {
                        children: Js(s.id) ? Zt(s.genre) : "我的",
                    }),
                ],
            }),
            e.jsx("p", { children: s.world }),
            !c &&
                ((u = s.tags) == null ? void 0 : u.length) > 0 &&
                e.jsx("div", {
                    className: "nv-wcard-tags",
                    children: s.tags
                        .slice(0, 3)
                        .map((x) => e.jsx("i", { children: x }, x)),
                }),
        ],
    });
}
function tl({ s, on: a, onClick: p }) {
    return e.jsxs("button", {
        className: `nv-scard btn-plain${a ? " on" : ""}`,
        onClick: p,
        children: [
            e.jsx("b", { children: s.name }),
            e.jsx("span", { children: s.desc || s.rules.slice(0, 24) }),
        ],
    });
}
function Zn({ initial: s, onSave: a, onClose: p }) {
    const [c, u] = d.useState(() => ({
            name: "",
            genre: "modern",
            tags: [],
            world: "",
            roles: "",
            hooks: "",
            ...(s || {}),
        })),
        [x, h] = d.useState(((s == null ? void 0 : s.tags) || []).join("、")),
        b = je(),
        v = () => {
            const t = Xs({
                ...c,
                id: s == null ? void 0 : s.id,
                tags: x.split(/[、,，\s]+/).filter(Boolean),
            });
            if (!t) {
                b("名字和世界设定都要写", "error");
                return;
            }
            a(t);
        };
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...as,
        children: [
            e.jsx(pe, {
                onBack: p,
                title: s != null && s.id ? "编辑世界观" : "新建世界观",
                right: e.jsx("button", {
                    className: "nv-text-btn strong btn-plain",
                    onClick: v,
                    children: "保存",
                }),
            }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    s &&
                        Js(s.id) &&
                        e.jsx("div", {
                            className: "nv-form-hint",
                            children:
                                "修改将直接应用于此内置预设，可随时在预设中「恢复默认」。",
                        }),
                    e.jsx(Q, {
                        label: "名字",
                        children: e.jsx("input", {
                            className: "nv-input",
                            value: c.name,
                            maxLength: 20,
                            onChange: (t) => u({ ...c, name: t.target.value }),
                            placeholder: "给这套预设起个名字",
                        }),
                    }),
                    e.jsx(Q, {
                        label: "分类",
                        children: e.jsx("div", {
                            className: "nv-chips",
                            children: Gs.map(([t, l]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${c.genre === t ? " on" : ""}`,
                                        onClick: () => u({ ...c, genre: t }),
                                        children: l,
                                    },
                                    t,
                                ),
                            ),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "标签",
                        hint: "用顿号或空格分开，最多 6 个",
                        children: e.jsx("input", {
                            className: "nv-input",
                            value: x,
                            onChange: (t) => h(t.target.value),
                            placeholder: "时代、题材",
                        }),
                    }),
                    e.jsx(Q, {
                        label: "世界设定",
                        hint: "这个世界怎么运转：时代、地点、规则、利害",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 5,
                            value: c.world,
                            onChange: (t) => u({ ...c, world: t.target.value }),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "人设映射",
                        hint: "人物在这个世界里可能是什么身份。不写具体的人，生成文案时会按各自人设对应",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 3,
                            value: c.roles,
                            onChange: (t) => u({ ...c, roles: t.target.value }),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "常见开端",
                        hint: "故事通常从什么事情开始，选填",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 2,
                            value: c.hooks,
                            onChange: (t) => u({ ...c, hooks: t.target.value }),
                        }),
                    }),
                ],
            }),
        ],
    });
}
function et({ initial: s, onSave: a, onClose: p }) {
    const [c, u] = d.useState(() => ({
            name: "",
            desc: "",
            rules: "",
            ...(s || {}),
        })),
        x = je(),
        h = () => {
            const b = _n({ ...c, id: s == null ? void 0 : s.id });
            if (!b) {
                x("名字和写法都要写", "error");
                return;
            }
            a(b);
        };
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...as,
        children: [
            e.jsx(pe, {
                onBack: p,
                title: s != null && s.id ? "编辑文风" : "新建文风",
                right: e.jsx("button", {
                    className: "nv-text-btn strong btn-plain",
                    onClick: h,
                    children: "保存",
                }),
            }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    s &&
                        Ds(s.id) &&
                        e.jsx("div", {
                            className: "nv-form-hint",
                            children:
                                "修改将直接应用于此内置预设，可随时在预设中「恢复默认」。",
                        }),
                    e.jsx(Q, {
                        label: "名字",
                        children: e.jsx("input", {
                            className: "nv-input",
                            value: c.name,
                            maxLength: 16,
                            onChange: (b) => u({ ...c, name: b.target.value }),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "一句话说明",
                        children: e.jsx("input", {
                            className: "nv-input",
                            value: c.desc,
                            maxLength: 40,
                            onChange: (b) => u({ ...c, desc: b.target.value }),
                        }),
                    }),
                    e.jsxs(Q, {
                        label: "写法",
                        hint: "写手法：句子长短、描写重心、节奏、对话占比。不要写例句，例句会被照搬进每一章",
                        children: [
                            e.jsx("textarea", {
                                className: "nv-input area",
                                rows: 7,
                                maxLength: zs,
                                value: c.rules,
                                onChange: (b) =>
                                    u({ ...c, rules: b.target.value }),
                            }),
                            e.jsxs("span", {
                                className: `nv-count${c.rules.length >= zs ? " full" : ""}`,
                                children: [c.rules.length, " / ", zs],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function st({ initial: s, onSave: a, onClose: p }) {
    const [c, u] = d.useState(() => ({
            name: "",
            premise: "",
            play: "",
            ...(s || {}),
        })),
        x = je(),
        h = () => {
            const b = Ys({ ...c, id: s == null ? void 0 : s.id });
            if (!b) {
                x("名字和情境都要写", "error");
                return;
            }
            a(b);
        };
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...as,
        children: [
            e.jsx(pe, {
                onBack: p,
                title: "剧场情境",
                right: e.jsx("button", {
                    className: "nv-text-btn strong btn-plain",
                    onClick: h,
                    children: "保存",
                }),
            }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    e.jsx(Q, {
                        label: "名字",
                        children: e.jsx("input", {
                            className: "nv-input",
                            value: c.name,
                            maxLength: 16,
                            onChange: (b) => u({ ...c, name: b.target.value }),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "情境",
                        hint: "在哪里、什么时候、正在发生什么",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 4,
                            value: c.premise,
                            onChange: (b) =>
                                u({ ...c, premise: b.target.value }),
                        }),
                    }),
                    e.jsx(Q, {
                        label: "互动方式",
                        hint: "你在里面可以做什么：选择、探索、拆开、回复",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 3,
                            value: c.play,
                            onChange: (b) => u({ ...c, play: b.target.value }),
                        }),
                    }),
                ],
            }),
        ],
    });
}
function nt({ initial: s, onSave: a, onClose: p }) {
    const [c, u] = d.useState(() => ({
            name: "",
            cat: "modern",
            tags: [],
            setting: "",
            ta: "",
            you: "",
            opening: "",
            arc: "",
            scene: "",
            brief: "",
            ...(s || {}),
        })),
        [x, h] = d.useState(() =>
            s && !s.brief && s.opening ? "fields" : "brief",
        ),
        b = je(),
        v = () => {
            const l =
                x === "brief"
                    ? fs({
                          id: s == null ? void 0 : s.id,
                          name: c.name,
                          cat: c.cat,
                          tags: c.tags,
                          brief: c.brief,
                      })
                    : fs({
                          ...c,
                          brief: "",
                          id: s == null ? void 0 : s.id,
                          name: c.name,
                      });
            if (!l) {
                b(x === "brief" ? "先写一段话" : "名字和开场都要写", "error");
                return;
            }
            a(l);
        },
        t = (l) => ({
            value: c[l],
            onChange: (k) => u({ ...c, [l]: k.target.value }),
        });
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...as,
        children: [
            e.jsx(pe, {
                onBack: p,
                title: "剧情预设",
                right: e.jsx("button", {
                    className: "nv-text-btn strong btn-plain",
                    onClick: v,
                    children: "保存",
                }),
            }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    e.jsxs("div", {
                        className: "ios-seg-pill nv-source-seg",
                        children: [
                            e.jsx("button", {
                                className: x === "brief" ? "on" : "",
                                onClick: () => h("brief"),
                                children: "一段话",
                            }),
                            e.jsx("button", {
                                className: x === "fields" ? "on" : "",
                                onClick: () => h("fields"),
                                children: "分栏填写",
                            }),
                        ],
                    }),
                    x === "brief"
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("div", {
                                      className: "nv-form-hint",
                                      children:
                                          "想要什么样的故事，用一段话直接写，没有格式要求。这段话会原样交给 AI，写到的照办，没写到的自由发挥；各人的性格仍按各自的人设。",
                                  }),
                                  e.jsx(Q, {
                                      label: "名字",
                                      hint: "选填，不填取这段话的开头",
                                      children: e.jsx("input", {
                                          className: "nv-input",
                                          maxLength: 20,
                                          ...t("name"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "故事",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 10,
                                          maxLength: 2e3,
                                          ...t("brief"),
                                          placeholder: "想要的故事",
                                      }),
                                  }),
                              ],
                          })
                        : e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("div", {
                                      className: "nv-form-hint",
                                      children:
                                          "只写处境和情节：身份、关系、发生过什么、眼下的局面。不写性格和说话方式，任何角色放进来都按各自的人设行事。",
                                  }),
                                  e.jsx(Q, {
                                      label: "名字",
                                      children: e.jsx("input", {
                                          className: "nv-input",
                                          maxLength: 20,
                                          ...t("name"),
                                      }),
                                  }),
                                  e.jsx(K, { children: "分类" }),
                                  e.jsx("div", {
                                      className: "nv-chips wrap",
                                      children: Vs.map(([l, k]) =>
                                          e.jsx(
                                              "button",
                                              {
                                                  className: `nv-chip btn-plain${c.cat === l ? " on" : ""}`,
                                                  onClick: () =>
                                                      u({ ...c, cat: l }),
                                                  children: k,
                                              },
                                              l,
                                          ),
                                      ),
                                  }),
                                  e.jsx(Q, {
                                      label: "标签",
                                      hint: "用顿号分开，最多 6 个",
                                      children: e.jsx("input", {
                                          className: "nv-input",
                                          value: (c.tags || []).join("、"),
                                          onChange: (l) =>
                                              u({
                                                  ...c,
                                                  tags: l.target.value
                                                      .split(/[、,，]+/)
                                                      .map((k) => k.trim())
                                                      .filter(Boolean)
                                                      .slice(0, 6),
                                              }),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "背景",
                                      hint: "时代、地点",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 2,
                                          ...t("setting"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "TA 的处境",
                                      hint: "身份、发生过什么；不写性格",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 3,
                                          ...t("ta"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "你的处境",
                                      hint: "身份、发生过什么；不写性格",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 3,
                                          ...t("you"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "开场",
                                      hint: "故事从哪一幕开始：在哪里、那一刻正在发生什么",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 3,
                                          ...t("opening"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "大致走向",
                                      hint: "几个节点，用 → 连起来；写作时可以随时改方向",
                                      children: e.jsx("textarea", {
                                          className: "nv-input area",
                                          rows: 3,
                                          ...t("arc"),
                                      }),
                                  }),
                                  e.jsx(Q, {
                                      label: "剧场切入",
                                      hint: "选填。做成互动剧场时从哪一幕开始",
                                      children: e.jsx("input", {
                                          className: "nv-input",
                                          ...t("scene"),
                                      }),
                                  }),
                              ],
                          }),
                ],
            }),
        ],
    });
}
function Q({ label: s, hint: a, children: p }) {
    return e.jsxs("label", {
        className: "nv-field",
        children: [
            e.jsx("span", { className: "nv-field-l", children: s }),
            p,
            a && e.jsx("span", { className: "nv-field-h", children: a }),
        ],
    });
}
function tt() {
    const { nv: s, update: a } = Ce(),
        p = Re(),
        c = je(),
        u = we("novel-preset-random");
    return {
        run: async (h, { hint: b = "", chars: v = [], me: t = null } = {}) => {
            var z;
            const l = p();
            if (!l) return null;
            const k =
                    h === "scene"
                        ? ea({
                              hint: b,
                              chars: v,
                              me: t,
                              taken: Ns(s).map((D) => D.name),
                          })
                        : h === "plot"
                          ? sa({ hint: b, taken: ns(s).map((D) => D.name) })
                          : na({ hint: b, taken: Je(s).map((D) => D.name) }),
                f = await u.run((D) => be(l, k, D), { label: "随机预设" });
            if (f.aborted || f.skipped) return null;
            const C = h === "scene" ? Ys : h === "plot" ? fs : Xs,
                y = f.value ? C(ta(f.value)) : null;
            return y
                ? (a((D) =>
                      h === "scene"
                          ? { scenes: [...D.scenes, y] }
                          : h === "plot"
                            ? { plots: [...D.plots, y] }
                            : { worlds: [...D.worlds, y] },
                  ),
                  y)
                : (c(
                      ((z = f.error) == null ? void 0 : z.message) ||
                          "没生成出来，再试一次",
                      "error",
                  ),
                  null);
        },
        busy: u.busy,
        stop: u.stop,
    };
}
function al() {
    var $;
    const { nv: s, update: a } = Ce(),
        p = je(),
        c = tt(),
        [u, x] = d.useState("plot"),
        [h, b] = d.useState("all"),
        [v, t] = d.useState("all"),
        [l, k] = d.useState(null),
        [f, C] = d.useState(null),
        [y, z] = d.useState(!1),
        [D, N] = d.useState(null),
        [G, o] = d.useState(!1),
        [E, A] = d.useState(""),
        H = d.useMemo(
            () => Je(s).filter((j) => v === "all" || j.genre === v),
            [s, v],
        ),
        B = (j) =>
            ({
                world: "worlds",
                style: "styles",
                scene: "scenes",
                plot: "plots",
            })[j],
        S = (j, F) => {
            const O = B(j);
            (a((le) => ({
                [O]: le[O].some((Y) => Y.id === F.id)
                    ? le[O].map((Y) => (Y.id === F.id ? F : Y))
                    : [...le[O], F],
            })),
                k(null),
                p("已保存", "success"));
        },
        U = ({ type: j, item: F }) => {
            const O = B(j);
            a((le) => ({ [O]: le[O].filter((Y) => Y.id !== F.id) }));
        },
        P = (j, F) =>
            j === "world"
                ? Js(F)
                : j === "style"
                  ? Ds(F)
                  : j === "plot"
                    ? Ke(F)
                    : Mn(F),
        ae = (j, F) => (s[B(j)] || []).some((O) => O.id === F),
        se = async () => {
            o(!1);
            const j = await c.run(
                u === "scene" ? "scene" : u === "plot" ? "plot" : "world",
                { hint: E.trim() },
            );
            j && (p(`生成了「${j.name}」，已存进我的预设`, "success"), A(""));
        },
        r = [
            ...s.plots.map((j) => ({ ...j, type: "plot" })),
            ...s.worlds.map((j) => ({ ...j, type: "world" })),
            ...s.styles.map((j) => ({ ...j, type: "style" })),
            ...s.scenes.map((j) => ({ ...j, type: "scene" })),
        ],
        M = ns(s).filter((j) =>
            h === "all"
                ? !0
                : h === "mine"
                  ? !Ke(j.id) || ae("plot", j.id)
                  : j.cat === h,
        );
    return e.jsxs("div", {
        className: "nv-presets",
        children: [
            e.jsx(qn, {
                id: "preset",
                items: [
                    ["plot", "剧情预设"],
                    ["world", "世界观"],
                    ["style", "文风"],
                    ["scene", "剧场情境"],
                ],
                value: u,
                onChange: x,
            }),
            e.jsxs("div", {
                className: "nv-preset-acts",
                children: [
                    e.jsxs("button", {
                        className: "nv-pill btn-plain",
                        onClick: () => k({ type: u, item: null }),
                        children: [
                            e.jsx(Fe, { size: 14, weight: "bold" }),
                            "自己写",
                        ],
                    }),
                    u !== "style" &&
                        e.jsx("button", {
                            className: `nv-pill btn-plain${c.busy ? " busy" : ""}`,
                            onClick: c.busy ? c.stop : () => o(!0),
                            children: c.busy
                                ? e.jsxs(e.Fragment, {
                                      children: [
                                          e.jsx("span", {
                                              className: "nv-spin",
                                          }),
                                          "停止",
                                      ],
                                  })
                                : e.jsxs(e.Fragment, {
                                      children: [
                                          e.jsx(Os, {
                                              size: 14,
                                              weight: "bold",
                                          }),
                                          "AI 随机",
                                      ],
                                  }),
                        }),
                    e.jsxs("button", {
                        className: "nv-pill btn-plain",
                        onClick: () => z(!0),
                        children: [
                            e.jsx(Da, { size: 14, weight: "bold" }),
                            "导入 / 导出",
                        ],
                    }),
                ],
            }),
            u === "plot" &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("div", {
                            className: "nv-filters",
                            children: [
                                ["all", "全部"],
                                ...Vs,
                                ["mine", "我的"],
                            ].map(([j, F]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${h === j ? " on" : ""}`,
                                        onClick: () => b(j),
                                        children: F,
                                    },
                                    j,
                                ),
                            ),
                        }),
                        e.jsx("div", {
                            className: "nv-slist",
                            children: M.map((j) => {
                                var F;
                                return e.jsxs(
                                    "button",
                                    {
                                        className: "nv-srow btn-plain",
                                        onClick: () =>
                                            C({ type: "plot", item: j }),
                                        children: [
                                            e.jsxs("div", {
                                                children: [
                                                    e.jsx("b", {
                                                        children: j.name,
                                                    }),
                                                    e.jsx("i", {
                                                        className: "nv-tag",
                                                        children: Ke(j.id)
                                                            ? Yt(j.cat)
                                                            : "我的",
                                                    }),
                                                ],
                                            }),
                                            e.jsx("p", {
                                                children: j.opening || j.brief,
                                            }),
                                            ((F = j.tags) == null
                                                ? void 0
                                                : F.length) > 0 &&
                                                e.jsx("small", {
                                                    children:
                                                        j.tags.join(" · "),
                                                }),
                                        ],
                                    },
                                    j.id,
                                );
                            }),
                        }),
                    ],
                }),
            u === "world" &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("div", {
                            className: "nv-filters",
                            children: [["all", "全部"], ...Gs].map(([j, F]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${v === j ? " on" : ""}`,
                                        onClick: () => t(j),
                                        children: F,
                                    },
                                    j,
                                ),
                            ),
                        }),
                        e.jsx("div", {
                            className: "nv-wgrid",
                            children: H.map((j) =>
                                e.jsx(
                                    Qn,
                                    {
                                        w: j,
                                        onClick: () =>
                                            C({ type: "world", item: j }),
                                    },
                                    j.id,
                                ),
                            ),
                        }),
                    ],
                }),
            u === "style" &&
                e.jsx("div", {
                    className: "nv-slist",
                    children: ts(s).map((j) =>
                        e.jsxs(
                            "button",
                            {
                                className: "nv-srow btn-plain",
                                onClick: () => C({ type: "style", item: j }),
                                children: [
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("b", { children: j.name }),
                                            !Ds(j.id) &&
                                                e.jsx("i", {
                                                    className: "nv-tag",
                                                    children: "我的",
                                                }),
                                        ],
                                    }),
                                    e.jsx("p", { children: j.rules }),
                                ],
                            },
                            j.id,
                        ),
                    ),
                }),
            u === "scene" &&
                e.jsx("div", {
                    className: "nv-slist",
                    children: Ns(s).map((j) =>
                        e.jsxs(
                            "button",
                            {
                                className: "nv-srow btn-plain",
                                onClick: () => C({ type: "scene", item: j }),
                                children: [
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("b", { children: j.name }),
                                            !Mn(j.id) &&
                                                e.jsx("i", {
                                                    className: "nv-tag",
                                                    children: "我的",
                                                }),
                                        ],
                                    }),
                                    e.jsx("p", { children: j.premise }),
                                    j.play &&
                                        e.jsx("small", { children: j.play }),
                                ],
                            },
                            j.id,
                        ),
                    ),
                }),
            e.jsx("div", {
                className: "nv-foot-note",
                children:
                    "世界观和文风可以在「社区」发帖时从本机选择分享；剧场的 HTML 不分享。",
            }),
            f &&
                e.jsx(xs, {
                    open: !0,
                    onClose: () => C(null),
                    title: f.item.name,
                    footer: e.jsxs("div", {
                        className: "nv-sheet-acts",
                        children: [
                            e.jsxs("button", {
                                className: "nv-btn ghost",
                                onClick: () => {
                                    (k(f), C(null));
                                },
                                children: [e.jsx(Yn, { size: 15 }), "编辑"],
                            }),
                            P(f.type, f.item.id)
                                ? ae(f.type, f.item.id) &&
                                  e.jsxs("button", {
                                      className: "nv-btn ghost",
                                      onClick: () => {
                                          (U(f), C(null), p("已恢复默认"));
                                      },
                                      children: [
                                          e.jsx(Gn, { size: 15 }),
                                          "恢复默认",
                                      ],
                                  })
                                : e.jsxs("button", {
                                      className: "nv-btn ghost danger",
                                      onClick: () => {
                                          (N(f), C(null));
                                      },
                                      children: [
                                          e.jsx(Xn, { size: 15 }),
                                          "删除",
                                      ],
                                  }),
                        ],
                    }),
                    children: e.jsx("div", {
                        className: "nv-cs",
                        children: e.jsx(at, { type: f.type, item: f.item }),
                    }),
                }),
            e.jsx(xs, {
                open: G,
                onClose: () => o(!1),
                title:
                    u === "scene"
                        ? "AI 随机情境"
                        : u === "plot"
                          ? "AI 随机剧情预设"
                          : "AI 随机世界观",
                footer: e.jsx("button", {
                    className: "nv-btn block",
                    onClick: se,
                    children: "生成",
                }),
                children: e.jsxs("div", {
                    className: "nv-cs",
                    children: [
                        e.jsx("div", {
                            className: "nv-form-hint",
                            children: "可以写几个关键词，不写就让 AI 自己挑。",
                        }),
                        e.jsx("input", {
                            className: "nv-input",
                            value: E,
                            onChange: (j) => A(j.target.value),
                            placeholder:
                                u === "scene"
                                    ? "例如：雪夜、停电"
                                    : u === "plot"
                                      ? "例如：暗恋、合租、重生"
                                      : "例如：海岛、蒸汽朋克、家族",
                        }),
                    ],
                }),
            }),
            (l == null ? void 0 : l.type) === "world" &&
                e.jsx(Zn, {
                    initial: l.item,
                    onSave: (j) => S("world", j),
                    onClose: () => k(null),
                }),
            (l == null ? void 0 : l.type) === "style" &&
                e.jsx(et, {
                    initial: l.item,
                    onSave: (j) => S("style", j),
                    onClose: () => k(null),
                }),
            (l == null ? void 0 : l.type) === "scene" &&
                e.jsx(st, {
                    initial: l.item,
                    onSave: (j) => S("scene", j),
                    onClose: () => k(null),
                }),
            (l == null ? void 0 : l.type) === "plot" &&
                e.jsx(nt, {
                    initial: l.item,
                    onSave: (j) => S("plot", j),
                    onClose: () => k(null),
                }),
            y &&
                e.jsxs(te.div, {
                    className: "nv-layer",
                    ...as,
                    children: [
                        e.jsx(pe, {
                            onBack: () => z(!1),
                            title: "导入 / 导出",
                        }),
                        e.jsx("div", {
                            className: "nv-scroll form",
                            children: e.jsx(Jt, {
                                kind: "novelpreset",
                                toast: p,
                                items: r,
                                normalize: Qt,
                                emptyHint:
                                    "还没有自己的剧情预设、世界观、文风或情境",
                                onImport: (j) => {
                                    const F = (R) => ({ ...R, id: void 0 }),
                                        O = j
                                            .filter((R) => R.type === "world")
                                            .map((R) => Xs(F(R)))
                                            .filter(Boolean),
                                        le = j
                                            .filter((R) => R.type === "style")
                                            .map((R) => _n(F(R)))
                                            .filter(Boolean),
                                        Y = j
                                            .filter((R) => R.type === "scene")
                                            .map((R) => Ys(F(R)))
                                            .filter(Boolean),
                                        Z = j
                                            .filter((R) => R.type === "plot")
                                            .map((R) => fs(F(R)))
                                            .filter(Boolean);
                                    (a((R) => ({
                                        worlds: [...R.worlds, ...O],
                                        styles: [...R.styles, ...le],
                                        scenes: [...R.scenes, ...Y],
                                        plots: [...R.plots, ...Z],
                                    })),
                                        p(
                                            `导入了 ${O.length + le.length + Y.length + Z.length} 个预设`,
                                            "success",
                                        ));
                                },
                            }),
                        }),
                    ],
                }),
            e.jsx(qe, {
                open: !!D,
                onClose: () => N(null),
                title: `删除「${($ = D == null ? void 0 : D.item) == null ? void 0 : $.name}」？`,
                message: "已经用它写好的作品不受影响。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => U(D),
                },
            }),
        ],
    });
}
function at({ type: s, item: a }) {
    var p, c;
    return s === "plot"
        ? e.jsxs("div", {
              className: "nv-pdetail",
              children: [
                  ((p = a.tags) == null ? void 0 : p.length) > 0 &&
                      e.jsx("div", {
                          className: "nv-wcard-tags",
                          children: a.tags.map((u) =>
                              e.jsx("i", { children: u }, u),
                          ),
                      }),
                  a.brief &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "一段话" }),
                              e.jsx("p", { children: a.brief }),
                          ],
                      }),
                  a.setting &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "背景" }),
                              e.jsx("p", { children: a.setting }),
                          ],
                      }),
                  a.ta &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsxs(K, {
                                  children: [
                                      e.jsx("span", {
                                          className: "nv-keepcase",
                                          children: "TA",
                                      }),
                                      " 的处境",
                                  ],
                              }),
                              e.jsx("p", { children: a.ta }),
                          ],
                      }),
                  a.you &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "你的处境" }),
                              e.jsx("p", { children: a.you }),
                          ],
                      }),
                  a.opening &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "开场" }),
                              e.jsx("p", { children: a.opening }),
                          ],
                      }),
                  a.arc &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "大致走向" }),
                              e.jsx("p", { children: a.arc }),
                          ],
                      }),
                  a.scene &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(K, { children: "剧场切入" }),
                              e.jsx("p", { children: a.scene }),
                          ],
                      }),
              ],
          })
        : s === "style"
          ? e.jsxs("div", {
                className: "nv-pdetail",
                children: [
                    e.jsx(K, { children: "写法" }),
                    e.jsx("p", { children: a.rules }),
                ],
            })
          : s === "scene"
            ? e.jsxs("div", {
                  className: "nv-pdetail",
                  children: [
                      e.jsx(K, { children: "情境" }),
                      e.jsx("p", { children: a.premise }),
                      a.play &&
                          e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx(K, { children: "互动方式" }),
                                  e.jsx("p", { children: a.play }),
                              ],
                          }),
                  ],
              })
            : e.jsxs("div", {
                  className: "nv-pdetail",
                  children: [
                      ((c = a.tags) == null ? void 0 : c.length) > 0 &&
                          e.jsx("div", {
                              className: "nv-wcard-tags",
                              children: a.tags.map((u) =>
                                  e.jsx("i", { children: u }, u),
                              ),
                          }),
                      e.jsx(K, { children: "世界设定" }),
                      e.jsx("p", { children: a.world }),
                      a.roles &&
                          e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx(K, { children: "人设映射" }),
                                  e.jsx("p", { children: a.roles }),
                              ],
                          }),
                      a.hooks &&
                          e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx(K, { children: "常见开端" }),
                                  e.jsx("p", { children: a.hooks }),
                              ],
                          }),
                  ],
              });
}
const lt = {
    mode: "brief",
    plotId: "",
    worldId: "",
    worldRandom: !1,
    tropes: [],
    meMode: "profile",
    meRole: "",
    sceneId: "",
    brief: "",
};
function Hs(s) {
    return s.mode === "brief"
        ? !!String(s.brief || "").trim()
        : s.mode === "plot"
          ? !!s.plotId
          : !!(s.worldId || s.worldRandom || s.tropes.length || s.sceneId) &&
            (s.meMode !== "custom" || !!s.meRole.trim());
}
function it(s, a) {
    return a.mode === "brief"
        ? {
              plot: la(a.brief),
              world: null,
              scene: null,
              tropes: [],
              meRole: "",
          }
        : a.mode === "plot"
          ? {
                plot: ns(s).find((p) => p.id === a.plotId) || null,
                world: null,
                scene: null,
                tropes: [],
                meRole: "",
            }
          : {
                plot: null,
                world: Je(s).find((p) => p.id === a.worldId) || null,
                worldRandom: !!a.worldRandom && !a.worldId,
                scene: Ns(s).find((p) => p.id === a.sceneId) || null,
                tropes: a.tropes,
                meRole: a.meMode === "custom" ? a.meRole.trim() : "",
            };
}
function rt({
    value: s,
    onChange: a,
    withScene: p = !1,
    inlineRandom: c = !1,
    me: u,
}) {
    const { nv: x, update: h } = Ce(),
        b = tt(),
        [v, t] = d.useState("all"),
        [l, k] = d.useState("all"),
        [f, C] = d.useState(null),
        y = (o) => a({ ...s, ...o }),
        z = d.useMemo(
            () =>
                ns(x).filter((o) =>
                    v === "all" ? !0 : v === "mine" ? !Ke(o.id) : o.cat === v,
                ),
            [x, v],
        ),
        D = d.useMemo(
            () => Je(x).filter((o) => l === "all" || o.genre === l),
            [x, l],
        ),
        N = ns(x).find((o) => o.id === s.plotId),
        G = (o) =>
            y({
                tropes: s.tropes.includes(o)
                    ? s.tropes.filter((E) => E !== o)
                    : [...s.tropes, o].slice(0, 6),
            });
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("div", {
                className: "ios-seg-pill nv-source-seg",
                children: [
                    e.jsx("button", {
                        className: s.mode === "brief" ? "on" : "",
                        onClick: () => y({ mode: "brief" }),
                        children: "一段话",
                    }),
                    e.jsx("button", {
                        className: s.mode === "plot" ? "on" : "",
                        onClick: () => y({ mode: "plot" }),
                        children: "剧情预设",
                    }),
                    e.jsx("button", {
                        className: s.mode === "free" ? "on" : "",
                        onClick: () => y({ mode: "free" }),
                        children: "自由组合",
                    }),
                ],
            }),
            e.jsx("div", {
                className: "nv-form-hint",
                children:
                    s.mode === "brief"
                        ? "用一段话写出想要的故事即可，不必逐项填写。写到的内容会照办，没写到的由 AI 自由发挥；各人的性格仍按各自的人设。"
                        : s.mode === "plot"
                          ? "选一条带初始剧情的完整预设：背景、TA 和你的处境、从哪一幕开始、大致走向。预设只决定处境，不改变任何人的性格。"
                          : "自己搭：选世界观、关系标签，再决定你在故事里的身份。都可以只选一部分，其余由 AI 按人设补全。",
            }),
            s.mode === "brief" &&
                e.jsx("textarea", {
                    className: "nv-input area",
                    rows: 7,
                    maxLength: 2e3,
                    value: s.brief || "",
                    onChange: (o) => y({ brief: o.target.value }),
                    placeholder:
                        "例如设定、两个人的关系、发生过什么、想看的情节或氛围，写多写少都可以。",
                }),
            s.mode === "plot" &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs("div", {
                            className: "nv-preset-acts",
                            children: [
                                e.jsxs("button", {
                                    className: "nv-pill btn-plain",
                                    onClick: () =>
                                        C({ type: "plot", item: null }),
                                    children: [
                                        e.jsx(Fe, { size: 14, weight: "bold" }),
                                        "自己写",
                                    ],
                                }),
                                N &&
                                    e.jsxs("button", {
                                        className: "nv-pill btn-plain",
                                        onClick: () =>
                                            C({ type: "plot", item: N }),
                                        children: [
                                            e.jsx(Yn, {
                                                size: 14,
                                                weight: "bold",
                                            }),
                                            Ke(N.id)
                                                ? "另存一份改"
                                                : "改这一个",
                                        ],
                                    }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "nv-filters",
                            children: [
                                ["all", "全部"],
                                ...Vs,
                                ["mine", "我的"],
                            ].map(([o, E]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${v === o ? " on" : ""}`,
                                        onClick: () => t(o),
                                        children: E,
                                    },
                                    o,
                                ),
                            ),
                        }),
                        N &&
                            e.jsxs("div", {
                                className: "nv-plot-picked",
                                children: [
                                    e.jsxs("div", {
                                        className: "nv-plot-picked-h",
                                        children: [
                                            e.jsx("b", { children: N.name }),
                                            e.jsx("span", { children: "已选" }),
                                        ],
                                    }),
                                    e.jsx(at, { type: "plot", item: N }),
                                ],
                            }),
                        e.jsxs("div", {
                            className: "nv-slist",
                            children: [
                                z.map((o) => {
                                    var E;
                                    return e.jsxs(
                                        "button",
                                        {
                                            className: `nv-srow pick btn-plain${s.plotId === o.id ? " on" : ""}`,
                                            onClick: () => y({ plotId: o.id }),
                                            children: [
                                                e.jsxs("div", {
                                                    children: [
                                                        e.jsx("b", {
                                                            children: o.name,
                                                        }),
                                                        !Ke(o.id) &&
                                                            e.jsx("i", {
                                                                className:
                                                                    "nv-tag",
                                                                children:
                                                                    "我的",
                                                            }),
                                                        e.jsx("span", {
                                                            className:
                                                                "nv-check",
                                                        }),
                                                    ],
                                                }),
                                                e.jsx("p", {
                                                    children:
                                                        o.opening || o.brief,
                                                }),
                                                ((E = o.tags) == null
                                                    ? void 0
                                                    : E.length) > 0 &&
                                                    e.jsx("small", {
                                                        children:
                                                            o.tags.join(" · "),
                                                    }),
                                            ],
                                        },
                                        o.id,
                                    );
                                }),
                                !z.length &&
                                    e.jsx("div", {
                                        className: "nv-empty sm",
                                        children:
                                            "这一类还没有预设。可以自己写，或在「预设」里导入。",
                                    }),
                            ],
                        }),
                    ],
                }),
            s.mode === "free" &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs(K, {
                            right: e.jsxs("div", {
                                className: "nv-inline-acts",
                                children: [
                                    c
                                        ? e.jsxs("button", {
                                              className:
                                                  "nv-text-btn btn-plain",
                                              onClick: () =>
                                                  y({
                                                      worldRandom:
                                                          !s.worldRandom,
                                                      worldId: "",
                                                  }),
                                              children: [
                                                  e.jsx(Os, {
                                                      size: 13,
                                                      weight: "bold",
                                                  }),
                                                  "AI 随机",
                                              ],
                                          })
                                        : e.jsx("button", {
                                              className: `nv-text-btn btn-plain${b.busy ? " busy" : ""}`,
                                              onClick: b.busy
                                                  ? b.stop
                                                  : async () => {
                                                        const o =
                                                            await b.run(
                                                                "world",
                                                            );
                                                        o &&
                                                            (y({
                                                                worldId: o.id,
                                                            }),
                                                            k("all"));
                                                    },
                                              children: b.busy
                                                  ? e.jsxs(e.Fragment, {
                                                        children: [
                                                            e.jsx("span", {
                                                                className:
                                                                    "nv-spin",
                                                            }),
                                                            "停止",
                                                        ],
                                                    })
                                                  : e.jsxs(e.Fragment, {
                                                        children: [
                                                            e.jsx(Os, {
                                                                size: 13,
                                                                weight: "bold",
                                                            }),
                                                            "AI 随机",
                                                        ],
                                                    }),
                                          }),
                                    e.jsxs("button", {
                                        className: "nv-text-btn btn-plain",
                                        onClick: () =>
                                            C({ type: "world", item: null }),
                                        children: [
                                            e.jsx(Fe, {
                                                size: 13,
                                                weight: "bold",
                                            }),
                                            "自己写",
                                        ],
                                    }),
                                ],
                            }),
                            children: [
                                "世界观 ",
                                e.jsx("small", { children: "选填" }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "nv-filters",
                            children: [["all", "全部"], ...Gs].map(([o, E]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${l === o ? " on" : ""}`,
                                        onClick: () => k(o),
                                        children: E,
                                    },
                                    o,
                                ),
                            ),
                        }),
                        e.jsxs("div", {
                            className: "nv-wgrid",
                            children: [
                                c &&
                                    s.worldRandom &&
                                    e.jsxs("button", {
                                        className: "nv-wcard btn-plain on",
                                        onClick: () => y({ worldRandom: !1 }),
                                        children: [
                                            e.jsxs("div", {
                                                className: "nv-wcard-top",
                                                children: [
                                                    e.jsx("b", {
                                                        children: "AI 随机",
                                                    }),
                                                    e.jsx("span", {
                                                        children: "开演时生成",
                                                    }),
                                                ],
                                            }),
                                            e.jsx("p", {
                                                children:
                                                    "开演时和剧场一起生成，不另外调用。生成的世界观会存进「我的」预设。",
                                            }),
                                        ],
                                    }),
                                D.map((o) =>
                                    e.jsx(
                                        Qn,
                                        {
                                            w: o,
                                            on: s.worldId === o.id,
                                            onClick: () =>
                                                y({
                                                    worldId:
                                                        s.worldId === o.id
                                                            ? ""
                                                            : o.id,
                                                    worldRandom: !1,
                                                }),
                                        },
                                        o.id,
                                    ),
                                ),
                            ],
                        }),
                        p &&
                            e.jsxs(e.Fragment, {
                                children: [
                                    e.jsxs(K, {
                                        right: e.jsxs("button", {
                                            className: "nv-text-btn btn-plain",
                                            onClick: () =>
                                                C({
                                                    type: "scene",
                                                    item: null,
                                                }),
                                            children: [
                                                e.jsx(Fe, {
                                                    size: 13,
                                                    weight: "bold",
                                                }),
                                                "自己写",
                                            ],
                                        }),
                                        children: [
                                            "情境 ",
                                            e.jsx("small", {
                                                children: "选填",
                                            }),
                                        ],
                                    }),
                                    e.jsx("div", {
                                        className: "nv-slist",
                                        children: Ns(x).map((o) =>
                                            e.jsxs(
                                                "button",
                                                {
                                                    className: `nv-srow pick btn-plain${s.sceneId === o.id ? " on" : ""}`,
                                                    onClick: () =>
                                                        y({
                                                            sceneId:
                                                                s.sceneId ===
                                                                o.id
                                                                    ? ""
                                                                    : o.id,
                                                        }),
                                                    children: [
                                                        e.jsxs("div", {
                                                            children: [
                                                                e.jsx("b", {
                                                                    children:
                                                                        o.name,
                                                                }),
                                                                e.jsx("span", {
                                                                    className:
                                                                        "nv-check",
                                                                }),
                                                            ],
                                                        }),
                                                        e.jsx("p", {
                                                            children: o.premise,
                                                        }),
                                                    ],
                                                },
                                                o.id,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                        e.jsxs(K, {
                            children: [
                                "关系标签 ",
                                e.jsx("small", { children: "可多选" }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "nv-chips wrap",
                            children: aa.map((o) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${s.tropes.includes(o) ? " on" : ""}`,
                                        onClick: () => G(o),
                                        children: o,
                                    },
                                    o,
                                ),
                            ),
                        }),
                        e.jsx(K, {
                            children: u ? `${u}在故事里` : "你在故事里",
                        }),
                        e.jsxs("div", {
                            className: "nv-opts",
                            children: [
                                e.jsxs("button", {
                                    className: `nv-opt btn-plain${s.meMode !== "custom" ? " on" : ""}`,
                                    onClick: () => y({ meMode: "profile" }),
                                    children: [
                                        e.jsx("b", { children: "按我的人设" }),
                                        e.jsx("span", {
                                            children:
                                                "由 AI 按你的人设对应到这个故事里",
                                        }),
                                    ],
                                }),
                                e.jsxs("button", {
                                    className: `nv-opt btn-plain${s.meMode === "custom" ? " on" : ""}`,
                                    onClick: () => y({ meMode: "custom" }),
                                    children: [
                                        e.jsx("b", { children: "自定义身份" }),
                                        e.jsx("span", {
                                            children:
                                                "只写身份和处境，性格仍按你的人设",
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        s.meMode === "custom" &&
                            e.jsx("input", {
                                className: "nv-input nv-after-opts",
                                value: s.meRole,
                                maxLength: 120,
                                onChange: (o) => y({ meRole: o.target.value }),
                                placeholder: "你在故事中的身份与处境",
                            }),
                    ],
                }),
            e.jsxs(me, {
                children: [
                    (f == null ? void 0 : f.type) === "plot" &&
                        e.jsx(nt, {
                            initial: f.item,
                            onClose: () => C(null),
                            onSave: (o) => {
                                (h((E) => ({
                                    plots: E.plots.some((A) => A.id === o.id)
                                        ? E.plots.map((A) =>
                                              A.id === o.id ? o : A,
                                          )
                                        : [...E.plots, o],
                                })),
                                    y({ plotId: o.id }),
                                    t("all"),
                                    C(null));
                            },
                        }),
                    (f == null ? void 0 : f.type) === "world" &&
                        e.jsx(Zn, {
                            initial: f.item,
                            onClose: () => C(null),
                            onSave: (o) => {
                                (h((E) => ({
                                    worlds: E.worlds.some((A) => A.id === o.id)
                                        ? E.worlds.map((A) =>
                                              A.id === o.id ? o : A,
                                          )
                                        : [...E.worlds, o],
                                })),
                                    y({ worldId: o.id }),
                                    k("all"),
                                    C(null));
                            },
                        }),
                    (f == null ? void 0 : f.type) === "scene" &&
                        e.jsx(st, {
                            initial: null,
                            onClose: () => C(null),
                            onSave: (o) => {
                                (h((E) => ({ scenes: [...E.scenes, o] })),
                                    y({ sceneId: o.id }),
                                    C(null));
                            },
                        }),
                ],
            }),
        ],
    });
}
const ll = Ee,
    On = ["人物", "故事", "文风与篇幅", "文案"];
async function ct({ fic: s, lane: a, chars: p, me: c, putItem: u }) {
    var b;
    u("fics", s.id, { planning: !0 });
    const x = await Qs(
        `fic-plan-${s.id}`,
        (v) => be(a, da({ fic: s, chars: p, me: c }), v),
        { label: "生成文案" },
    );
    if (x.skipped) return x;
    const h = x.value ? ha(x.value, p) : null;
    return (
        u("fics", s.id, h ? { ...h, planning: !1 } : { planning: !1 }),
        h
            ? Ye(`《${h.title}》的文案好了，去书架确认`, "success", {
                  kind: "fic",
                  id: s.id,
              })
            : x.aborted ||
              Ye(
                  ((b = x.error) == null ? void 0 : b.message) ||
                      "文案没生成出来，在草稿里再试一次",
                  "error",
              ),
        { ...x, ok: !!h }
    );
}
async function ot({ fic: s, lane: a, chars: p, me: c, putItem: u }) {
    var b;
    u("fics", s.id, {
        status: "ongoing",
        planning: !1,
        commentSpeakers: { readers: !0, charIds: s.charIds.slice(0, 2) },
    });
    const x = await Qs(
            `fic-${s.id}`,
            (v) => be(a, js({ fic: s, chars: p, me: c, n: 1 }), v),
            { label: "写第一章" },
        ),
        h = x.value ? vs(x.value) : null;
    return (
        h
            ? (u("fics", s.id, { chapters: [Ks(h)] }),
              Ye(`《${s.title || "同人"}》第一章写好了`, "success", {
                  kind: "fic",
                  id: s.id,
              }))
            : !x.aborted &&
              !x.skipped &&
              Ye(
                  ((b = x.error) == null ? void 0 : b.message) ||
                      "第一章没写出来，在作品页里再试一次",
                  "error",
              ),
        x
    );
}
function il({ onClose: s, onDone: a }) {
    const { state: p } = He(),
        { nv: c, update: u, putItem: x } = Ce(),
        h = Re(),
        b = p.me,
        v = (p.characters || []).filter((r) => !r.deleted),
        [t, l] = d.useState(0),
        [k, f] = d.useState(() => ({
            charIds:
                p.activeCharId && v.some((r) => r.id === p.activeCharId)
                    ? [p.activeCharId]
                    : [],
            multi: "rival",
            styleId: "bs_daily",
            length: "mid",
            words: 3e3,
            pov: "third",
            ending: "free",
            note: "",
            setting: "au",
        })),
        [C, y] = d.useState(lt),
        [z, D] = d.useState(null),
        [N, G] = d.useState(null),
        o = N ? c.fics.find((r) => r.id === N) : null,
        E = we(`fic-plan-${N || "none"}`),
        A = ts(c).find((r) => r.id === k.styleId),
        H = k.charIds.map((r) => v.find((M) => M.id === r)).filter(Boolean),
        B = [
            H.length > 0,
            Hs(C),
            !0,
            !!(o != null && o.title) && !(o != null && o.planning),
        ][t],
        S = (r) =>
            f((M) => ({
                ...M,
                charIds: M.charIds.includes(r)
                    ? M.charIds.filter(($) => $ !== r)
                    : [...M.charIds, r].slice(0, 5),
            })),
        U = async () => {
            const r = h();
            if (!r) return;
            const M = {
                ...oa({ ...k, ...it(c, C), style: A }),
                status: "draft",
                planning: !0,
            };
            (u(($) => ({ fics: [M, ...$.fics.filter((j) => j.id !== N)] })),
                G(M.id),
                await ct({ fic: M, lane: r, chars: H, me: b, putItem: x }));
        },
        P = () => {
            if (B) {
                if (t === 2) {
                    (l(3), o || U());
                    return;
                }
                l(t + 1);
            }
        },
        ae = () => {
            const r = h();
            !r ||
                !o ||
                (a(o.id), ot({ fic: o, lane: r, chars: H, me: b, putItem: x }));
        },
        se = (r) =>
            N && x("fics", N, (M) => (typeof r == "function" ? r(M) : r));
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...ll,
        children: [
            e.jsx(pe, {
                onBack: t ? () => l(t - 1) : s,
                title: "新建同人",
                sub: `${t + 1} / 4 · ${On[t]}`,
            }),
            e.jsx("div", {
                className: "nv-steps",
                children: On.map((r, M) =>
                    e.jsx("i", { className: M <= t ? "on" : "" }, r),
                ),
            }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    t === 0 &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsx(K, { children: "主角" }),
                                e.jsxs("div", {
                                    className: "nv-cast",
                                    children: [
                                        v.map((r) =>
                                            e.jsxs(
                                                "button",
                                                {
                                                    className: `nv-cast-item btn-plain${k.charIds.includes(r.id) ? " on" : ""}`,
                                                    onClick: () => S(r.id),
                                                    children: [
                                                        e.jsxs("span", {
                                                            className:
                                                                "nv-cast-face",
                                                            children: [
                                                                e.jsx(ue, {
                                                                    char: r,
                                                                    size: 56,
                                                                }),
                                                                k.charIds.includes(
                                                                    r.id,
                                                                ) &&
                                                                    e.jsx("i", {
                                                                        children:
                                                                            k.charIds.indexOf(
                                                                                r.id,
                                                                            ) +
                                                                            1,
                                                                    }),
                                                            ],
                                                        }),
                                                        e.jsx("span", {
                                                            children: he(r),
                                                        }),
                                                    ],
                                                },
                                                r.id,
                                            ),
                                        ),
                                        !v.length &&
                                            e.jsx("div", {
                                                className: "nv-empty sm",
                                                children:
                                                    "还没有联系人，先在「信息」里添加一个角色。",
                                            }),
                                    ],
                                }),
                                H.length > 1 &&
                                    e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx(K, {
                                                children: "几个人之间",
                                            }),
                                            e.jsxs("div", {
                                                className: "nv-opts",
                                                children: [
                                                    e.jsxs("button", {
                                                        className: `nv-opt btn-plain${k.multi === "rival" ? " on" : ""}`,
                                                        onClick: () =>
                                                            f({
                                                                ...k,
                                                                multi: "rival",
                                                            }),
                                                        children: [
                                                            e.jsx("b", {
                                                                children:
                                                                    "修罗场",
                                                            }),
                                                            e.jsx("span", {
                                                                children:
                                                                    "他们都喜欢你，彼此知道对方的存在",
                                                            }),
                                                        ],
                                                    }),
                                                    e.jsxs("button", {
                                                        className: `nv-opt btn-plain${k.multi === "ensemble" ? " on" : ""}`,
                                                        onClick: () =>
                                                            f({
                                                                ...k,
                                                                multi: "ensemble",
                                                            }),
                                                        children: [
                                                            e.jsx("b", {
                                                                children:
                                                                    "群像",
                                                            }),
                                                            e.jsx("span", {
                                                                children:
                                                                    "每个人有自己的线，和你各有关系",
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                    t === 1 && e.jsx(rt, { value: C, onChange: y, me: ge(b) }),
                    t === 2 &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsx(K, {
                                    right: e.jsx("button", {
                                        className: "nv-text-btn btn-plain",
                                        onClick: () => D({ item: null }),
                                        children: "自己写",
                                    }),
                                    children: "文风",
                                }),
                                e.jsx("div", {
                                    className: "nv-sgrid",
                                    children: ts(c).map((r) =>
                                        e.jsx(
                                            tl,
                                            {
                                                s: r,
                                                on: k.styleId === r.id,
                                                onClick: () =>
                                                    f({ ...k, styleId: r.id }),
                                            },
                                            r.id,
                                        ),
                                    ),
                                }),
                                e.jsx(K, { children: "设定" }),
                                e.jsx("div", {
                                    className: "nv-opts",
                                    children: Un.map((r) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className: `nv-opt btn-plain${k.setting === r.k ? " on" : ""}`,
                                                onClick: () =>
                                                    f({ ...k, setting: r.k }),
                                                children: [
                                                    e.jsx("b", {
                                                        children: r.name,
                                                    }),
                                                    e.jsx("span", {
                                                        children: r.desc,
                                                    }),
                                                ],
                                            },
                                            r.k,
                                        ),
                                    ),
                                }),
                                e.jsx(K, { children: "篇幅" }),
                                e.jsx("div", {
                                    className: "nv-opts four",
                                    children: ss.map((r) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className: `nv-opt btn-plain${k.length === r.k ? " on" : ""}`,
                                                onClick: () =>
                                                    f({ ...k, length: r.k }),
                                                children: [
                                                    e.jsx("b", {
                                                        children: r.name,
                                                    }),
                                                    e.jsx("span", {
                                                        children: r.desc,
                                                    }),
                                                ],
                                            },
                                            r.k,
                                        ),
                                    ),
                                }),
                                e.jsx(Es, {
                                    label: "每章字数",
                                    items: ia,
                                    value: k.words,
                                    onChange: (r) => f({ ...k, words: r }),
                                }),
                                e.jsx(Es, {
                                    label: "视角",
                                    items: ra,
                                    value: k.pov,
                                    onChange: (r) => f({ ...k, pov: r }),
                                }),
                                e.jsx(Es, {
                                    label: "结局",
                                    items: ca,
                                    value: k.ending,
                                    onChange: (r) => f({ ...k, ending: r }),
                                }),
                                e.jsx(Q, {
                                    label: "补充要求",
                                    hint: "选填。想看的情节、雷点、尺度等",
                                    children: e.jsx("textarea", {
                                        className: "nv-input area",
                                        rows: 3,
                                        value: k.note,
                                        onChange: (r) =>
                                            f({ ...k, note: r.target.value }),
                                    }),
                                }),
                            ],
                        }),
                    t === 3 &&
                        (!o || o.planning || !o.title
                            ? e.jsx("div", {
                                  className: "nv-gen-wait",
                                  children:
                                      (o != null && o.planning) || E.busy
                                          ? e.jsxs(e.Fragment, {
                                                children: [
                                                    e.jsx("span", {
                                                        className:
                                                            "nv-spin big",
                                                    }),
                                                    e.jsx("b", {
                                                        children:
                                                            "正在构思文案",
                                                    }),
                                                    e.jsxs("small", {
                                                        children: [
                                                            "书名、文案、标签、人物身份和大纲。",
                                                            e.jsx("br", {}),
                                                            "可以先离开去做别的，好了会通知你，草稿在书架上。",
                                                        ],
                                                    }),
                                                    e.jsx("button", {
                                                        className:
                                                            "nv-text-btn btn-plain",
                                                        onClick: E.stop,
                                                        children: "停止",
                                                    }),
                                                ],
                                            })
                                          : e.jsxs(e.Fragment, {
                                                children: [
                                                    e.jsx("b", {
                                                        children: "还没有文案",
                                                    }),
                                                    e.jsx("button", {
                                                        className: "nv-btn",
                                                        onClick: U,
                                                        children: "生成文案",
                                                    }),
                                                ],
                                            }),
                              })
                            : e.jsx(nn, {
                                  draft: o,
                                  setDraft: se,
                                  chars: H,
                                  me: b,
                                  busy: E.busy,
                                  onRegen: U,
                                  onStop: E.stop,
                              })),
                ],
            }),
            e.jsx("div", {
                className: "nv-foot",
                children:
                    t < 3
                        ? e.jsx("button", {
                              className: "nv-btn block",
                              disabled: !B,
                              onClick: P,
                              children: t === 2 ? "生成文案" : "下一步",
                          })
                        : e.jsxs("button", {
                              className: "nv-btn block",
                              disabled: !B,
                              onClick: ae,
                              children: [
                                  e.jsx(Vn, { size: 16, weight: "bold" }),
                                  "开始连载 · 后台写第一章",
                              ],
                          }),
            }),
            z &&
                e.jsx(et, {
                    initial: z.item,
                    onClose: () => D(null),
                    onSave: (r) => {
                        (u((M) => ({
                            styles: [
                                ...M.styles.filter(($) => $.id !== r.id),
                                r,
                            ],
                        })),
                            f((M) => ({ ...M, styleId: r.id })),
                            D(null));
                    },
                }),
        ],
    });
}
function Es({ label: s, items: a, value: p, onChange: c }) {
    return e.jsxs("div", {
        className: "nv-optrow",
        children: [
            e.jsx("span", { children: s }),
            e.jsx("div", {
                className: "nv-chips",
                children: a.map((u) =>
                    e.jsx(
                        "button",
                        {
                            className: `nv-chip btn-plain${p === u.k ? " on" : ""}`,
                            onClick: () => c(u.k),
                            children: u.name,
                        },
                        u.k,
                    ),
                ),
            }),
        ],
    });
}
function nn({
    draft: s,
    setDraft: a,
    chars: p,
    me: c,
    busy: u,
    onRegen: x,
    onStop: h,
    hideRegen: b = !1,
}) {
    var l, k, f;
    const v = (C, y) => a((z) => ({ ...z, [C]: y })),
        t = (C) => (C === "me" ? ge(c) : he(p.find((y) => y.id === C)));
    return e.jsxs("div", {
        className: "nv-draft",
        children: [
            e.jsxs("div", {
                className: "nv-draft-hero",
                children: [
                    e.jsx(Ve, {
                        title: s.title,
                        author: ge(c),
                        cover: s.cover,
                        w: 104,
                        label: "fanfic",
                    }),
                    e.jsxs("div", {
                        className: "nv-draft-hero-r",
                        children: [
                            e.jsx("input", {
                                className: "nv-title-input",
                                value: s.title,
                                onChange: (C) => v("title", C.target.value),
                            }),
                            e.jsxs("div", {
                                className: "nv-tagline",
                                children: [
                                    ((l = s.plot) == null ? void 0 : l.name) ||
                                        ((k = s.world) == null
                                            ? void 0
                                            : k.name),
                                    (f = s.tropes) != null && f.length
                                        ? ` · ${s.tropes.slice(0, 2).join(" · ")}`
                                        : "",
                                ],
                            }),
                            e.jsx("div", {
                                className: "nv-tone-pick",
                                children: [0, 1, 2, 3, 4, 5].map((C) => {
                                    var y;
                                    return e.jsx(
                                        "button",
                                        {
                                            className: `btn-plain t${C}${((y = s.cover) == null ? void 0 : y.tone) === C ? " on" : ""}`,
                                            onClick: () =>
                                                v("cover", {
                                                    ...s.cover,
                                                    tone: C,
                                                }),
                                            "aria-label": "封面底色",
                                        },
                                        C,
                                    );
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(Q, {
                label: "文案",
                children: e.jsx("textarea", {
                    className: "nv-input area blurb",
                    rows: 7,
                    value: s.blurb,
                    onChange: (C) => v("blurb", C.target.value),
                }),
            }),
            e.jsx(Q, {
                label: "标签",
                hint: "用顿号分开",
                children: e.jsx("input", {
                    className: "nv-input",
                    value: (s.tags || []).join("、"),
                    onChange: (C) =>
                        v(
                            "tags",
                            C.target.value
                                .split(/[、,，]+/)
                                .map((y) => y.trim())
                                .filter(Boolean)
                                .slice(0, 6),
                        ),
                }),
            }),
            s.timeline !== void 0 &&
                e.jsx(Q, {
                    label: "时间线",
                    hint: "各人物的年龄与过去事件的时间。之后每章都以此为准。",
                    children: e.jsx("textarea", {
                        className: "nv-input area",
                        rows: 2,
                        value: s.timeline || "",
                        onChange: (C) => v("timeline", C.target.value),
                    }),
                }),
            e.jsx(K, { children: "人物身份" }),
            e.jsx("div", {
                className: "nv-ids",
                children: (s.identities || []).map((C, y) =>
                    e.jsxs(
                        "div",
                        {
                            className: "nv-id-row",
                            children: [
                                e.jsx("b", { children: t(C.who) }),
                                e.jsx("input", {
                                    className: "nv-input",
                                    value: C.identity,
                                    onChange: (z) =>
                                        v(
                                            "identities",
                                            s.identities.map((D, N) =>
                                                N === y
                                                    ? {
                                                          ...D,
                                                          identity:
                                                              z.target.value,
                                                      }
                                                    : D,
                                            ),
                                        ),
                                }),
                            ],
                        },
                        C.who,
                    ),
                ),
            }),
            e.jsx(Q, {
                label: "想要的大致走向（选填）",
                hint: "生成的大纲不会展示，以免剧透。可以写下希望故事大致往哪里发展，后续章节将按此展开；每章末尾仍可选择下一章的走向。",
                children: e.jsx("textarea", {
                    className: "nv-input area",
                    rows: 4,
                    value: s.wish || "",
                    placeholder: "留空时由作者自行安排",
                    onChange: (C) => v("wish", C.target.value.slice(0, 600)),
                }),
            }),
            !b &&
                e.jsx("button", {
                    className: "nv-text-btn btn-plain center",
                    onClick: u ? h : x,
                    children: u
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("span", { className: "nv-spin" }),
                                  "停止",
                              ],
                          })
                        : "换一版文案",
                }),
        ],
    });
}
const qs = Ee;
function rl({ id: s, onClose: a, onRead: p }) {
    var ae, se, r, M;
    const { state: c } = He(),
        { nv: u, update: x, putItem: h } = Ce(),
        b = je(),
        v = Re(),
        t = u.fics.find(($) => $.id === s),
        l = we(`fic-${s}`),
        [k, f] = d.useState(!1),
        [C, y] = d.useState(!1),
        [z, D] = d.useState(null),
        [N, G] = d.useState(!1),
        o = c.me,
        E = d.useMemo(
            () => Ge(c, t == null ? void 0 : t.charIds),
            [c, t == null ? void 0 : t.charIds],
        );
    if (!t) return null;
    if (t.status === "draft")
        return e.jsx(cl, { fic: t, chars: E, me: o, onClose: a });
    const A = t.chapters.reduce(($, j) => $ + Xe(j.text), 0),
        H = ss.find(($) => $.k === t.length) || ss[1],
        B = t.status === "done" ? "已完结" : "连载中",
        S = ((ae = t.progress) == null ? void 0 : ae.ch) || 0,
        U = async () => {
            var le;
            const $ = v();
            if (!$) return;
            const j = t.chapters.length + 1,
                F = await l.run(
                    (Y) => be($, js({ fic: t, chars: E, me: o, n: j }), Y),
                    { label: "写一章" },
                );
            if (F.aborted || F.skipped) return;
            const O = F.value ? vs(F.value) : null;
            if (!O) {
                b(
                    ((le = F.error) == null ? void 0 : le.message) ||
                        "没写出来，再试一次",
                    "error",
                );
                return;
            }
            h("fics", s, (Y) => ({ chapters: [...Y.chapters, Ks(O)] }));
        },
        P = ($) => {
            var F;
            const j = (F = $.target.files) == null ? void 0 : F[0];
            (($.target.value = ""),
                j &&
                    Wn(j, {
                        aspect: 1 / 1.42,
                        shape: "rounded",
                        title: "封面",
                    }).then(
                        (O) =>
                            O &&
                            h("fics", s, (le) => ({
                                cover: { ...(le.cover || {}), image: O },
                            })),
                    ));
        };
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...qs,
        children: [
            e.jsx(pe, {
                onBack: a,
                title: "",
                right: e.jsx("button", {
                    className: "nv-round btn-plain",
                    onClick: () => f(!0),
                    "aria-label": "更多",
                    children: e.jsx(bs, { size: 22, weight: "bold" }),
                }),
            }),
            e.jsxs("div", {
                className: "nv-scroll detail",
                children: [
                    e.jsxs("div", {
                        className: "nv-hero",
                        children: [
                            e.jsx(Ve, {
                                title: t.title,
                                author: ge(o),
                                cover: t.cover,
                                w: 128,
                                label: "fanfic",
                                className: "lifted",
                            }),
                            e.jsx("h1", {
                                className: "nv-hero-title",
                                children: t.title || "未命名",
                            }),
                            e.jsxs("div", {
                                className: "nv-hero-by",
                                children: [
                                    ge(o),
                                    " · ",
                                    ((se = t.world) == null
                                        ? void 0
                                        : se.name) || "同人",
                                ],
                            }),
                            e.jsx("div", {
                                className: "nv-hero-tags",
                                children: (t.tags || []).map(($) =>
                                    e.jsx("i", { children: $ }, $),
                                ),
                            }),
                            e.jsxs("div", {
                                className: "nv-stats",
                                children: [
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("b", {
                                                children: t.chapters.length,
                                            }),
                                            e.jsx("span", {
                                                children: H.chapters
                                                    ? `/ ${H.chapters} 章`
                                                    : "章",
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("b", {
                                                children: Zs(A).replace(
                                                    / 字| 万字/,
                                                    "",
                                                ),
                                            }),
                                            e.jsx("span", {
                                                children:
                                                    A >= 1e4 ? "万字" : "字",
                                            }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("b", { children: B }),
                                            e.jsxs("span", {
                                                children: [
                                                    Ws(t.updatedAt),
                                                    "更新",
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx(K, { children: "文案" }),
                    e.jsxs("div", {
                        className: `nv-blurb${C ? " open" : ""}`,
                        onClick: () => y(!C),
                        children: [
                            t.blurb || "还没有文案",
                            !C &&
                                ((r = t.blurb) == null ? void 0 : r.length) >
                                    120 &&
                                e.jsx("span", {
                                    className: "nv-more",
                                    children: "展开",
                                }),
                        ],
                    }),
                    e.jsx(K, { children: "主要人物" }),
                    e.jsx("div", {
                        className: "nv-ids view",
                        children: [
                            ...E.map(($) => ({ who: $.id, c: $ })),
                            {
                                who: "me",
                                c: {
                                    avatar: o == null ? void 0 : o.avatar,
                                    name: ge(o),
                                },
                            },
                        ].map(({ who: $, c: j }) => {
                            const F = (t.identities || []).find(
                                (O) => O.who === $,
                            );
                            return e.jsxs(
                                "div",
                                {
                                    className: "nv-id-view",
                                    children: [
                                        e.jsx(ue, { char: j, size: 36 }),
                                        e.jsxs("div", {
                                            children: [
                                                e.jsx("b", {
                                                    children:
                                                        $ === "me"
                                                            ? ge(o)
                                                            : he(j),
                                                }),
                                                e.jsx("span", {
                                                    children:
                                                        (F == null
                                                            ? void 0
                                                            : F.identity) ||
                                                        ($ === "me"
                                                            ? t.meRole
                                                            : "") ||
                                                        "—",
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                $,
                            );
                        }),
                    }),
                    e.jsx(K, {
                        right: e.jsxs("span", {
                            className: "nv-label-r",
                            children: [t.chapters.length, " 章"],
                        }),
                        children: "目录",
                    }),
                    e.jsxs("div", {
                        className: "nv-chlist",
                        children: [
                            t.chapters.map(($, j) =>
                                e.jsxs(
                                    "button",
                                    {
                                        className: `nv-chrow btn-plain${j === S && t.readAt ? " on" : ""}`,
                                        onClick: () => p(j),
                                        children: [
                                            e.jsx("span", {
                                                className: "nv-toc-n",
                                                children: String(
                                                    j + 1,
                                                ).padStart(2, "0"),
                                            }),
                                            e.jsxs("span", {
                                                className: "nv-chrow-t",
                                                children: [
                                                    e.jsx("b", {
                                                        children: $.title,
                                                    }),
                                                    e.jsxs("small", {
                                                        children: [
                                                            Xe($.text),
                                                            " 字",
                                                            $.direction
                                                                ? " · 按你选的走向"
                                                                : "",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            j === S && t.readAt
                                                ? e.jsx("i", {
                                                      className: "nv-tag",
                                                      children: "读到这里",
                                                  })
                                                : null,
                                        ],
                                    },
                                    $.id,
                                ),
                            ),
                            l.busy &&
                                e.jsxs("div", {
                                    className: "nv-chrow writing",
                                    children: [
                                        e.jsx("span", {
                                            className: "nv-toc-n",
                                            children: String(
                                                t.chapters.length + 1,
                                            ).padStart(2, "0"),
                                        }),
                                        e.jsxs("span", {
                                            className: "nv-chrow-t",
                                            children: [
                                                e.jsxs("b", {
                                                    children: [
                                                        "正在写第 ",
                                                        t.chapters.length + 1,
                                                        " 章",
                                                    ],
                                                }),
                                                e.jsx("small", {
                                                    children:
                                                        "写完会出现在这里",
                                                }),
                                            ],
                                        }),
                                        e.jsx("button", {
                                            className: "nv-text-btn btn-plain",
                                            onClick: l.stop,
                                            children: "停止",
                                        }),
                                    ],
                                }),
                            !l.busy &&
                                !t.chapters.length &&
                                e.jsxs("div", {
                                    className: "nv-chrow empty",
                                    children: [
                                        e.jsx("span", {
                                            children: "还没有章节",
                                        }),
                                        e.jsxs("button", {
                                            className: "nv-btn sm",
                                            onClick: U,
                                            children: [
                                                e.jsx(Ls, {
                                                    size: 14,
                                                    weight: "bold",
                                                }),
                                                "写第一章",
                                            ],
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "nv-foot",
                children: e.jsx("button", {
                    className: "nv-btn block",
                    disabled: !t.chapters.length,
                    onClick: () => p(t.readAt ? S : 0),
                    children: t.readAt
                        ? `继续阅读 · 第 ${S + 1} 章`
                        : "开始阅读",
                }),
            }),
            e.jsx(gs, {
                open: k,
                onClose: () => f(!1),
                title: t.title,
                actions: [
                    {
                        label: "编辑书名、文案、大纲",
                        onClick: () => D({ ...t }),
                    },
                    {
                        label: "更换封面图片",
                        onClick: () => {
                            var $;
                            return ($ = document.getElementById(
                                `nv-cover-${s}`,
                            )) == null
                                ? void 0
                                : $.click();
                        },
                    },
                    ...((M = t.cover) != null && M.image
                        ? [
                              {
                                  label: "恢复排版封面",
                                  onClick: () =>
                                      h("fics", s, ($) => ({
                                          cover: {
                                              ...($.cover || {}),
                                              image: "",
                                          },
                                      })),
                              },
                          ]
                        : []),
                    t.status === "done"
                        ? {
                              label: "重新开启连载",
                              onClick: () =>
                                  h("fics", s, { status: "ongoing" }),
                          }
                        : {
                              label: "标记为完结",
                              onClick: () => h("fics", s, { status: "done" }),
                          },
                    {
                        label: "删除作品",
                        destructive: !0,
                        onClick: () => G(!0),
                    },
                ],
            }),
            e.jsx("input", {
                id: `nv-cover-${s}`,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: P,
            }),
            e.jsx(qe, {
                open: N,
                onClose: () => G(!1),
                title: `删除《${t.title}》？`,
                message: "所有章节和评论都会删除，不能恢复。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (x(($) => ({ fics: $.fics.filter((j) => j.id !== s) })),
                            a());
                    },
                },
            }),
            e.jsx(me, {
                children:
                    z &&
                    e.jsxs(te.div, {
                        className: "nv-layer",
                        ...qs,
                        children: [
                            e.jsx(pe, {
                                onBack: () => D(null),
                                title: "编辑作品",
                                right: e.jsx("button", {
                                    className: "nv-text-btn strong btn-plain",
                                    onClick: () => {
                                        (h("fics", s, {
                                            title: z.title,
                                            blurb: z.blurb,
                                            tags: z.tags,
                                            identities: z.identities,
                                            timeline: z.timeline || "",
                                            wish: String(z.wish || "").trim(),
                                            cover: z.cover,
                                        }),
                                            D(null));
                                    },
                                    children: "保存",
                                }),
                            }),
                            e.jsxs("div", {
                                className: "nv-scroll form",
                                children: [
                                    e.jsx(nn, {
                                        draft: z,
                                        setDraft: D,
                                        chars: E,
                                        me: o,
                                        busy: !1,
                                        onRegen: null,
                                        onStop: null,
                                        hideRegen: !0,
                                    }),
                                    e.jsxs("button", {
                                        className:
                                            "nv-text-btn btn-plain center",
                                        onClick: () => {
                                            var $;
                                            return ($ = document.getElementById(
                                                `nv-cover-${s}`,
                                            )) == null
                                                ? void 0
                                                : $.click();
                                        },
                                        children: [
                                            e.jsx(La, { size: 15 }),
                                            "用自己的图片做封面",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
            }),
        ],
    });
}
function cl({ fic: s, chars: a, me: p, onClose: c }) {
    const { update: u, putItem: x } = Ce(),
        h = Re(),
        b = we(`fic-plan-${s.id}`),
        [v, t] = d.useState(!1),
        l = b.busy || s.planning,
        k = () => {
            const y = h();
            y && ct({ fic: s, lane: y, chars: a, me: p, putItem: x });
        },
        f = () => {
            const y = h();
            y && ot({ fic: s, lane: y, chars: a, me: p, putItem: x });
        },
        C = (y) => x("fics", s.id, (z) => (typeof y == "function" ? y(z) : y));
    return e.jsxs(te.div, {
        className: "nv-layer",
        ...qs,
        children: [
            e.jsx(pe, {
                onBack: c,
                title: "草稿",
                sub: l ? "正在构思文案" : "确认文案后开始连载",
                right: e.jsx("button", {
                    className: "nv-text-btn btn-plain",
                    onClick: () => t(!0),
                    children: "删除",
                }),
            }),
            e.jsx("div", {
                className: "nv-scroll form",
                children:
                    l || !s.title
                        ? e.jsx("div", {
                              className: "nv-gen-wait",
                              children: l
                                  ? e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("span", {
                                                className: "nv-spin big",
                                            }),
                                            e.jsx("b", {
                                                children: "正在构思文案",
                                            }),
                                            e.jsx("small", {
                                                children:
                                                    "可以先离开，好了会通知你。",
                                            }),
                                            e.jsx("button", {
                                                className:
                                                    "nv-text-btn btn-plain",
                                                onClick: () => {
                                                    (b.stop(),
                                                        x("fics", s.id, {
                                                            planning: !1,
                                                        }));
                                                },
                                                children: "停止",
                                            }),
                                        ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("b", {
                                                children: "文案没有生成出来",
                                            }),
                                            e.jsx("button", {
                                                className: "nv-btn",
                                                onClick: k,
                                                children: "重新生成",
                                            }),
                                        ],
                                    }),
                          })
                        : e.jsx(nn, {
                              draft: s,
                              setDraft: C,
                              chars: a,
                              me: p,
                              busy: b.busy,
                              onRegen: k,
                              onStop: b.stop,
                          }),
            }),
            e.jsx("div", {
                className: "nv-foot",
                children: e.jsx("button", {
                    className: "nv-btn block",
                    disabled: l || !s.title,
                    onClick: f,
                    children: "开始连载 · 后台写第一章",
                }),
            }),
            e.jsx(qe, {
                open: v,
                onClose: () => t(!1),
                title: "删除这份草稿？",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (u((y) => ({
                            fics: y.fics.filter((z) => z.id !== s.id),
                        })),
                            c());
                    },
                },
            }),
        ],
    });
}
const _s = Ee,
    ol = (s, a) => {
        const p = /rgba?\(([^)]+)\)/.exec(s || "");
        if (!p) return;
        const [c, u, x, h] = p[1].split(",").map((b) => parseFloat(b));
        if (!(Number.isFinite(h) && h < 0.5))
            return {
                "--edge-tint": `linear-gradient(to ${a}, rgba(${c},${u},${x},.82) 0%, rgba(${c},${u},${x},.5) 45%, rgba(${c},${u},${x},0) 100%)`,
            };
    };
async function dt({
    lane: s,
    theater: a,
    chars: p,
    me: c,
    putItem: u,
    takenWorlds: x = [],
    addWorld: h = null,
    recentHtmls: b = [],
    recentLooks: v = [],
    recentTitles: t = [],
    recentCasts: l = [],
}) {
    var N, G;
    const k = { ...a, ...xa(b, v, Math.random, t, l) };
    u("theaters", k.id, { status: "making", makingAt: Date.now() });
    const f = await Qs(
        `theater-${k.id}`,
        (o) =>
            ja(
                (E) => va(s, E, o),
                fa({ theater: k, chars: p, me: c, takenWorlds: x }),
            ),
        { label: "剧场" },
    );
    if (f.aborted || f.skipped)
        return (
            f.aborted &&
                u("theaters", k.id, { status: k.html ? "ready" : "failed" }),
            f
        );
    const C = (N = f.value) != null && N.ok ? f.value.html : "",
        y = C && k.worldRandom && !k.world ? ba(f.value.raw) : null;
    y && (h == null || h(y));
    const z = C ? ga(f.value.raw) : "",
        D = C ? Na(f.value.raw) : "";
    return (
        u(
            "theaters",
            k.id,
            C
                ? {
                      html: C,
                      status: "ready",
                      acts: [],
                      cardSave: null,
                      ...(z ? { look: z } : null),
                      ...(D ? { cast: D } : null),
                      ...(y
                          ? {
                                world: {
                                    name: y.name,
                                    world: y.world,
                                    roles: y.roles,
                                },
                                worldRandom: !1,
                                ...(k.title === "剧场"
                                    ? { title: y.name }
                                    : null),
                            }
                          : null),
                  }
                : { status: k.html ? "ready" : "failed" },
        ),
        C
            ? Ye(`剧场「${k.title}」写好了`, "success", {
                  kind: "theater",
                  id: k.id,
              })
            : Ye(
                  ((G = f.error) == null ? void 0 : G.message) ||
                      `剧场「${k.title}」没有写出来，可以在剧场里重试`,
                  "error",
              ),
        { ...f, ok: !!C }
    );
}
function dl({ onClose: s, onDone: a }) {
    const { state: p } = He(),
        { nv: c, update: u, putItem: x } = Ce(),
        h = je(),
        b = Re(),
        v = (p.characters || []).filter((S) => !S.deleted),
        [t, l] = d.useState(() =>
            p.activeCharId && v.some((S) => S.id === p.activeCharId)
                ? [p.activeCharId]
                : [],
        ),
        [k, f] = d.useState(lt),
        [C, y] = d.useState("short"),
        [z, D] = d.useState("au"),
        [N, G] = d.useState(""),
        [o, E] = d.useState(""),
        A = t.map((S) => v.find((U) => U.id === S)).filter(Boolean),
        H = ts(c).find((S) => S.id === N),
        B = () => {
            const S = b();
            if (!S || !A.length || !Hs(k)) return;
            const U = pa({
                charIds: t,
                ...it(c, k),
                style: H,
                note: o,
                length: C,
                setting: z,
            });
            (u((P) => ({ theaters: [U, ...P.theaters] })),
                a(U.id),
                h("剧场在后台编排，写好了会通知你"),
                dt({
                    lane: S,
                    theater: U,
                    chars: A,
                    me: p.me,
                    putItem: x,
                    recentHtmls: (c.theaters || [])
                        .filter((P) => P.id !== U.id)
                        .map((P) => P.html),
                    recentLooks: (c.theaters || [])
                        .filter((P) => P.id !== U.id)
                        .map((P) => P.look),
                    recentTitles: (c.theaters || [])
                        .filter((P) => P.id !== U.id)
                        .map((P) => P.title),
                    recentCasts: (c.theaters || [])
                        .filter((P) => P.id !== U.id)
                        .map((P) => P.cast),
                    takenWorlds: Je(c).map((P) => P.name),
                    addWorld: (P) => u((ae) => ({ worlds: [...ae.worlds, P] })),
                }));
        };
    return e.jsxs(te.div, {
        className: "nv-layer",
        ..._s,
        children: [
            e.jsx(pe, { onBack: s, title: "新建剧场" }),
            e.jsxs("div", {
                className: "nv-scroll form",
                children: [
                    e.jsx(K, { children: "出演" }),
                    e.jsx("div", {
                        className: "nv-cast",
                        children: v.map((S) =>
                            e.jsxs(
                                "button",
                                {
                                    className: `nv-cast-item btn-plain${t.includes(S.id) ? " on" : ""}`,
                                    onClick: () =>
                                        l((U) =>
                                            U.includes(S.id)
                                                ? U.filter((P) => P !== S.id)
                                                : [...U, S.id].slice(0, 4),
                                        ),
                                    children: [
                                        e.jsxs("span", {
                                            className: "nv-cast-face",
                                            children: [
                                                e.jsx(ue, {
                                                    char: S,
                                                    size: 56,
                                                }),
                                                t.includes(S.id) &&
                                                    e.jsx("i", {
                                                        children:
                                                            t.indexOf(S.id) + 1,
                                                    }),
                                            ],
                                        }),
                                        e.jsx("span", { children: he(S) }),
                                    ],
                                },
                                S.id,
                            ),
                        ),
                    }),
                    e.jsx(K, { children: "故事" }),
                    e.jsx(rt, {
                        value: k,
                        onChange: f,
                        withScene: !0,
                        inlineRandom: !0,
                        me: ge(p.me),
                    }),
                    e.jsx(K, { children: "设定" }),
                    e.jsx("div", {
                        className: "nv-opts",
                        children: Un.map((S) =>
                            e.jsxs(
                                "button",
                                {
                                    className: `nv-opt btn-plain${z === S.k ? " on" : ""}`,
                                    onClick: () => D(S.k),
                                    children: [
                                        e.jsx("b", { children: S.name }),
                                        e.jsx("span", { children: S.desc }),
                                    ],
                                },
                                S.k,
                            ),
                        ),
                    }),
                    e.jsxs(K, {
                        children: [
                            "篇幅 ",
                            e.jsx("small", {
                                children: "剧场本身是一篇互动短篇",
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "nv-opts three",
                        children: ma.map((S) =>
                            e.jsxs(
                                "button",
                                {
                                    className: `nv-opt btn-plain${C === S.k ? " on" : ""}`,
                                    onClick: () => y(S.k),
                                    children: [
                                        e.jsx("b", { children: S.name }),
                                        e.jsx("span", { children: S.desc }),
                                    ],
                                },
                                S.k,
                            ),
                        ),
                    }),
                    e.jsxs(K, {
                        children: [
                            "文风 ",
                            e.jsx("small", { children: "选填" }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "nv-chips wrap",
                        children: [
                            e.jsx("button", {
                                className: `nv-chip btn-plain${N ? "" : " on"}`,
                                onClick: () => G(""),
                                children: "不指定",
                            }),
                            ts(c).map((S) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `nv-chip btn-plain${N === S.id ? " on" : ""}`,
                                        onClick: () => G(S.id),
                                        children: S.name,
                                    },
                                    S.id,
                                ),
                            ),
                        ],
                    }),
                    e.jsx(Q, {
                        label: "补充要求",
                        hint: "选填。想要的结局、互动方式、氛围",
                        children: e.jsx("textarea", {
                            className: "nv-input area",
                            rows: 3,
                            value: o,
                            onChange: (S) => E(S.target.value),
                        }),
                    }),
                ],
            }),
            e.jsx("div", {
                className: "nv-foot",
                children: e.jsxs("button", {
                    className: "nv-btn block",
                    disabled: !A.length || !Hs(k),
                    onClick: B,
                    children: [
                        e.jsx(Pa, { size: 15, weight: "fill" }),
                        "开演 · 后台编排",
                    ],
                }),
            }),
        ],
    });
}
let hl = 0;
function ml({ id: s, onClose: a }) {
    const { state: p } = He(),
        { nv: c, update: u, putItem: x } = Ce(),
        h = je(),
        b = Re(),
        v = c.theaters.find((Z) => Z.id === s),
        t = we(`theater-${s}`),
        l = d.useRef(`nvth${++hl}`).current,
        k = d.useRef(null),
        [, f] = d.useState(320),
        [C, y] = d.useState(!1),
        [z, D] = d.useState(!1),
        N = d.useMemo(
            () => Ge(p, v == null ? void 0 : v.charIds),
            [p, v == null ? void 0 : v.charIds],
        ),
        G = d.useRef(v);
    G.current = v;
    const [o, E] = d.useState(() => (v == null ? void 0 : v.cardSave) || null),
        [A, H] = d.useState(0),
        [B, S] = d.useState(""),
        [U, P] = d.useState("light"),
        [ae, se] = d.useState("");
    d.useEffect(() => {
        (E((v == null ? void 0 : v.cardSave) || null),
            S(
                v != null && v.html && !/<script\b/i.test(v.html)
                    ? "这一场生成时被截断，没有写完整，选项无法点击。"
                    : "",
            ));
    }, [v == null ? void 0 : v.html]);
    const r = d.useMemo(() => {
            const Z = (R) => {
                const W = document.createElement("div");
                ((W.style.cssText = `position:absolute;visibility:hidden;padding-top:var(${R})`),
                    document.body.appendChild(W));
                const T = parseFloat(getComputedStyle(W).paddingTop) || 0;
                return (W.remove(), T);
            };
            return {
                safeTop: Math.round(Z("--sat") + 60),
                safeBottom: Math.round(Math.max(Z("--sab"), 8) + 8),
            };
        }, []),
        M = d.useMemo(
            () =>
                v != null && v.html
                    ? ua(v.html, l, { saved: o, screen: !0, ...r })
                    : "",
            [v == null ? void 0 : v.html, l, o, A, r],
        );
    d.useEffect(() => {
        const Z = async (R) => {
            const W = R.data;
            if (!(!W || W.litotHtml !== l)) {
                if (
                    (Number.isFinite(W.h) &&
                        f(Math.max(200, Math.min(4e3, W.h))),
                    typeof W.snap == "string" &&
                        x("theaters", s, (T) => ({
                            cardSave: { ...(T.cardSave || {}), snap: W.snap },
                        })),
                    typeof W.save == "string")
                )
                    try {
                        const T = JSON.parse(W.save);
                        x("theaters", s, (q) => ({
                            cardSave: { ...(q.cardSave || {}), state: T },
                        }));
                    } catch {}
                if (typeof W.ls == "string")
                    try {
                        const T = JSON.parse(W.ls);
                        x("theaters", s, (q) => ({
                            cardSave: { ...(q.cardSave || {}), ls: T },
                        }));
                    } catch {}
                if (typeof W.trail == "string")
                    try {
                        const T = JSON.parse(W.trail);
                        Array.isArray(T) &&
                            x("theaters", s, (q) => ({
                                cardSave: { ...(q.cardSave || {}), trail: T },
                            }));
                    } catch {}
                (W.frozenTap &&
                    h("这一场之前只存下了画面，点「从头再玩」可以接着玩"),
                    typeof W.blank == "string" && S(W.blank),
                    (W.tone === "dark" || W.tone === "light") && P(W.tone),
                    typeof W.bg == "string" && se(W.bg));
            }
        };
        return (
            window.addEventListener("message", Z),
            () => window.removeEventListener("message", Z)
        );
    }, [l, s, N]);
    const $ =
            !!(o != null && o.snap) &&
            (o.state === void 0 || o.state === null) &&
            !(o.ls && Object.keys(o.ls).length) &&
            !(Array.isArray(o.trail) && o.trail.length),
        j = () => {
            var R, W;
            const Z = (R = k.current) == null ? void 0 : R.contentWindow;
            if (!(!Z || $))
                for (const T of ((W = G.current) == null ? void 0 : W.acts) ||
                    [])
                    T.who === "char" &&
                        (T.say || T.html) &&
                        Z.postMessage(
                            {
                                litotReplyTo: l,
                                replay: !0,
                                reply: {
                                    say: T.say || "",
                                    html: T.html || "",
                                    who: T.name || "",
                                },
                            },
                            "*",
                        );
        },
        F = () => {
            (x("theaters", s, { cardSave: null, acts: [] }),
                E(null),
                S(""),
                H((Z) => Z + 1));
        },
        O = async () => {
            const Z = b();
            Z &&
                (await dt({
                    lane: Z,
                    theater: v,
                    chars: N,
                    me: p.me,
                    putItem: x,
                    recentHtmls: [
                        v.html,
                        ...(c.theaters || [])
                            .filter((R) => R.id !== v.id)
                            .map((R) => R.html),
                    ],
                    recentLooks: [
                        v.look,
                        ...(c.theaters || [])
                            .filter((R) => R.id !== v.id)
                            .map((R) => R.look),
                    ],
                    recentTitles: [
                        v.title,
                        ...(c.theaters || [])
                            .filter((R) => R.id !== v.id)
                            .map((R) => R.title),
                    ],
                    recentCasts: [
                        v.cast,
                        ...(c.theaters || [])
                            .filter((R) => R.id !== v.id)
                            .map((R) => R.cast),
                    ],
                    takenWorlds: Je(c).map((R) => R.name),
                    addWorld: (R) => u((W) => ({ worlds: [...W.worlds, R] })),
                }));
        };
    if (!v) return null;
    const le =
            !v.html &&
            !t.busy &&
            (v.status === "failed" || Date.now() - (v.makingAt || 0) > 24e4),
        Y = e.jsxs(e.Fragment, {
            children: [
                e.jsx(gs, {
                    open: C,
                    onClose: () => y(!1),
                    title: v.title,
                    actions: [
                        { label: "从头再玩", onClick: F },
                        {
                            label: "重新生成剧场",
                            sub: "换一版页面和剧情",
                            onClick: O,
                        },
                        {
                            label: "删除",
                            destructive: !0,
                            onClick: () => D(!0),
                        },
                    ],
                }),
                e.jsx(qe, {
                    open: z,
                    onClose: () => D(!1),
                    title: "删除这个剧场？",
                    confirm: {
                        label: "删除",
                        destructive: !0,
                        onClick: () => {
                            (u((Z) => ({
                                theaters: Z.theaters.filter((R) => R.id !== s),
                            })),
                                a());
                        },
                    },
                }),
            ],
        });
    return v.html
        ? e.jsxs(te.div, {
              className: `nv-layer nv-theater full ${U}`,
              ..._s,
              children: [
                  e.jsx(
                      "iframe",
                      {
                          ref: k,
                          className: "nv-th-frame",
                          title: v.title,
                          sandbox: "allow-scripts",
                          srcDoc: M,
                          onLoad: j,
                      },
                      A,
                  ),
                  e.jsxs("div", {
                      className: "nv-th-edge top",
                      "aria-hidden": "true",
                      style: ol(ae, "bottom"),
                      children: [
                          e.jsx("i", {}),
                          e.jsx("i", {}),
                          e.jsx("i", {}),
                          e.jsx("i", {}),
                      ],
                  }),
                  e.jsx("button", {
                      className: "nv-th-glass back btn-plain",
                      onClick: a,
                      "aria-label": "返回",
                      children: e.jsx(Ps, { size: 25, weight: "bold" }),
                  }),
                  e.jsx("button", {
                      className: "nv-th-glass more btn-plain",
                      onClick: () => y(!0),
                      "aria-label": "更多",
                      children: e.jsx(bs, { size: 32, weight: "bold" }),
                  }),
                  t.busy &&
                      e.jsxs("div", {
                          className: "nv-th-pill",
                          children: [
                              e.jsx("span", { className: "nv-spin" }),
                              "正在重新编排…",
                          ],
                      }),
                  !t.busy &&
                      $ &&
                      !B &&
                      e.jsxs("div", {
                          className: "nv-th-pill",
                          children: [
                              "上次玩到这里",
                              e.jsx("button", {
                                  className: "nv-text-btn btn-plain",
                                  onClick: F,
                                  children: "从头再玩",
                              }),
                          ],
                      }),
                  B &&
                      !t.busy &&
                      e.jsxs("div", {
                          className: "nv-th-broken",
                          children: [
                              e.jsx("b", {
                                  children: "页面运行出错，没有显示出来",
                              }),
                              e.jsx("small", { children: B }),
                              e.jsxs("div", {
                                  children: [
                                      e.jsx("button", {
                                          className: "nv-text-btn btn-plain",
                                          onClick: F,
                                          children: "从头再试",
                                      }),
                                      e.jsx("button", {
                                          className: "nv-btn",
                                          onClick: O,
                                          children: "重新生成",
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  Y,
              ],
          })
        : e.jsxs(te.div, {
              className: "nv-layer nv-theater",
              ..._s,
              children: [
                  e.jsx(pe, {
                      onBack: a,
                      title: v.title,
                      sub: N.map(he).join("、"),
                      right: e.jsx("button", {
                          className: "nv-round btn-plain",
                          onClick: () => y(!0),
                          "aria-label": "更多",
                          children: e.jsx(bs, { size: 22, weight: "bold" }),
                      }),
                  }),
                  e.jsxs("div", {
                      className: "nv-scroll theater",
                      children: [
                          v.scene &&
                              e.jsxs("div", {
                                  className: "nv-th-head",
                                  children: [
                                      e.jsx(en, { chars: N, size: 26 }),
                                      e.jsx("p", { children: v.scene.premise }),
                                  ],
                              }),
                          e.jsx("div", {
                              className: "nv-gen-wait stage",
                              children: le
                                  ? e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("b", {
                                                children: "剧场没做出来",
                                            }),
                                            e.jsx("button", {
                                                className: "nv-btn",
                                                onClick: O,
                                                children: "再试一次",
                                            }),
                                        ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("span", {
                                                className: "nv-spin big",
                                            }),
                                            e.jsx("b", {
                                                children: "正在编排剧场",
                                            }),
                                            e.jsx("small", {
                                                children:
                                                    "写剧情、做页面，通常要一两分钟",
                                            }),
                                            t.busy &&
                                                e.jsx("button", {
                                                    className:
                                                        "nv-text-btn btn-plain",
                                                    onClick: t.stop,
                                                    children: "停止",
                                                }),
                                        ],
                                    }),
                          }),
                      ],
                  }),
                  Y,
              ],
          });
}
function gl({ onBack: s }) {
    var R, W, T, q, ne, oe;
    const { state: a } = He(),
        { nv: p, update: c, putItem: u } = Ce(),
        x = je(),
        [h, b] = d.useState("shelf"),
        [v, t] = d.useState("long"),
        [l, k] = d.useState(!1),
        [f, C] = d.useState(null),
        [y, z] = d.useState(null),
        [D, N] = d.useState(!1),
        [G, o] = d.useState(!1),
        [E, A] = d.useState(null),
        [H, B] = d.useState(null),
        [S, U] = d.useState(null),
        [P, ae] = d.useState(null),
        [se, r] = d.useState(!1),
        M = d.useRef(null),
        $ = d.useRef(null),
        j = a.me;
    d.useEffect(() => {
        const m = () => {
            const I = $a("novel");
            I != null &&
                I.id &&
                (b("fan"),
                I.kind === "theater"
                    ? (t("theater"), A(I.id))
                    : (t("long"), z(I.id)));
        };
        return (
            m(),
            window.addEventListener("litot:focus-post", m),
            () => window.removeEventListener("litot:focus-post", m)
        );
    }, []);
    const F = d.useMemo(
            () =>
                [...p.books].sort(
                    (m, I) =>
                        (I.readAt || I.createdAt) - (m.readAt || m.createdAt),
                ),
            [p.books],
        ),
        O = F.find((m) => m.readAt),
        le = async (m) => {
            const I = [...(m.target.files || [])];
            if (((m.target.value = ""), !!I.length)) {
                r(!0);
                try {
                    for (const L of I) {
                        if (
                            /\.epub$/i.test(L.name) ||
                            L.type === "application/epub+zip"
                        ) {
                            const de = Va(
                                new Uint8Array(await L.arrayBuffer()),
                            );
                            if (!de.text.trim()) {
                                x(`《${L.name}》里没有可读的文字`, "error");
                                continue;
                            }
                            const De = await Fn(
                                new Blob([de.text], {
                                    type: "text/plain;charset=utf-8",
                                }),
                                { kind: "other", note: L.name },
                            );
                            Rn(De, de.text);
                            const ls = En(L.name, de.text),
                                Le = Bn({
                                    title: de.title || ls.title,
                                    author: de.author || ls.author,
                                    textRef: De,
                                    chapters: de.chapters,
                                    size: Xe(de.text),
                                });
                            if (de.cover) {
                                const _e = await wa(de.cover, {
                                    note: `封面 · ${Le.title}`,
                                }).catch(() => "");
                                _e && (Le.cover = { ...Le.cover, image: _e });
                            }
                            (c((_e) => ({ books: [Le, ..._e.books] })),
                                x(
                                    `已导入《${Le.title}》· ${de.chapters.length} 章`,
                                    "success",
                                ));
                            continue;
                        }
                        const V = Ca(new Uint8Array(await L.arrayBuffer()));
                        if (!V.trim()) {
                            x(`《${L.name}》是空的`, "error");
                            continue;
                        }
                        const Se = En(L.name, V),
                            Ie = Sa(V),
                            Be = await Fn(
                                new Blob([V], {
                                    type: "text/plain;charset=utf-8",
                                }),
                                { kind: "other", note: L.name },
                            );
                        Rn(Be, V);
                        const xe = Bn({
                            ...Se,
                            textRef: Be,
                            chapters: Ie,
                            size: Xe(V),
                        });
                        (c((de) => ({ books: [xe, ...de.books] })),
                            x(
                                `已导入《${xe.title}》· ${Ie.length} 章`,
                                "success",
                            ));
                    }
                } catch (L) {
                    x(
                        `导入失败：${(L == null ? void 0 : L.message) || L}`,
                        "error",
                    );
                } finally {
                    r(!1);
                }
            }
        },
        Y = (m) => {
            (u("fics", y, (I) => {
                var L;
                return {
                    progress: {
                        ch: m,
                        ratio:
                            (((L = I.progress) == null ? void 0 : L.ch) === m &&
                                I.progress.ratio) ||
                            0,
                    },
                    readAt: Date.now(),
                };
            }),
                C({ kind: "fic", id: y }));
        },
        Z = e.jsxs("div", {
            className: "nv-top-acts",
            children: [
                h !== "shelf" &&
                    e.jsx("button", {
                        className: "nv-round btn-plain",
                        onClick: () => k(!0),
                        "aria-label": "预设",
                        children: e.jsx(Oa, { size: 19, weight: "bold" }),
                    }),
                e.jsx("button", {
                    className: "nv-round solid btn-plain",
                    onClick: () => {
                        var m;
                        return h === "shelf"
                            ? (m = M.current) == null
                                ? void 0
                                : m.click()
                            : v === "long"
                              ? N(!0)
                              : o(!0);
                    },
                    "aria-label": h === "shelf" ? "导入 txt / epub" : "新建",
                    children: e.jsx(Fe, { size: 20, weight: "bold" }),
                }),
            ],
        });
    return e.jsxs("div", {
        className: "nv-root",
        children: [
            e.jsx(pe, { onBack: s, title: "", right: Z }),
            e.jsxs("div", {
                className: "nv-scroll home",
                children: [
                    e.jsx(ka, { eyebrow: "reading room" }),
                    e.jsx(qn, {
                        size: "lg",
                        id: "home",
                        items: [
                            ["shelf", "书架"],
                            ["fan", "同人"],
                        ],
                        value: h,
                        onChange: b,
                    }),
                    h === "fan" &&
                        e.jsxs("div", {
                            className: "nv-switch-row",
                            children: [
                                e.jsx("div", {
                                    className: "nv-switch",
                                    role: "tablist",
                                    children: [
                                        ["long", "长篇"],
                                        ["theater", "剧场"],
                                    ].map(([m, I]) =>
                                        e.jsx(
                                            "button",
                                            {
                                                role: "tab",
                                                "aria-selected": v === m,
                                                className: `btn-plain${v === m ? " on" : ""}`,
                                                onClick: () => t(m),
                                                children: I,
                                            },
                                            m,
                                        ),
                                    ),
                                }),
                                e.jsx("span", {
                                    children:
                                        v === "long"
                                            ? `${p.fics.length} 部`
                                            : `${p.theaters.length} 场`,
                                }),
                            ],
                        }),
                    e.jsx("p", {
                        className: "nv-tab-note",
                        children:
                            h === "shelf"
                                ? "导入的书都在这里，可以选一个人陪你读。"
                                : v === "long"
                                  ? "你和 TA 的 AU 连载，每一章往哪走由你决定。"
                                  : "可以选择走向的互动短篇，你在里面演你自己。",
                    }),
                    h === "shelf" &&
                        e.jsxs(e.Fragment, {
                            children: [
                                O &&
                                    e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx(K, {
                                                children: "reading now",
                                            }),
                                            e.jsxs("button", {
                                                className: "nv-now btn-plain",
                                                onClick: () =>
                                                    C({
                                                        kind: "book",
                                                        id: O.id,
                                                    }),
                                                children: [
                                                    e.jsx(Ve, {
                                                        title: O.title,
                                                        author: O.author,
                                                        cover: O.cover,
                                                        w: 92,
                                                        className: "lifted",
                                                    }),
                                                    e.jsxs("div", {
                                                        className: "nv-now-r",
                                                        children: [
                                                            e.jsx("b", {
                                                                className:
                                                                    "serif",
                                                                children:
                                                                    O.title,
                                                            }),
                                                            e.jsx("span", {
                                                                children:
                                                                    O.author ||
                                                                    "佚名",
                                                            }),
                                                            e.jsx("small", {
                                                                children:
                                                                    (W =
                                                                        O
                                                                            .chapters[
                                                                            ((R =
                                                                                O.progress) ==
                                                                            null
                                                                                ? void 0
                                                                                : R.ch) ||
                                                                                0
                                                                        ]) ==
                                                                    null
                                                                        ? void 0
                                                                        : W.title,
                                                            }),
                                                            e.jsx("div", {
                                                                className:
                                                                    "nv-bar",
                                                                children: e.jsx(
                                                                    "i",
                                                                    {
                                                                        style: {
                                                                            width: `${Math.round((((((T = O.progress) == null ? void 0 : T.ch) || 0) + (((q = O.progress) == null ? void 0 : q.ratio) || 0)) / Math.max(1, O.chapters.length)) * 100)}%`,
                                                                        },
                                                                    },
                                                                ),
                                                            }),
                                                            e.jsxs("div", {
                                                                className:
                                                                    "nv-now-foot",
                                                                children: [
                                                                    e.jsxs(
                                                                        "span",
                                                                        {
                                                                            children:
                                                                                [
                                                                                    Math.round(
                                                                                        (((((ne =
                                                                                            O.progress) ==
                                                                                        null
                                                                                            ? void 0
                                                                                            : ne.ch) ||
                                                                                            0) +
                                                                                            (((oe =
                                                                                                O.progress) ==
                                                                                            null
                                                                                                ? void 0
                                                                                                : oe.ratio) ||
                                                                                                0)) /
                                                                                            Math.max(
                                                                                                1,
                                                                                                O
                                                                                                    .chapters
                                                                                                    .length,
                                                                                            )) *
                                                                                            100,
                                                                                    ),
                                                                                    "%",
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (() => {
                                                                        const m =
                                                                            (
                                                                                a.characters ||
                                                                                []
                                                                            ).find(
                                                                                (
                                                                                    I,
                                                                                ) => {
                                                                                    var L;
                                                                                    return (
                                                                                        I.id ===
                                                                                        ((L =
                                                                                            O.companion) ==
                                                                                        null
                                                                                            ? void 0
                                                                                            : L.charId)
                                                                                    );
                                                                                },
                                                                            );
                                                                        return m
                                                                            ? e.jsxs(
                                                                                  "span",
                                                                                  {
                                                                                      className:
                                                                                          "nv-co-chip",
                                                                                      children:
                                                                                          [
                                                                                              e.jsx(
                                                                                                  ue,
                                                                                                  {
                                                                                                      char: m,
                                                                                                      size: 18,
                                                                                                  },
                                                                                              ),
                                                                                              "和 ",
                                                                                              he(
                                                                                                  m,
                                                                                              ),
                                                                                              " 共读",
                                                                                          ],
                                                                                  },
                                                                              )
                                                                            : null;
                                                                    })(),
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                e.jsx(K, {
                                    right: F.length
                                        ? e.jsxs("span", {
                                              className: "nv-label-r",
                                              children: [F.length, " 本"],
                                          })
                                        : null,
                                    children: "library",
                                }),
                                F.length
                                    ? e.jsx("div", {
                                          className: "nv-grid",
                                          children: F.map((m) => {
                                              var L, V;
                                              const I = Math.round(
                                                  (((((L = m.progress) == null
                                                      ? void 0
                                                      : L.ch) || 0) +
                                                      (((V = m.progress) == null
                                                          ? void 0
                                                          : V.ratio) || 0)) /
                                                      Math.max(
                                                          1,
                                                          m.chapters.length,
                                                      )) *
                                                      100,
                                              );
                                              return e.jsxs(
                                                  "div",
                                                  {
                                                      className: "nv-book",
                                                      children: [
                                                          e.jsxs("button", {
                                                              className:
                                                                  "btn-plain nv-book-cover",
                                                              onClick: () =>
                                                                  C({
                                                                      kind: "book",
                                                                      id: m.id,
                                                                  }),
                                                              children: [
                                                                  e.jsx(Ve, {
                                                                      title: m.title,
                                                                      author: m.author,
                                                                      cover: m.cover,
                                                                      w: 104,
                                                                  }),
                                                                  (
                                                                      m.notes ||
                                                                      []
                                                                  ).length >
                                                                      0 &&
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "nv-book-badge",
                                                                              children:
                                                                                  m
                                                                                      .notes
                                                                                      .length,
                                                                          },
                                                                      ),
                                                              ],
                                                          }),
                                                          e.jsxs("div", {
                                                              className:
                                                                  "nv-book-meta",
                                                              children: [
                                                                  e.jsxs(
                                                                      "div",
                                                                      {
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      "b",
                                                                                      {
                                                                                          children:
                                                                                              m.title,
                                                                                      },
                                                                                  ),
                                                                                  e.jsx(
                                                                                      "span",
                                                                                      {
                                                                                          children:
                                                                                              m.readAt
                                                                                                  ? I >=
                                                                                                    100
                                                                                                      ? "已读完"
                                                                                                      : `已读 ${I}%`
                                                                                                  : `${m.chapters.length} 章 · 未读`,
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                                  e.jsx(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "btn-plain nv-dots",
                                                                          onClick:
                                                                              () =>
                                                                                  B(
                                                                                      m,
                                                                                  ),
                                                                          "aria-label":
                                                                              "更多",
                                                                          children:
                                                                              e.jsx(
                                                                                  bs,
                                                                                  {
                                                                                      size: 18,
                                                                                      weight: "bold",
                                                                                  },
                                                                              ),
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                      ],
                                                  },
                                                  m.id,
                                              );
                                          }),
                                      })
                                    : e.jsxs("div", {
                                          className: "nv-empty",
                                          children: [
                                              e.jsx("span", {
                                                  className: "nv-empty-mark",
                                                  children: "empty shelf",
                                              }),
                                              e.jsx("b", {
                                                  children: "书架是空的",
                                              }),
                                              e.jsxs("span", {
                                                  children: [
                                                      "导入 txt 或 epub 小说，可以选一个人和你一起读：",
                                                      e.jsx("br", {}),
                                                      "勾选段落请 TA 批注，或让 TA 读到哪说到哪。",
                                                  ],
                                              }),
                                              e.jsxs("button", {
                                                  className: "nv-btn",
                                                  onClick: () => {
                                                      var m;
                                                      return (m = M.current) ==
                                                          null
                                                          ? void 0
                                                          : m.click();
                                                  },
                                                  children: [
                                                      e.jsx(Fe, {
                                                          size: 15,
                                                          weight: "bold",
                                                      }),
                                                      "导入书籍",
                                                  ],
                                              }),
                                          ],
                                      }),
                            ],
                        }),
                    h === "fan" &&
                        v === "long" &&
                        e.jsx(e.Fragment, {
                            children: p.fics.length
                                ? e.jsx("div", {
                                      className: "nv-ficlist",
                                      children: p.fics.map((m) =>
                                          e.jsx(
                                              ul,
                                              {
                                                  f: m,
                                                  chars: Ge(a, m.charIds),
                                                  me: j,
                                                  onClick: () => z(m.id),
                                              },
                                              m.id,
                                          ),
                                      ),
                                  })
                                : e.jsxs("div", {
                                      className: "nv-empty",
                                      children: [
                                          e.jsx("span", {
                                              className: "nv-empty-mark",
                                              children: "no story yet",
                                          }),
                                          e.jsx("b", {
                                              children: "还没有同人",
                                          }),
                                          e.jsxs("span", {
                                              children: [
                                                  "选好人物，写一段话、选一个剧情预设或自由组合世界观与标签，写一篇你和 TA 的 AU。",
                                                  e.jsx("br", {}),
                                                  "每一章写完，下一章往哪走由你决定。",
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "nv-btn",
                                              onClick: () => N(!0),
                                              children: [
                                                  e.jsx(Fe, {
                                                      size: 15,
                                                      weight: "bold",
                                                  }),
                                                  "新建同人",
                                              ],
                                          }),
                                      ],
                                  }),
                        }),
                    h === "fan" &&
                        v === "theater" &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsxs("div", {
                                    className: "nv-auto-th",
                                    children: [
                                        e.jsxs("div", {
                                            className: "nv-auto-th-h",
                                            children: [
                                                e.jsxs("div", {
                                                    children: [
                                                        e.jsx("b", {
                                                            children:
                                                                "自动小剧场",
                                                        }),
                                                        e.jsx("small", {
                                                            children:
                                                                "开启后，聊天期间会不定期生成一场小剧场。剧情由 AI 依据人物设定生成，题材不限。",
                                                        }),
                                                    ],
                                                }),
                                                e.jsx("button", {
                                                    className: `nv-toggle btn-plain${p.prefs.autoTheater ? " on" : ""}`,
                                                    role: "switch",
                                                    "aria-checked":
                                                        !!p.prefs.autoTheater,
                                                    onClick: () =>
                                                        c((m) => ({
                                                            prefs: {
                                                                ...m.prefs,
                                                                autoTheater:
                                                                    !m.prefs
                                                                        .autoTheater,
                                                            },
                                                        })),
                                                    children: e.jsx("i", {}),
                                                }),
                                            ],
                                        }),
                                        p.prefs.autoTheater &&
                                            e.jsx("div", {
                                                className: "nv-chips",
                                                children: ya.map(([m, I]) =>
                                                    e.jsx(
                                                        "button",
                                                        {
                                                            className: `nv-chip btn-plain${(p.prefs.autoTheaterFreq || "mid") === m ? " on" : ""}`,
                                                            onClick: () =>
                                                                c((L) => ({
                                                                    prefs: {
                                                                        ...L.prefs,
                                                                        autoTheaterFreq:
                                                                            m,
                                                                    },
                                                                })),
                                                            children: I,
                                                        },
                                                        m,
                                                    ),
                                                ),
                                            }),
                                    ],
                                }),
                                p.theaters.length
                                    ? e.jsx("div", {
                                          className: "nv-thgrid",
                                          children: p.theaters.map((m, I) => {
                                              var V, Se, Ie, Be;
                                              const L = Ge(a, m.charIds);
                                              return e.jsxs(
                                                  "button",
                                                  {
                                                      className:
                                                          "nv-thcard btn-plain",
                                                      onClick: () => A(m.id),
                                                      children: [
                                                          e.jsxs("div", {
                                                              className:
                                                                  "nv-thcard-top",
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "nv-thcard-n",
                                                                          children:
                                                                              m.status ===
                                                                              "ready"
                                                                                  ? "theater"
                                                                                  : m.status ===
                                                                                      "failed"
                                                                                    ? "未完成"
                                                                                    : "编排中",
                                                                      },
                                                                  ),
                                                                  e.jsx(en, {
                                                                      chars: L,
                                                                      size: 22,
                                                                  }),
                                                              ],
                                                          }),
                                                          e.jsx("b", {
                                                              className:
                                                                  "serif",
                                                              children: m.title,
                                                          }),
                                                          e.jsx("p", {
                                                              children:
                                                                  ((V =
                                                                      m.plot) ==
                                                                  null
                                                                      ? void 0
                                                                      : V.opening) ||
                                                                  ((Se =
                                                                      m.plot) ==
                                                                  null
                                                                      ? void 0
                                                                      : Se.brief) ||
                                                                  ((Ie =
                                                                      m.scene) ==
                                                                  null
                                                                      ? void 0
                                                                      : Ie.premise) ||
                                                                  ((Be =
                                                                      m.world) ==
                                                                  null
                                                                      ? void 0
                                                                      : Be.world),
                                                          }),
                                                          e.jsxs("small", {
                                                              children: [
                                                                  Ws(
                                                                      m.updatedAt ||
                                                                          m.createdAt,
                                                                  ),
                                                                  (m.acts || [])
                                                                      .length
                                                                      ? ` · 互动 ${(m.acts || []).filter((xe) => xe.who === "user").length} 次`
                                                                      : "",
                                                              ],
                                                          }),
                                                      ],
                                                  },
                                                  m.id,
                                              );
                                          }),
                                      })
                                    : e.jsxs("div", {
                                          className: "nv-empty",
                                          children: [
                                              e.jsx("span", {
                                                  className: "nv-empty-mark",
                                                  children: "no theater yet",
                                              }),
                                              e.jsx("b", {
                                                  children: "还没有剧场",
                                              }),
                                              e.jsxs("span", {
                                                  children: [
                                                      "选好人物，写一段话或选一个剧情预设、情境，AI 会写一篇可以选择走向的互动短篇，",
                                                      e.jsx("br", {}),
                                                      "你在里面演你自己，他们会当场回应。",
                                                  ],
                                              }),
                                              e.jsxs("button", {
                                                  className: "nv-btn",
                                                  onClick: () => o(!0),
                                                  children: [
                                                      e.jsx(Fe, {
                                                          size: 15,
                                                          weight: "bold",
                                                      }),
                                                      "新建剧场",
                                                  ],
                                              }),
                                          ],
                                      }),
                            ],
                        }),
                ],
            }),
            e.jsx("input", {
                ref: M,
                type: "file",
                accept: ".txt,text/plain,.epub,application/epub+zip",
                multiple: !0,
                hidden: !0,
                onChange: le,
            }),
            e.jsx("input", {
                ref: $,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: (m) => {
                    var L;
                    const I = (L = m.target.files) == null ? void 0 : L[0];
                    ((m.target.value = ""),
                        !(!I || !S) &&
                            Wn(I, {
                                aspect: 1 / 1.42,
                                shape: "rounded",
                                title: "封面",
                            }).then(
                                (V) =>
                                    V &&
                                    U((Se) => ({
                                        ...Se,
                                        cover: {
                                            ...(Se.cover || {}),
                                            image: V,
                                        },
                                    })),
                            ));
                },
            }),
            se &&
                e.jsxs("div", {
                    className: "nv-importing",
                    children: [
                        e.jsx("span", { className: "nv-spin big light" }),
                        e.jsx("b", { children: "正在导入" }),
                        e.jsx("small", { children: "识别编码、切分章节" }),
                    ],
                }),
            e.jsx(gs, {
                open: !!H,
                onClose: () => B(null),
                title: H == null ? void 0 : H.title,
                message: H
                    ? `${H.chapters.length} 章 · ${Zs(H.size || 0)}`
                    : "",
                actions: H
                    ? [
                          {
                              label: "书籍信息与封面",
                              onClick: () => U({ ...H }),
                          },
                          {
                              label: "从头开始读",
                              onClick: () => {
                                  (u("books", H.id, {
                                      progress: { ch: 0, ratio: 0 },
                                  }),
                                      C({ kind: "book", id: H.id }));
                              },
                          },
                          {
                              label: "删除",
                              destructive: !0,
                              onClick: () => ae(H),
                          },
                      ]
                    : [],
            }),
            e.jsx(xs, {
                open: !!S,
                onClose: () => U(null),
                title: "书籍信息",
                footer: e.jsx("button", {
                    className: "nv-btn block",
                    onClick: () => {
                        (u("books", S.id, {
                            title: S.title.trim() || "未命名",
                            author: S.author.trim(),
                            cover: S.cover,
                        }),
                            U(null));
                    },
                    children: "保存",
                }),
                children:
                    S &&
                    e.jsxs("div", {
                        className: "nv-bookedit nv-cs",
                        children: [
                            e.jsx(Ve, {
                                title: S.title,
                                author: S.author,
                                cover: S.cover,
                                w: 84,
                            }),
                            e.jsxs("div", {
                                className: "nv-bookedit-r",
                                children: [
                                    e.jsx("input", {
                                        className: "nv-input",
                                        value: S.title,
                                        onChange: (m) =>
                                            U({
                                                ...S,
                                                title: m.target.value.slice(
                                                    0,
                                                    40,
                                                ),
                                            }),
                                        placeholder: "书名",
                                    }),
                                    e.jsx("input", {
                                        className: "nv-input",
                                        value: S.author,
                                        onChange: (m) =>
                                            U({
                                                ...S,
                                                author: m.target.value.slice(
                                                    0,
                                                    20,
                                                ),
                                            }),
                                        placeholder: "作者",
                                    }),
                                    e.jsx("div", {
                                        className: "nv-tone-pick",
                                        children: [0, 1, 2, 3, 4, 5].map(
                                            (m) => {
                                                var I, L;
                                                return e.jsx(
                                                    "button",
                                                    {
                                                        className: `btn-plain t${m}${!((I = S.cover) != null && I.image) && ((L = S.cover) == null ? void 0 : L.tone) === m ? " on" : ""}`,
                                                        onClick: () =>
                                                            U({
                                                                ...S,
                                                                cover: {
                                                                    tone: m,
                                                                    image: "",
                                                                },
                                                            }),
                                                        "aria-label":
                                                            "封面底色",
                                                    },
                                                    m,
                                                );
                                            },
                                        ),
                                    }),
                                    e.jsx("button", {
                                        className: "nv-text-btn btn-plain",
                                        onClick: () => {
                                            var m;
                                            return (m = $.current) == null
                                                ? void 0
                                                : m.click();
                                        },
                                        children: "用图片做封面",
                                    }),
                                ],
                            }),
                        ],
                    }),
            }),
            e.jsx(qe, {
                open: !!P,
                onClose: () => ae(null),
                title: `删除《${P == null ? void 0 : P.title}》？`,
                message: "正文、批注和评论都会删除。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () =>
                        c((m) => ({
                            books: m.books.filter((I) => I.id !== P.id),
                        })),
                },
            }),
            e.jsx(me, {
                children:
                    l &&
                    e.jsxs(
                        te.div,
                        {
                            className: "nv-layer",
                            ...Ee,
                            children: [
                                e.jsx(pe, {
                                    onBack: () => k(!1),
                                    title: "预设",
                                    sub: "世界观 · 文风 · 剧场情境",
                                }),
                                e.jsx("div", {
                                    className: "nv-scroll",
                                    children: e.jsx(al, {}),
                                }),
                            ],
                        },
                        "presets",
                    ),
            }),
            e.jsx(me, {
                children:
                    D &&
                    e.jsx(
                        il,
                        {
                            onClose: () => N(!1),
                            onDone: (m) => {
                                (N(!1), b("fan"), t("long"), z(m));
                            },
                        },
                        "fn",
                    ),
            }),
            e.jsx(me, {
                children:
                    y &&
                    e.jsx(rl, { id: y, onClose: () => z(null), onRead: Y }, y),
            }),
            e.jsx(me, {
                children:
                    G &&
                    e.jsx(
                        dl,
                        {
                            onClose: () => o(!1),
                            onDone: () => {
                                (o(!1), b("fan"), t("theater"));
                            },
                        },
                        "tn",
                    ),
            }),
            e.jsx(me, {
                children: E && e.jsx(ml, { id: E, onClose: () => A(null) }, E),
            }),
            e.jsx(me, {
                children:
                    f &&
                    e.jsx(
                        Za,
                        { kind: f.kind, id: f.id, onClose: () => C(null) },
                        `${f.kind}-${f.id}`,
                    ),
            }),
        ],
    });
}
function ul({ f: s, chars: a, me: p, onClick: c }) {
    var b, v;
    const u = s.chapters.reduce((t, l) => t + Xe(l.text), 0),
        x = we(`fic-${s.id}`).busy,
        h = we(`fic-plan-${s.id}`).busy || s.planning;
    return e.jsxs("button", {
        className: "nv-ficrow btn-plain",
        onClick: c,
        children: [
            e.jsx(Ve, {
                title: s.title,
                author: ge(p),
                cover: s.cover,
                w: 74,
                label: "fanfic",
            }),
            e.jsxs("div", {
                className: "nv-ficrow-r",
                children: [
                    e.jsx("span", {
                        className: "nv-ficrow-eyebrow",
                        children:
                            ((b = s.plot) == null ? void 0 : b.name) ||
                            ((v = s.world) == null ? void 0 : v.name) ||
                            "fanfic",
                    }),
                    e.jsx("b", {
                        className: "serif",
                        children: s.title || "未命名",
                    }),
                    e.jsx("p", { children: s.blurb }),
                    e.jsx("div", {
                        className: "nv-ficrow-tags",
                        children: (s.tags || [])
                            .slice(0, 3)
                            .map((t) => e.jsx("i", { children: t }, t)),
                    }),
                    e.jsxs("div", {
                        className: "nv-ficrow-foot",
                        children: [
                            e.jsx(en, { chars: a, size: 18 }),
                            e.jsx("span", {
                                children:
                                    s.status === "draft"
                                        ? h
                                            ? "正在构思文案…"
                                            : "草稿 · 文案待确认"
                                        : x
                                          ? "正在写…"
                                          : `${s.chapters.length} 章 · ${Zs(u)} · ${s.status === "done" ? "完结" : "连载"}`,
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
export { gl as default };
