import { r as d, j as e, R as Ke, a as Gs } from "./vendor-react-95fb27ea.js";
import {
    u as Q,
    ce as At,
    fb as je,
    fi as Re,
    fH as he,
    bh as zt,
    ax as Rt,
    ay as Lt,
    bi as Ot,
    dR as It,
    l as ls,
    cv as Os,
    cA as Et,
    a as Ce,
    fI as Zs,
    fJ as ze,
    fK as Se,
    aK as Wt,
    aH as Pt,
    fL as Bt,
    fM as ss,
    A as qe,
    fN as Js,
    cC as Le,
    bg as gs,
    fp as fs,
    dZ as Ft,
    fA as Dt,
    bc as Vt,
    ea as Qs,
    fO as _t,
    bo as Ns,
    fc as Ve,
    d4 as Ht,
    fj as Ee,
    fo as et,
    dW as st,
    fP as ks,
    c8 as Ut,
    fQ as Ie,
    dN as Yt,
    fR as Kt,
    fS as qt,
    cr as Me,
    fT as Xt,
    fU as Gt,
    fV as Is,
    f2 as Es,
    dL as Ws,
    a3 as Zt,
    bp as Jt,
    cN as Qt,
    cO as ps,
    f as pe,
    cP as ea,
    dH as sa,
    fW as ta,
    fv as aa,
    fx as Ps,
    fw as tt,
    cR as na,
    cS as ia,
    dk as la,
    fX as at,
    fY as ra,
    cX as Bs,
    c_ as Fs,
    cY as ca,
    cZ as oa,
    cE as da,
    fZ as ua,
    f_ as ha,
    f$ as ma,
    g0 as xa,
    g1 as pa,
    g2 as ba,
    g3 as ja,
    g4 as ya,
    d9 as fa,
    fy as nt,
    aY as va,
    dG as Ds,
    f8 as ga,
    dv as Vs,
    dw as Na,
    g5 as ka,
    g6 as Ca,
    g7 as _s,
    g8 as Hs,
    p as wa,
    g9 as Sa,
    ga as Ma,
} from "./app-8da4ef6d.js";
import { A as Cs } from "./DmPress-b2bf40f3.js";
import {
    d as $a,
    A as Ta,
    b as it,
    f as Aa,
    M as za,
    m as lt,
    c as Ra,
} from "./AltKnown-1b1749fb.js";
import {
    D as La,
    s as rt,
    S as Oa,
    b as Ia,
    v as Ea,
    m as Wa,
} from "./platformDm-ae9f1acf.js";
import {
    dd as Pa,
    P as Xe,
    e6 as Ba,
    de as We,
    b as Ze,
    a as ke,
    bP as ws,
    cV as Pe,
    N as Ss,
    b6 as Fa,
    bx as Ms,
    e7 as ct,
    cX as Da,
    aO as He,
    aY as Je,
    bJ as $s,
    Z as rs,
    S as cs,
    T as os,
    c as ot,
    cZ as Va,
    b1 as ts,
    e8 as dt,
    c4 as _a,
    e9 as Ha,
    c7 as ut,
    ea as Ua,
    dO as Ts,
    be as Ya,
    dR as Ka,
    eb as qa,
    bv as Xa,
    ec as Ga,
    dS as Za,
    _ as Ja,
    bg as Qa,
    bT as Us,
    ed as as,
} from "./vendor-icons-9b064e5e.js";
import { A as en, m as sn } from "./vendor-motion-cedbdf27.js";
import "./vendor-eedc30bc.js";
import "./vendor-leaflet-2a0c090c.js";
const _e = Rt(Lt, "YouTube"),
    ht = d.createContext(null),
    ue = () => d.useContext(ht);
function de(s, a) {
    var x, u, c, j, h;
    const t = {
            nickname: null,
            handle: null,
            about: null,
            tagline: null,
            banner: null,
            avatar: null,
            subscribers: null,
            videos: [],
        },
        i = je(a)
            ? Re(s, "youtube", a)
            : a === "me"
              ? (x = s.youtube) == null
                  ? void 0
                  : x.me
              : String(a || "").startsWith("pub:")
                ? (c = (u = s.youtube) == null ? void 0 : u.publics) == null
                    ? void 0
                    : c[String(a).slice(4)]
                : (h = (j = s.youtube) == null ? void 0 : j.channels) == null
                  ? void 0
                  : h[a];
    return {
        ...t,
        ...(i || {}),
        videos: Array.isArray(i == null ? void 0 : i.videos) ? i.videos : [],
    };
}
function Z(s, a) {
    var x, u, c, j, h, p, n, r;
    if (je(a)) return Re(s, "youtube", a).avatar || null;
    if (a === "me")
        return (
            ((u = (x = s.youtube) == null ? void 0 : x.me) == null
                ? void 0
                : u.avatar) ||
            ((j = (c = s.insta) == null ? void 0 : c.me) == null
                ? void 0
                : j.avatar) ||
            s.me.avatar ||
            null
        );
    const t = (h = s.youtube.channels) == null ? void 0 : h[a],
        i = s.characters.find((w) => w.id === a);
    return (
        (t == null ? void 0 : t.avatar) ||
        ((r =
            (n = (p = s.insta) == null ? void 0 : p.chars) == null
                ? void 0
                : n[a]) == null
            ? void 0
            : r.avatar) ||
        (i == null ? void 0 : i.avatar) ||
        null
    );
}
function T(s, a) {
    const t = de(s, a);
    return t.nickname
        ? t.nickname
        : je(a)
          ? t.handle || "小号"
          : a === "me"
            ? Ot(s.me)
            : It(s.characters.find((i) => i.id === a));
}
function ye(s, a) {
    const t = de(s, a),
        i = String(t.handle || "")
            .trim()
            .replace(/^@/, "");
    if (i) return i;
    const x = T(s, a),
        u = String(x || "")
            .toLowerCase()
            .replace(/\s+/g, "")
            .replace(/[^a-z0-9._]/g, "")
            .slice(0, 20);
    return u.length >= 3
        ? u
        : `tube${[...String(a || "user")]
              .reduce((j, h) => (j * 33 + h.charCodeAt(0)) >>> 0, 5381)
              .toString(36)
              .slice(-6)}`;
}
function Be(s, a) {
    if ((a == null ? void 0 : a.author) === "char" && je(a.acct)) {
        const i = Re(s, "youtube", a.acct) || {};
        return `@${i.handle || i.nickname || a.name || "user"}`;
    }
    if ((a == null ? void 0 : a.author) === "me")
        return `@${ye(s, "me") || T(s, "me")}`;
    if ((a == null ? void 0 : a.author) === "char" && a.charId)
        return `@${ye(s, a.charId) || T(s, a.charId)}`;
    const t = String((a == null ? void 0 : a.name) || "").trim();
    return t.startsWith("@") || !t ? t : `@${t}`;
}
function ns(s, a) {
    return (a == null ? void 0 : a.author) === "char" && je(a.acct)
        ? (Re(s, "youtube", a.acct) || {}).avatar || null
        : (a == null ? void 0 : a.author) === "me"
          ? Z(s, "me") || a.avatar || null
          : (a == null ? void 0 : a.author) === "char" && a.charId
            ? Z(s, a.charId) || a.avatar || null
            : (a == null ? void 0 : a.avatar) || null;
}
function As(s, a, t) {
    const i =
        t != null && t.replyToId
            ? (a || []).find((x) => x.id === t.replyToId)
            : null;
    return i ? Be(s, i) : `@${(t == null ? void 0 : t.replyToName) || ""}`;
}
function mt() {
    const { state: s } = Q(),
        a = ue();
    return (t) => {
        if ((t == null ? void 0 : t.author) === "char" && je(t.acct)) {
            const i = Re(s, "youtube", t.acct) || {};
            if (!i.id) return;
            i.fromGen && i.linked !== !0
                ? a.suspect(t.acct, t.charId)
                : a.openChannel(t.acct);
            return;
        }
        (t == null ? void 0 : t.author) === "char" &&
            t.charId &&
            a.openChannel(t.charId);
    };
}
function xt({ onDelete: s }) {
    const [a, t] = d.useState(null);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("button", {
                className: "btn-plain yt-c-more",
                "aria-label": "更多",
                onClick: (i) => {
                    (i.stopPropagation(), t(i.currentTarget));
                },
                children: e.jsx(We, { size: 16 }),
            }),
            a &&
                e.jsx(Cs, {
                    theme: "yt",
                    anchor: a,
                    width: 180,
                    onClose: () => t(null),
                    items: [
                        {
                            key: "del",
                            label: "删除",
                            danger: !0,
                            icon: e.jsx(os, { size: 18, strokeWidth: 1.7 }),
                            onClick: s,
                        },
                    ],
                }),
        ],
    });
}
function zs() {
    var a;
    const { state: s } = Q();
    return d.useMemo(
        () =>
            (s.characters || []).map((t) => ({
                id: t.id,
                name: T(s, t.id),
                handle: ye(s, t.id),
                avatar: Z(s, t.id),
            })),
        [s.characters, (a = s.youtube) == null ? void 0 : a.channels],
    );
}
function ds({ text: s }) {
    const a = ue(),
        t = zs();
    return e.jsx(za, {
        text: s,
        candidates: t,
        onOpen: a.openChannel,
        skin: "tube",
    });
}
function pt(s, a, t) {
    const i = Math.floor((t.duration || 0) / 60),
        x = String((t.duration || 0) % 60).padStart(2, "0");
    return {
        platform: "youtube",
        kind: "video",
        title: t.title || "",
        text: String(t.description || t.cover || "").slice(0, 600),
        author: { name: T(s, a), handle: ye(s, a), avatar: Z(s, a) },
        image: t.thumb || "",
        meta: [`${he(t.views)} 次观看`, t.duration ? `${i}:${x}` : ""]
            .filter(Boolean)
            .join(" · "),
        refId: t.id,
        ownerId: a,
    };
}
function Ys(s, a) {
    const t = de(s, a);
    return {
        platform: "youtube",
        kind: "channel",
        title: T(s, a),
        text: String(t.about || t.tagline || "").slice(0, 300),
        author: { name: T(s, a), handle: ye(s, a), avatar: Z(s, a) },
        meta: [
            t.subscribers != null ? `${he(t.subscribers)} 位订阅者` : "",
            `${(t.videos || []).length} 个视频`,
        ]
            .filter(Boolean)
            .join(" · "),
        ownerId: a,
    };
}
function Ue(s) {
    var t, i, x, u;
    const a = [];
    for (const c of ((i = (t = s.youtube) == null ? void 0 : t.me) == null
        ? void 0
        : i.videos) || [])
        a.push({ ...c, ownerId: "me" });
    for (const c of s.characters)
        for (const j of ((u =
            (x = s.youtube.channels) == null ? void 0 : x[c.id]) == null
            ? void 0
            : u.videos) || [])
            a.push({ ...j, ownerId: c.id });
    return a.sort((c, j) => (j.createdAt || 0) - (c.createdAt || 0));
}
function us(s) {
    const a = [...String(s || "")].reduce(
        (t, i) => (t * 31 + i.charCodeAt(0)) >>> 0,
        7,
    );
    return {
        angle: a % 180,
        a: 6 + (a % 12),
        b: 66 + ((a >> 3) % 22),
        shift: (a >> 5) % 100,
        x: 18 + ((a >> 7) % 64),
        y: 20 + ((a >> 11) % 60),
        r: 28 + ((a >> 13) % 34),
    };
}
function bt(s) {
    return [
        `radial-gradient(circle at ${s.x}% ${s.y}%, hsl(0 0% ${Math.min(92, s.b + 16)}% / .55) 0%, transparent ${s.r}%)`,
        `linear-gradient(${s.angle}deg, hsl(0 0% ${s.a}%) 0%, hsl(0 0% ${s.b}%) ${s.shift}%, hsl(0 0% ${Math.max(8, s.a + 6)}%) 100%)`,
    ].join(", ");
}
function Fe({ video: s, className: a = "", children: t, showCover: i = !0 }) {
    const x = us(s == null ? void 0 : s.id);
    return s != null && s.thumb
        ? e.jsxs("div", {
              className: `yt-thumb ${a}`,
              children: [e.jsx(ls, { src: s.thumb, alt: "" }), t],
          })
        : e.jsxs("div", {
              className: `yt-thumb yt-thumb-gen ${a}`,
              style: { background: bt(x) },
              children: [
                  i &&
                      (s != null && s.cover
                          ? e.jsx("span", {
                                className: "yt-thumb-cover",
                                children: s.cover,
                            })
                          : e.jsx(as, { size: 26, strokeWidth: 1.4 })),
                  t,
              ],
          });
}
function ie({ src: s, name: a, size: t = 36, className: i = "" }) {
    return e.jsx("div", {
        className: `yt-av ${i}`,
        style: { width: t, height: t, fontSize: Math.round(t * 0.42) },
        children: s
            ? e.jsx(ls, { src: s, alt: "" })
            : e.jsx("span", { children: String(a || "·").slice(0, 1) }),
    });
}
function tn({
    busy: s,
    onRun: a,
    onStop: t,
    size: i = 18,
    className: x = "",
    label: u = "生成新一轮反响",
}) {
    return e.jsx("button", {
        className: `yt-icon-btn ${s ? "is-busy" : ""} ${x}`,
        onClick: s ? t : a,
        "aria-label": s ? "停止生成" : u,
        title: s ? "停止生成" : u,
        children: s ? e.jsx(Ee, { size: i }) : e.jsx(et, { size: i }),
    });
}
function an(s, a, t, i) {
    var u, c, j;
    if (a === "video")
        return (de(s, t).videos || []).find((h) => h.id === i) || null;
    const x =
        t === "me"
            ? (u = s.youtube) == null
                ? void 0
                : u.me
            : (j = (c = s.youtube) == null ? void 0 : c.channels) == null
              ? void 0
              : j[t];
    return (
        ((x == null ? void 0 : x.posts) || []).find((h) => h.id === i) || null
    );
}
async function jt(
    s,
    a,
    t,
    i,
    {
        signal: x,
        charIds: u = null,
        passersby: c = !0,
        hint: j = null,
        focus: h = null,
        notify: p = null,
    } = {},
) {
    var ce, X, fe, q, te;
    const {
        state: n,
        patch: r,
        tubeUpdateVideo: w,
        tubeAppendComments: f,
        socialAddAlt: y,
    } = s;
    let b = an(n, a, t, i) || j;
    if (!b) return null;
    h &&
        !(b.comments || []).some((l) => l.id === h.id) &&
        (b = {
            ...b,
            comments: [...(b.comments || []), { ...h, author: "me" }],
        });
    const A = a === "video" ? "youtube" : "tubepost",
        o = je(t) && Ve(n, "youtube", t) === "me" ? Re(n, "youtube", t) : null,
        z = t === "me" || !!o;
    let F = n.characters.filter(
        (l) =>
            l.id !== t &&
            !(b.mentions || []).includes(l.id) &&
            (!u || u.includes(l.id)),
    );
    const _ = z
            ? null
            : n.characters.find(
                  (l) => l.id === (je(t) ? Ve(n, "youtube", t) : t),
              ),
        H = p && typeof p == "object" ? p : {};
    if (
        (u ||
            (F = [
                ...new Map(
                    [
                        _,
                        ...Object.keys(H).map((l) =>
                            n.characters.find((V) => V.id === l),
                        ),
                        ...F,
                    ]
                        .filter(Boolean)
                        .map((l) => [l.id, l]),
                ).values(),
            ]),
        (F = F.slice(0, 6)),
        z && !u)
    ) {
        const { nowGroup: l, later: V } = Qt(F, `${A}:${b.id}`);
        (ps(
            r,
            V.map((Y) => ({
                id: pe("sp_"),
                kind: "notice",
                platform: A,
                ownerId: t,
                postId: b.id,
                charIds: Y.chars.map((xe) => xe.id),
                due: Y.at,
            })),
        ),
            (F = l));
    }
    if (!F.length && !c) return 0;
    const E = ea(F.length),
        M = sa(n.me),
        v = (b.comments || []).map((l) => ({
            ...l,
            author: l.author === "me" || l.author === "user" ? "me" : l.author,
        })),
        m = v.map((l) => l.id).filter(Boolean),
        O =
            a === "video"
                ? b.title
                : [
                      b.text,
                      b.videoRef
                          ? `附的视频《${((ce = b.video) == null ? void 0 : ce.title) || ""}》`
                          : "",
                  ]
                      .filter(Boolean)
                      .join("｜"),
        k = ta({
            kind: a,
            ownerName: T(n, t),
            subscribers: de(n, t).subscribers,
            views:
                a === "video"
                    ? b.views
                    : Math.max(
                          30,
                          Math.round(
                              (Number(de(n, t).subscribers) || 300) * 0.2,
                          ),
                      ),
            title: O,
            notice: z,
            passersby: c,
            publicity: (() => {
                const l = n.characters.find((V) => V.id === t);
                return l ? aa(l, { meName: M }) : "";
            })(),
            chars: F.map((l) => {
                var Y;
                const V = Ie(n, l);
                return {
                    id: l.id,
                    name: V.name,
                    gender: V.gender,
                    persona: String(V.persona || "").slice(0, E.persona),
                    relation: String(V.relation || "").slice(0, E.relation),
                    mood: V.mood,
                    memory: [...V.moments, ...V.living]
                        .slice(-E.memory)
                        .join("；")
                        .slice(0, E.memoryChars),
                    accounts: [
                        `主频道 @${ye(n, l.id) || T(n, l.id)}`,
                        ...Ps(n, "youtube", l.id).map(
                            (xe) =>
                                `小号 id=alt:${xe.id} @${xe.handle || xe.nickname}`,
                        ),
                    ].join("；"),
                    ownerNote: o
                        ? tt(o, l.id)
                            ? `这条是她用小号 @${o.handle || o.nickname} 发的，你知道这个号是她。`
                            : `这条来自频道 @${o.handle || o.nickname}。你不认识这个频道，不知道背后是谁；在你眼里它是一个陌生频道。可以猜，但猜测不当成事实。`
                        : "",
                    ...(z
                        ? {
                              now: na(l),
                              done: ia(
                                  l.id,
                                  v,
                                  (Y = b.noticeLog) == null ? void 0 : Y[l.id],
                                  { meName: M },
                              ),
                          }
                        : null),
                    ...(_ && l.id === _.id ? { isOwner: !0 } : null),
                    ...(H[l.id] ? { notified: H[l.id] } : null),
                };
            }),
            focus: h,
            meName: M,
        }),
        $ = la(v, { meName: M }),
        U = await _e.youtube(
            at(n, "youtube"),
            [
                { role: "system", content: k },
                {
                    role: "user",
                    content: `${a === "video" ? `这期的简介：${b.description || "（无）"}` : `帖子正文：${b.text || "（无）"}`}

评论区（带 id）：
${$ || "（还没有评论）"}`,
                },
            ],
            { fallback: n.api.chat, signal: x },
        ),
        P = Math.max(1, Number(a === "video" ? b.views : 300) || 500),
        R = ra(Me(U.content), {
            allowedCharIds: F.map((l) => l.id),
            minLikes: 0,
            maxLikes: c
                ? Math.max(2, Math.round(P * 0.14))
                : Number.MAX_SAFE_INTEGER,
        });
    if (!R) throw new Error("反响格式不合格，已丢弃；不会为修格式二次调用");
    c &&
        (a === "video"
            ? w(t, b.id, (l) => ({
                  likes: Math.max(Number(l.likes) || 0, R.likes),
              }))
            : Ks(r, t, b.id, (l) => ({
                  likes: Math.max(Number(l.likes) || 0, R.likes),
              })));
    const S = {},
        g = new Set(
            [
                (fe = (X = n.youtube) == null ? void 0 : X.me) == null
                    ? void 0
                    : fe.handle,
                ...Object.values(
                    ((q = n.youtube) == null ? void 0 : q.channels) || {},
                ).map((l) => (l == null ? void 0 : l.handle)),
                ...Object.values(
                    ((te = n.youtube) == null ? void 0 : te.alts) || {},
                )
                    .flat()
                    .map((l) => (l == null ? void 0 : l.handle)),
            ]
                .filter(Boolean)
                .map((l) => String(l).toLowerCase()),
        ),
        B = (l) => {
            var we;
            const V = [...Ps(n, "youtube", l.charId), ...(S[l.charId] || [])];
            if ((we = l.as) != null && we.startsWith("alt:"))
                return V.find((W) => `alt:${W.id}` === l.as) || null;
            if (l.as !== "new" || !l.newAlt || V.length >= 2) return null;
            let Y = l.newAlt.handle,
                xe = 2;
            for (; g.has(Y);) Y = `${l.newAlt.handle.slice(0, 26)}${xe++}`;
            g.add(Y);
            const be = {
                ...nt("youtube", {
                    handle: Y,
                    nickname: l.newAlt.nickname,
                    bio: l.newAlt.bio,
                }),
                subscribers: 5 + Math.floor(Math.random() * 120),
                fromGen: !0,
                linked: !1,
                fromReact: !0,
            };
            return (
                y("youtube", l.charId, be),
                (S[l.charId] = [...(S[l.charId] || []), be]),
                be
            );
        },
        D = new Map(v.map((l) => [l.id, l])),
        ee = [
            ...R.charComments.map((l) => {
                const V = B(l),
                    Y = D.get(Bs(l, m));
                return {
                    name: V ? V.nickname || V.handle : T(n, l.charId),
                    text: l.text,
                    ...(l.tr ? { tr: l.tr } : null),
                    author: "char",
                    charId: l.charId,
                    avatar: V ? V.avatar || null : Z(n, l.charId),
                    likes: Math.floor(Math.random() * 40),
                    ...(V ? { acct: `alt:${V.id}` } : null),
                    ...(Y
                        ? {
                              replyToId: Y.id,
                              replyToName: Y.author === "me" ? M : Y.name,
                          }
                        : null),
                };
            }),
            ...R.comments.map((l) => {
                const V = l.replyTo
                    ? D.get(l.replyTo) ||
                      [...v]
                          .reverse()
                          .find(
                              (Y) =>
                                  Y.name === l.replyTo ||
                                  (Y.author === "me" && l.replyTo === M),
                          )
                    : null;
                return {
                    name: l.name,
                    text: l.text,
                    ...(l.tr ? { tr: l.tr } : null),
                    author: "ai",
                    likes: l.likes,
                    ...(V
                        ? {
                              replyToId: V.id,
                              replyToName: V.author === "me" ? M : V.name,
                          }
                        : null),
                };
            }),
        ];
    if (
        (ee.length &&
            (a === "video"
                ? f(t, b.id, ee)
                : Ks(r, t, b.id, (l) => ({
                      comments: [
                          ...(l.comments || []),
                          ...ee.map((V) => ({
                              id: pe("ypc_"),
                              createdAt: Date.now(),
                              likes: 0,
                              ...V,
                          })),
                      ],
                  }))),
        u
            ? R.charComments.forEach((l) =>
                  Fs({
                      app: "youtube",
                      charId: l.charId,
                      text: "评论了你的" + (a === "video" ? "视频" : "帖子"),
                      postId: b.id,
                  }),
              )
            : h &&
              R.charComments
                  .filter((l) => Bs(l, m) === h.id)
                  .forEach((l) =>
                      Fs({
                          app: "youtube",
                          charId: l.charId,
                          text: "回复了你的评论",
                          postId: b.id,
                      }),
                  ),
        z)
    ) {
        const l = ca(R.charActs, {
                allowedCharIds: F.map((Y) => Y.id),
                commentIds: m,
            }),
            V =
                a === "video"
                    ? `Tube · 她发的视频《${String(b.title || "").slice(0, 40)}》`
                    : `Tube · 她在频道里发的帖子：${String(b.text || "").slice(0, 60) || "（附了一期视频）"}`;
        (ps(
            r,
            Object.values(l).flatMap((Y) =>
                oa(
                    Y,
                    {
                        platform: A,
                        ownerId: t,
                        postId: b.id,
                        label: V,
                        comments: v,
                    },
                    { uid: () => pe("sp_") },
                ),
            ),
        ),
            ps(
                r,
                F.filter((Y) => !l[Y.id]).map((Y) => ({
                    id: pe("sp_"),
                    kind: "seen",
                    platform: A,
                    ownerId: t,
                    postId: b.id,
                    charId: Y.id,
                    due: Date.now(),
                })),
            ));
    }
    return ee.length;
}
function Ks(s, a, t, i) {
    s((x) => {
        var j;
        const u = x.youtube || {},
            c = (h) => ({
                ...h,
                posts: ((h == null ? void 0 : h.posts) || []).map((p) =>
                    p.id === t ? { ...p, ...i(p) } : p,
                ),
            });
        return a === "me"
            ? { youtube: { ...u, me: c(u.me) } }
            : {
                  youtube: {
                      ...u,
                      channels: {
                          ...u.channels,
                          [a]: c((j = u.channels) == null ? void 0 : j[a]),
                      },
                  },
              };
    });
}
const nn = (s, a, t, i) => jt(s, "video", a, t, i),
    ln = (s, a, t, i) => jt(s, "post", a, t, i);
function Oe(s = "tube") {
    const a = Q(),
        {
            state: t,
            tubeSetChannel: i,
            tubeAppendVideo: x,
            tubeAppendComments: u,
            tubeUpdateVideo: c,
            socialPatchAlt: j,
            socialAddAlt: h,
        } = a,
        p = d.useRef(a);
    p.current = a;
    const n = Ce(),
        r = da(s),
        w = _e.usableLane(t.api.youtube, t.api.chat),
        f = !!(w != null && w.baseUrl),
        y = d.useCallback((v, m) => ss(t, c, v, m), [t, c]),
        b = d.useCallback(
            (v, m) =>
                _e.youtube(at(t, "youtube"), v, {
                    fallback: t.api.chat,
                    signal: m,
                }),
            [t.api],
        ),
        A = d.useCallback(
            (v, m) =>
                v != null && v.aborted
                    ? (n("已停止生成"), !1)
                    : v != null && v.skipped
                      ? (n("上一次生成仍在进行"), !1)
                      : v != null && v.error
                        ? (n(v.error.message, "error"), !1)
                        : (m && n(m), !0),
            [n],
        ),
        o = d.useCallback(
            async (v, m, O = null) => {
                var R, S, g;
                const k = t.characters.find((B) => B.id === v);
                if (!k) return null;
                const $ = Ie(t, k, { ref: O }),
                    U = await b(ua($), m),
                    P = ha(Me(U.content), {
                        forbiddenHandles: [
                            k.wechatId,
                            (g =
                                (S =
                                    (R = t.insta) == null ? void 0 : R.chars) ==
                                null
                                    ? void 0
                                    : S[v]) == null
                                ? void 0
                                : g.username,
                        ],
                    });
                if (!P)
                    throw new Error(
                        "频道资料格式不合格，已丢弃；不会为修格式二次调用",
                    );
                return (
                    O
                        ? j("youtube", Ve(t, "youtube", O), je(O), {
                              nickname: P.nickname,
                              handle: P.handle,
                              about: P.about,
                              aboutTr: P.aboutTr || "",
                              subscribers: P.subscribers,
                              ...(P.direction
                                  ? { direction: P.direction }
                                  : {}),
                          })
                        : i(v, { aboutTr: "", ...P }),
                    P
                );
            },
            [t, b, i, j],
        ),
        z = d.useCallback(
            async (v, { silent: m = !1, ref: O = null } = {}) => {
                if (!f) {
                    m || n("先在 API 设置里配好聊天或 Tube 通道", "error");
                    return;
                }
                const k = await r.run(($) => o(v, $, O));
                if (m) {
                    k != null &&
                        k.error &&
                        console.warn("[tube] 自动补频道资料失败", k.error);
                    return;
                }
                A(k, "频道资料已更新");
            },
            [f, n, r, o, A],
        ),
        F = d.useCallback(
            async (
                v,
                { kind: m = "video", hint: O = "", ref: k = null } = {},
            ) => {
                const $ = t.characters.find((R) => R.id === v);
                if (!$) return null;
                if (!f)
                    return (
                        n("先在 API 设置里配好聊天或 Tube 通道", "error"),
                        null
                    );
                const U = k || v,
                    P = await r.run(async (R) => {
                        const S = de(t, U);
                        if (!k && S.subscribers == null)
                            try {
                                await o(v, R);
                            } catch (X) {
                                if (
                                    (X == null ? void 0 : X.name) ===
                                    "AbortError"
                                )
                                    throw X;
                            }
                        const g = Ie(t, $, { ref: k }),
                            B = await b(ma(g, { kind: m, hint: O }), R),
                            D = xa(Me(B.content), { kind: m });
                        if (!D)
                            throw new Error(
                                "内容格式不合格，已丢弃；不会为修格式二次调用",
                            );
                        const ee = pe("v_"),
                            ce = {
                                id: ee,
                                kind: m,
                                title: D.title,
                                titleTr: D.titleTr,
                                cover: D.cover,
                                duration: D.duration,
                                description: D.description,
                                descriptionTr: D.descriptionTr,
                                chapters: D.chapters,
                                scenes: D.scenes,
                                views: D.views,
                                likes: Math.max(
                                    0,
                                    Math.round(
                                        D.views * (0.02 + Math.random() * 0.06),
                                    ),
                                ),
                                comments: D.comments.map((X) => ({
                                    id: pe("yc_"),
                                    name: X.name,
                                    text: X.text,
                                    ...(X.tr ? { tr: X.tr } : null),
                                    likes: X.likes,
                                    author: "ai",
                                    createdAt:
                                        Date.now() -
                                        Math.floor(Math.random() * 6 * 36e5),
                                })),
                            };
                        return (x(U, ce), y(U, ce), ee);
                    });
                return A(P, m === "short" ? "短视频已发布" : "视频已发布")
                    ? P.value
                    : null;
            },
            [t, b, f, n, r, o, x, y, A],
        ),
        _ = d.useCallback(
            async (v, m, O = {}) => {
                if (!f) {
                    n("先在 API 设置里配好聊天或 Tube 通道", "error");
                    return;
                }
                const k = await r.run(($) =>
                    nn(p.current, v, m.id, {
                        signal: $,
                        hint: m,
                        focus: O.focus || null,
                        notify: O.notify || null,
                    }),
                );
                A(k) &&
                    typeof k.value == "number" &&
                    n(`新增 ${k.value} 条反响`);
            },
            [f, n, r, A],
        ),
        H = d.useCallback(
            async (v, m, O = null) => {
                if (!f) {
                    n("先在 API 设置里配好聊天或 Tube 通道", "error");
                    return;
                }
                const k = await r.run(($) =>
                    ln(p.current, v, m, { signal: $, hint: O }),
                );
                A(k) &&
                    typeof k.value == "number" &&
                    n(k.value ? `新增 ${k.value} 条评论` : "这一轮没有新评论");
            },
            [f, n, r, A],
        ),
        E = d.useCallback(
            async ({ count: v = 4 } = {}) => {
                if (!f) {
                    n("先在 API 设置里配好聊天或 Tube 通道", "error");
                    return;
                }
                const m = t.characters.slice(0, 6);
                if (!m.length) {
                    n("还没有角色", "error");
                    return;
                }
                const O = await r.run(async (k) => {
                    for (const R of m
                        .filter((S) => de(t, S.id).subscribers == null)
                        .slice(0, 2))
                        try {
                            await o(R.id, k);
                        } catch (S) {
                            if ((S == null ? void 0 : S.name) === "AbortError")
                                throw S;
                        }
                    const $ = m.map((R) => Ie(t, R)),
                        U = await b(pa($, { count: v }), k),
                        P = ba(Me(U.content), {
                            allowedCharIds: m.map((R) => R.id),
                        });
                    if (!P)
                        throw new Error(
                            "这一批格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    for (const R of P) {
                        const S = {
                            id: pe("v_"),
                            kind: "short",
                            title: R.title,
                            titleTr: R.titleTr,
                            cover: R.cover,
                            duration: R.duration,
                            description: R.description,
                            descriptionTr: R.descriptionTr,
                            chapters: [],
                            scenes: R.scenes,
                            views: R.views,
                            likes: Math.max(
                                0,
                                Math.round(
                                    R.views * (0.02 + Math.random() * 0.06),
                                ),
                            ),
                            comments: R.comments.map((g) => ({
                                id: pe("yc_"),
                                name: g.name,
                                text: g.text,
                                ...(g.tr ? { tr: g.tr } : null),
                                likes: g.likes,
                                author: "ai",
                                createdAt:
                                    Date.now() -
                                    Math.floor(Math.random() * 3 * 36e5),
                            })),
                        };
                        (x(R.charId, S), y(R.charId, S));
                    }
                    return P.length;
                });
                A(O) &&
                    typeof O.value == "number" &&
                    n(`刷到 ${O.value} 条新短视频`);
            },
            [t, b, f, n, r, o, x, y, A],
        ),
        M = d.useCallback(
            async (v, { count: m = 3, quota: O = null } = {}) => {
                if (!f) {
                    n("先在 API 设置里配好聊天或 Tube 通道", "error");
                    return;
                }
                const k = v
                    .map((U) => t.characters.find((P) => P.id === U))
                    .filter(Boolean);
                if (!k.length) {
                    n("还没有角色", "error");
                    return;
                }
                const $ = await r.run(async (U) => {
                    for (const B of k
                        .filter((D) => de(t, D.id).subscribers == null)
                        .slice(0, 2))
                        try {
                            await o(B.id, U);
                        } catch (D) {
                            if ((D == null ? void 0 : D.name) === "AbortError")
                                throw D;
                        }
                    const P = k.map((B) => ({ ...Ie(t, B), id: B.id })),
                        R = await b(ja(P, { count: m, quota: O }), U),
                        S = Date.now(),
                        g = ya(Me(R.content), {
                            allowedCharIds: k.map((B) => B.id),
                            now: S,
                        });
                    if (!g.length)
                        throw new Error(
                            "这一批格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    for (const B of g) {
                        const D = {
                            id: pe("v_"),
                            kind: B.kind,
                            createdAt: B.createdAt,
                            title: B.title,
                            titleTr: B.titleTr,
                            cover: B.cover,
                            duration: B.duration,
                            description: B.description,
                            descriptionTr: B.descriptionTr,
                            chapters: B.chapters,
                            scenes: B.scenes,
                            views: B.views,
                            likes: Math.max(
                                0,
                                Math.round(
                                    B.views * (0.02 + Math.random() * 0.06),
                                ),
                            ),
                            comments: B.comments.map((ee) => ({
                                id: pe("yc_"),
                                name: ee.name,
                                text: ee.text,
                                ...(ee.tr ? { tr: ee.tr } : null),
                                likes: ee.likes,
                                author: "ai",
                                createdAt:
                                    B.createdAt +
                                    Math.floor(Math.random() * 6 * 36e5),
                            })),
                        };
                        (x(B.charId, D), y(B.charId, D));
                    }
                    return g.length;
                });
                A($) && typeof $.value == "number" && n(`新发了 ${$.value} 条`);
            },
            [t, b, f, n, r, o, x, y, A],
        );
    return {
        busy: r.busy,
        stop: r.stop,
        run: r.run,
        settle: A,
        genShortsFeed: E,
        genBatch: M,
        laneReady: f,
        lane: w,
        call: b,
        genChannel: z,
        genChannelWith: o,
        genVideo: F,
        genReaction: _,
        genPostReaction: H,
    };
}
const yt = d.createContext({ v: "me", readOnly: !1 }),
    ft = d.createContext(null),
    ge = () => d.useContext(yt);
function Yn({
    onBack: s,
    viewerId: a = "me",
    readOnly: t = !1,
    phoneFeed: i = null,
    ghostDm: x = null,
}) {
    var W;
    const { state: u } = Q(),
        c = a || "me",
        j = d.useMemo(() => ({ v: c, readOnly: t, phoneFeed: i }), [c, t, i]),
        [h, p] = d.useState("home"),
        [n, r] = d.useState([]),
        [w, f] = d.useState(!1),
        [y, b] = d.useState(null),
        A = d.useCallback(
            (L, C = null) => b({ card: L, defaultCharId: C }),
            [],
        ),
        o = n[n.length - 1] || null,
        z = d.useCallback((L) => r((C) => [...C, L]), []),
        F = d.useRef(!1),
        [_, H] = d.useState(!1),
        E = d.useCallback((L) => {
            ((F.current = L), H(L));
        }, []),
        M = d.useRef(n);
    M.current = n;
    const v = d.useCallback(() => {
            if (F.current && M.current.length <= 1) {
                (E(!1), s == null || s());
                return;
            }
            r((L) => L.slice(0, -1));
        }, [s, E]),
        m = d.useCallback(
            (L) => {
                (E(!1), p(L), r([]));
            },
            [E],
        );
    At(n.length > 0, v);
    const O = d.useCallback((L) => z({ name: "channel", ownerId: L }), [z]),
        k = d.useCallback(
            (L, C) => z({ name: "watch", ownerId: L, videoId: C }),
            [z],
        );
    d.useEffect(() => {
        if ((a || "me") !== "me") return;
        const L = (I) => {
            var ae;
            if (!I) return;
            const J = de(u, I.ownerId).videos,
                oe =
                    I.postId && J.some((Ae) => Ae.id === I.postId)
                        ? I.postId
                        : (ae = J[0]) == null
                          ? void 0
                          : ae.id;
            oe &&
                (E(!!I.solo),
                r([{ name: "watch", ownerId: I.ownerId, videoId: oe }]));
        };
        L(Os("youtube"));
        const C = (I) => {
            var J;
            ((J = I.detail) == null ? void 0 : J.app) === "youtube" &&
                L(Os("youtube"));
        };
        return (
            window.addEventListener("litot:focus-post", C),
            () => window.removeEventListener("litot:focus-post", C)
        );
    }, []);
    const $ = d.useCallback((L) => z({ name: "live", charId: L }), [z]),
        U = d.useCallback((L) => z({ name: "dm", charId: L }), [z]);
    d.useEffect(() => {
        if (x) {
            if ((E(!1), String(x).startsWith("s:"))) {
                const L = String(x).slice(2);
                r((C) => {
                    const I = C[C.length - 1];
                    return (I == null ? void 0 : I.name) === "stranger" &&
                        I.convId === L
                        ? C
                        : [{ name: "stranger", accountRef: "me", convId: L }];
                });
                return;
            }
            r((L) => {
                const C = L[L.length - 1];
                return (C == null ? void 0 : C.name) === "dm" && C.charId === x
                    ? L
                    : [{ name: "dm", charId: x }];
            });
        }
    }, [x]);
    const P = d.useCallback(
            (L, C) => z({ name: "stranger", accountRef: L, convId: C }),
            [z],
        ),
        R = d.useCallback(
            (L, C, I) =>
                z({ name: "accounts", ownerId: L, onPick: C, current: I }),
            [z],
        ),
        S = d.useCallback(
            (L, C) => z({ name: "newalt", ownerId: L, onPick: C }),
            [z],
        ),
        g = u.youtube.live,
        B = d.useCallback(
            (L, C) => z({ name: "newpost", ownerId: L, videoId: C }),
            [z],
        ),
        [D, ee] = d.useState(null),
        ce = d.useCallback((L, C) => ee({ ref: L, owner: C }), []),
        [X, fe] = d.useState(null),
        q =
            X &&
            X.owner === c &&
            (!je(X.ref) || ((W = Re(u, "youtube", X.ref)) != null && W.id))
                ? X.ref
                : c,
        te = d.useMemo(
            () => ({
                push: z,
                pop: v,
                rootTab: m,
                openChannel: O,
                openWatch: k,
                openLive: $,
                openDm: U,
                openStranger: P,
                openAccounts: R,
                openNewAlt: S,
                onBack: s,
                share: A,
                sharePost: B,
                suspect: ce,
                tubeMe: X,
                setTubeMe: fe,
                curRef: q,
            }),
            [z, v, m, O, k, $, U, P, s, A, B, ce, X, q],
        ),
        [l, V] = d.useState(null),
        [Y, xe] = d.useState(!1),
        be = d.useMemo(() => ({ el: l, setDocked: xe }), [l]),
        we =
            h === "home"
                ? e.jsx(on, {})
                : h === "shorts"
                  ? e.jsx(kt, {})
                  : h === "subs"
                    ? e.jsx(pn, {})
                    : e.jsx(fn, {});
    return e.jsx(yt.Provider, {
        value: j,
        children: e.jsx(ht.Provider, {
            value: te,
            children: e.jsx(ft.Provider, {
                value: be,
                children: e.jsxs("div", {
                    className: "yt-shell",
                    children: [
                        e.jsxs("div", {
                            className: "yt-body",
                            children: [
                                o
                                    ? o.name === "channel"
                                        ? e.jsx(
                                              Cn,
                                              { ownerId: o.ownerId },
                                              o.ownerId,
                                          )
                                        : o.name === "watch"
                                          ? e.jsx(
                                                Mn,
                                                {
                                                    ownerId: o.ownerId,
                                                    videoId: o.videoId,
                                                    list: o.list,
                                                },
                                                o.videoId,
                                            )
                                          : o.name === "dm"
                                            ? e.jsx(
                                                  La,
                                                  {
                                                      charId: o.charId,
                                                      platform: "tube",
                                                      onClose: v,
                                                      avatarOf: (L) => Z(u, L),
                                                      nameOf: (L) => T(u, L),
                                                      handleOf: (L) => ye(u, L),
                                                      onProfile: (L) => O(L),
                                                      mirror: t,
                                                      mirrorName: T(u, "me"),
                                                      mirrorAvatar: Z(u, "me"),
                                                  },
                                                  o.charId,
                                              )
                                            : o.name === "stranger"
                                              ? e.jsx(
                                                    vn,
                                                    {
                                                        accountRef:
                                                            o.accountRef,
                                                        convId: o.convId,
                                                        onClose: v,
                                                    },
                                                    o.convId,
                                                )
                                              : o.name === "live"
                                                ? e.jsx(
                                                      In,
                                                      {
                                                          charId: o.charId,
                                                          archiveId:
                                                              o.archiveId,
                                                      },
                                                      `${o.charId}_${o.archiveId || "now"}`,
                                                  )
                                                : o.name === "search"
                                                  ? e.jsx(gn, {})
                                                  : o.name === "history"
                                                    ? e.jsx(js, {
                                                          kind: "history",
                                                      })
                                                    : o.name === "later"
                                                      ? e.jsx(js, {
                                                            kind: "later",
                                                        })
                                                      : o.name === "lives"
                                                        ? e.jsx(js, {
                                                              kind: "lives",
                                                          })
                                                        : o.name === "accounts"
                                                          ? e.jsx(jn, {
                                                                ownerId:
                                                                    o.ownerId,
                                                                onPick: o.onPick,
                                                                current:
                                                                    o.current,
                                                            })
                                                          : o.name === "newalt"
                                                            ? e.jsx(yn, {
                                                                  ownerId:
                                                                      o.ownerId,
                                                                  onPick: o.onPick,
                                                              })
                                                            : o.name ===
                                                                "newpost"
                                                              ? e.jsx(Sn, {
                                                                    ownerId:
                                                                        o.ownerId,
                                                                    videoId:
                                                                        o.videoId,
                                                                })
                                                              : null
                                    : null,
                                (!o || h !== "shorts") &&
                                    e.jsx("div", {
                                        style: {
                                            display: o ? "none" : "contents",
                                        },
                                        children: we,
                                    }),
                            ],
                        }),
                        g &&
                            (o == null ? void 0 : o.name) !== "live" &&
                            e.jsxs("button", {
                                className: "yt-live-strip",
                                onClick: () => $(g.charId),
                                children: [
                                    e.jsx("span", { className: "yt-live-dot" }),
                                    e.jsx("b", { children: T(u, g.charId) }),
                                    e.jsxs("span", {
                                        className: "yt-live-strip-title",
                                        children: ["正在直播 · ", g.title],
                                    }),
                                    e.jsxs("span", {
                                        className: "yt-live-strip-count",
                                        children: [he(g.viewers), " 人在看"],
                                    }),
                                ],
                            }),
                        e.jsx("div", { className: "yt-dock-slot", ref: V }),
                        _ &&
                            !Y &&
                            e.jsx("div", {
                                "aria-hidden": !0,
                                style: {
                                    flexShrink: 0,
                                    height: "var(--sab, 0px)",
                                },
                            }),
                        e.jsxs("nav", {
                            className: "yt-tabbar",
                            style:
                                Y ||
                                _ ||
                                (o == null ? void 0 : o.name) === "newpost"
                                    ? { display: "none" }
                                    : void 0,
                            children: [
                                e.jsx(es, {
                                    icon: e.jsx(Pa, {
                                        size: 22,
                                        strokeWidth:
                                            h === "home" && !o ? 2.3 : 1.7,
                                    }),
                                    label: "首页",
                                    on: h === "home" && !o,
                                    onClick: () => m("home"),
                                }),
                                e.jsx(es, {
                                    icon: e.jsx(Ge, {
                                        active: h === "shorts" && !o,
                                    }),
                                    label: "Shorts",
                                    on: h === "shorts" && !o,
                                    onClick: () => m("shorts"),
                                }),
                                !t &&
                                    e.jsx("button", {
                                        className: "yt-tab yt-tab-plus",
                                        onClick: () => f(!0),
                                        "aria-label": "创建",
                                        children: e.jsx(Xe, {
                                            size: 24,
                                            strokeWidth: 2,
                                        }),
                                    }),
                                e.jsx(es, {
                                    icon: e.jsx(Ba, {
                                        size: 22,
                                        strokeWidth:
                                            h === "subs" && !o ? 2.3 : 1.7,
                                    }),
                                    label: "订阅",
                                    on: h === "subs" && !o,
                                    onClick: () => m("subs"),
                                }),
                                e.jsx(es, {
                                    icon: e.jsx(ie, {
                                        src: Z(u, q),
                                        name: T(u, q),
                                        size: 23,
                                    }),
                                    label: "我的",
                                    on: h === "you" && !o,
                                    onClick: () => m("you"),
                                }),
                            ],
                        }),
                        e.jsx(En, { open: w, onClose: () => f(!1) }),
                        e.jsx($a, {
                            platform: "youtube",
                            target: D,
                            onClose: () => ee(null),
                            onOpen: (L) => {
                                (ee(null), O(L));
                            },
                        }),
                        !t &&
                            e.jsx(zt, {
                                open: !!y,
                                onClose: () => b(null),
                                card: y == null ? void 0 : y.card,
                                defaultCharId:
                                    y == null ? void 0 : y.defaultCharId,
                            }),
                    ],
                }),
            }),
        }),
    });
}
function es({ icon: s, label: a, on: t, onClick: i }) {
    return e.jsxs("button", {
        className: `yt-tab ${t ? "on" : ""}`,
        onClick: i,
        children: [s, e.jsx("span", { children: a })],
    });
}
function is(s, a) {
    return !a || a === "me"
        ? null
        : String(a).startsWith("alt:")
          ? Ve(s, "youtube", a) || null
          : a;
}
function Ge({ active: s }) {
    return e.jsxs("svg", {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: s ? 2.3 : 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            e.jsx("rect", {
                x: "7",
                y: "2.5",
                width: "10",
                height: "19",
                rx: "5",
            }),
            e.jsx("path", {
                d: "M10.6 9.2 L14.8 12 L10.6 14.8 Z",
                fill: "currentColor",
                stroke: "none",
            }),
        ],
    });
}
function $e({ title: s, onBack: a, right: t, sticky: i = !0 }) {
    ge();
    const x = ue();
    return e.jsxs("header", {
        className: `yt-topbar ${i ? "sticky" : ""}`,
        children: [
            a !== !1 &&
                e.jsx("button", {
                    className: "yt-icon-btn",
                    onClick: a || x.pop,
                    "aria-label": "返回",
                    children: e.jsx(Ze, { size: 24 }),
                }),
            typeof s == "string"
                ? e.jsx("div", { className: "yt-topbar-title", children: s })
                : s,
            e.jsx("div", { className: "yt-topbar-right", children: t }),
        ],
    });
}
function vt() {
    const s = ue(),
        { state: a } = Q(),
        t = ge();
    return e.jsxs("header", {
        className: "yt-topbar sticky",
        children: [
            e.jsxs("div", {
                className: "yt-brand",
                children: [
                    e.jsx("span", {
                        className: "yt-brand-mark",
                        children: e.jsx(ws, {
                            size: 11,
                            fill: "#fff",
                            strokeWidth: 0,
                        }),
                    }),
                    e.jsx("span", {
                        className: "yt-brand-word",
                        children: "Litot Tube",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "yt-topbar-right",
                children: [
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        "aria-label": "投屏",
                        onClick: () => s.push({ name: "lives" }),
                        children: e.jsx(dt, { size: 21 }),
                    }),
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        "aria-label": "搜索",
                        onClick: () => s.push({ name: "search" }),
                        children: e.jsx(cs, { size: 21 }),
                    }),
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        "aria-label": "退出",
                        onClick: s.onBack,
                        children: e.jsx(ke, { size: 21 }),
                    }),
                    e.jsx("button", {
                        className: "btn-plain",
                        onClick: () => s.rootTab("you"),
                        "aria-label": "我的频道",
                        children: e.jsx(ie, {
                            src: Z(a, t.v),
                            name: T(a, t.v),
                            size: 28,
                        }),
                    }),
                ],
            }),
        ],
    });
}
const rn = [
        { id: "all", label: "全部" },
        { id: "live", label: "直播中" },
        { id: "subs", label: "已订阅" },
        { id: "short", label: "短视频" },
        { id: "new", label: "最新上传" },
        { id: "watched", label: "看过的" },
    ],
    cn = [
        { id: "all", label: "全部" },
        { id: "subs", label: "他订阅的" },
        { id: "half", label: "看了一半" },
        { id: "short", label: "短视频" },
        { id: "liked", label: "点过赞" },
    ];
function gt({ initialChip: s = "all" } = {}) {
    const { state: a } = Q(),
        t = ue(),
        { v: i, phoneFeed: x } = ge(),
        [u, c] = d.useState(s),
        [j, h] = d.useState(null),
        p = (a.characters || []).find((f) => f.id === i),
        n = d.useMemo(() => (p ? Qs(p).feeds.tube || [] : []), [p]),
        r = d.useMemo(() => {
            let y = [
                ...Ue(a).filter((b) => b.ownerId === i || b.ownerId === "me"),
                ...n.map((b) => ({ ...b, createdAt: b.at, gen: !0 })),
            ].sort((b, A) => (A.createdAt || 0) - (b.createdAt || 0));
            return (
                u === "subs" && (y = y.filter((b) => !b.gen || b.subscribed)),
                u === "half" &&
                    (y = y.filter(
                        (b) => b.gen && b.progress > 0 && b.progress < 95,
                    )),
                u === "short" && (y = y.filter((b) => b.kind === "short")),
                u === "liked" && (y = y.filter((b) => b.gen && b.liked)),
                y
            );
        }, [a, n, u, i]),
        w = p ? T(a, i) : "他";
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(vt, {}),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    e.jsxs("div", {
                        className: "yt-chips",
                        children: [
                            cn.map((f) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `yt-chip ${u === f.id ? "on" : ""}`,
                                        onClick: () => c(f.id),
                                        children: f.label,
                                    },
                                    f.id,
                                ),
                            ),
                            x &&
                                e.jsx("button", {
                                    className: `yt-chip ${x.busy ? "is-busy" : ""}`,
                                    onClick: x.busy ? void 0 : x.onGen,
                                    disabled: x.busy,
                                    children: x.busy
                                        ? "生成中…"
                                        : "刷新他的首页",
                                }),
                        ],
                    }),
                    !n.length &&
                        e.jsx("div", {
                            className: "yt-gen-hint",
                            children:
                                x != null && x.busy
                                    ? "正在生成他首页刷到的视频…"
                                    : "这里现在只有你们俩的频道。点「刷新他的首页」，看看他平时在看什么。",
                        }),
                    r.length === 0
                        ? e.jsx(ve, { title: "这一栏是空的" })
                        : r.map((f) =>
                              f.gen
                                  ? e.jsx(
                                        Nt,
                                        {
                                            video: f,
                                            hisName: w,
                                            hisAvatar: Z(a, i),
                                            open: j === f.id,
                                            onToggle: () =>
                                                h(j === f.id ? null : f.id),
                                        },
                                        f.id,
                                    )
                                  : e.jsx(
                                        De,
                                        {
                                            video: f,
                                            onOpen: () =>
                                                t.openWatch(f.ownerId, f.id),
                                        },
                                        f.id,
                                    ),
                          ),
                ],
            }),
        ],
    });
}
function Nt({ video: s, hisName: a, hisAvatar: t, open: i, onToggle: x }) {
    const u = s.comments || [];
    return e.jsxs("article", {
        className: "yt-card yt-his",
        children: [
            e.jsx("button", {
                className: "btn-plain",
                onClick: x,
                style: { display: "block", width: "100%" },
                children: e.jsxs(Fe, {
                    video: { id: s.id, cover: s.title },
                    className: "yt-thumb-wide",
                    children: [
                        e.jsx("span", {
                            className: "yt-dur",
                            children:
                                s.kind === "short" ? "Shorts" : ze(s.duration),
                        }),
                        s.progress > 0 &&
                            e.jsx("span", {
                                className: "yt-seen",
                                style: { width: `${s.progress}%` },
                            }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "yt-card-foot",
                children: [
                    e.jsx(ie, { name: s.channel, size: 36 }),
                    e.jsxs("button", {
                        className: "yt-card-copy btn-plain",
                        onClick: x,
                        children: [
                            e.jsx("div", {
                                className: "yt-card-title",
                                children: s.title,
                            }),
                            e.jsxs("div", {
                                className: "yt-card-meta",
                                children: [
                                    s.channel,
                                    " · ",
                                    he(s.views),
                                    " 次观看 · ",
                                    Se(s.createdAt),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "yt-his-tags",
                                children: [
                                    s.subscribed &&
                                        e.jsx("span", { children: "已订阅" }),
                                    s.liked &&
                                        e.jsx("span", { children: "赞过" }),
                                    s.progress >= 95
                                        ? e.jsx("span", { children: "看完了" })
                                        : s.progress > 0
                                          ? e.jsxs("span", {
                                                children: [
                                                    "看到 ",
                                                    s.progress,
                                                    "%",
                                                ],
                                            })
                                          : null,
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            i &&
                e.jsxs("div", {
                    className: "yt-his-more",
                    children: [
                        s.desc ? e.jsx("p", { children: s.desc }) : null,
                        e.jsx(Le, {
                            className: "yt-trans",
                            text: [s.title, s.desc].filter(Boolean).join(`
`),
                            known: s.tr,
                            labels: ["翻译成中文", "隐藏翻译"],
                        }),
                        u.map((c) =>
                            e.jsxs(
                                "div",
                                {
                                    className: `yt-his-c ${c.byHim ? "him" : ""}`,
                                    children: [
                                        e.jsx(ie, {
                                            src: c.byHim ? t : void 0,
                                            name: c.byHim ? a : c.name,
                                            size: 24,
                                        }),
                                        e.jsxs("span", {
                                            children: [
                                                e.jsx("b", {
                                                    children: c.byHim
                                                        ? a
                                                        : c.name,
                                                }),
                                                c.text,
                                                e.jsx(Le, {
                                                    className: "yt-trans",
                                                    text: c.text,
                                                    known: c.tr,
                                                    labels: [
                                                        "翻译成中文",
                                                        "隐藏翻译",
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                c.id,
                            ),
                        ),
                        !s.desc &&
                            !u.length &&
                            e.jsx("p", { children: "没有简介，也没人留言。" }),
                    ],
                }),
        ],
    });
}
function on() {
    const s = ge();
    return s.readOnly && s.v !== "me" ? e.jsx(gt, {}) : e.jsx(dn, {});
}
function dn() {
    const { state: s } = Q(),
        a = ue(),
        t = Oe(),
        [i, x] = d.useState("all"),
        [u, c] = d.useState(!1),
        j = (n = {}) => {
            const { count: r = 5 } = n,
                w = fa(n, s.characters);
            if (w) {
                t.genBatch(
                    w.map((y) => y.char.id),
                    {
                        count: w.reduce((y, b) => y + b.count, 0),
                        quota: Object.fromEntries(
                            w.map((y) => [y.char.id, y.count]),
                        ),
                    },
                );
                return;
            }
            const f = s.characters
                .slice()
                .sort(() => Math.random() - 0.5)
                .slice(0, Math.min(6, Math.max(1, Math.ceil(r / 2))))
                .map((y) => y.id);
            t.genBatch(f, { count: r });
        },
        h = s.youtube.live,
        p = d.useMemo(() => {
            let n = Ue(s);
            if (
                (i === "subs" &&
                    (n = n.filter((r) =>
                        (s.youtube.subscriptions || []).includes(r.ownerId),
                    )),
                i === "short" && (n = n.filter((r) => r.kind === "short")),
                i === "new" && (n = n.slice(0, 12)),
                i === "watched")
            ) {
                const r = new Set(
                    (s.youtube.history || []).map((w) => w.videoId),
                );
                n = n.filter((w) => r.has(w.id));
            }
            return (i === "live" && (n = []), n);
        }, [s, i]);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(vt, {}),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    e.jsxs("div", {
                        className: "yt-chips",
                        children: [
                            rn.map((n) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `yt-chip ${i === n.id ? "on" : ""}`,
                                        onClick: () => x(n.id),
                                        children: n.label,
                                    },
                                    n.id,
                                ),
                            ),
                            e.jsx("button", {
                                className: `yt-chip ${t.busy ? "is-busy" : ""}`,
                                onClick: t.busy ? t.stop : () => c(!0),
                                children: t.busy
                                    ? "后台生成中 · 停止"
                                    : "刷新首页",
                            }),
                        ],
                    }),
                    e.jsx(Et, {
                        open: u,
                        onClose: () => c(!1),
                        app: "tube",
                        title: "刷新首页",
                        fields: [
                            {
                                key: "count",
                                label: "刷新条数",
                                hint: "包含长视频和短视频",
                                min: 1,
                                max: 8,
                                def: 5,
                                randomOnly: !0,
                            },
                        ],
                        people: s.characters.map((n) => ({
                            id: n.id,
                            name: T(s, n.id),
                            avatar: n.avatar,
                        })),
                        perMax: 3,
                        maxTotal: 8,
                        onStart: j,
                    }),
                    h &&
                        (i === "all" || i === "live") &&
                        e.jsx(hn, { live: h }),
                    p.length === 0
                        ? i === "live" && h
                            ? null
                            : e.jsx(ve, {
                                  title:
                                      i === "live"
                                          ? "现在没有人在直播"
                                          : "这里还没有内容",
                                  hint:
                                      i === "live"
                                          ? "到底栏中间的 + 里挑一个人开播"
                                          : "底栏中间的 + 可以让某个角色发一期",
                              })
                        : i === "short"
                          ? e.jsx("div", {
                                className: "sh-grid two",
                                children: p.map((n) =>
                                    e.jsx(
                                        Rs,
                                        {
                                            video: n,
                                            onOpen: () =>
                                                a.openWatch(n.ownerId, n.id),
                                        },
                                        n.id,
                                    ),
                                ),
                            })
                          : (() => {
                                const n = p.filter((y) => y.kind !== "short"),
                                    r = p.filter((y) => y.kind === "short"),
                                    w = r.length
                                        ? e.jsx(un, { videos: r }, "shelf")
                                        : null,
                                    f = n.map((y) =>
                                        e.jsx(
                                            De,
                                            {
                                                video: y,
                                                onOpen: () =>
                                                    a.openWatch(
                                                        y.ownerId,
                                                        y.id,
                                                    ),
                                            },
                                            y.id,
                                        ),
                                    );
                                return [...f.slice(0, 2), w, ...f.slice(2)];
                            })(),
                ],
            }),
        ],
    });
}
function Rs({ video: s, onOpen: a }) {
    return e.jsxs("button", {
        className: "btn-plain sh-tile",
        onClick: a,
        children: [
            e.jsx(Fe, {
                video: s,
                className: "sh-tile-img",
                showCover: !s.thumb,
            }),
            e.jsxs("span", {
                className: "sh-tile-copy",
                children: [
                    e.jsx("b", { children: s.title }),
                    e.jsxs("em", { children: [he(s.views || 0), " 次观看"] }),
                ],
            }),
        ],
    });
}
function un({ videos: s }) {
    const a = ue();
    return e.jsxs("section", {
        className: "sh-shelf",
        children: [
            e.jsxs("header", {
                className: "sh-shelf-h",
                children: [
                    e.jsx(Ge, { active: !0 }),
                    e.jsx("b", { children: "Shorts" }),
                    e.jsx("button", {
                        className: "btn-plain",
                        onClick: () => a.rootTab("shorts"),
                        children: "全部",
                    }),
                ],
            }),
            e.jsx("div", {
                className: "sh-shelf-row",
                children: s
                    .slice(0, 10)
                    .map((t) =>
                        e.jsx(
                            Rs,
                            {
                                video: t,
                                onOpen: () => a.openWatch(t.ownerId, t.id),
                            },
                            `${t.ownerId}:${t.id}`,
                        ),
                    ),
            }),
        ],
    });
}
function hn({ live: s }) {
    const { state: a } = Q(),
        t = ue();
    return e.jsxs("button", {
        className: "yt-live-card btn-plain",
        onClick: () => t.openLive(s.charId),
        children: [
            e.jsxs("div", {
                className: "yt-live-card-stage",
                children: [
                    e.jsxs("span", {
                        className: "yt-badge-live",
                        children: [
                            e.jsx("span", { className: "yt-live-dot" }),
                            "直播中",
                        ],
                    }),
                    e.jsx("div", {
                        className: "yt-live-card-title",
                        children: s.title,
                    }),
                    e.jsxs("div", {
                        className: "yt-live-card-meta",
                        children: [
                            he(s.viewers),
                            " 人正在观看 · 已播 ",
                            Math.max(
                                1,
                                Math.round((Date.now() - s.startedAt) / 6e4),
                            ),
                            " 分钟",
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "yt-card-foot",
                children: [
                    e.jsx(ie, {
                        src: Z(a, s.charId),
                        name: T(a, s.charId),
                        size: 36,
                    }),
                    e.jsxs("div", {
                        className: "yt-card-copy",
                        children: [
                            e.jsx("div", {
                                className: "yt-card-title",
                                children: s.title,
                            }),
                            e.jsxs("div", {
                                className: "yt-card-meta",
                                children: [T(a, s.charId), " · ", s.category],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function De({ video: s, onOpen: a, compact: t = !1 }) {
    const { state: i, tubeToggleWatchLater: x, tubeRemoveVideo: u } = Q(),
        c = Ce(),
        [j, h] = d.useState(!1),
        p = (i.youtube.history || []).find((w) => w.videoId === s.id),
        n = (i.youtube.watchLater || []).some((w) => w.videoId === s.id),
        r = j ? Zs(i.characters, s.id) : 0;
    return t
        ? e.jsxs("div", {
              className: "yt-row",
              children: [
                  e.jsx("button", {
                      className: "yt-row-thumb btn-plain",
                      onClick: a,
                      children: e.jsxs(Fe, {
                          video: s,
                          children: [
                              e.jsx("span", {
                                  className: "yt-dur",
                                  children: ze(s.duration),
                              }),
                              (p == null ? void 0 : p.progress) > 0 &&
                                  e.jsx("span", {
                                      className: "yt-seen",
                                      style: {
                                          width: `${Math.min(100, (p.progress / Math.max(1, s.duration)) * 100)}%`,
                                      },
                                  }),
                          ],
                      }),
                  }),
                  e.jsxs("button", {
                      className: "yt-row-copy btn-plain",
                      onClick: a,
                      children: [
                          e.jsx("div", {
                              className: "yt-row-title",
                              children: s.title,
                          }),
                          e.jsx("div", {
                              className: "yt-row-meta",
                              children: T(i, s.ownerId),
                          }),
                          e.jsxs("div", {
                              className: "yt-row-meta",
                              children: [
                                  he(s.views),
                                  " 次观看 · ",
                                  Se(s.createdAt),
                              ],
                          }),
                      ],
                  }),
                  e.jsx("button", {
                      className: "yt-icon-btn yt-row-more",
                      onClick: () => h(!0),
                      "aria-label": "更多",
                      children: e.jsx(We, { size: 18 }),
                  }),
                  e.jsx(vs, {
                      open: j,
                      onClose: () => h(!1),
                      video: s,
                      saved: n,
                      memRefs: r,
                      onSave: () => x(s.ownerId, s.id),
                      onRemove: (w) => {
                          (u(s.ownerId, s.id, { removeDerived: w }),
                              c(
                                  w
                                      ? `已删除视频与 ${r} 条关联记忆`
                                      : "已删除视频",
                              ));
                      },
                  }),
              ],
          })
        : e.jsxs("article", {
              className: "yt-card",
              children: [
                  e.jsx("button", {
                      className: "btn-plain",
                      onClick: a,
                      style: { display: "block", width: "100%" },
                      children: e.jsxs(Fe, {
                          video: s,
                          className: "yt-thumb-wide",
                          children: [
                              e.jsx("span", {
                                  className: "yt-dur",
                                  children: ze(s.duration),
                              }),
                              (p == null ? void 0 : p.progress) > 0 &&
                                  e.jsx("span", {
                                      className: "yt-seen",
                                      style: {
                                          width: `${Math.min(100, (p.progress / Math.max(1, s.duration)) * 100)}%`,
                                      },
                                  }),
                          ],
                      }),
                  }),
                  e.jsxs("div", {
                      className: "yt-card-foot",
                      children: [
                          e.jsx(ie, {
                              src: Z(i, s.ownerId),
                              name: T(i, s.ownerId),
                              size: 36,
                          }),
                          e.jsxs("button", {
                              className: "yt-card-copy btn-plain",
                              onClick: a,
                              children: [
                                  e.jsx("div", {
                                      className: "yt-card-title",
                                      children: s.title,
                                  }),
                                  e.jsxs("div", {
                                      className: "yt-card-meta",
                                      children: [
                                          T(i, s.ownerId),
                                          " · ",
                                          he(s.views),
                                          " 次观看 · ",
                                          Se(s.createdAt),
                                      ],
                                  }),
                              ],
                          }),
                          e.jsx("button", {
                              className: "yt-icon-btn",
                              onClick: () => h(!0),
                              "aria-label": "更多",
                              children: e.jsx(We, { size: 18 }),
                          }),
                      ],
                  }),
                  e.jsx(vs, {
                      open: j,
                      onClose: () => h(!1),
                      video: s,
                      saved: n,
                      memRefs: r,
                      onSave: () => x(s.ownerId, s.id),
                      onRemove: (w) => {
                          (u(s.ownerId, s.id, { removeDerived: w }),
                              c(
                                  w
                                      ? `已删除视频与 ${r} 条关联记忆`
                                      : "已删除视频",
                              ));
                      },
                  }),
              ],
          });
}
function vs({
    open: s,
    onClose: a,
    video: t,
    saved: i,
    memRefs: x,
    onSave: u,
    onRemove: c,
}) {
    const { state: j, tubeUpdateVideo: h } = Q(),
        p = ue(),
        [n, r] = d.useState(!1),
        w = Wt(j, "youtube", t.ownerId),
        f = w ? () => ss(j, h, t.ownerId, t, { force: !0 }) : void 0;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(Pt, {
                open: n,
                onClose: () => r(!1),
                label: "封面",
                src: t.thumb || null,
                desc: Bt(t),
                genKey: `tube:${t.id}`,
                onRegen: f,
                onDescChange: (y) => {
                    (h(t.ownerId, t.id, { thumbDesc: y }),
                        w &&
                            ss(
                                j,
                                h,
                                t.ownerId,
                                { ...t, thumbDesc: y },
                                { force: !0 },
                            ));
                },
            }),
            e.jsx(qe, {
                open: s,
                onClose: a,
                title: t.title,
                message: x > 0 ? `这期已经生成了 ${x} 条记忆` : void 0,
                actions: [
                    {
                        label: t.thumb
                            ? "封面 · 查看与重新生成"
                            : "封面 · 文字图与生成",
                        onClick: () => r(!0),
                    },
                    {
                        label: i ? "移出稍后观看" : "保存到稍后观看",
                        onClick: u,
                    },
                    {
                        label: "分享到聊天",
                        onClick: () =>
                            p.share(
                                pt(j, t.ownerId, t),
                                t.ownerId !== "me" ? t.ownerId : null,
                            ),
                    },
                    ...(x > 0
                        ? [
                              {
                                  label: `删除视频，保留 ${x} 条记忆`,
                                  destructive: !0,
                                  onClick: () => c(!1),
                              },
                          ]
                        : []),
                    {
                        label: x > 0 ? `删除视频和 ${x} 条记忆` : "删除视频",
                        destructive: !0,
                        onClick: () => c(!0),
                    },
                ],
            }),
        ],
    });
}
function ve({ title: s, hint: a }) {
    return e.jsxs("div", {
        className: "yt-empty",
        children: [
            e.jsx("div", { className: "yt-empty-title", children: s }),
            a && e.jsx("div", { className: "yt-empty-hint", children: a }),
        ],
    });
}
function kt({ startId: s = null, onExit: a = null, channel: t = null }) {
    var E;
    const { state: i } = Q(),
        x = ue(),
        u = Oe(),
        c = ge(),
        j = !!s,
        [h, p] = d.useState("foryou"),
        n =
            c != null && c.readOnly && (c == null ? void 0 : c.v) !== "me"
                ? []
                : i.youtube.subscriptions || [],
        r = d.useMemo(() => {
            if (t) {
                const v = (de(i, t.ownerId).videos || [])
                    .filter((m) => m.kind === "short")
                    .map((m) => ({ ...m, ownerId: t.ownerId }));
                return t.list
                    .map((m) => v.find((O) => O.id === m))
                    .filter(Boolean);
            }
            const M = Ue(i).filter((v) => v.kind === "short");
            return !j && h === "subs"
                ? M.filter((v) => n.includes(v.ownerId))
                : M;
        }, [i, h, j, n, t]),
        [w, f] = d.useState(() =>
            Math.max(
                0,
                r.findIndex((M) => M.id === s),
            ),
        ),
        [y, b] = d.useState(null),
        A = d.useRef(null),
        o = a || x.onBack;
    (Ke.useLayoutEffect(() => {
        const M = A.current;
        M && w > 0 && (M.scrollTop = w * M.clientHeight);
    }, []),
        d.useEffect(() => {
            j || (f(0), A.current && (A.current.scrollTop = 0));
        }, [h, j]));
    const z = () => {
            const M = A.current;
            if (!M) return;
            const v = Math.round(M.scrollTop / Math.max(1, M.clientHeight));
            v !== w && f(v);
        },
        F = e.jsx("button", {
            className: `sh-top-btn ${u.busy ? "is-busy" : ""}`,
            onClick: u.busy ? u.stop : () => u.genShortsFeed({ count: 4 }),
            "aria-label": u.busy ? "停止生成" : "刷一批新的",
            children: u.busy
                ? e.jsx(Ee, { size: 18 })
                : e.jsx(He, { size: 19, strokeWidth: 1.8 }),
        }),
        _ = e.jsxs("header", {
            className: "sh-top",
            children: [
                e.jsx("button", {
                    className: "sh-top-btn",
                    onClick: o,
                    "aria-label": j ? "返回" : "退出",
                    children: j
                        ? e.jsx(Ze, { size: 26, strokeWidth: 1.8 })
                        : e.jsx(ke, { size: 22, strokeWidth: 1.8 }),
                }),
                j
                    ? e.jsx("span", {
                          className: "sh-top-title",
                          children: t
                              ? `${T(i, t.ownerId)} · Shorts`
                              : "Shorts",
                      })
                    : e.jsx("nav", {
                          className: "sh-tabs",
                          children: [
                              ["subs", "订阅"],
                              ["foryou", "推荐"],
                          ].map(([M, v]) =>
                              e.jsx(
                                  "button",
                                  {
                                      className: `btn-plain ${h === M ? "on" : ""}`,
                                      onClick: () => p(M),
                                      children: v,
                                  },
                                  M,
                              ),
                          ),
                      }),
                c.readOnly || t
                    ? e.jsx("span", { className: "sh-top-btn" })
                    : F,
            ],
        });
    if (!r.length)
        return e.jsxs("div", {
            className: "sh-root sh-empty",
            children: [
                _,
                e.jsxs("div", {
                    className: "sh-empty-body",
                    children: [
                        e.jsx(Ge, {}),
                        e.jsx("b", {
                            children:
                                h === "subs" && !j
                                    ? "订阅的频道还没发短视频"
                                    : "还没有短视频",
                        }),
                        e.jsx("span", {
                            children: "刷一批，或者到底栏中间的 + 里自己发一条",
                        }),
                        !c.readOnly &&
                            e.jsx("button", {
                                className: "btn-plain sh-empty-btn",
                                onClick: u.busy
                                    ? u.stop
                                    : () => u.genShortsFeed({ count: 4 }),
                                children: u.busy ? "停止" : "刷一批",
                            }),
                    ],
                }),
            ],
        });
    const H =
        y &&
        ((E = de(i, y.ownerId).videos) == null
            ? void 0
            : E.find((M) => M.id === y.id));
    return e.jsxs("div", {
        className: "sh-root",
        children: [
            _,
            e.jsx("div", {
                className: "sh-feed",
                ref: A,
                onScroll: z,
                children: r.map((M, v) =>
                    e.jsx(
                        mn,
                        {
                            v: M,
                            active: v === w && !H,
                            near: Math.abs(v - w) <= 1,
                            onComments: () =>
                                b({ ownerId: M.ownerId, id: M.id }),
                        },
                        `${M.ownerId}:${M.id}`,
                    ),
                ),
            }),
            H &&
                e.jsx(xn, {
                    ownerId: y.ownerId,
                    video: H,
                    onClose: () => b(null),
                }),
        ],
    });
}
function mn({ v: s, active: a, near: t, onComments: i }) {
    var fe;
    const {
            state: x,
            tubeRateVideo: u,
            tubeMarkWatched: c,
            tubeToggleSubscribe: j,
            tubeToggleWatchLater: h,
            tubeRemoveVideo: p,
        } = Q(),
        n = ue(),
        r = ge(),
        w = Ce(),
        [f, y] = d.useState(!1),
        b = f ? Zs(x.characters, s.id) : 0,
        [A, o] = d.useState(!1),
        [z, F] = d.useState(0),
        [_, H] = d.useState([]),
        [E, M] = d.useState(!1),
        v = d.useRef({ at: 0, timer: 0 }),
        m = d.useRef(null),
        O = Js((t && s.mediaRef) || null),
        k = !!(s.mediaRef && O),
        $ = Math.max(1, s.duration || 30),
        U = a && !A;
    (d.useEffect(() => {
        a && (F(0), o(!1), c(s.ownerId, s.id, s.duration));
    }, [a]),
        d.useEffect(() => {
            if (k || !U) return;
            const q = setInterval(
                () => F((te) => (te + 0.25 >= $ ? 0 : te + 0.25)),
                250,
            );
            return () => clearInterval(q);
        }, [k, U, $]),
        d.useEffect(() => {
            const q = m.current;
            q && (U ? q.play().catch(() => {}) : q.pause());
        }, [U, k]));
    const R =
            ((fe = x.youtube.likes) == null
                ? void 0
                : fe[`${s.ownerId}:${s.id}`]) === "up",
        S = (x.youtube.subscriptions || []).includes(s.ownerId),
        g = (x.youtube.watchLater || []).some((q) => q.videoId === s.id),
        B = s.scenes || [],
        D = [...B].reverse().find((q) => q.at <= z) || B[0] || null,
        ee = Math.min(100, (z / $) * 100),
        ce = T(x, s.ownerId),
        X = (q) => {
            const te = Date.now(),
                l = q.currentTarget.getBoundingClientRect();
            if (te - v.current.at < 280) {
                (clearTimeout(v.current.timer),
                    (v.current.at = 0),
                    R || u(s.ownerId, s.id, "up"));
                const V = {
                    id: te,
                    x: q.clientX - l.left,
                    y: q.clientY - l.top,
                    rot: Math.round(Math.random() * 30 - 15),
                };
                (H((Y) => [...Y, V]),
                    setTimeout(
                        () => H((Y) => Y.filter((xe) => xe.id !== V.id)),
                        900,
                    ));
                return;
            }
            ((v.current.at = te),
                (v.current.timer = setTimeout(() => o((V) => !V), 280)));
        };
    return e.jsxs("section", {
        className: `sh-slide ${U ? "is-playing" : ""}`,
        children: [
            e.jsxs("div", {
                className: "sh-stage",
                onClick: X,
                children: [
                    k
                        ? e.jsx("video", {
                              ref: m,
                              src: O,
                              className: "sh-media",
                              loop: !0,
                              playsInline: !0,
                              muted: !1,
                          })
                        : e.jsx(Fe, {
                              video: s,
                              className: "sh-bg",
                              showCover: !D,
                          }),
                    e.jsx("div", { className: "sh-shade" }),
                    !k &&
                        (D == null ? void 0 : D.shot) &&
                        e.jsx(
                            "p",
                            { className: "sh-scene", children: D.shot },
                            D.at,
                        ),
                    A &&
                        e.jsx("span", {
                            className: "sh-paused",
                            children: e.jsx(ws, {
                                size: 30,
                                fill: "currentColor",
                                strokeWidth: 0,
                            }),
                        }),
                    _.map((q) =>
                        e.jsx(
                            "span",
                            {
                                className: "sh-heart",
                                style: {
                                    left: q.x,
                                    top: q.y,
                                    "--rot": `${q.rot}deg`,
                                },
                                children: e.jsx(Pe, {
                                    size: 64,
                                    fill: "currentColor",
                                    strokeWidth: 0,
                                }),
                            },
                            q.id,
                        ),
                    ),
                ],
            }),
            e.jsxs("aside", {
                className: "sh-rail",
                children: [
                    e.jsxs("div", {
                        className: "sh-rail-av",
                        children: [
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: () => n.openChannel(s.ownerId),
                                "aria-label": "打开频道",
                                children: e.jsx(ie, {
                                    src: Z(x, s.ownerId),
                                    name: ce,
                                    size: 44,
                                }),
                            }),
                            s.ownerId !== "me" &&
                                !r.readOnly &&
                                e.jsx("button", {
                                    className: `btn-plain sh-follow ${S ? "on" : ""}`,
                                    onClick: () => j(s.ownerId),
                                    "aria-label": S ? "已订阅" : "订阅",
                                    children: S
                                        ? e.jsx(Ss, {
                                              size: 11,
                                              strokeWidth: 3,
                                          })
                                        : e.jsx(Xe, {
                                              size: 12,
                                              strokeWidth: 3,
                                          }),
                                }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: `btn-plain sh-act ${R ? "on" : ""}`,
                        onClick: () => u(s.ownerId, s.id, "up"),
                        children: [
                            e.jsx(Pe, {
                                size: 27,
                                strokeWidth: 1.6,
                                fill: R ? "currentColor" : "none",
                            }),
                            e.jsx("span", {
                                children: he((s.likes || 0) + (R ? 1 : 0)),
                            }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "btn-plain sh-act",
                        onClick: i,
                        children: [
                            e.jsx(Fa, { size: 27, strokeWidth: 1.6 }),
                            e.jsx("span", {
                                children: (s.comments || []).length || "评论",
                            }),
                        ],
                    }),
                    !r.readOnly &&
                        e.jsxs("button", {
                            className: `btn-plain sh-act ${g ? "on" : ""}`,
                            onClick: () => h(s.ownerId, s.id),
                            children: [
                                e.jsx(Ms, {
                                    size: 26,
                                    strokeWidth: 1.6,
                                    fill: g ? "currentColor" : "none",
                                }),
                                e.jsx("span", {
                                    children: g ? "已收藏" : "收藏",
                                }),
                            ],
                        }),
                    !r.readOnly &&
                        e.jsxs(wt, {
                            ownerId: s.ownerId,
                            video: s,
                            className: "btn-plain sh-act",
                            up: !0,
                            children: [
                                e.jsx(ct, { size: 25, strokeWidth: 1.6 }),
                                e.jsx("span", { children: "分享" }),
                            ],
                        }),
                    !r.readOnly &&
                        e.jsxs("button", {
                            className: "btn-plain sh-act",
                            onClick: () => y(!0),
                            "aria-label": "更多",
                            children: [
                                e.jsx(We, { size: 25, strokeWidth: 1.8 }),
                                e.jsx("span", { children: "更多" }),
                            ],
                        }),
                    e.jsx("span", {
                        className: "sh-disc",
                        children: e.jsx(ie, {
                            src: Z(x, s.ownerId),
                            name: ce,
                            size: 22,
                        }),
                    }),
                ],
            }),
            e.jsx(vs, {
                open: f,
                onClose: () => y(!1),
                video: s,
                saved: g,
                memRefs: b,
                onSave: () => h(s.ownerId, s.id),
                onRemove: (q) => {
                    (y(!1),
                        p(s.ownerId, s.id, { removeDerived: q }),
                        w(
                            q && b
                                ? `已删除这条 Short 与 ${b} 条关联记忆`
                                : "已删除这条 Short",
                        ));
                },
            }),
            e.jsxs("div", {
                className: "sh-copy",
                children: [
                    e.jsxs("button", {
                        className: "btn-plain sh-owner",
                        onClick: () => n.openChannel(s.ownerId),
                        children: [
                            e.jsxs("b", { children: ["@", ye(x, s.ownerId)] }),
                            e.jsxs("span", {
                                children: ["· ", Se(s.createdAt)],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: `sh-title ${E ? "open" : ""}`,
                        onClick: () => M((q) => !q),
                        children: [
                            s.title,
                            s.description && E
                                ? e.jsx("em", { children: s.description })
                                : null,
                        ],
                    }),
                    s.ownerId !== "me" &&
                        e.jsx(Le, {
                            className: "sh-trans",
                            charId: is(x, s.ownerId),
                            text: [s.title, s.description].filter(Boolean)
                                .join(`
`),
                            known: s.titleTr
                                ? [s.titleTr, s.descriptionTr].filter(Boolean)
                                      .join(`
`)
                                : "",
                            labels: ["翻译", "隐藏翻译"],
                        }),
                    e.jsxs("div", {
                        className: "sh-sound",
                        children: [
                            e.jsx(Da, { size: 12, strokeWidth: 2 }),
                            e.jsx("span", {
                                children: e.jsxs("i", {
                                    children: ["原声 · ", ce],
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "sh-progress",
                children: e.jsx("i", { style: { width: `${ee}%` } }),
            }),
        ],
    });
}
function xn({ ownerId: s, video: a, onClose: t }) {
    const i = ge(),
        x = Oe(),
        { state: u, tubeRemoveComment: c, tubeUpdateVideo: j } = Q(),
        h = Ce(),
        [p, n] = d.useState({}),
        [r, w] = d.useState(null),
        {
            rows: f,
            txt: y,
            replyTo: b,
            setReplyTo: A,
            inputRef: o,
            mention: z,
            send: F,
            beginReply: _,
        } = Mt(s, a, "top", (m) => x.genReaction(s, m.next, m)),
        H = (a.comments || []).length,
        E = f.filter((m) => m.depth === 0 || p[m.rootId]),
        M = (m) =>
            s === "me"
                ? m.author === "me"
                : m.author === "char" && m.charId === s && !je(m.acct),
        v = (m) =>
            j(s, a.id, (O) => ({
                comments: (O.comments || []).map((k) =>
                    k.id === m.id
                        ? {
                              ...k,
                              likedByMe: !k.likedByMe,
                              likes: Math.max(
                                  0,
                                  (k.likes || 0) + (k.likedByMe ? -1 : 1),
                              ),
                          }
                        : k,
                ),
            }));
    return e.jsxs("div", {
        className: "sh-cmt-layer",
        children: [
            e.jsx("button", {
                className: "btn-plain sh-cmt-scrim",
                onClick: t,
                "aria-label": "关闭评论",
            }),
            e.jsxs("section", {
                className: "sh-cmt",
                role: "dialog",
                "aria-label": "评论",
                children: [
                    e.jsxs("header", {
                        className: "sh-cmt-h",
                        children: [
                            i.readOnly
                                ? e.jsx("span", {})
                                : e.jsx("button", {
                                      className: `btn-plain sh-cmt-gen ${x.busy ? "is-busy" : ""}`,
                                      onClick: x.busy
                                          ? x.stop
                                          : () => x.genReaction(s, a),
                                      "aria-label": x.busy
                                          ? "停止生成"
                                          : "刷新评论",
                                      title: x.busy ? "停止生成" : "刷新评论",
                                      children: e.jsx(He, {
                                          size: 17,
                                          strokeWidth: 1.7,
                                      }),
                                  }),
                            e.jsx("b", {
                                children: H ? `${H} 条评论` : "评论",
                            }),
                            e.jsx("button", {
                                className: "btn-plain sh-cmt-x",
                                onClick: t,
                                "aria-label": "关闭",
                                children: e.jsx(ke, {
                                    size: 18,
                                    strokeWidth: 1.8,
                                }),
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "sh-cmt-list",
                        children: f.length
                            ? E.map((m) => {
                                  var O;
                                  return e.jsxs(
                                      Ke.Fragment,
                                      {
                                          children: [
                                              e.jsxs("div", {
                                                  className: `sh-c ${m.depth === 1 ? "is-reply" : ""}`,
                                                  children: [
                                                      e.jsx(ie, {
                                                          src: ns(u, m),
                                                          name: Be(
                                                              u,
                                                              m,
                                                          ).replace(/^@/, ""),
                                                          size:
                                                              m.depth === 1
                                                                  ? 24
                                                                  : 32,
                                                          className: ns(u, m)
                                                              ? ""
                                                              : `tone${[...String(m.name || "")].reduce((k, $) => k + $.charCodeAt(0), 0) % 3}`,
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "sh-c-body",
                                                          children: [
                                                              e.jsxs("div", {
                                                                  className:
                                                                      "sh-c-name",
                                                                  children: [
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  Be(
                                                                                      u,
                                                                                      m,
                                                                                  ),
                                                                          },
                                                                      ),
                                                                      M(m) &&
                                                                          e.jsx(
                                                                              "span",
                                                                              {
                                                                                  className:
                                                                                      "yt-c-owner",
                                                                                  children:
                                                                                      "Creator",
                                                                              },
                                                                          ),
                                                                      !i.readOnly &&
                                                                          e.jsx(
                                                                              xt,
                                                                              {
                                                                                  onDelete:
                                                                                      () =>
                                                                                          w(
                                                                                              m,
                                                                                          ),
                                                                              },
                                                                          ),
                                                                  ],
                                                              }),
                                                              e.jsxs("div", {
                                                                  className:
                                                                      "sh-c-text",
                                                                  children: [
                                                                      m.replyToName &&
                                                                          m.depth ===
                                                                              1 &&
                                                                          e.jsxs(
                                                                              "span",
                                                                              {
                                                                                  className:
                                                                                      "sh-c-at",
                                                                                  children:
                                                                                      [
                                                                                          As(
                                                                                              u,
                                                                                              f,
                                                                                              m,
                                                                                          ),
                                                                                          " ",
                                                                                      ],
                                                                              },
                                                                          ),
                                                                      e.jsx(
                                                                          ds,
                                                                          {
                                                                              text: m.text,
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              m.author !==
                                                                  "me" &&
                                                                  e.jsx(Le, {
                                                                      className:
                                                                          "sh-trans dim",
                                                                      charId:
                                                                          m.author ===
                                                                          "char"
                                                                              ? m.charId
                                                                              : null,
                                                                      text: m.text,
                                                                      known: m.tr,
                                                                      labels: [
                                                                          "翻译",
                                                                          "隐藏翻译",
                                                                      ],
                                                                  }),
                                                              e.jsxs("div", {
                                                                  className:
                                                                      "sh-c-meta",
                                                                  children: [
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  Se(
                                                                                      m.createdAt,
                                                                                  ),
                                                                          },
                                                                      ),
                                                                      !i.readOnly &&
                                                                          e.jsx(
                                                                              "button",
                                                                              {
                                                                                  className:
                                                                                      "btn-plain",
                                                                                  onClick:
                                                                                      () =>
                                                                                          _(
                                                                                              m,
                                                                                          ),
                                                                                  children:
                                                                                      "回复",
                                                                              },
                                                                          ),
                                                                      (O =
                                                                          m.likedBy) !=
                                                                          null &&
                                                                      O.length
                                                                          ? e.jsxs(
                                                                                "span",
                                                                                {
                                                                                    className:
                                                                                        "sh-c-liked",
                                                                                    children:
                                                                                        [
                                                                                            m.likedBy
                                                                                                .map(
                                                                                                    (
                                                                                                        k,
                                                                                                    ) =>
                                                                                                        T(
                                                                                                            u,
                                                                                                            k,
                                                                                                        ),
                                                                                                )
                                                                                                .join(
                                                                                                    "、",
                                                                                                ),
                                                                                            " 赞了",
                                                                                        ],
                                                                                },
                                                                            )
                                                                          : null,
                                                                  ],
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("button", {
                                                          className: `btn-plain sh-c-like ${m.likedByMe ? "on" : ""}`,
                                                          onClick: () => v(m),
                                                          disabled: i.readOnly,
                                                          "aria-label": "赞",
                                                          children: [
                                                              e.jsx(Pe, {
                                                                  size: 15,
                                                                  strokeWidth: 1.7,
                                                                  fill: m.likedByMe
                                                                      ? "currentColor"
                                                                      : "none",
                                                              }),
                                                              e.jsx("span", {
                                                                  children:
                                                                      m.likes ||
                                                                      "",
                                                              }),
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                              m.depth === 0 &&
                                                  m.replyCount > 0 &&
                                                  e.jsxs("button", {
                                                      className:
                                                          "btn-plain sh-c-more",
                                                      onClick: () =>
                                                          n((k) => ({
                                                              ...k,
                                                              [m.id]: !k[m.id],
                                                          })),
                                                      children: [
                                                          e.jsx("i", {}),
                                                          p[m.id]
                                                              ? "收起"
                                                              : `展开 ${m.replyCount} 条回复`,
                                                          e.jsx(Je, {
                                                              size: 13,
                                                              strokeWidth: 1.8,
                                                              className: p[m.id]
                                                                  ? "up"
                                                                  : "",
                                                          }),
                                                      ],
                                                  }),
                                          ],
                                      },
                                      m.id,
                                  );
                              })
                            : e.jsxs("div", {
                                  className: "sh-cmt-empty",
                                  children: [
                                      e.jsx("b", { children: "还没有评论" }),
                                      e.jsx("span", {
                                          children: "写下第一条评论",
                                      }),
                                  ],
                              }),
                    }),
                    !i.readOnly &&
                        e.jsxs("footer", {
                            className: "sh-cmt-f",
                            children: [
                                b &&
                                    e.jsxs("div", {
                                        className: "sh-cmt-replying",
                                        children: [
                                            e.jsxs("span", {
                                                children: ["回复 @", b.name],
                                            }),
                                            e.jsx("button", {
                                                className: "btn-plain",
                                                onClick: () => A(null),
                                                "aria-label": "取消回复",
                                                children: e.jsx(ke, {
                                                    size: 13,
                                                }),
                                            }),
                                        ],
                                    }),
                                z.panel,
                                e.jsxs("div", {
                                    className: "sh-cmt-input",
                                    children: [
                                        e.jsx("input", {
                                            ref: o,
                                            value: y,
                                            ...z.bind,
                                            onKeyDown: z.keyDown((m) => {
                                                m.key === "Enter" && F();
                                            }),
                                            placeholder: b
                                                ? `回复 ${b.name}…`
                                                : "说点什么…",
                                        }),
                                        e.jsx("button", {
                                            className: "btn-plain",
                                            onClick: z.trigger,
                                            "aria-label": "提到别人",
                                            children: e.jsx($s, {
                                                size: 18,
                                                strokeWidth: 1.7,
                                            }),
                                        }),
                                        e.jsx("button", {
                                            className: `btn-plain sh-send ${y.trim() ? "on" : ""}`,
                                            onClick: F,
                                            disabled: !y.trim(),
                                            "aria-label": "发送",
                                            children: e.jsx(rs, {
                                                size: 16,
                                                strokeWidth: 2,
                                            }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                ],
            }),
            e.jsx(gs, {
                open: !!r,
                onClose: () => w(null),
                title: "删除这条评论",
                message: r
                    ? `${r.author === "me" ? "你" : r.name}：${String(r.text).slice(0, 40)}`
                    : void 0,
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (c(s, a.id, r.id),
                            h(
                                r.replyCount > 0
                                    ? "已删除；它下面的回复升成了独立评论"
                                    : "已删除",
                            ));
                    },
                },
            }),
        ],
    });
}
function pn() {
    const s = ge();
    return s.readOnly && s.v !== "me"
        ? e.jsx(gt, { initialChip: "subs" })
        : e.jsx(bn, {});
}
function bn() {
    const { state: s } = Q(),
        a = ue(),
        t = s.youtube.subscriptions || [],
        [i, x] = d.useState(null),
        u = d.useMemo(
            () =>
                Ue(s).filter((c) =>
                    i ? c.ownerId === i : t.includes(c.ownerId),
                ),
            [s, t, i],
        );
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, {
                onBack: !1,
                title: e.jsx("div", {
                    className: "yt-topbar-title lead",
                    children: "订阅内容",
                }),
                right: e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            onClick: () => a.push({ name: "search" }),
                            "aria-label": "搜索",
                            children: e.jsx(cs, { size: 21 }),
                        }),
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            onClick: a.onBack,
                            "aria-label": "退出",
                            children: e.jsx(ke, { size: 21 }),
                        }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    e.jsxs("div", {
                        className: `yt-sub-row${i ? " picking" : ""}`,
                        children: [
                            e.jsxs("button", {
                                className: `yt-sub-chip all ${i ? "" : "cur"}`,
                                onClick: () => x(null),
                                children: [
                                    e.jsx("i", {
                                        className: "yt-sub-all",
                                        children: "全部",
                                    }),
                                    e.jsx("span", { children: "全部" }),
                                ],
                            }),
                            s.characters.map((c) => {
                                const j = t.includes(c.id);
                                return e.jsxs(
                                    "button",
                                    {
                                        className: `yt-sub-chip ${j ? "on" : ""} ${i === c.id ? "cur" : ""}`,
                                        onClick: () =>
                                            x(i === c.id ? null : c.id),
                                        children: [
                                            e.jsx(ie, {
                                                src: Z(s, c.id),
                                                name: T(s, c.id),
                                                size: 52,
                                            }),
                                            e.jsx("span", {
                                                children: T(s, c.id),
                                            }),
                                        ],
                                    },
                                    c.id,
                                );
                            }),
                        ],
                    }),
                    i &&
                        e.jsxs("div", {
                            className: "yt-sub-head",
                            children: [
                                e.jsx("b", { children: T(s, i) }),
                                e.jsxs("small", {
                                    children: [
                                        t.includes(i) ? "已订阅" : "未订阅",
                                        " · ",
                                        u.length,
                                        " 个内容",
                                    ],
                                }),
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => a.openChannel(i),
                                    children: "查看频道",
                                }),
                            ],
                        }),
                    u.length === 0
                        ? e.jsx(ve, {
                              title: i
                                  ? "该频道还没有更新"
                                  : "订阅的频道还没有更新",
                              hint: i
                                  ? "可在频道主页生成新内容。"
                                  : "选择上方的头像查看对应频道，或进入频道订阅并生成内容。",
                          })
                        : u.map((c) =>
                              e.jsx(
                                  De,
                                  {
                                      video: c,
                                      onOpen: () =>
                                          a.openWatch(c.ownerId, c.id),
                                  },
                                  c.id,
                              ),
                          ),
                ],
            }),
        ],
    });
}
function jn({ ownerId: s, onPick: a, current: t }) {
    const { state: i, socialRemoveAlt: x, socialPatchAlt: u } = Q(),
        { v: c, readOnly: j } = ge(),
        h = ue(),
        p = Ce(),
        [n, r] = d.useState(null),
        w = fs(i, "youtube", s, { all: j && s === c, nameOf: (b) => T(i, b) }),
        f = t || s,
        y = (b) => {
            const A = st(i, "youtube", s).find((o) => o.id === je(b));
            return !!(A != null && A.fromGen) && A.linked === !0;
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, { title: "账号" }),
            e.jsxs("div", {
                className: "yt-scroll insta-accpage",
                children: [
                    e.jsxs("p", {
                        className: "insta-accpage-hint",
                        children: [
                            "同一人在 Tube 的全部频道。更换人设请前往",
                            e.jsx("b", { children: "设置 → 人设" }),
                            "。",
                        ],
                    }),
                    e.jsx("div", {
                        className: "insta-acclist",
                        children: w.map((b) =>
                            e.jsxs(
                                "div",
                                {
                                    className: `insta-accrow ${b.ref === f ? "on" : ""}`,
                                    children: [
                                        e.jsxs("button", {
                                            className:
                                                "insta-accrow-main btn-plain",
                                            onClick: () => {
                                                (a == null || a(b.ref),
                                                    h.pop());
                                            },
                                            children: [
                                                e.jsx(ie, {
                                                    src: b.avatar,
                                                    name: b.nickname,
                                                    size: 44,
                                                }),
                                                e.jsxs("span", {
                                                    className:
                                                        "insta-accrow-text",
                                                    children: [
                                                        e.jsx("b", {
                                                            children:
                                                                b.nickname ||
                                                                b.handle,
                                                        }),
                                                        e.jsxs("small", {
                                                            children: [
                                                                "@",
                                                                b.handle,
                                                                b.main
                                                                    ? " · 主频道"
                                                                    : "",
                                                                b.pending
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
                                                                Ft(
                                                                    Re(
                                                                        i,
                                                                        "youtube",
                                                                        b.ref,
                                                                    )
                                                                        .subscribers ||
                                                                        0,
                                                                    "订阅",
                                                                ),
                                                                " · ",
                                                                b.count,
                                                                " 个内容",
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                b.ref === f &&
                                                    e.jsx(Ss, {
                                                        size: 18,
                                                        strokeWidth: 2.6,
                                                        className:
                                                            "insta-accrow-tick",
                                                    }),
                                            ],
                                        }),
                                        !b.main &&
                                            !j &&
                                            e.jsx("button", {
                                                className:
                                                    "insta-accrow-del btn-plain",
                                                onClick: () => r(b.ref),
                                                "aria-label": "删除这个号",
                                                children: e.jsx(os, {
                                                    size: 16,
                                                    strokeWidth: 2.2,
                                                }),
                                            }),
                                        !j &&
                                            !b.main &&
                                            s !== "me" &&
                                            y(b.ref) &&
                                            e.jsx("button", {
                                                className:
                                                    "insta-accrow-unlink btn-plain",
                                                onClick: () => {
                                                    (u(
                                                        "youtube",
                                                        s,
                                                        je(b.ref),
                                                        { linked: !1 },
                                                    ),
                                                        b.ref === f &&
                                                            (a == null || a(s)),
                                                        p("已解除绑定"));
                                                },
                                                children: "解除绑定",
                                            }),
                                        !j &&
                                            !b.main &&
                                            s === "me" &&
                                            e.jsx(Ta, {
                                                platform: "youtube",
                                                altRef: b.ref,
                                            }),
                                    ],
                                },
                                b.ref,
                            ),
                        ),
                    }),
                    !j &&
                        e.jsxs("button", {
                            className: "insta-accnew",
                            onClick: () => h.openNewAlt(s, a),
                            children: [
                                e.jsx("span", {
                                    className: "insta-accnew-icon",
                                    children: e.jsx(Xe, {
                                        size: 18,
                                        strokeWidth: 2.6,
                                    }),
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", { children: "新建小号" }),
                                        e.jsx("small", {
                                            children:
                                                "同一人在 Tube 的另一个频道",
                                        }),
                                    ],
                                }),
                                e.jsx(ot, { size: 17, strokeWidth: 2.4 }),
                            ],
                        }),
                ],
            }),
            n &&
                e.jsx("div", {
                    className: "insta-confirm",
                    onClick: () => r(null),
                    children: e.jsxs("div", {
                        className: "insta-confirm-card",
                        onClick: (b) => b.stopPropagation(),
                        children: [
                            e.jsx("b", { children: "删掉这个小号？" }),
                            e.jsx("p", {
                                children:
                                    "该频道发布的内容将一并删除，主频道不受影响。",
                            }),
                            e.jsxs("div", {
                                className: "insta-confirm-btns",
                                children: [
                                    e.jsx("button", {
                                        className: "th-btn",
                                        onClick: () => r(null),
                                        children: "取消",
                                    }),
                                    e.jsx("button", {
                                        className: "th-btn danger",
                                        onClick: () => {
                                            (x("youtube", s, je(n)),
                                                n === f && (a == null || a(s)),
                                                r(null),
                                                p("删掉了"));
                                        },
                                        children: "删掉",
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
        ],
    });
}
function yn({ ownerId: s, onPick: a }) {
    const { state: t, socialAddAlt: i } = Q(),
        x = ue(),
        u = Ce(),
        [c, j] = d.useState(""),
        [h, p] = d.useState(""),
        [n, r] = d.useState(""),
        [w, f] = d.useState(""),
        y = c ? Dt(t, "youtube", c) : { ok: !1, err: "" },
        b = () => {
            if (!y.ok) {
                u(y.err || "先起个频道名", "error");
                return;
            }
            const A = nt("youtube", {
                handle: y.handle,
                nickname: h,
                bio: n,
                why: w,
            });
            (i("youtube", s, A),
                a == null || a(`alt:${A.id}`),
                x.pop(),
                x.pop(),
                u("小号开好了"));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, { title: "新建小号" }),
            e.jsxs("div", {
                className: "yt-scroll insta-form",
                children: [
                    e.jsxs("div", {
                        className: "insta-form-group",
                        children: [
                            e.jsxs("label", {
                                className: "insta-form-row",
                                children: [
                                    e.jsx("span", { children: "频道 ID" }),
                                    e.jsx("input", {
                                        value: c,
                                        onChange: (A) => j(A.target.value),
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
                                        value: h,
                                        onChange: (A) => p(A.target.value),
                                        placeholder: "不填就用频道 ID",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("p", {
                        className: `insta-form-note ${c && !y.ok ? "bad" : ""}`,
                        children: c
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
                                    e.jsx("span", { children: "频道简介" }),
                                    e.jsx("textarea", {
                                        value: n,
                                        onChange: (A) => r(A.target.value),
                                        placeholder: "进主页才看得到，可以空着",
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
                                        value: w,
                                        onChange: (A) => f(A.target.value),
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
                        onClick: b,
                        disabled: !y.ok,
                        children: "开号",
                    }),
                ],
            }),
        ],
    });
}
function fn() {
    const { v: s, readOnly: a } = ge(),
        { state: t, socialSetInbox: i, dmAppend: x } = Q(),
        u = ue(),
        c = u.tubeMe && u.tubeMe.owner === s ? u.tubeMe.ref : s,
        j = d.useCallback(
            (m) => {
                var O;
                return (O = u.setTubeMe) == null
                    ? void 0
                    : O.call(u, { owner: s, ref: m });
            },
            [u, s],
        ),
        h = Ce(),
        p = Vt(),
        [n, r] = d.useState("chans"),
        w = a && s !== "me",
        f = w ? (t.characters || []).find((m) => m.id === s) : null,
        y = f ? Ct(f) : [],
        b = w ? y : t.youtube.history || [],
        A = w ? [] : t.youtube.watchLater || [],
        o = w
            ? (t.youtube.lives || []).filter((m) => m.charId === s)
            : t.youtube.lives || [],
        z = d.useMemo(
            () => fs(t, "youtube", s, { all: a, nameOf: (m) => T(t, m) }),
            [t, s, a],
        );
    d.useEffect(() => {
        z.some((m) => m.ref === c) || j(s);
    }, [z, c, s]);
    const F = de(t, c),
        _ = rt(t, "tube", c),
        H = d.useMemo(() => {
            const m =
                    s !== "me"
                        ? (() => {
                              var U, P;
                              const k =
                                  ((P = (U = t.dm) == null ? void 0 : U.tube) ==
                                  null
                                      ? void 0
                                      : P[s]) || [];
                              if (!k.length) return [];
                              const $ = k[k.length - 1];
                              return [
                                  {
                                      id: `char:${s}`,
                                      charId: s,
                                      name: T(t, "me"),
                                      avatar: Z(t, "me"),
                                      preview: $ == null ? void 0 : $.content,
                                      at: $ == null ? void 0 : $.createdAt,
                                      unread: 0,
                                  },
                              ];
                          })()
                        : (t.characters || [])
                              .map((k) => {
                                  var $, U;
                                  return {
                                      c: k,
                                      msgs:
                                          ((U =
                                              ($ = t.dm) == null
                                                  ? void 0
                                                  : $.tube) == null
                                              ? void 0
                                              : U[k.id]) || [],
                                  };
                              })
                              .filter((k) => k.msgs.length)
                              .map((k) => {
                                  const $ = k.msgs[k.msgs.length - 1];
                                  return {
                                      id: `char:${k.c.id}`,
                                      charId: k.c.id,
                                      name: T(t, k.c.id),
                                      avatar: Z(t, k.c.id),
                                      preview: $ == null ? void 0 : $.content,
                                      at: $ == null ? void 0 : $.createdAt,
                                      unread: 0,
                                  };
                              }),
                O = (_.strangers || []).map((k) => {
                    const $ = k.msgs[k.msgs.length - 1];
                    return {
                        id: k.id,
                        stranger: k,
                        name: k.name,
                        avatar: null,
                        preview: $ == null ? void 0 : $.text,
                        at: $ == null ? void 0 : $.at,
                        unread: k.unread,
                    };
                });
            return [...m, ...O].sort((k, $) => ($.at || 0) - (k.at || 0));
        }, [s, t.characters, t.dm, t.youtube, _.strangers]),
        E = d.useMemo(
            () =>
                s !== "me"
                    ? []
                    : (t.characters || []).map((m) => {
                          var k, $, U;
                          const O =
                              (($ = (k = t.dm) == null ? void 0 : k.tube) ==
                              null
                                  ? void 0
                                  : $[m.id]) || [];
                          return {
                              id: m.id,
                              name: T(t, m.id),
                              recent:
                                  (U = O[O.length - 1]) == null
                                      ? void 0
                                      : U.content,
                          };
                      }),
            [s, t.characters, t.dm, t.youtube],
        ),
        M = H.reduce((m, O) => m + (O.unread || 0), 0),
        v = async () => {
            const m = _e.usableLane(t.api.youtube, t.api.chat);
            if (!(m != null && m.baseUrl)) {
                h("先在 API 设置里配好聊天或 Tube 通道", "error");
                return;
            }
            const O = fs(t, "youtube", s, {
                    all: !0,
                    nameOf: (S) => T(t, S),
                }).find((S) => S.ref === c) || { handle: ye(t, c), main: !0 },
                k = de(t, c),
                $ = (k.videos || []).slice(0, 10),
                U = (t.characters || [])
                    .flatMap((S) => va(t, S) || [])
                    .sort((S, g) => (g.at || 0) - (S.at || 0))
                    .slice(0, 20)
                    .reverse()
                    .map(
                        (S) =>
                            `${Ds(S.at)}${S.source ? `[${S.source}] ` : ""}${String(S.line).slice(0, 140)}`,
                    ),
                P = await p.run(async (S) => {
                    const g = await _e.youtube(
                            m,
                            Ia({
                                platform: "tube",
                                account: {
                                    ...O,
                                    name: T(t, c),
                                    bio: k.bio || k.about,
                                    why: k.why,
                                },
                                posts: $.map(
                                    (D) =>
                                        `${Ds(D.createdAt || D.at)}${D.title || "[视频]"}`,
                                ),
                                stream: U,
                                followers: k.subscribers ?? 0,
                                nowText: ga(),
                                existing: _.strangers,
                                chars: E,
                            }),
                            {
                                fallback: t.api.chat,
                                signal: S,
                                max_tokens: 3e3,
                            },
                        ),
                        B = Ea(Me(g.content), {
                            postIds: $.map((D) => D.id),
                            charIds: E.map((D) => D.id),
                        });
                    if (!B) throw new Error("这一次没解析出可用的内容，作废");
                    return B;
                });
            if ((P != null && P.aborted) || (P != null && P.skipped)) return;
            if (P != null && P.error) {
                h(P.error.message, "error");
                return;
            }
            i("tube", c, Wa(_, P.value));
            for (const S of P.value.known || [])
                for (const g of S.msgs)
                    x("tube", S.charId, {
                        role: "assistant",
                        content: g.text,
                        createdAt: g.at,
                    });
            const R = (P.value.known || []).reduce(
                (S, g) => S + g.msgs.length,
                0,
            );
            (r("dm"),
                h(
                    `陌生人 ${P.value.strangers.length} 条${R ? ` · 认识的人 ${R} 条` : ""}`,
                ));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, {
                onBack: !1,
                title: e.jsx("div", {
                    className: "yt-topbar-title lead",
                    children: "我的",
                }),
                right: e.jsx("button", {
                    className: "yt-icon-btn",
                    onClick: u.onBack,
                    "aria-label": "退出",
                    children: e.jsx(ke, { size: 21 }),
                }),
            }),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    e.jsxs("div", {
                        className: "yt-me-head",
                        children: [
                            e.jsx("button", {
                                className: "yt-me-avatar btn-plain",
                                onClick: () => u.openChannel(c),
                                "aria-label": "查看我的频道",
                                children: e.jsx(ie, {
                                    src: Z(t, c),
                                    name: T(t, c),
                                    size: 72,
                                }),
                            }),
                            e.jsxs("div", {
                                className: "yt-me-identity",
                                children: [
                                    e.jsxs("button", {
                                        className: "yt-me-name btn-plain",
                                        onClick:
                                            z.length > 1 || !a
                                                ? () => u.openAccounts(s, j, c)
                                                : void 0,
                                        "aria-label":
                                            z.length > 1 || !a
                                                ? "切换账号"
                                                : void 0,
                                        children: [
                                            e.jsx("span", {
                                                children: T(t, c),
                                            }),
                                            (z.length > 1 || !a) &&
                                                e.jsx(Je, {
                                                    size: 18,
                                                    strokeWidth: 2.4,
                                                }),
                                        ],
                                    }),
                                    e.jsxs("button", {
                                        className: "yt-me-handle btn-plain",
                                        onClick: () => u.openChannel(c),
                                        children: [
                                            "@",
                                            ye(t, c),
                                            " · 查看频道 ",
                                            e.jsx(ot, { size: 14 }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    F.why
                        ? e.jsxs("div", {
                              className: "yt-accwhy",
                              children: [
                                  e.jsx("b", { children: "这个号是干嘛的：" }),
                                  F.why,
                              ],
                          })
                        : null,
                    e.jsxs("div", {
                        className: "yt-me-links",
                        children: [
                            e.jsx(bs, {
                                icon: e.jsx(Va, { size: 20 }),
                                label: "历史记录",
                                value: b.length,
                                onClick: () => u.push({ name: "history" }),
                            }),
                            e.jsx(bs, {
                                icon: e.jsx(Ms, { size: 20 }),
                                label: "稍后观看",
                                value: A.length,
                                onClick: () => u.push({ name: "later" }),
                            }),
                            e.jsx(bs, {
                                icon: e.jsx(ts, { size: 20 }),
                                label: "直播回顾",
                                value: o.length,
                                onClick: () => u.push({ name: "lives" }),
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "yt-secttabs",
                        children: [
                            e.jsx("button", {
                                className: n === "chans" ? "on" : "",
                                onClick: () => r("chans"),
                                children: "订阅的频道",
                            }),
                            e.jsxs("button", {
                                className: n === "dm" ? "on" : "",
                                onClick: () => r("dm"),
                                children: [
                                    "私信",
                                    M ? e.jsx("i", { children: M }) : null,
                                ],
                            }),
                            n === "dm" &&
                                e.jsx("button", {
                                    className: "yt-sectrefresh",
                                    onClick: v,
                                    disabled: p.busy,
                                    "aria-label": "刷新私信",
                                    children: e.jsx(He, {
                                        size: 16,
                                        className: p.busy ? "yt-spin" : "",
                                    }),
                                }),
                        ],
                    }),
                    n === "dm"
                        ? H.length === 0
                            ? e.jsx(ve, {
                                  title: "还没有私信",
                                  hint: a
                                      ? "他这个号上还没人来过 —— 点右上角刷新，看看这段时间谁找过他"
                                      : "认识的人可以从他频道页发消息；看了你内容的陌生人要刷新才会来",
                              })
                            : e.jsx("div", {
                                  className: "yt-channel-list",
                                  children: H.map((m) =>
                                      e.jsxs(
                                          "button",
                                          {
                                              className:
                                                  "yt-channel-row btn-plain",
                                              onClick: () =>
                                                  m.charId
                                                      ? u.openDm(m.charId)
                                                      : u.openStranger(
                                                            c,
                                                            m.stranger.id,
                                                        ),
                                              children: [
                                                  e.jsx(ie, {
                                                      src: m.avatar,
                                                      name: m.name,
                                                      size: 44,
                                                  }),
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-channel-copy",
                                                      children: [
                                                          e.jsxs("div", {
                                                              className:
                                                                  "yt-channel-name",
                                                              children: [
                                                                  m.name,
                                                                  m.charId
                                                                      ? e.jsx(
                                                                            "span",
                                                                            {
                                                                                className:
                                                                                    "yt-dm-known",
                                                                                children:
                                                                                    "认识",
                                                                            },
                                                                        )
                                                                      : null,
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "yt-dm-time",
                                                                          children:
                                                                              Se(
                                                                                  m.at,
                                                                              ),
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                          e.jsx("div", {
                                                              className:
                                                                  "yt-channel-meta",
                                                              children: String(
                                                                  m.preview ||
                                                                      "",
                                                              ).slice(0, 60),
                                                          }),
                                                      ],
                                                  }),
                                                  m.unread
                                                      ? e.jsx("em", {
                                                            className:
                                                                "yt-dm-unread",
                                                            children: m.unread,
                                                        })
                                                      : null,
                                              ],
                                          },
                                          m.id,
                                      ),
                                  ),
                              })
                        : e.jsxs("div", {
                              className: "yt-channel-list",
                              children: [
                                  (s === "me"
                                      ? t.characters.map((m) => m.id)
                                      : ["me"]
                                  ).map((m) => {
                                      const O = de(t, m);
                                      return e.jsxs(
                                          "button",
                                          {
                                              className:
                                                  "yt-channel-row btn-plain",
                                              onClick: () => u.openChannel(m),
                                              children: [
                                                  e.jsx(ie, {
                                                      src: Z(t, m),
                                                      name: T(t, m),
                                                      size: 44,
                                                  }),
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-channel-copy",
                                                      children: [
                                                          e.jsx("div", {
                                                              className:
                                                                  "yt-channel-name",
                                                              children: T(t, m),
                                                          }),
                                                          e.jsxs("div", {
                                                              className:
                                                                  "yt-channel-meta",
                                                              children: [
                                                                  "@",
                                                                  ye(t, m),
                                                                  " · ",
                                                                  O.subscribers ==
                                                                  null
                                                                      ? "资料未生成"
                                                                      : `${he(O.subscribers)} 位订阅者`,
                                                                  " · ",
                                                                  (
                                                                      O.videos ||
                                                                      []
                                                                  ).length,
                                                                  " 个内容",
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                                  s === "me" &&
                                                      (
                                                          t.youtube
                                                              .subscriptions ||
                                                          []
                                                      ).includes(m) &&
                                                      e.jsx(Ss, {
                                                          size: 17,
                                                          className:
                                                              "yt-channel-check",
                                                      }),
                                              ],
                                          },
                                          m,
                                      );
                                  }),
                                  s === "me" &&
                                      t.characters.length === 0 &&
                                      e.jsx(ve, {
                                          title: "还没有角色",
                                          hint: "先去联系人里加一个",
                                      }),
                                  s !== "me" &&
                                      e.jsx("div", {
                                          className: "yt-note-inline",
                                          children:
                                              "他这个号上只订阅了你。别的角色是**你**认识的人 —— 这个 app 里没有任何数据说他也认识他们，所以不该摆在他的订阅里。",
                                      }),
                              ],
                          }),
                ],
            }),
        ],
    });
}
function vn({ accountRef: s, convId: a, onClose: t }) {
    const { state: i, socialSetInbox: x } = Q(),
        { readOnly: u } = ge(),
        c = rt(i, "tube", s),
        j = (c.strangers || []).find((h) => h.id === a);
    return (
        d.useEffect(() => {
            !j ||
                !j.unread ||
                x("tube", s, {
                    ...c,
                    strangers: c.strangers.map((h) =>
                        h.id === a ? { ...h, unread: 0 } : h,
                    ),
                });
        }, [a]),
        j
            ? e.jsxs(e.Fragment, {
                  children: [
                      e.jsx($e, { title: j.name, onBack: t }),
                      e.jsxs("div", {
                          className: "yt-scroll",
                          children: [
                              e.jsxs("div", {
                                  className: "yt-stranger-head",
                                  children: [
                                      e.jsx(ie, {
                                          src: null,
                                          name: j.name,
                                          size: 64,
                                      }),
                                      e.jsx("b", { children: j.name }),
                                      e.jsxs("span", {
                                          children: ["@", j.handle],
                                      }),
                                      j.relation
                                          ? e.jsx("em", {
                                                children: j.relation,
                                            })
                                          : null,
                                  ],
                              }),
                              e.jsx("div", {
                                  className: "yt-stranger-thread",
                                  children: j.msgs.map((h, p) => {
                                      const n = j.msgs[p - 1],
                                          r = !n || h.at - n.at > 36e5;
                                      return e.jsxs(
                                          Ke.Fragment,
                                          {
                                              children: [
                                                  r
                                                      ? e.jsx("div", {
                                                            className:
                                                                "yt-stranger-when",
                                                            children: Se(h.at),
                                                        })
                                                      : null,
                                                  e.jsxs("div", {
                                                      className: `yt-stranger-msg ${h.dir === "out" ? "out" : ""}`,
                                                      children: [
                                                          e.jsx("span", {
                                                              className:
                                                                  "selectable",
                                                              children: h.text,
                                                          }),
                                                          e.jsx(Le, {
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
                                  className: "yt-stranger-note",
                                  children: u
                                      ? "他这边收到的记录，只读。"
                                      : "陌生人发来的记录，只读。",
                              }),
                          ],
                      }),
                  ],
              })
            : e.jsxs(e.Fragment, {
                  children: [
                      e.jsx($e, { title: "私信", onBack: t }),
                      e.jsx("div", {
                          className: "yt-scroll",
                          children: e.jsx(ve, { title: "这条不在了" }),
                      }),
                  ],
              })
    );
}
function bs({ icon: s, label: a, value: t, onClick: i }) {
    return e.jsxs("button", {
        className: "yt-me-link btn-plain",
        onClick: i,
        children: [
            s,
            e.jsx("span", { children: a }),
            e.jsx("b", { children: t }),
        ],
    });
}
function Ct(s) {
    return (Qs(s).feeds.tube || [])
        .filter((a) => Number(a.progress) > 0)
        .slice()
        .sort((a, t) => (t.at || 0) - (a.at || 0));
}
function js({ kind: s }) {
    const { state: a, tubePatch: t, tubeRemoveLive: i } = Q(),
        x = ue(),
        u = Ce(),
        { v: c, readOnly: j } = ge(),
        [h, p] = d.useState(null),
        [n, r] = d.useState(null);
    if (j && c !== "me") {
        const o = (a.characters || []).find((E) => E.id === c),
            z = o ? T(a, c) : "他",
            F =
                s === "history"
                    ? "历史记录"
                    : s === "later"
                      ? "稍后观看"
                      : "直播回顾",
            _ = s === "history" && o ? Ct(o) : [],
            H =
                s === "lives"
                    ? (a.youtube.lives || []).filter((E) => E.charId === c)
                    : [];
        return e.jsxs(e.Fragment, {
            children: [
                e.jsx($e, { title: F }),
                e.jsx("div", {
                    className: "yt-scroll",
                    children:
                        s === "lives"
                            ? H.length === 0
                                ? e.jsx(ve, { title: "他还没有直播存档" })
                                : H.map((E) =>
                                      e.jsx(
                                          "div",
                                          {
                                              className: "yt-live-archive",
                                              children: e.jsxs("button", {
                                                  className:
                                                      "yt-live-archive-main btn-plain",
                                                  onClick: () =>
                                                      x.push({
                                                          name: "live",
                                                          charId: E.charId,
                                                          archiveId: E.id,
                                                      }),
                                                  children: [
                                                      e.jsx("div", {
                                                          className:
                                                              "yt-live-archive-title",
                                                          children: E.title,
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "yt-live-archive-meta",
                                                          children: [
                                                              E.category,
                                                              " · ",
                                                              Se(E.startedAt),
                                                              " · 峰值 ",
                                                              he(
                                                                  E.peakViewers ||
                                                                      E.viewers,
                                                              ),
                                                              " 人",
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                          },
                                          E.id,
                                      ),
                                  )
                            : _.length === 0
                              ? e.jsx(ve, {
                                    title:
                                        s === "history"
                                            ? "他的历史记录是空的"
                                            : "他没存稍后观看",
                                    hint:
                                        s === "history"
                                            ? "先在首页「刷新他的首页」，他点开看过的会出现在这里"
                                            : void 0,
                                })
                              : _.map((E) =>
                                    e.jsx(
                                        Nt,
                                        {
                                            video: { ...E, createdAt: E.at },
                                            hisName: z,
                                            hisAvatar: Z(a, c),
                                            open: n === E.id,
                                            onToggle: () =>
                                                r(n === E.id ? null : E.id),
                                        },
                                        E.id,
                                    ),
                                ),
                }),
            ],
        });
    }
    const f = (o, z) => {
            const _ = (de(a, o).videos || []).find((H) => H.id === z);
            return _ ? { ..._, ownerId: o } : null;
        },
        y =
            s === "history"
                ? (a.youtube.history || [])
                      .map((o) => f(o.charId, o.videoId))
                      .filter(Boolean)
                : s === "later"
                  ? (a.youtube.watchLater || [])
                        .map((o) => f(o.charId, o.videoId))
                        .filter(Boolean)
                  : [],
        b =
            s === "history"
                ? "历史记录"
                : s === "later"
                  ? "稍后观看"
                  : "直播回顾",
        A = h ? _t(a.characters, h.id) : 0;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, {
                title: b,
                right:
                    s === "history" && y.length > 0
                        ? e.jsx("button", {
                              className: "yt-text-btn",
                              onClick: () => {
                                  (t({ history: [] }), u("历史记录已清空"));
                              },
                              children: "清空",
                          })
                        : null,
            }),
            e.jsx("div", {
                className: "yt-scroll",
                children:
                    s === "lives"
                        ? (a.youtube.lives || []).length === 0
                            ? e.jsx(ve, {
                                  title: "还没有直播存档",
                                  hint: "下播之后会自动存一份实录到这里",
                              })
                            : (a.youtube.lives || []).map((o) =>
                                  e.jsxs(
                                      "div",
                                      {
                                          className: "yt-live-archive",
                                          children: [
                                              e.jsxs("button", {
                                                  className:
                                                      "yt-live-archive-main btn-plain",
                                                  onClick: () =>
                                                      x.push({
                                                          name: "live",
                                                          charId: o.charId,
                                                          archiveId: o.id,
                                                      }),
                                                  children: [
                                                      e.jsx("div", {
                                                          className:
                                                              "yt-live-archive-title",
                                                          children: o.title,
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "yt-live-archive-meta",
                                                          children: [
                                                              T(a, o.charId),
                                                              " · ",
                                                              o.category,
                                                              " · ",
                                                              Se(o.startedAt),
                                                              " · 峰值 ",
                                                              he(
                                                                  o.peakViewers ||
                                                                      o.viewers,
                                                              ),
                                                              " 人",
                                                          ],
                                                      }),
                                                      o.memoryLine &&
                                                          e.jsx("div", {
                                                              className:
                                                                  "yt-live-archive-line",
                                                              children:
                                                                  o.memoryLine,
                                                          }),
                                                  ],
                                              }),
                                              e.jsx("button", {
                                                  className: "yt-icon-btn",
                                                  onClick: () => p(o),
                                                  "aria-label": "删除",
                                                  children: e.jsx(os, {
                                                      size: 17,
                                                  }),
                                              }),
                                          ],
                                      },
                                      o.id,
                                  ),
                              )
                        : y.length === 0
                          ? e.jsx(ve, {
                                title:
                                    s === "history"
                                        ? "还没有看过什么"
                                        : "稍后观看是空的",
                            })
                          : y.map((o, z) =>
                                e.jsx(
                                    De,
                                    {
                                        video: o,
                                        compact: !0,
                                        onOpen: () =>
                                            x.openWatch(o.ownerId, o.id),
                                    },
                                    `${o.id}_${z}`,
                                ),
                            ),
            }),
            e.jsx(qe, {
                open: !!h,
                onClose: () => p(null),
                title: h == null ? void 0 : h.title,
                message:
                    A > 0
                        ? `这场直播已经生成了 ${A} 条记忆`
                        : "这场直播还没有进记忆",
                actions: [
                    ...(A > 0
                        ? [
                              {
                                  label: `删存档，保留 ${A} 条记忆`,
                                  destructive: !0,
                                  onClick: () => {
                                      (i(h.id), u("存档已删除"));
                                  },
                              },
                          ]
                        : []),
                    {
                        label: A > 0 ? `删存档和 ${A} 条记忆` : "删除存档",
                        destructive: !0,
                        onClick: () => {
                            (i(h.id, { removeDerived: !0 }), u("已删除"));
                        },
                    },
                ],
            }),
        ],
    });
}
function gn() {
    const { state: s } = Q(),
        a = ue(),
        [t, i] = d.useState(""),
        x = d.useRef(null);
    d.useEffect(() => {
        requestAnimationFrame(() => Ns(x));
    }, []);
    const u = t.trim().toLowerCase(),
        c = d.useMemo(
            () =>
                u
                    ? Ue(s).filter(
                          (h) =>
                              String(h.title || "")
                                  .toLowerCase()
                                  .includes(u) ||
                              String(h.description || "")
                                  .toLowerCase()
                                  .includes(u) ||
                              T(s, h.ownerId).toLowerCase().includes(u),
                      )
                    : [],
            [s, u],
        ),
        j = d.useMemo(
            () =>
                u
                    ? s.characters.filter(
                          (h) =>
                              T(s, h.id).toLowerCase().includes(u) ||
                              ye(s, h.id).includes(u),
                      )
                    : [],
            [s, u],
        );
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "yt-topbar sticky",
                children: [
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        onClick: a.pop,
                        "aria-label": "返回",
                        children: e.jsx(Ze, { size: 24 }),
                    }),
                    e.jsxs("div", {
                        className: "yt-search-field",
                        children: [
                            e.jsx(cs, { size: 16 }),
                            e.jsx("input", {
                                ref: x,
                                value: t,
                                onChange: (h) => i(h.target.value),
                                placeholder: "搜索频道或内容",
                            }),
                            t &&
                                e.jsx("button", {
                                    className: "btn-plain",
                                    onClick: () => i(""),
                                    "aria-label": "清空",
                                    children: e.jsx(ke, { size: 15 }),
                                }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    !u &&
                        e.jsx(ve, {
                            title: "搜点什么",
                            hint: "标题、简介、频道名都能搜",
                        }),
                    u &&
                        j.length === 0 &&
                        c.length === 0 &&
                        e.jsx(ve, { title: `没有找到「${t}」` }),
                    j.map((h) =>
                        e.jsxs(
                            "button",
                            {
                                className: "yt-channel-row btn-plain",
                                onClick: () => a.openChannel(h.id),
                                children: [
                                    e.jsx(ie, {
                                        src: Z(s, h.id),
                                        name: T(s, h.id),
                                        size: 52,
                                    }),
                                    e.jsxs("div", {
                                        className: "yt-channel-copy",
                                        children: [
                                            e.jsx("div", {
                                                className: "yt-channel-name",
                                                children: T(s, h.id),
                                            }),
                                            e.jsxs("div", {
                                                className: "yt-channel-meta",
                                                children: [
                                                    "@",
                                                    ye(s, h.id),
                                                    " · ",
                                                    (de(s, h.id).videos || [])
                                                        .length,
                                                    " 个内容",
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            h.id,
                        ),
                    ),
                    c.map((h) =>
                        e.jsx(
                            De,
                            {
                                video: h,
                                compact: !0,
                                onOpen: () => a.openWatch(h.ownerId, h.id),
                            },
                            h.id,
                        ),
                    ),
                ],
            }),
        ],
    });
}
const Nn = [
        ["home", "首页"],
        ["videos", "视频"],
        ["shorts", "Shorts"],
        ["posts", "帖子"],
    ],
    kn = [
        ["latest", "最新"],
        ["popular", "热门"],
        ["oldest", "最早"],
    ];
function Cn({ ownerId: s }) {
    var xe, be, we;
    const {
            state: a,
            tubeToggleSubscribe: t,
            tubeSetBell: i,
            tubeSetChannel: x,
            socialPatchAlt: u,
        } = Q(),
        c = ue(),
        { v: j, readOnly: h } = ge(),
        p = Ce(),
        n = Oe(`tube:${s}`),
        [r, w] = d.useState("videos"),
        [f, y] = d.useState("latest"),
        [b, A] = d.useState(!1),
        [o, z] = d.useState(!1),
        [F, _] = d.useState(!1),
        [H, E] = d.useState(!1),
        M = d.useRef(null),
        v = d.useRef(null),
        [m, O] = d.useState(!1),
        k = s === "me",
        $ = je(s),
        U = $ ? Ve(a, "youtube", s) : s,
        P = U === j,
        R = $ ? { ref: s } : {},
        S = de(a, s),
        g = (a.youtube.subscriptions || []).includes(s),
        B = ((xe = a.youtube.bells) == null ? void 0 : xe[s]) || "personalized",
        D = (S.videos || []).map((W) => ({ ...W, ownerId: s })),
        ee =
            ((be = a.youtube.live) == null ? void 0 : be.charId) === s
                ? a.youtube.live
                : null,
        ce = d.useMemo(() => {
            let W = D.filter((L) =>
                r === "shorts"
                    ? L.kind === "short"
                    : r === "videos"
                      ? L.kind !== "short"
                      : !0,
            );
            return (
                f === "popular"
                    ? (W = [...W].sort(
                          (L, C) => (C.views || 0) - (L.views || 0),
                      ))
                    : f === "oldest"
                      ? (W = [...W].sort(
                            (L, C) => (L.createdAt || 0) - (C.createdAt || 0),
                        ))
                      : (W = [...W].sort(
                            (L, C) => (C.createdAt || 0) - (L.createdAt || 0),
                        )),
                W
            );
        }, [D, r, f]),
        X = d.useRef(!1);
    d.useEffect(() => {
        P ||
            X.current ||
            $ ||
            S.subscribers != null ||
            !n.laneReady ||
            ((X.current = !0),
            (S.videos || []).length
                ? n.genChannel(s, { silent: !0 })
                : n.genBatch([s], { count: 3 }));
    }, [s, P, S.subscribers, n.laneReady]);
    const fe =
            S.about ||
            (k
                ? a.me.signature || ""
                : ((we = a.characters.find((W) => W.id === s)) == null
                      ? void 0
                      : we.signature) || ""),
        q =
            S.subscribers == null
                ? "订阅数未生成"
                : `${he(S.subscribers)} 位订阅者`,
        te = (W) => {
            $ ? u("youtube", U, $, W) : x(s, W);
        },
        l = async (W) => {
            var I;
            const L = (I = W.target.files) == null ? void 0 : I[0];
            if (!L) return;
            W.target.value = "";
            const C = await Vs(L, {
                aspect: Na(document.querySelector(".yt-banner"), 16 / 5),
                shape: "rounded",
                title: "横幅",
            });
            C && te({ banner: C });
        },
        V = async (W) => {
            var I;
            const L = (I = W.target.files) == null ? void 0 : I[0];
            if (!L) return;
            W.target.value = "";
            const C = await Vs(L, {
                aspect: 1,
                shape: "circle",
                title: "头像",
            });
            C && te({ avatar: C });
        },
        Y = async () => {
            if (P) {
                p("我的频道资料在「我的」里自己改");
                return;
            }
            if ($) {
                await n.genChannel(U, { ref: s });
                return;
            }
            await n.genBatch([U], { count: 3 });
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx($e, {
                title: e.jsx("div", { className: "yt-topbar-title" }),
                right: e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            "aria-label": "投屏",
                            onClick: () => p("没有可投屏的设备"),
                            children: e.jsx(dt, { size: 21 }),
                        }),
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            "aria-label": "搜索",
                            onClick: () => c.push({ name: "search" }),
                            children: e.jsx(cs, { size: 21 }),
                        }),
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            "aria-label": "更多",
                            onClick: () => _(!0),
                            children: e.jsx(We, { size: 21 }),
                        }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "yt-scroll",
                children: [
                    e.jsx("button", {
                        className: "yt-banner btn-plain",
                        onClick: () => {
                            var W;
                            return (W = M.current) == null ? void 0 : W.click();
                        },
                        "aria-label": "换横幅",
                        children: S.banner
                            ? e.jsx(ls, {
                                  src: S.banner,
                                  alt: "",
                                  className: "yt-banner-img",
                              })
                            : e.jsx("div", {
                                  className: "yt-banner-grid",
                                  children: Array.from(
                                      { length: 10 },
                                      (W, L) => {
                                          const C = us(`${s}_${L}`);
                                          return e.jsx(
                                              "span",
                                              {
                                                  style: {
                                                      background: `linear-gradient(${C.angle}deg, hsl(0 0% ${C.a + 8}%), hsl(0 0% ${C.b}%))`,
                                                  },
                                              },
                                              L,
                                          );
                                      },
                                  ),
                              }),
                    }),
                    e.jsx("input", {
                        ref: M,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: l,
                    }),
                    e.jsx("input", {
                        ref: v,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: V,
                    }),
                    e.jsx(Ht, {
                        open: m,
                        onClose: () => O(!1),
                        title: "频道头像",
                        ownerId: U === "me" ? "me" : U,
                        current: Z(a, s) || "",
                        onPick: (W) => te({ avatar: W }),
                        onUpload: () => {
                            var W;
                            return (W = v.current) == null ? void 0 : W.click();
                        },
                    }),
                    e.jsxs("div", {
                        className: "yt-ch-head",
                        children: [
                            e.jsxs("div", {
                                className: "yt-ch-id",
                                children: [
                                    e.jsx("button", {
                                        className: "btn-plain",
                                        onClick: () => O(!0),
                                        "aria-label": "换头像",
                                        children: e.jsx(ie, {
                                            src: Z(a, s),
                                            name: T(a, s),
                                            size: 86,
                                        }),
                                    }),
                                    e.jsx("div", {
                                        className: "yt-ch-name",
                                        children: T(a, s),
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "yt-ch-handle",
                                children: ["@", ye(a, s)],
                            }),
                            e.jsxs("div", {
                                className: "yt-ch-counts",
                                children: [q, " · ", D.length, " 个内容"],
                            }),
                            e.jsxs("button", {
                                className: `yt-ch-about btn-plain ${b ? "open" : ""}`,
                                onClick: () => A((W) => !W),
                                children: [
                                    fe || "这个频道还没有简介",
                                    !b &&
                                        e.jsx("span", {
                                            className: "yt-more",
                                            children: "…更多",
                                        }),
                                ],
                            }),
                            !k &&
                                fe &&
                                e.jsx(Le, {
                                    className: "yt-trans",
                                    charId: is(a, s),
                                    text: fe,
                                    known: S.aboutTr,
                                    labels: ["翻译简介", "隐藏翻译"],
                                }),
                            b &&
                                S.tagline &&
                                e.jsx("div", {
                                    className: "yt-ch-tagline",
                                    children: S.tagline,
                                }),
                            e.jsxs("div", {
                                className: "yt-ch-link",
                                children: ["litot.tube/@", ye(a, s)],
                            }),
                        ],
                    }),
                    P && !h
                        ? e.jsxs("div", {
                              className: "yt-ch-actions",
                              children: [
                                  e.jsx("button", {
                                      className: "yt-pill wide",
                                      onClick: () => E(!0),
                                      children: "编辑个人资料",
                                  }),
                                  e.jsx("button", {
                                      className: "yt-pill",
                                      onClick: () =>
                                          c.push({ name: "history" }),
                                      children: "历史记录",
                                  }),
                              ],
                          })
                        : e.jsxs("div", {
                              className: "yt-ch-actions",
                              children: [
                                  e.jsx("button", {
                                      className: `yt-subscribe ${g ? "on" : ""}`,
                                      onClick: () => (g ? z(!0) : t(s)),
                                      children: g
                                          ? e.jsxs(e.Fragment, {
                                                children: [
                                                    B === "none"
                                                        ? e.jsx(_a, {
                                                              size: 17,
                                                          })
                                                        : B === "all"
                                                          ? e.jsx(Ha, {
                                                                size: 17,
                                                            })
                                                          : e.jsx(ut, {
                                                                size: 17,
                                                            }),
                                                    e.jsx("span", {
                                                        children: "已订阅",
                                                    }),
                                                    e.jsx(Je, { size: 15 }),
                                                ],
                                            })
                                          : e.jsx("span", { children: "订阅" }),
                                  }),
                                  e.jsx("button", {
                                      className: "yt-pill",
                                      onClick: () => c.openDm(s),
                                      children: "私信",
                                  }),
                                  e.jsxs("button", {
                                      className: `yt-pill ${n.busy ? "is-busy" : ""}`,
                                      onClick: n.busy
                                          ? n.stop
                                          : () =>
                                                n.genVideo(U, {
                                                    kind: "video",
                                                    ...R,
                                                }),
                                      children: [
                                          n.busy
                                              ? e.jsx(Ee, { size: 15 })
                                              : e.jsx(et, { size: 15 }),
                                          e.jsx("span", {
                                              children: n.busy
                                                  ? "停止"
                                                  : "发一期",
                                          }),
                                      ],
                                  }),
                                  e.jsxs("button", {
                                      className: "yt-pill",
                                      disabled: n.busy,
                                      onClick: Y,
                                      children: [
                                          e.jsx(He, { size: 15 }),
                                          e.jsx("span", {
                                              children: $ ? "资料" : "刷新主页",
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                    ee &&
                        e.jsxs("button", {
                            className: "yt-ch-live btn-plain",
                            onClick: () => c.openLive(s),
                            children: [
                                e.jsxs("span", {
                                    className: "yt-badge-live",
                                    children: [
                                        e.jsx("span", {
                                            className: "yt-live-dot",
                                        }),
                                        "直播中",
                                    ],
                                }),
                                e.jsx("span", { children: ee.title }),
                            ],
                        }),
                    e.jsx("div", {
                        className: "yt-ch-tabs",
                        children: Nn.map(([W, L]) =>
                            e.jsx(
                                "button",
                                {
                                    className: r === W ? "on" : "",
                                    onClick: () => w(W),
                                    children: L,
                                },
                                W,
                            ),
                        ),
                    }),
                    r === "posts"
                        ? e.jsx(wn, { ownerId: s })
                        : e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("div", {
                                      className: "yt-sorts",
                                      children: kn.map(([W, L]) =>
                                          e.jsx(
                                              "button",
                                              {
                                                  className: `yt-sort ${f === W ? "on" : ""}`,
                                                  onClick: () => y(W),
                                                  children: L,
                                              },
                                              W,
                                          ),
                                      ),
                                  }),
                                  ce.length === 0
                                      ? e.jsx(ve, {
                                            title:
                                                r === "shorts"
                                                    ? "还没有短视频"
                                                    : "这个频道还没有内容",
                                            hint: P
                                                ? void 0
                                                : "点上面的「发一期」",
                                        })
                                      : r === "shorts"
                                        ? e.jsx("div", {
                                              className: "sh-grid three",
                                              children: ce.map((W) =>
                                                  e.jsx(
                                                      Rs,
                                                      {
                                                          video: W,
                                                          onOpen: () =>
                                                              c.push({
                                                                  name: "watch",
                                                                  ownerId: s,
                                                                  videoId: W.id,
                                                                  list: ce.map(
                                                                      (L) =>
                                                                          L.id,
                                                                  ),
                                                              }),
                                                      },
                                                      W.id,
                                                  ),
                                              ),
                                          })
                                        : ce.map((W) =>
                                              e.jsx(
                                                  De,
                                                  {
                                                      video: W,
                                                      compact: !0,
                                                      onOpen: () =>
                                                          c.openWatch(s, W.id),
                                                  },
                                                  W.id,
                                              ),
                                          ),
                              ],
                          }),
                ],
            }),
            e.jsx(qe, {
                open: o,
                onClose: () => z(!1),
                title: "通知",
                message: `${T(a, s)} 上新内容时`,
                actions: [
                    { label: "全部通知", onClick: () => i(s, "all") },
                    {
                        label: "个性化通知",
                        onClick: () => i(s, "personalized"),
                    },
                    { label: "不接收通知", onClick: () => i(s, "none") },
                    { label: "取消订阅", destructive: !0, onClick: () => t(s) },
                ],
            }),
            e.jsx(qe, {
                open: F,
                onClose: () => _(!1),
                title: "频道",
                actions: (k
                    ? [
                          !h && {
                              label: "编辑频道资料 / 生成方向",
                              onClick: () => E(!0),
                          },
                          {
                              label: "分享到聊天",
                              onClick: () =>
                                  c.share(Ys(a, s), s !== "me" ? s : null),
                          },
                          !h && {
                              label: "换横幅图",
                              onClick: () => {
                                  var W;
                                  return (W = M.current) == null
                                      ? void 0
                                      : W.click();
                              },
                          },
                          !h && { label: "换头像", onClick: () => O(!0) },
                      ]
                    : [
                          {
                              label: n.busy ? "停止生成" : "生成一期短视频",
                              onClick: () =>
                                  n.busy
                                      ? n.stop()
                                      : n.genVideo(U, { kind: "short", ...R }),
                          },
                          !h && {
                              label: "资料 / 生成方向",
                              onClick: () => E(!0),
                          },
                          {
                              label: "分享到聊天",
                              onClick: () =>
                                  c.share(Ys(a, s), s !== "me" ? s : null),
                          },
                          !h && {
                              label: "换横幅图",
                              onClick: () => {
                                  var W;
                                  return (W = M.current) == null
                                      ? void 0
                                      : W.click();
                              },
                          },
                          !h && { label: "换头像", onClick: () => O(!0) },
                          !h &&
                              $ &&
                              (() => {
                                  const W = st(a, "youtube", U).find(
                                      (L) => L.id === $,
                                  );
                                  return (
                                      !!(W != null && W.fromGen) &&
                                      W.linked === !0
                                  );
                              })() && {
                                  label: "解除绑定",
                                  onClick: () => {
                                      (u("youtube", U, $, { linked: !1 }),
                                          p("已解除绑定"),
                                          c.pop());
                                  },
                              },
                      ]
                ).filter(Boolean),
            }),
            e.jsx(Oa, {
                open: H && !h,
                onClose: () => E(!1),
                platform: "youtube",
                data: S,
                isMe: k,
                isAlt: !!$,
                title: `@${ye(a, s)}`,
                avatarNode: e.jsx(ie, {
                    src: Z(a, s),
                    name: T(a, s),
                    size: 52,
                }),
                onPickAvatar: () => O(!0),
                onPickBanner: () => {
                    var W;
                    return (W = M.current) == null ? void 0 : W.click();
                },
                onSave: (W) => te(W),
            }),
        ],
    });
}
function wn({ ownerId: s }) {
    var u, c, j, h, p;
    const { state: a } = Q(),
        t = (de(a, s).posts || []).map((n) => ({ ...n, tube: !0 })),
        i =
            s === "me"
                ? ((c = (u = a.insta) == null ? void 0 : u.me) == null
                      ? void 0
                      : c.posts) || []
                : ((p =
                      (h = (j = a.insta) == null ? void 0 : j.chars) == null
                          ? void 0
                          : h[s]) == null
                      ? void 0
                      : p.posts) || [],
        x = [...t, ...i].sort(
            (n, r) => (r.createdAt || 0) - (n.createdAt || 0),
        );
    return x.length
        ? e.jsx("div", {
              className: "yt-posts",
              children: x.slice(0, 30).map((n) => {
                  var r, w, f;
                  return n.tube
                      ? e.jsx(qs, { ownerId: s, post: n }, n.id)
                      : e.jsx(
                            qs,
                            {
                                ownerId: s,
                                mirror: !0,
                                post: {
                                    id: n.id,
                                    createdAt: n.createdAt,
                                    likes: n.likes || 0,
                                    comments: n.comments || [],
                                    text:
                                        n.kind === "textcard"
                                            ? [
                                                  (r = n.card) == null
                                                      ? void 0
                                                      : r.title,
                                                  (w = n.card) == null
                                                      ? void 0
                                                      : w.body,
                                              ].filter(Boolean).join(`
`)
                                            : n.body || n.caption || "",
                                    image:
                                        (Array.isArray(n.media) &&
                                            ((f = n.media[0]) == null
                                                ? void 0
                                                : f.ref)) ||
                                        n.imgDataUrl ||
                                        null,
                                },
                            },
                            n.id,
                        );
              }),
          })
        : e.jsx(ve, { title: "还没有帖子", hint: "帖子与 Insta 那边同源" });
}
function wt({ ownerId: s, video: a, className: t, up: i = !1, children: x }) {
    const { state: u } = Q(),
        c = ue(),
        j = ge(),
        [h, p] = d.useState(null),
        n = () =>
            c.share(
                pt(u, s, a),
                s !== "me" && !String(s).startsWith("alt:") ? s : null,
            );
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("button", {
                className: t,
                "aria-haspopup": "menu",
                onClick: (r) => {
                    (r.stopPropagation(),
                        j.readOnly ? n() : p(r.currentTarget));
                },
                "data-up": i ? "1" : void 0,
                children: x,
            }),
            h &&
                e.jsx(Cs, {
                    theme: "yt",
                    anchor: h,
                    width: 220,
                    onClose: () => p(null),
                    items: [
                        {
                            key: "post",
                            label: "创建帖子",
                            icon: e.jsx(Ua, { size: 20, strokeWidth: 1.7 }),
                            onClick: () => c.sharePost(s, a.id),
                        },
                        {
                            key: "chat",
                            label: "发送到聊天",
                            icon: e.jsx(rs, { size: 20, strokeWidth: 1.7 }),
                            onClick: n,
                        },
                    ],
                }),
        ],
    });
}
function St({ ownerId: s, videoId: a, snap: t, onOpen: i, compact: x = !1 }) {
    const { state: u } = Q(),
        c = (de(u, s).videos || []).find((h) => h.id === a),
        j = c || t || {};
    return e.jsxs("div", {
        role: "button",
        tabIndex: 0,
        className: `yt-pv${x ? " compact" : ""}${c ? "" : " gone"}`,
        onClick: (h) => {
            (h.stopPropagation(), c && (i == null || i()));
        },
        children: [
            e.jsx(Fe, {
                video: j,
                className: "yt-pv-thumb",
                children: j.duration
                    ? e.jsx("span", {
                          className: "yt-dur",
                          children:
                              j.kind === "short" ? "Shorts" : ze(j.duration),
                      })
                    : null,
            }),
            e.jsxs("div", {
                className: "yt-pv-meta",
                children: [
                    e.jsx("b", { children: j.title || "视频已不可用" }),
                    e.jsx("span", {
                        children: [
                            c ? T(u, s) : t == null ? void 0 : t.channel,
                            j.views != null ? `${he(j.views)} 次观看` : "",
                            j.createdAt ? Se(j.createdAt) : "",
                        ]
                            .filter(Boolean)
                            .join(" · "),
                    }),
                ],
            }),
        ],
    });
}
function qs({ ownerId: s, post: a, mirror: t = !1 }) {
    const { state: i, patch: x } = Q(),
        u = ue(),
        c = ge(),
        j = Oe(`tube:post:${a.id}`),
        h = mt(),
        [p, n] = d.useState(null),
        [r, w] = d.useState(!1),
        f = d.useMemo(() => {
            const o = [...(a.comments || [])].sort(
                    (M, v) => (M.createdAt || 0) - (v.createdAt || 0),
                ),
                z = new Set(o.map((M) => M.id)),
                F = o.filter((M) => !M.replyToId || !z.has(M.replyToId)),
                _ = (M) => o.filter((v) => v.replyToId === M),
                H = [],
                E = (M, v) => {
                    (H.push({ ...M, depth: Math.min(v, 1) }),
                        _(M.id).forEach((m) => E(m, v + 1)));
                };
            return (F.forEach((M) => E(M, 0)), H);
        }, [a.comments]),
        y = !!a.likedByMe,
        b = (o) =>
            x((z) => {
                var H;
                const F = z.youtube || {},
                    _ = (E) => ({
                        ...E,
                        posts: ((E == null ? void 0 : E.posts) || []).map(
                            (M) => (M.id === a.id ? o(M) : M),
                        ),
                    });
                return s === "me"
                    ? { youtube: { ...F, me: _(F.me) } }
                    : {
                          youtube: {
                              ...F,
                              channels: {
                                  ...F.channels,
                                  [s]: _(
                                      (H = F.channels) == null ? void 0 : H[s],
                                  ),
                              },
                          },
                      };
            }),
        A = () =>
            x((o) => {
                var _;
                const z = o.youtube || {},
                    F = (H) => ({
                        ...H,
                        posts: ((H == null ? void 0 : H.posts) || []).filter(
                            (E) => E.id !== a.id,
                        ),
                    });
                return s === "me"
                    ? { youtube: { ...z, me: F(z.me) } }
                    : {
                          youtube: {
                              ...z,
                              channels: {
                                  ...z.channels,
                                  [s]: F(
                                      (_ = z.channels) == null ? void 0 : _[s],
                                  ),
                              },
                          },
                      };
            });
    return e.jsxs("article", {
        className: "yt-cpost",
        children: [
            e.jsxs("header", {
                className: "yt-cpost-head",
                children: [
                    e.jsx(ie, { src: Z(i, s), name: T(i, s), size: 36 }),
                    e.jsxs("div", {
                        className: "yt-cpost-who",
                        children: [
                            e.jsx("b", { children: T(i, s) }),
                            e.jsx("span", { children: Se(a.createdAt) }),
                        ],
                    }),
                    !c.readOnly &&
                        s === "me" &&
                        !t &&
                        e.jsx("button", {
                            className: "yt-icon-btn",
                            "aria-label": "更多",
                            onClick: (o) => n(o.currentTarget),
                            children: e.jsx(We, { size: 18 }),
                        }),
                ],
            }),
            a.text
                ? e.jsx("div", { className: "yt-cpost-text", children: a.text })
                : null,
            a.image
                ? e.jsx("div", {
                      className: "yt-cpost-img",
                      children: e.jsx(ls, { src: a.image, alt: "" }),
                  })
                : null,
            a.videoRef &&
                e.jsx(St, {
                    ownerId: a.videoRef.ownerId,
                    videoId: a.videoRef.videoId,
                    snap: a.video,
                    onOpen: () =>
                        u.openWatch(a.videoRef.ownerId, a.videoRef.videoId),
                }),
            e.jsxs("div", {
                className: "yt-cpost-acts",
                children: [
                    e.jsxs("button", {
                        className: `btn-plain${y ? " on" : ""}`,
                        disabled: t,
                        onClick: () =>
                            b((o) => ({
                                ...o,
                                likedByMe: !o.likedByMe,
                                likedAt: o.likedByMe ? 0 : Date.now(),
                            })),
                        "aria-label": "赞",
                        children: [
                            e.jsx(Pe, {
                                size: 17,
                                fill: y ? "currentColor" : "none",
                            }),
                            e.jsx("span", {
                                children:
                                    he((a.likes || 0) + (y ? 1 : 0)) || "",
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "btn-plain",
                        "aria-label": "踩",
                        children: e.jsx(Ts, { size: 17 }),
                    }),
                    e.jsxs("button", {
                        className: "btn-plain",
                        "aria-label": "评论",
                        "aria-expanded": r,
                        onClick: () => w((o) => !o),
                        children: [
                            e.jsx(Ya, { size: 17 }),
                            e.jsx("span", {
                                children: (a.comments || []).length || "",
                            }),
                        ],
                    }),
                ],
            }),
            r &&
                e.jsx("div", {
                    className: "yt-cpost-cmts",
                    children: f.length
                        ? f.map((o) =>
                              e.jsxs(
                                  "div",
                                  {
                                      className: `yt-comment ${o.depth === 1 ? "is-reply" : ""}`,
                                      children: [
                                          e.jsx("button", {
                                              type: "button",
                                              className: "btn-plain yt-c-av",
                                              onClick: () => h(o),
                                              "aria-label": "打开频道",
                                              children: e.jsx(ie, {
                                                  src: ns(i, o),
                                                  name: Be(i, o).replace(
                                                      /^@/,
                                                      "",
                                                  ),
                                                  size: o.depth === 1 ? 24 : 28,
                                              }),
                                          }),
                                          e.jsxs("div", {
                                              className: "yt-comment-body",
                                              children: [
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-comment-head",
                                                      children: [
                                                          e.jsx("span", {
                                                              className:
                                                                  "yt-comment-name",
                                                              children: Be(
                                                                  i,
                                                                  o,
                                                              ),
                                                          }),
                                                          e.jsx("span", {
                                                              className:
                                                                  "yt-comment-time",
                                                              children: Se(
                                                                  o.createdAt,
                                                              ),
                                                          }),
                                                      ],
                                                  }),
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-comment-text",
                                                      children: [
                                                          o.replyToName &&
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "yt-comment-at",
                                                                  children: [
                                                                      As(
                                                                          i,
                                                                          f,
                                                                          o,
                                                                      ),
                                                                      " ",
                                                                  ],
                                                              }),
                                                          e.jsx(ds, {
                                                              text: o.text,
                                                          }),
                                                      ],
                                                  }),
                                                  o.author !== "me" &&
                                                      e.jsx(Le, {
                                                          className: "yt-trans",
                                                          charId:
                                                              o.author ===
                                                              "char"
                                                                  ? o.charId
                                                                  : null,
                                                          text: o.text,
                                                          known: o.tr,
                                                          labels: [
                                                              "翻译成中文",
                                                              "隐藏翻译",
                                                          ],
                                                      }),
                                              ],
                                          }),
                                      ],
                                  },
                                  o.id,
                              ),
                          )
                        : e.jsx("div", {
                              className: "yt-cpost-empty",
                              children: "暂无评论。",
                          }),
                }),
            p &&
                e.jsx(Cs, {
                    theme: "yt",
                    anchor: p,
                    width: 200,
                    onClose: () => n(null),
                    items: [
                        {
                            key: "gen",
                            label: j.busy ? "停止生成" : "刷新互动",
                            icon: e.jsx(He, { size: 20, strokeWidth: 1.7 }),
                            onClick: () =>
                                j.busy
                                    ? j.stop()
                                    : j.genPostReaction(s, a.id, a),
                        },
                        {
                            key: "del",
                            label: "删除",
                            danger: !0,
                            icon: e.jsx(os, { size: 20, strokeWidth: 1.7 }),
                            onClick: A,
                        },
                    ],
                }),
        ],
    });
}
function Sn({ ownerId: s, videoId: a }) {
    const { state: t, patch: i } = Q(),
        x = Oe("tube:post"),
        u = ue(),
        c = Ce(),
        [j, h] = d.useState(""),
        p = (de(t, s).videos || []).find((r) => r.id === a),
        n = () => {
            if (!p) return;
            const r = {
                id: pe("ytp_"),
                createdAt: Date.now(),
                text: j.trim().slice(0, 1e3),
                likes: 0,
                comments: [],
                videoRef: { ownerId: s, videoId: a },
                video: {
                    title: p.title,
                    channel: T(t, s),
                    duration: p.duration,
                    kind: p.kind,
                    views: p.views,
                    createdAt: p.createdAt,
                    thumb: p.thumb || null,
                    cover: p.cover || "",
                    id: p.id,
                },
            };
            (i((w) => {
                var f, y, b;
                return {
                    youtube: {
                        ...w.youtube,
                        me: {
                            ...(((f = w.youtube) == null ? void 0 : f.me) ||
                                {}),
                            posts: [
                                r,
                                ...(((b =
                                    (y = w.youtube) == null ? void 0 : y.me) ==
                                null
                                    ? void 0
                                    : b.posts) || []),
                            ],
                        },
                    },
                };
            }),
                c("已发布到你的频道"),
                x.genPostReaction("me", r.id, r),
                u.pop());
        };
    return e.jsxs("div", {
        className: "yt-page yt-newpost",
        children: [
            e.jsxs("header", {
                className: "yt-np-bar",
                children: [
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        onClick: u.pop,
                        "aria-label": "关闭",
                        children: e.jsx(ke, { size: 22 }),
                    }),
                    e.jsx("div", {
                        className: "yt-topbar-title",
                        children: "创建帖子",
                    }),
                    e.jsx("button", {
                        className: "yt-np-post btn-plain",
                        disabled: !p,
                        onClick: n,
                        children: "发布",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "yt-np-body",
                children: [
                    e.jsxs("div", {
                        className: "yt-np-who",
                        children: [
                            e.jsx(ie, {
                                src: Z(t, "me"),
                                name: T(t, "me"),
                                size: 36,
                            }),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: T(t, "me") }),
                                    e.jsxs("span", {
                                        className: "yt-np-vis",
                                        children: [
                                            e.jsx(Ka, {
                                                size: 12,
                                                strokeWidth: 2,
                                            }),
                                            "公开",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("textarea", {
                        className: "yt-np-input",
                        rows: 4,
                        autoFocus: !0,
                        maxLength: 1e3,
                        value: j,
                        onChange: (r) => h(r.target.value),
                        placeholder: "分享你的想法",
                    }),
                    p
                        ? e.jsx(St, { ownerId: s, videoId: a, compact: !0 })
                        : e.jsx(ve, { title: "这期视频已不可用" }),
                ],
            }),
        ],
    });
}
function Mn({ ownerId: s, videoId: a, list: t = null }) {
    const { state: i } = Q(),
        x = ue(),
        u = (de(i, s).videos || []).find((c) => c.id === a);
    return (u == null ? void 0 : u.kind) === "short"
        ? e.jsx(kt, {
              startId: a,
              onExit: x.pop,
              channel: Array.isArray(t) ? { ownerId: s, list: t } : null,
          })
        : e.jsx($n, { ownerId: s, videoId: a });
}
function $n({ ownerId: s, videoId: a }) {
    var te;
    const {
            state: t,
            tubeRateVideo: i,
            tubeMarkWatched: x,
            tubeToggleSubscribe: u,
            tubeToggleWatchLater: c,
        } = Q(),
        j = ue(),
        h = Ce(),
        p = Oe(),
        n = de(t, s),
        r = (n.videos || []).find((l) => l.id === a),
        w = (t.youtube.history || []).find((l) => l.videoId === a),
        [f, y] = d.useState(() => {
            const l = Number(w == null ? void 0 : w.progress) || 0;
            return r && l >= r.duration - 2 ? 0 : l;
        }),
        [b, A] = d.useState(!0),
        [o, z] = d.useState(1),
        [F, _] = d.useState(!1),
        [H, E] = d.useState(!1),
        [M, v] = d.useState(!1),
        [m, O] = d.useState(!0),
        k = d.useRef(null),
        $ = d.useRef(null),
        U = d.useRef({ t: 0 });
    U.current.t = f;
    const P = Js((r == null ? void 0 : r.mediaRef) || null),
        R = !!(r != null && r.mediaRef && P);
    if (
        (d.useEffect(() => {
            if (R || !b || !r) return;
            const l = setInterval(() => {
                y((V) => {
                    const Y = V + o;
                    return Y >= r.duration ? (A(!1), r.duration) : Y;
                });
            }, 1e3);
            return () => clearInterval(l);
        }, [R, b, o, r == null ? void 0 : r.duration]),
        d.useEffect(() => {
            const l = $.current;
            l &&
                ((l.playbackRate = o),
                (l.muted = F),
                b ? l.play().catch(() => A(!1)) : l.pause());
        }, [R, b, o, F]),
        d.useEffect(
            () => () => {
                r && x(s, a, Math.floor(U.current.t));
            },
            [],
        ),
        d.useEffect(() => {
            if (!m) return;
            const l = setTimeout(() => O(!1), 2600);
            return () => clearTimeout(l);
        }, [m, f]),
        !r)
    )
        return e.jsxs(e.Fragment, {
            children: [
                e.jsx($e, { title: "视频不见了" }),
                e.jsx(ve, { title: "这期已经被删了" }),
            ],
        });
    const S = (te = t.youtube.likes) == null ? void 0 : te[`${s}:${a}`],
        g = (t.youtube.subscriptions || []).includes(s),
        B = (t.youtube.watchLater || []).some((l) => l.videoId === a),
        D = Math.min(100, (f / Math.max(1, r.duration)) * 100),
        ee = [...(r.chapters || [])].reverse().find((l) => l.at <= f),
        ce = r.scenes || [],
        X = [...ce].reverse().find((l) => l.at <= f) || ce[0] || null,
        fe = Ue(t)
            .filter((l) => l.id !== a)
            .slice(0, 8),
        q = (l) => {
            var we, W;
            const V = k.current;
            if (!V) return;
            const Y = V.getBoundingClientRect(),
                xe =
                    ((((W = (we = l.touches) == null ? void 0 : we[0]) == null
                        ? void 0
                        : W.clientX) ?? l.clientX) -
                        Y.left) /
                    Y.width,
                be = Math.max(
                    0,
                    Math.min(r.duration, Math.round(xe * r.duration)),
                );
            (y(be), $.current && ($.current.currentTime = be), O(!0));
        };
    return e.jsxs("div", {
        className: `yt-watch ${H ? "wide" : ""}`,
        children: [
            e.jsx("div", {
                className: "yt-player-wrap",
                children: e.jsxs("div", {
                    className: "yt-player",
                    onClick: () => O((l) => !l),
                    children: [
                        R
                            ? e.jsx("video", {
                                  ref: $,
                                  src: P,
                                  className: "yt-player-media",
                                  playsInline: !0,
                                  preload: "metadata",
                                  onTimeUpdate: (l) =>
                                      y(
                                          Math.floor(
                                              l.currentTarget.currentTime,
                                          ),
                                      ),
                                  onEnded: () => A(!1),
                              })
                            : e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx(Fe, {
                                          video: r,
                                          className: "yt-player-bg",
                                          showCover: !1,
                                      }),
                                      ((X == null ? void 0 : X.shot) ||
                                          r.cover ||
                                          !r.thumb) &&
                                          e.jsxs("div", {
                                              className: `yt-player-frame ${m || !b ? "is-dim" : ""}`,
                                              children: [
                                                  e.jsxs("span", {
                                                      className:
                                                          "yt-player-frame-tag",
                                                      children: [
                                                          e.jsx(ks, {
                                                              size: 12,
                                                          }),
                                                          "画面",
                                                      ],
                                                  }),
                                                  X != null && X.shot
                                                      ? e.jsx(
                                                            "p",
                                                            {
                                                                children:
                                                                    X.shot,
                                                            },
                                                            X.at,
                                                        )
                                                      : r.cover
                                                        ? e.jsx(
                                                              "p",
                                                              {
                                                                  className:
                                                                      "is-cover",
                                                                  children:
                                                                      r.cover,
                                                              },
                                                              "cover",
                                                          )
                                                        : e.jsx(
                                                              "p",
                                                              {
                                                                  className:
                                                                      "is-empty",
                                                                  children:
                                                                      "这一期没有画面描述",
                                                              },
                                                              "none",
                                                          ),
                                              ],
                                          }),
                                  ],
                              }),
                        e.jsxs("div", {
                            className: `yt-player-ui ${m || !b ? "show" : ""}`,
                            children: [
                                e.jsx("button", {
                                    className: "yt-player-close",
                                    onClick: (l) => {
                                        (l.stopPropagation(), j.pop());
                                    },
                                    "aria-label": "返回",
                                    children: e.jsx(Ze, { size: 24 }),
                                }),
                                e.jsxs("div", {
                                    className: "yt-player-top-right",
                                    children: [
                                        e.jsx("button", {
                                            className: "yt-player-btn",
                                            onClick: (l) => {
                                                (l.stopPropagation(),
                                                    _((V) => !V));
                                            },
                                            "aria-label": "静音",
                                            children: F
                                                ? e.jsx(qa, { size: 19 })
                                                : e.jsx(Xa, { size: 19 }),
                                        }),
                                        e.jsxs("button", {
                                            className: "yt-player-btn",
                                            onClick: (l) => {
                                                (l.stopPropagation(),
                                                    z((V) =>
                                                        V === 1
                                                            ? 1.5
                                                            : V === 1.5
                                                              ? 2
                                                              : 1,
                                                    ));
                                            },
                                            children: [o, "x"],
                                        }),
                                        e.jsx("button", {
                                            className: "yt-player-btn",
                                            onClick: (l) => {
                                                (l.stopPropagation(),
                                                    E((V) => !V));
                                            },
                                            "aria-label": "全屏",
                                            children: e.jsx(Ga, { size: 19 }),
                                        }),
                                    ],
                                }),
                                e.jsx("button", {
                                    className: "yt-player-play",
                                    onClick: (l) => {
                                        (l.stopPropagation(), A((V) => !V));
                                    },
                                    "aria-label": b ? "暂停" : "播放",
                                    children: b
                                        ? e.jsx(Za, {
                                              size: 30,
                                              fill: "#fff",
                                              strokeWidth: 0,
                                          })
                                        : e.jsx(ws, {
                                              size: 30,
                                              fill: "#fff",
                                              strokeWidth: 0,
                                          }),
                                }),
                            ],
                        }),
                        ee &&
                            e.jsx("div", {
                                className: "yt-player-chapter",
                                children: ee.title,
                            }),
                        e.jsxs("div", {
                            className: "yt-player-bar",
                            ref: k,
                            onClick: (l) => {
                                (l.stopPropagation(), q(l));
                            },
                            children: [
                                e.jsx("span", { className: "yt-player-track" }),
                                e.jsx("span", {
                                    className: "yt-player-fill",
                                    style: { width: `${D}%` },
                                }),
                                ce.map((l) =>
                                    e.jsx(
                                        "span",
                                        {
                                            className: "yt-player-tick",
                                            style: {
                                                left: `${(l.at / Math.max(1, r.duration)) * 100}%`,
                                            },
                                        },
                                        l.at,
                                    ),
                                ),
                                e.jsx("span", {
                                    className: "yt-player-knob",
                                    style: { left: `${D}%` },
                                }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "yt-player-time",
                            children: [ze(f), " / ", ze(r.duration)],
                        }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "yt-scroll yt-watch-scroll",
                children: [
                    e.jsxs("button", {
                        className: "yt-watch-title btn-plain",
                        onClick: () => v(!0),
                        children: [
                            e.jsx("span", { children: r.title }),
                            e.jsxs("div", {
                                className: "yt-watch-sub",
                                children: [
                                    he(r.views),
                                    " 次观看 · ",
                                    Se(r.createdAt),
                                    " ",
                                    e.jsx(Je, { size: 14 }),
                                ],
                            }),
                        ],
                    }),
                    s !== "me" &&
                        e.jsx(Le, {
                            className: "yt-trans yt-trans-title",
                            charId: is(t, s),
                            text: r.title,
                            known: r.titleTr,
                            labels: ["翻译标题", "隐藏翻译"],
                        }),
                    e.jsxs("div", {
                        className: "yt-actions",
                        children: [
                            e.jsxs("div", {
                                className: "yt-action-pair",
                                children: [
                                    e.jsxs("button", {
                                        className: `yt-action ${S === "up" ? "on" : ""}`,
                                        onClick: () => i(s, a, "up"),
                                        children: [
                                            e.jsx(Pe, { size: 19 }),
                                            e.jsx("span", {
                                                children: he(
                                                    (r.likes || 0) +
                                                        (S === "up" ? 1 : 0),
                                                ),
                                            }),
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: "yt-action-split",
                                    }),
                                    e.jsx("button", {
                                        className: `yt-action ${S === "down" ? "on" : ""}`,
                                        onClick: () => i(s, a, "down"),
                                        children: e.jsx(Ts, { size: 19 }),
                                    }),
                                ],
                            }),
                            e.jsxs(wt, {
                                ownerId: s,
                                video: r,
                                className: "yt-action",
                                children: [
                                    e.jsx(ct, { size: 19 }),
                                    e.jsx("span", { children: "分享" }),
                                ],
                            }),
                            e.jsxs("button", {
                                className: "yt-action",
                                onClick: () => h("已存到本地（模拟）"),
                                children: [
                                    e.jsx(Ja, { size: 19 }),
                                    e.jsx("span", { children: "下载" }),
                                ],
                            }),
                            e.jsxs("button", {
                                className: `yt-action ${B ? "on" : ""}`,
                                onClick: () => c(s, a),
                                children: [
                                    e.jsx(Ms, { size: 19 }),
                                    e.jsx("span", {
                                        children: B ? "已保存" : "保存",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "yt-watch-owner",
                        children: [
                            e.jsxs("button", {
                                className: "btn-plain yt-watch-owner-main",
                                onClick: () => j.openChannel(s),
                                children: [
                                    e.jsx(ie, {
                                        src: Z(t, s),
                                        name: T(t, s),
                                        size: 40,
                                    }),
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("div", {
                                                className:
                                                    "yt-watch-owner-name",
                                                children: T(t, s),
                                            }),
                                            e.jsx("div", {
                                                className:
                                                    "yt-watch-owner-meta",
                                                children:
                                                    n.subscribers == null
                                                        ? "订阅数未生成"
                                                        : `${he(n.subscribers)} 位订阅者`,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            s !== "me" &&
                                e.jsx("button", {
                                    className: `yt-subscribe sm ${g ? "on" : ""}`,
                                    onClick: () => u(s),
                                    children: g
                                        ? e.jsxs(e.Fragment, {
                                              children: [
                                                  e.jsx(ut, { size: 15 }),
                                                  e.jsx("span", {
                                                      children: "已订阅",
                                                  }),
                                              ],
                                          })
                                        : e.jsx("span", { children: "订阅" }),
                                }),
                        ],
                    }),
                    e.jsx(An, {
                        ownerId: s,
                        video: r,
                        onGen: (l) =>
                            p.genReaction(
                                s,
                                (l == null ? void 0 : l.next) || r,
                                l || {},
                            ),
                        onStop: p.stop,
                        genBusy: p.busy,
                    }),
                    e.jsx("div", {
                        className: "yt-sec-title",
                        children: "接下来播放",
                    }),
                    fe.map((l) =>
                        e.jsx(
                            De,
                            {
                                video: l,
                                compact: !0,
                                onOpen: () =>
                                    j.push({
                                        name: "watch",
                                        ownerId: l.ownerId,
                                        videoId: l.id,
                                    }),
                            },
                            l.id,
                        ),
                    ),
                ],
            }),
            e.jsx(Ut, {
                open: M,
                onClose: () => v(!1),
                title: "简介",
                children: e.jsxs("div", {
                    className: "yt-desc-sheet",
                    children: [
                        e.jsx("div", {
                            className: "yt-desc-title",
                            children: r.title,
                        }),
                        e.jsxs("div", {
                            className: "yt-desc-stats",
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", { children: he(r.views) }),
                                        "次观看",
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", {
                                            children: he(r.likes || 0),
                                        }),
                                        "个赞",
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("b", {
                                            children: new Date(
                                                r.createdAt,
                                            ).toLocaleDateString("zh-CN"),
                                        }),
                                        "发布",
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "yt-desc-body",
                            children: r.description
                                ? e.jsx(ds, { text: r.description })
                                : "这一期没有写简介。",
                        }),
                        s !== "me" &&
                            r.description &&
                            e.jsx(Le, {
                                className: "yt-trans",
                                charId: is(t, s),
                                text: r.description,
                                known: r.descriptionTr,
                                labels: ["翻译简介", "隐藏翻译"],
                            }),
                        ce.length > 0 &&
                            e.jsxs(e.Fragment, {
                                children: [
                                    e.jsx("div", {
                                        className: "yt-sec-title",
                                        children: "画面",
                                    }),
                                    ce.map((l, V) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className:
                                                    "yt-chapter btn-plain",
                                                onClick: () => {
                                                    (y(l.at), v(!1), A(!0));
                                                },
                                                children: [
                                                    e.jsx("span", {
                                                        className:
                                                            "yt-chapter-at",
                                                        children: ze(l.at),
                                                    }),
                                                    e.jsx("span", {
                                                        children: l.shot,
                                                    }),
                                                ],
                                            },
                                            V,
                                        ),
                                    ),
                                ],
                            }),
                        (r.chapters || []).length > 0 &&
                            e.jsxs(e.Fragment, {
                                children: [
                                    e.jsx("div", {
                                        className: "yt-sec-title",
                                        children: "章节",
                                    }),
                                    r.chapters.map((l, V) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className:
                                                    "yt-chapter btn-plain",
                                                onClick: () => {
                                                    (y(l.at), v(!1), A(!0));
                                                },
                                                children: [
                                                    e.jsx("span", {
                                                        className:
                                                            "yt-chapter-at",
                                                        children: ze(l.at),
                                                    }),
                                                    e.jsx("span", {
                                                        children: l.title,
                                                    }),
                                                ],
                                            },
                                            V,
                                        ),
                                    ),
                                ],
                            }),
                    ],
                }),
            }),
        ],
    });
}
const Tn = [
    ["top", "最热"],
    ["new", "最新"],
];
function Mt(s, a, t = "top", i = null) {
    const { state: x, tubeAppendComments: u, tubeUpdateVideo: c } = Q(),
        [j, h] = d.useState(""),
        [p, n] = d.useState(null),
        r = d.useRef(null),
        w = zs(),
        f = it({
            value: j,
            setValue: h,
            candidates: w,
            inputRef: r,
            skin: "tube",
        });
    return {
        rows: d.useMemo(() => {
            const o = Aa(a.comments || []);
            return t !== "top"
                ? o
                : o
                      .filter((F) => F.depth === 0)
                      .sort((F, _) => (_.likes || 0) - (F.likes || 0))
                      .flatMap((F) => [
                          F,
                          ...o.filter(
                              (_) => _.depth === 1 && _.rootId === F.id,
                          ),
                      ]);
        }, [a.comments, t]),
        txt: j,
        setTxt: h,
        replyTo: p,
        setReplyTo: n,
        inputRef: r,
        mention: f,
        send: () => {
            if (!j.trim()) return;
            const o = j.trim(),
                z = pe("yc_"),
                F = lt(o, w);
            (u(s, a.id, {
                id: z,
                name: T(x, "me"),
                text: o,
                author: "me",
                avatar: Z(x, "me"),
                replyToId: (p == null ? void 0 : p.id) || null,
                replyToName: (p == null ? void 0 : p.name) || null,
                ...(F.length ? { mentions: F } : null),
            }),
                h(""),
                n(null));
            const _ = s === "me" ? "" : je(s) ? Ve(x, "youtube", s) : s,
                H = {};
            _ &&
                (x.characters || []).some((v) => v.id === _) &&
                (H[_] = "她在你的视频下评论了");
            const E = p ? (a.comments || []).find((v) => v.id === p.id) : null;
            (E == null ? void 0 : E.author) === "char" &&
                E.charId &&
                (H[E.charId] = "她回复了你的评论");
            for (const v of F)
                (x.characters || []).some((m) => m.id === v) &&
                    (H[v] = "她在评论里 @ 了你");
            const M = {
                id: z,
                text: o,
                replyToName: (p == null ? void 0 : p.name) || "",
            };
            i == null ||
                i({
                    focus: M,
                    notify: H,
                    next: {
                        ...a,
                        comments: [
                            ...(a.comments || []),
                            {
                                id: z,
                                name: T(x, "me"),
                                text: o,
                                author: "me",
                                replyToId: (p == null ? void 0 : p.id) || null,
                                replyToName:
                                    (p == null ? void 0 : p.name) || null,
                            },
                        ],
                    },
                });
        },
        beginReply: (o) => {
            (n({ id: o.id, name: o.author === "me" ? "你" : o.name }),
                requestAnimationFrame(() => Ns(r)));
        },
    };
}
function An({ ownerId: s, video: a, onGen: t, onStop: i, genBusy: x }) {
    const u = mt(),
        c = ge(),
        { state: j, tubeRemoveComment: h } = Q(),
        p = Ce(),
        [n, r] = d.useState(null),
        [w, f] = d.useState("top"),
        [y, b] = d.useState({}),
        {
            rows: A,
            txt: o,
            replyTo: z,
            setReplyTo: F,
            inputRef: _,
            mention: H,
            send: E,
            beginReply: M,
        } = Mt(s, a, w, (g) => (t == null ? void 0 : t(g))),
        v = d.useContext(ft),
        [m, O] = d.useState(!1);
    Ke.useLayoutEffect(
        () => (
            v == null || v.setDocked(m),
            () => (v == null ? void 0 : v.setDocked(!1))
        ),
        [m],
    );
    const k = () => {
            (O(!0), requestAnimationFrame(() => Ns(_)));
        },
        $ = (g) => {
            (O(!0), M(g));
        },
        U = () => {
            o.trim() && (E(), O(!1));
        },
        P = () => {
            (F(null), O(!1));
        },
        R = m && (v == null ? void 0 : v.el),
        S = d.useMemo(() => {
            const g = new Map();
            return A.filter((B) => {
                if (B.depth === 0 || y[B.rootId]) return !0;
                const D = (g.get(B.rootId) || 0) + 1;
                return (g.set(B.rootId, D), D <= 2);
            });
        }, [A, y]);
    return e.jsxs("section", {
        className: "yt-comments-inline",
        children: [
            e.jsxs("div", {
                className: "yt-comments-bar",
                children: [
                    e.jsx("span", {
                        className: "yt-comments-title",
                        children: "评论",
                    }),
                    e.jsx("b", { children: (a.comments || []).length }),
                    e.jsx("div", {
                        className: "yt-comments-sorts",
                        children: Tn.map(([g, B]) =>
                            e.jsx(
                                "button",
                                {
                                    className: `yt-sort ${w === g ? "on" : ""}`,
                                    onClick: () => f(g),
                                    children: B,
                                },
                                g,
                            ),
                        ),
                    }),
                    e.jsx(tn, {
                        busy: x,
                        onRun: () => (t == null ? void 0 : t()),
                        onStop: i,
                        size: 18,
                    }),
                ],
            }),
            !c.readOnly &&
                e.jsxs("button", {
                    type: "button",
                    className: "yt-comment-entry btn-plain",
                    onClick: k,
                    children: [
                        e.jsx(ie, {
                            src: Z(j, c.v),
                            name: T(j, c.v),
                            size: 30,
                        }),
                        e.jsx("span", {
                            className: o ? "has" : "",
                            children: o || "添加评论…",
                        }),
                    ],
                }),
            R &&
                !c.readOnly &&
                Gs.createPortal(
                    e.jsxs("div", {
                        className: "yt-dock",
                        children: [
                            H.panel &&
                                e.jsx("div", {
                                    className: "yt-dock-mn",
                                    children: H.panel,
                                }),
                            z &&
                                e.jsxs("div", {
                                    className: "yt-dock-reply",
                                    children: [
                                        e.jsxs("span", {
                                            children: [
                                                "回复 ",
                                                e.jsxs("b", {
                                                    children: ["@", z.name],
                                                }),
                                            ],
                                        }),
                                        e.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => F(null),
                                            "aria-label": "取消回复",
                                            children: e.jsx(ke, { size: 14 }),
                                        }),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "yt-dock-row",
                                children: [
                                    e.jsx("button", {
                                        className: "yt-icon-btn",
                                        onClick: P,
                                        "aria-label": "收起",
                                        children: e.jsx(Je, { size: 20 }),
                                    }),
                                    e.jsx("input", {
                                        ref: _,
                                        value: o,
                                        ...H.bind,
                                        onFocus: (g) => {
                                            const B =
                                                g.target.closest(".yt-shell");
                                            B && (B.scrollTop = 0);
                                        },
                                        onKeyDown: H.keyDown((g) => {
                                            g.key === "Enter" && U();
                                        }),
                                        placeholder: z
                                            ? `回复 ${z.name}…`
                                            : "添加评论…",
                                    }),
                                    e.jsx("button", {
                                        className: "yt-icon-btn",
                                        onClick: H.trigger,
                                        "aria-label": "提到别人",
                                        children: e.jsx($s, { size: 19 }),
                                    }),
                                    e.jsx("button", {
                                        className: "yt-icon-btn yt-dock-send",
                                        onClick: U,
                                        disabled: !o.trim(),
                                        "aria-label": "发送",
                                        children: e.jsx(rs, { size: 18 }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    v.el,
                ),
            A.length === 0
                ? e.jsx("div", {
                      className: "yt-empty-hint",
                      style: { padding: "22px 0 26px", textAlign: "center" },
                      children: "还没有人评论 · 写第一条，或让这期先扩散一轮",
                  })
                : S.map((g) => {
                      var B;
                      return e.jsxs(
                          Ke.Fragment,
                          {
                              children: [
                                  e.jsxs("div", {
                                      className: `yt-comment ${g.depth === 1 ? "is-reply" : ""}`,
                                      children: [
                                          e.jsx("button", {
                                              type: "button",
                                              className: "btn-plain yt-c-av",
                                              onClick: () => u(g),
                                              "aria-label": "打开频道",
                                              children: e.jsx(ie, {
                                                  src: ns(j, g),
                                                  name: Be(j, g).replace(
                                                      /^@/,
                                                      "",
                                                  ),
                                                  size: g.depth === 1 ? 26 : 30,
                                              }),
                                          }),
                                          e.jsxs("div", {
                                              className: "yt-comment-body",
                                              children: [
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-comment-head",
                                                      children: [
                                                          e.jsx("span", {
                                                              className:
                                                                  "yt-comment-name",
                                                              children: Be(
                                                                  j,
                                                                  g,
                                                              ),
                                                          }),
                                                          ((g.author === "me" &&
                                                              s === "me") ||
                                                              (g.author ===
                                                                  "char" &&
                                                                  g.charId ===
                                                                      s &&
                                                                  !je(
                                                                      g.acct,
                                                                  ))) &&
                                                              e.jsx("span", {
                                                                  className:
                                                                      "yt-c-owner",
                                                                  children:
                                                                      "Creator",
                                                              }),
                                                          e.jsx("span", {
                                                              className:
                                                                  "yt-comment-time",
                                                              children: Se(
                                                                  g.createdAt,
                                                              ),
                                                          }),
                                                          e.jsx(xt, {
                                                              onDelete: () =>
                                                                  r(g),
                                                          }),
                                                      ],
                                                  }),
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-comment-text",
                                                      children: [
                                                          g.replyToName &&
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "yt-comment-at",
                                                                  children: [
                                                                      As(
                                                                          j,
                                                                          A,
                                                                          g,
                                                                      ),
                                                                      " ",
                                                                  ],
                                                              }),
                                                          e.jsx(ds, {
                                                              text: g.text,
                                                          }),
                                                      ],
                                                  }),
                                                  g.author !== "me" &&
                                                      e.jsx(Le, {
                                                          className: "yt-trans",
                                                          charId:
                                                              g.author ===
                                                              "char"
                                                                  ? g.charId
                                                                  : null,
                                                          text: g.text,
                                                          known: g.tr,
                                                          labels: [
                                                              "翻译成中文",
                                                              "隐藏翻译",
                                                          ],
                                                      }),
                                                  (B = g.likedBy) != null &&
                                                  B.length
                                                      ? e.jsxs("div", {
                                                            className:
                                                                "yt-comment-liked",
                                                            children: [
                                                                e.jsx(Pe, {
                                                                    size: 11,
                                                                }),
                                                                g.likedBy
                                                                    .map((D) =>
                                                                        T(j, D),
                                                                    )
                                                                    .join("、"),
                                                                " 赞了",
                                                            ],
                                                        })
                                                      : null,
                                                  e.jsxs("div", {
                                                      className:
                                                          "yt-comment-foot",
                                                      children: [
                                                          e.jsx(Pe, {
                                                              size: 13,
                                                          }),
                                                          e.jsx("span", {
                                                              children:
                                                                  g.likes || 0,
                                                          }),
                                                          e.jsx(Ts, {
                                                              size: 13,
                                                          }),
                                                          e.jsx("button", {
                                                              className:
                                                                  "btn-plain",
                                                              onClick: () =>
                                                                  $(g),
                                                              children: "回复",
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  g.depth === 0 &&
                                      g.replyCount > 2 &&
                                      e.jsx("button", {
                                          className:
                                              "yt-comment-more btn-plain",
                                          onClick: () =>
                                              b((D) => ({
                                                  ...D,
                                                  [g.id]: !D[g.id],
                                              })),
                                          children: y[g.id]
                                              ? "收起回复"
                                              : `查看 ${g.replyCount} 条回复`,
                                      }),
                              ],
                          },
                          g.id,
                      );
                  }),
            e.jsx(gs, {
                open: !!n,
                onClose: () => r(null),
                title: "删除这条评论",
                message: n
                    ? `${n.author === "me" ? "你" : n.name}：${String(n.text).slice(0, 40)}`
                    : void 0,
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (h(s, a.id, n.id),
                            p(
                                n.replyCount > 0
                                    ? "已删除；它下面的回复升成了独立评论"
                                    : "已删除",
                            ));
                    },
                },
            }),
        ],
    });
}
async function zn(s, a) {
    const t = document.createElement("video");
    ((t.src = s),
        (t.muted = !0),
        (t.playsInline = !0),
        (t.preload = "auto"),
        await new Promise((p, n) => {
            ((t.onloadeddata = () => p()),
                (t.onerror = () =>
                    n(new Error("这段视频读不出来，换一个文件试试"))));
        }));
    const i = document.createElement("canvas"),
        x = t.videoWidth || 640,
        u = t.videoHeight || 360,
        c = Math.min(768, x);
    ((i.width = c), (i.height = Math.max(1, Math.round(c * (u / x)))));
    const j = i.getContext("2d"),
        h = [];
    for (const p of a)
        (await new Promise((n) => {
            ((t.onseeked = () => n()),
                (t.currentTime = Math.max(
                    0,
                    Math.min(p, (t.duration || 1) - 0.05),
                )));
        }),
            j.drawImage(t, 0, 0, i.width, i.height),
            h.push(i.toDataURL("image/jpeg", 0.72)));
    return ((t.src = ""), h);
}
const ys = (s) => {
        const a = Math.max(0, Math.floor(Number(s) || 0));
        return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
    },
    Rn = (s) => {
        const a = String(s || "").trim();
        if (!a) return 0;
        if (a.includes(":")) {
            const [t, i] = a.split(":");
            return Math.max(0, (Number(t) || 0) * 60 + (Number(i) || 0));
        }
        return Math.max(0, Number(a) || 0);
    };
function Xs({ value: s, max: a, onChange: t, className: i = "" }) {
    const [x, u] = d.useState(ys(s));
    return (
        d.useEffect(() => {
            u(ys(s));
        }, [s]),
        e.jsx("input", {
            className: `yc-clock ${i}`,
            inputMode: "numeric",
            value: x,
            onChange: (c) =>
                u(c.target.value.replace(/[^\d:]/g, "").slice(0, 6)),
            onBlur: () => {
                const c = Math.min(a, Math.floor(Rn(x)));
                (t(c), u(ys(c)));
            },
            "aria-label": "时间点（分:秒）",
        })
    );
}
function Ln({
    open: s,
    onClose: a,
    onPublished: t,
    initialKind: i = "short",
    ownerRef: x = "me",
}) {
    var L;
    const {
            state: u,
            tubeAppendVideo: c,
            tubeAppendComments: j,
            tubeUpdateVideo: h,
        } = Q(),
        p = Ce(),
        n = Oe(),
        [r, w] = d.useState(i),
        f = r === "short",
        [y, b] = d.useState(""),
        [A, o] = d.useState(""),
        [z, F] = d.useState(""),
        [_, H] = d.useState(i === "short" ? 30 : 600),
        [E, M] = d.useState([{ at: 0, shot: "" }]),
        [v, m] = d.useState([{ at: 0, title: "" }]),
        [O, k] = d.useState(null),
        [$, U] = d.useState(null),
        [P, R] = d.useState(!0),
        S = d.useRef(null),
        g = d.useRef(null),
        B = zs(),
        D = it({
            value: z,
            setValue: F,
            candidates: B,
            inputRef: g,
            skin: "tube",
        }),
        ee = Ra("tube");
    d.useEffect(() => {
        if (s) {
            (w(i), H(i === "short" ? 30 : 600));
            return;
        }
        (b(""),
            o(""),
            F(""),
            M([{ at: 0, shot: "" }]),
            m([{ at: 0, title: "" }]),
            k(null),
            U(null));
    }, [s, i]);
    const ce = (C) => {
            C !== r && (w(C), O || H(C === "short" ? 30 : 600));
        },
        X = async (C) => {
            var ne;
            const I = (ne = C.target.files) == null ? void 0 : ne[0];
            if (((C.target.value = ""), !I)) return;
            const J = URL.createObjectURL(I),
                oe = document.createElement("video");
            ((oe.src = J), (oe.preload = "metadata"));
            const ae = await new Promise((Ne) => {
                ((oe.onloadedmetadata = () => Ne(Math.round(oe.duration || 0))),
                    (oe.onerror = () => Ne(0)));
            });
            if (!ae) {
                (p("无法读取该视频的时长，请更换文件。", "error"),
                    URL.revokeObjectURL(J));
                return;
            }
            const Ae = await wa(I, {
                kind: "video",
                note: f ? "Tube 短视频" : "Tube 视频",
            });
            (k(Ae),
                U(J),
                H(ae),
                M(
                    [0, Math.round(ae * 0.4), Math.round(ae * 0.8)]
                        .filter((Ne, Qe, N) => N.indexOf(Ne) === Qe)
                        .map((Ne) => ({ at: Ne, shot: "" })),
                ),
                p(`已读取 ${ze(ae)}。选好时间点后可读取画面。`));
        },
        fe = async () => {
            if (!$) {
                p("请先上传视频。", "error");
                return;
            }
            const C = E.map((J) => J.at);
            if (!C.length) {
                p("请先添加时间点。", "error");
                return;
            }
            const I = await n.run(async (J) => {
                const oe = await zn($, C),
                    ae = await _e.describeFrames(
                        u.api.youtube,
                        u.api.chat,
                        oe,
                        { title: y, hint: z, signal: J },
                    );
                if (!ae)
                    throw new Error("识图没读出结果，已丢弃；不会自动重试");
                return ae;
            });
            if (I != null && I.aborted) {
                p("已停止识图");
                return;
            }
            if (I != null && I.error) {
                p(I.error.message, "error");
                return;
            }
            I != null &&
                I.value &&
                (M((J) =>
                    J.map((oe, ae) =>
                        I.value[ae] ? { ...oe, shot: I.value[ae] } : oe,
                    ),
                ),
                p("读取完成，可直接修改不准确的描述。"));
        },
        q = (C, I) =>
            M((J) => J.map((oe, ae) => (ae === C ? { ...oe, ...I } : oe))),
        te = () =>
            M((C) => {
                var I;
                return [
                    ...C,
                    {
                        at: Math.min(
                            _,
                            (((I = C[C.length - 1]) == null ? void 0 : I.at) ||
                                0) + (f ? 5 : 60),
                        ),
                        shot: "",
                    },
                ];
            }),
        l = (C) =>
            M((I) =>
                I.length > 1
                    ? I.filter((J, oe) => oe !== C)
                    : [{ at: 0, shot: "" }],
            ),
        V = (C, I) =>
            m((J) => J.map((oe, ae) => (ae === C ? { ...oe, ...I } : oe))),
        Y = () =>
            m((C) => {
                var I;
                return C.length >= 8
                    ? C
                    : [
                          ...C,
                          {
                              at: Math.min(
                                  _,
                                  (((I = C[C.length - 1]) == null
                                      ? void 0
                                      : I.at) || 0) + 60,
                              ),
                              title: "",
                          },
                      ];
            }),
        xe = (C) =>
            m((I) =>
                I.length > 1
                    ? I.filter((J, oe) => oe !== C)
                    : [{ at: 0, title: "" }],
            ),
        be =
            je(x) && (L = Re(u, "youtube", x)) != null && L.id
                ? Re(u, "youtube", x)
                : null,
        we = async ({ react: C = !1 } = {}) => {
            if (!y.trim()) {
                p("请填写标题。", "error");
                return;
            }
            const I = pe("v_"),
                J = E.map((ne) => ({
                    at: Math.max(
                        0,
                        Math.min(_, Math.floor(Number(ne.at) || 0)),
                    ),
                    shot: String(ne.shot || "")
                        .trim()
                        .slice(0, 60),
                }))
                    .filter((ne) => ne.shot)
                    .sort((ne, Ne) => ne.at - Ne.at),
                oe = f
                    ? []
                    : v
                          .map((ne) => ({
                              at: Math.max(
                                  0,
                                  Math.min(_, Math.floor(Number(ne.at) || 0)),
                              ),
                              title: String(ne.title || "")
                                  .trim()
                                  .slice(0, 24),
                          }))
                          .filter((ne) => ne.title)
                          .sort((ne, Ne) => ne.at - Ne.at),
                ae = {
                    id: I,
                    kind: f ? "short" : "video",
                    title: y.trim().slice(0, 100),
                    cover: A.trim().slice(0, 16),
                    duration: Math.max(1, Math.floor(_)),
                    description: z.trim().slice(0, 600),
                    chapters: oe,
                    scenes: J,
                    mediaRef: O || null,
                    views: 0,
                    likes: 0,
                    comments: [],
                },
                Ae = lt(
                    [ae.title, ae.description].join(`
`),
                    B,
                );
            (Ae.length && (ae.mentions = Ae),
                c(x, ae),
                !ae.mediaRef &&
                    J.length &&
                    ss(u, h, x, { ...ae, createdAt: Date.now() }),
                a(),
                p("已发布"),
                Ae.length &&
                    ee({
                        ids: Ae,
                        where: "post",
                        target: be
                            ? {
                                  owner: "her",
                                  ownerName: `@${be.handle || be.nickname || ""}`,
                                  ownerFor: (ne) =>
                                      tt(be, ne) ? "her" : "other",
                              }
                            : { owner: "her" },
                        userText: [
                            `标题：${ae.title}`,
                            ae.description && `简介：${ae.description}`,
                            J.length
                                ? `画面：${J.map((ne) => ne.shot).join(" / ")}`
                                : "",
                        ].filter(Boolean).join(`
`),
                        nameOf: (ne) => T(u, ne),
                        onReply: (ne, Ne) =>
                            j(x, I, {
                                name: T(u, ne),
                                text: Ne,
                                author: "char",
                                charId: ne,
                                avatar: Z(u, ne),
                                createdAt: Date.now() + 6e4,
                            }),
                        onLike: () =>
                            h(x, I, (ne) => ({
                                likes: (Number(ne.likes) || 0) + 1,
                            })),
                    }),
                C && (await n.genReaction(x, ae)),
                t == null || t(I, x));
        },
        W = f ? 180 : 4 * 3600;
    return typeof document > "u"
        ? null
        : Gs.createPortal(
              e.jsx(en, {
                  children:
                      s &&
                      e.jsxs(sn.div, {
                          className: "ytc",
                          role: "dialog",
                          "aria-modal": "true",
                          "aria-label": "添加详细信息",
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
                                  className: "ytc-bar",
                                  children: [
                                      e.jsx("button", {
                                          type: "button",
                                          className: "yt-icon-btn",
                                          onClick: a,
                                          "aria-label": "关闭",
                                          children: e.jsx(ke, { size: 22 }),
                                      }),
                                      e.jsx("b", { children: "添加详细信息" }),
                                  ],
                              }),
                              e.jsxs("div", {
                                  className: "ytc-scroll",
                                  children: [
                                      e.jsxs("div", {
                                          className: `ytc-preview${f ? " is-short" : ""}`,
                                          children: [
                                              $
                                                  ? e.jsx("video", {
                                                        src: $,
                                                        muted: !0,
                                                        playsInline: !0,
                                                        loop: !0,
                                                        autoPlay: !0,
                                                        className: "ytc-video",
                                                    })
                                                  : e.jsx("div", {
                                                        className: "ytc-cover",
                                                        style: {
                                                            background: bt(
                                                                us(y || "new"),
                                                            ),
                                                        },
                                                        children: A
                                                            ? e.jsx("span", {
                                                                  children: A,
                                                              })
                                                            : e.jsx(as, {
                                                                  size: 28,
                                                                  strokeWidth: 1.4,
                                                              }),
                                                    }),
                                              e.jsx("button", {
                                                  type: "button",
                                                  className:
                                                      "btn-plain ytc-upload",
                                                  onClick: () => {
                                                      var C;
                                                      return (C = S.current) ==
                                                          null
                                                          ? void 0
                                                          : C.click();
                                                  },
                                                  children: O
                                                      ? "更换视频"
                                                      : "上传视频",
                                              }),
                                              e.jsx("span", {
                                                  className: "yt-dur",
                                                  children: ze(_),
                                              }),
                                          ],
                                      }),
                                      e.jsx("input", {
                                          ref: S,
                                          type: "file",
                                          accept: "video/*",
                                          hidden: !0,
                                          onChange: X,
                                      }),
                                      e.jsx("div", {
                                          className: "ytc-seg",
                                          role: "tablist",
                                          children: [
                                              ["short", "短视频"],
                                              ["video", "视频"],
                                          ].map(([C, I]) =>
                                              e.jsx(
                                                  "button",
                                                  {
                                                      role: "tab",
                                                      "aria-selected": r === C,
                                                      className: `btn-plain ${r === C ? "on" : ""}`,
                                                      onClick: () => ce(C),
                                                      children: I,
                                                  },
                                                  C,
                                              ),
                                          ),
                                      }),
                                      e.jsx("input", {
                                          className: "ytc-title",
                                          value: y,
                                          maxLength: 100,
                                          onChange: (C) => b(C.target.value),
                                          placeholder: "创建标题",
                                      }),
                                      e.jsxs("div", {
                                          className: "ytc-desc",
                                          children: [
                                              e.jsx("textarea", {
                                                  ref: g,
                                                  rows: 2,
                                                  value: z,
                                                  ...D.bind,
                                                  onKeyDown: D.keyDown(),
                                                  placeholder: "添加描述",
                                              }),
                                              e.jsx("button", {
                                                  type: "button",
                                                  className: "btn-plain ytc-at",
                                                  onClick: D.trigger,
                                                  "aria-label": "提到别人",
                                                  children: e.jsx($s, {
                                                      size: 16,
                                                  }),
                                              }),
                                          ],
                                      }),
                                      D.panel &&
                                          e.jsx("div", {
                                              className: "yc-mn",
                                              children: D.panel,
                                          }),
                                      e.jsx("div", {
                                          className: "ytc-h",
                                          children: "详细信息",
                                      }),
                                      e.jsxs("div", {
                                          className: "ytc-group",
                                          children: [
                                              e.jsxs("label", {
                                                  className: "ytc-row",
                                                  children: [
                                                      e.jsx("span", {
                                                          children: "封面文字",
                                                      }),
                                                      e.jsx("input", {
                                                          value: A,
                                                          maxLength: 16,
                                                          onChange: (C) =>
                                                              o(C.target.value),
                                                          placeholder: "选填",
                                                      }),
                                                  ],
                                              }),
                                              e.jsxs("label", {
                                                  className: "ytc-row",
                                                  children: [
                                                      e.jsx("span", {
                                                          children: "时长",
                                                      }),
                                                      f
                                                          ? e.jsx("input", {
                                                                inputMode:
                                                                    "numeric",
                                                                value: String(
                                                                    _,
                                                                ),
                                                                disabled: !!O,
                                                                onChange: (C) =>
                                                                    H(
                                                                        Math.max(
                                                                            1,
                                                                            Math.min(
                                                                                W,
                                                                                Math.floor(
                                                                                    Number(
                                                                                        C.target.value.replace(
                                                                                            /\D/g,
                                                                                            "",
                                                                                        ),
                                                                                    ) ||
                                                                                        0,
                                                                                ),
                                                                            ),
                                                                        ),
                                                                    ),
                                                            })
                                                          : e.jsx("input", {
                                                                inputMode:
                                                                    "numeric",
                                                                value: String(
                                                                    Math.max(
                                                                        1,
                                                                        Math.round(
                                                                            _ /
                                                                                60,
                                                                        ),
                                                                    ),
                                                                ),
                                                                disabled: !!O,
                                                                onChange: (C) =>
                                                                    H(
                                                                        Math.max(
                                                                            60,
                                                                            Math.min(
                                                                                W,
                                                                                Math.floor(
                                                                                    Number(
                                                                                        C.target.value.replace(
                                                                                            /\D/g,
                                                                                            "",
                                                                                        ),
                                                                                    ) ||
                                                                                        1,
                                                                                ) *
                                                                                    60,
                                                                            ),
                                                                        ),
                                                                    ),
                                                            }),
                                                      e.jsx("em", {
                                                          children: f
                                                              ? "秒"
                                                              : "分钟",
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                      e.jsx("p", {
                                          className: "ytc-note",
                                          children: O
                                              ? "时长按已上传视频计算。"
                                              : f
                                                ? "短视频时长为 1–180 秒。"
                                                : "上传视频后按实际时长计算。",
                                      }),
                                      !f &&
                                          e.jsxs(e.Fragment, {
                                              children: [
                                                  e.jsxs("div", {
                                                      className: "ytc-h",
                                                      children: [
                                                          "章节",
                                                          e.jsx("span", {
                                                              children:
                                                                  "选填 · 最多 8 个",
                                                          }),
                                                      ],
                                                  }),
                                                  e.jsxs("div", {
                                                      className: "ytc-group",
                                                      children: [
                                                          v.map((C, I) =>
                                                              e.jsxs(
                                                                  "div",
                                                                  {
                                                                      className:
                                                                          "yc-line",
                                                                      children:
                                                                          [
                                                                              e.jsx(
                                                                                  Xs,
                                                                                  {
                                                                                      value: C.at,
                                                                                      max: _,
                                                                                      onChange:
                                                                                          (
                                                                                              J,
                                                                                          ) =>
                                                                                              V(
                                                                                                  I,
                                                                                                  {
                                                                                                      at: J,
                                                                                                  },
                                                                                              ),
                                                                                  },
                                                                              ),
                                                                              e.jsx(
                                                                                  "input",
                                                                                  {
                                                                                      className:
                                                                                          "yc-line-text",
                                                                                      value: C.title,
                                                                                      maxLength: 24,
                                                                                      onChange:
                                                                                          (
                                                                                              J,
                                                                                          ) =>
                                                                                              V(
                                                                                                  I,
                                                                                                  {
                                                                                                      title: J
                                                                                                          .target
                                                                                                          .value,
                                                                                                  },
                                                                                              ),
                                                                                      placeholder:
                                                                                          "章节标题",
                                                                                  },
                                                                              ),
                                                                              e.jsx(
                                                                                  "button",
                                                                                  {
                                                                                      className:
                                                                                          "btn-plain yc-x",
                                                                                      onClick:
                                                                                          () =>
                                                                                              xe(
                                                                                                  I,
                                                                                              ),
                                                                                      "aria-label":
                                                                                          "删除这一章",
                                                                                      children:
                                                                                          e.jsx(
                                                                                              ke,
                                                                                              {
                                                                                                  size: 15,
                                                                                              },
                                                                                          ),
                                                                                  },
                                                                              ),
                                                                          ],
                                                                  },
                                                                  I,
                                                              ),
                                                          ),
                                                          v.length < 8 &&
                                                              e.jsxs("button", {
                                                                  className:
                                                                      "btn-plain yc-add",
                                                                  onClick: Y,
                                                                  children: [
                                                                      e.jsx(
                                                                          Xe,
                                                                          {
                                                                              size: 15,
                                                                          },
                                                                      ),
                                                                      "添加章节",
                                                                  ],
                                                              }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      e.jsxs("div", {
                                          className: "ytc-h",
                                          children: [
                                              "画面",
                                              O &&
                                                  e.jsx("button", {
                                                      type: "button",
                                                      className: `btn-plain ytc-hact ${n.busy ? "is-busy" : ""}`,
                                                      onClick: () =>
                                                          n.busy
                                                              ? n.stop()
                                                              : fe(),
                                                      children: n.busy
                                                          ? e.jsxs(e.Fragment, {
                                                                children: [
                                                                    e.jsx(Ee, {
                                                                        size: 13,
                                                                    }),
                                                                    "停止",
                                                                ],
                                                            })
                                                          : e.jsxs(e.Fragment, {
                                                                children: [
                                                                    e.jsx(ks, {
                                                                        size: 13,
                                                                    }),
                                                                    "读取这几帧",
                                                                ],
                                                            }),
                                                  }),
                                          ],
                                      }),
                                      e.jsxs("div", {
                                          className: "ytc-group",
                                          children: [
                                              E.map((C, I) =>
                                                  e.jsxs(
                                                      "div",
                                                      {
                                                          className: "yc-line",
                                                          children: [
                                                              e.jsx(Xs, {
                                                                  value: C.at,
                                                                  max: _,
                                                                  onChange: (
                                                                      J,
                                                                  ) =>
                                                                      q(I, {
                                                                          at: J,
                                                                      }),
                                                              }),
                                                              e.jsx("input", {
                                                                  className:
                                                                      "yc-line-text",
                                                                  value: C.shot,
                                                                  maxLength: 60,
                                                                  onChange: (
                                                                      J,
                                                                  ) =>
                                                                      q(I, {
                                                                          shot: J
                                                                              .target
                                                                              .value,
                                                                      }),
                                                                  placeholder:
                                                                      "这一时刻画面中的内容",
                                                              }),
                                                              e.jsx("button", {
                                                                  className:
                                                                      "btn-plain yc-x",
                                                                  onClick: () =>
                                                                      l(I),
                                                                  "aria-label":
                                                                      "删除这一条",
                                                                  children:
                                                                      e.jsx(
                                                                          ke,
                                                                          {
                                                                              size: 15,
                                                                          },
                                                                      ),
                                                              }),
                                                          ],
                                                      },
                                                      I,
                                                  ),
                                              ),
                                              e.jsxs("button", {
                                                  className: "btn-plain yc-add",
                                                  onClick: te,
                                                  children: [
                                                      e.jsx(Xe, { size: 15 }),
                                                      "添加时间点",
                                                  ],
                                              }),
                                          ],
                                      }),
                                      e.jsx("p", {
                                          className: "ytc-note",
                                          children: O
                                              ? "识图只运行一次并保存结果，不准确时可直接修改。"
                                              : "未上传视频时，观众看到的画面即为以上文字。",
                                      }),
                                  ],
                              }),
                              e.jsxs("footer", {
                                  className: "ytc-foot",
                                  children: [
                                      e.jsxs("label", {
                                          className: "ytc-switch",
                                          children: [
                                              e.jsx("input", {
                                                  type: "checkbox",
                                                  checked: P,
                                                  onChange: (C) =>
                                                      R(C.target.checked),
                                              }),
                                              e.jsx("i", {
                                                  "aria-hidden": "true",
                                              }),
                                              e.jsx("span", {
                                                  children:
                                                      "发布后生成一轮互动",
                                              }),
                                          ],
                                      }),
                                      e.jsx("button", {
                                          type: "button",
                                          className: "btn-plain ytc-post",
                                          disabled: !y.trim(),
                                          onClick: () => we({ react: P }),
                                          children: "发布",
                                      }),
                                  ],
                              }),
                          ],
                      }),
              }),
              document.body,
          );
}
const On = 25e3;
function In({ charId: s, archiveId: a }) {
    var Ne, Qe;
    const {
            state: t,
            tubeSetLive: i,
            tubeAppendLiveChat: x,
            tubeEndLive: u,
            tubeRemoveLiveChat: c,
        } = Q(),
        j = ue(),
        h = Ce(),
        p = Oe(),
        n = p.busy,
        [r, w] = d.useState(""),
        [f, y] = d.useState(null),
        [b, A] = d.useState(!0),
        [o, z] = d.useState(""),
        [F, _] = d.useState(!1),
        [H, E] = d.useState(!1),
        [M, v] = d.useState(30),
        [m, O] = d.useState([]),
        [k, $] = d.useState(0),
        U = d.useRef(null),
        P = a ? (t.youtube.lives || []).find((N) => N.id === a) : null,
        R =
            !P && ((Ne = t.youtube.live) == null ? void 0 : Ne.charId) === s
                ? t.youtube.live
                : null,
        S = P || R,
        g = s === "me",
        B = t.characters.find((N) => N.id === s),
        D =
            !P && t.youtube.live && t.youtube.live.charId !== s
                ? t.youtube.live
                : null,
        [ee, ce] = d.useState(""),
        [X, fe] = d.useState(""),
        q = d.useMemo(
            () =>
                t.characters.slice(0, 6).map((N) => {
                    const K = Ie(t, N);
                    return {
                        id: N.id,
                        name: K.name,
                        persona: K.persona,
                        relation: K.relation,
                        mood: K.mood,
                        memory: [...K.moments, ...K.living].join("；"),
                    };
                }),
            [t],
        ),
        te = (S == null ? void 0 : S.chat) || [],
        l = Yt(
            d.useMemo(
                () => te.flatMap((N) => [N.text, N.shot].filter(Boolean)),
                [te],
            ),
            s,
        ),
        V = d.useMemo(
            () => [...te].reverse().find((N) => N.author === "host") || null,
            [te],
        ),
        Y = (V == null ? void 0 : V.text) || "",
        xe = d.useMemo(() => {
            var N;
            return (
                ((N = [...te].reverse().find((K) => K.shot)) == null
                    ? void 0
                    : N.shot) ||
                (S == null ? void 0 : S.shot) ||
                ""
            );
        }, [te, S == null ? void 0 : S.shot]);
    (d.useEffect(() => {
        const N = U.current;
        N && (N.scrollTop = N.scrollHeight);
    }, [te.length]),
        d.useEffect(() => {
            if (!R) return;
            const N = setInterval(
                () =>
                    $(
                        Math.round(
                            (Math.random() - 0.45) *
                                Math.max(2, R.viewers * 0.03),
                        ),
                    ),
                4e3,
            );
            return () => clearInterval(N);
        }, [R == null ? void 0 : R.viewers]));
    const be = d.useCallback(() => (B ? Ie(t, B) : null), [t, B]),
        we = async () => {
            if (!p.laneReady) {
                h("先在 API 设置里配好聊天或 Tube 通道", "error");
                return;
            }
            if (t.youtube.live) {
                h("已经有一场直播在进行，先下播", "error");
                return;
            }
            if (!ee.trim()) {
                h("先给直播间起个标题", "error");
                return;
            }
            const N = await p.run(async (K) => {
                const re = de(t, "me"),
                    Te = await p.call(
                        Sa({
                            meName: T(t, "me"),
                            meBio: re.about || t.me.signature || "",
                            subscribers: re.subscribers || 0,
                            direction: re.direction || "",
                            title: ee.trim(),
                            category: X.trim(),
                            hint: o,
                            chars: q,
                        }),
                        K,
                    ),
                    le = Ma(Me(Te.content), {
                        allowedCharIds: q.map((G) => G.id),
                    });
                if (!le)
                    throw new Error(
                        "开播结果格式不合格，已丢弃；不会为修格式二次调用",
                    );
                const se = Date.now();
                return (
                    i({
                        id: pe("live_"),
                        hostKind: "me",
                        charId: "me",
                        title: ee.trim(),
                        category: X.trim() || "直播",
                        startedAt: se,
                        viewers: le.viewers,
                        peakViewers: le.viewers,
                        likes: 0,
                        status: "live",
                        hint: o,
                        participants: le.charComments.map((G) => G.charId),
                        chat: [
                            {
                                id: pe("lc_"),
                                at: se,
                                author: "system",
                                name: "",
                                text: `${T(t, "me")} 开始了直播`,
                            },
                            ...le.chat.map((G, me) => ({
                                id: pe("lc_"),
                                at: se + me,
                                author: "ai",
                                name: G.name,
                                text: G.text,
                            })),
                            ...le.charComments.map((G, me) => ({
                                id: pe("lc_"),
                                at: se + 50 + me,
                                author: "char",
                                charId: G.charId,
                                name: T(t, G.charId),
                                text: G.text,
                            })),
                        ],
                    }),
                    z(""),
                    !0
                );
            });
            p.settle(N, "开播了");
        },
        W = async () => {
            if (g) {
                await we();
                return;
            }
            if (!B) return;
            if (!p.laneReady) {
                h("先在 API 设置里配好聊天或 Tube 通道", "error");
                return;
            }
            if (t.youtube.live) {
                h("已经有一场直播在进行，先下播", "error");
                return;
            }
            const N = await p.run(async (K) => {
                if (de(t, s).subscribers == null)
                    try {
                        await p.genChannelWith(s, K);
                    } catch (G) {
                        if ((G == null ? void 0 : G.name) === "AbortError")
                            throw G;
                    }
                const Te = await p.call(ka(be(), { hint: o }), K),
                    le = Ca(Me(Te.content));
                if (!le)
                    throw new Error(
                        "开播结果格式不合格，已丢弃；不会为修格式二次调用",
                    );
                const se = Date.now();
                return (
                    i({
                        id: pe("live_"),
                        charId: s,
                        title: le.title,
                        category: le.category,
                        startedAt: se,
                        viewers: le.viewers,
                        peakViewers: le.viewers,
                        likes: 0,
                        status: "live",
                        hint: o,
                        shot: le.shot,
                        chat: [
                            {
                                id: pe("lc_"),
                                at: se,
                                author: "system",
                                name: "",
                                text: `${T(t, s)} 开始了直播`,
                            },
                            {
                                id: pe("lc_"),
                                at: se,
                                author: "host",
                                name: T(t, s),
                                text: le.opening,
                                shot: le.shot,
                            },
                            ...le.chat.map((G, me) => ({
                                id: pe("lc_"),
                                at: se + me,
                                author: "ai",
                                name: G.name,
                                text: G.text,
                            })),
                        ],
                    }),
                    z(""),
                    Is(t, B, le.opening, { scene: "live", toast: h }),
                    !0
                );
            });
            p.settle(N, "开播了");
        },
        L = async ({ silent: N = !1 } = {}) => {
            const K = t.youtube.live;
            if (!K) return;
            let re = null,
                Te = null;
            const le = await p.run(async (se) => {
                if (K.hostKind === "me") {
                    const me = (K.participants || []).filter((Ye) =>
                        t.characters.some((ms) => ms.id === Ye),
                    );
                    if (!me.length) return null;
                    const Ls = {};
                    let hs = null;
                    for (const Ye of me.slice(0, 4)) {
                        const ms = t.characters.find((Tt) => Tt.id === Ye),
                            $t = await p.call(
                                _s(Ie(t, ms), {
                                    live: K,
                                    transcript: K.chat || [],
                                    hostIsUser: !0,
                                    charName: T(t, Ye),
                                }),
                                se,
                            ),
                            xs = Hs(Me($t.content));
                        xs && ((Ls[Ye] = xs.line), (hs = hs || xs));
                    }
                    return ((Te = Ls), hs);
                }
                const G = await p.call(
                    _s(be(), { live: K, transcript: K.chat || [] }),
                    se,
                );
                return Hs(Me(G.content));
            });
            (le != null && le.value && (re = le.value),
                u({
                    memoryLine: (re == null ? void 0 : re.line) || "",
                    highlight: (re == null ? void 0 : re.highlight) || "",
                    ...(Te ? { memoryLines: Te } : {}),
                }),
                N ||
                    h(
                        re
                            ? "已下播，这场进了记忆"
                            : le != null && le.aborted
                              ? "已下播；总结被中止，这场没进记忆"
                              : K.hostKind === "me" &&
                                  !(K.participants || []).length
                                ? "已下播；没有角色来过，这场不进任何人的记忆"
                                : "已下播；总结失败，这场没进记忆",
                    ),
                j.pop());
        },
        C = d.useCallback(
            async (N = "") => {
                const K = t.youtube.live;
                if (!K || K.hostKind !== "me") return;
                const re = await p.run(async (Te) => {
                    const le = await p.call(
                            Kt({
                                meName: T(t, "me"),
                                live: K,
                                recentChat: K.chat || [],
                                userLine: N,
                                userShot: K.shot || "",
                                chars: q,
                            }),
                            Te,
                        ),
                        se = qt(Me(le.content), {
                            allowedCharIds: q.map((G) => G.id),
                        });
                    if (!se)
                        throw new Error(
                            "这一段格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    return (
                        x([
                            ...se.chat.map((G) => ({
                                author: "ai",
                                name: G.name,
                                text: G.text,
                            })),
                            ...se.charComments.map((G) => ({
                                author: "char",
                                charId: G.charId,
                                name: T(t, G.charId),
                                text: G.text,
                            })),
                            ...se.superchat.map((G) => ({
                                author: "sc",
                                name: G.name,
                                text: G.text,
                                amount: G.amount,
                            })),
                        ]),
                        i(
                            (G) =>
                                G && {
                                    ...G,
                                    viewers: se.viewers,
                                    peakViewers: Math.max(
                                        G.peakViewers || 0,
                                        se.viewers,
                                    ),
                                    participants: [
                                        ...new Set([
                                            ...(G.participants || []),
                                            ...se.charComments.map(
                                                (me) => me.charId,
                                            ),
                                        ]),
                                    ],
                                },
                        ),
                        !1
                    );
                });
                re != null && re.error && h(re.error.message, "error");
            },
            [t.youtube.live, p, t, q, x, i, h],
        ),
        I = d.useCallback(
            async (N = "") => {
                if (g) {
                    await C(N);
                    return;
                }
                const K = t.youtube.live;
                if (!K || K.charId !== s) return;
                const re = await p.run(async (Te) => {
                    const le = await p.call(
                            Xt(be(), {
                                live: K,
                                recentChat: K.chat || [],
                                userLine: N,
                                userName: T(t, "me"),
                            }),
                            Te,
                        ),
                        se = Gt(Me(le.content));
                    if (!se)
                        throw new Error(
                            "直播推进结果格式不合格，已丢弃；不会为修格式二次调用",
                        );
                    const G = [
                        {
                            author: "host",
                            name: T(t, s),
                            text: se.say,
                            shot: se.shot,
                            readUser: se.readUser,
                        },
                        ...se.chat.map((me) => ({
                            author: "ai",
                            name: me.name,
                            text: me.text,
                        })),
                        ...se.superchat.map((me) => ({
                            author: "sc",
                            name: me.name,
                            text: me.text,
                            amount: me.amount,
                        })),
                    ];
                    return (
                        x(G),
                        B && Is(t, B, se.say, { scene: "live", toast: h }),
                        i(
                            (me) =>
                                me && {
                                    ...me,
                                    viewers: se.viewers,
                                    peakViewers: Math.max(
                                        me.peakViewers || 0,
                                        se.viewers,
                                    ),
                                    shot: se.shot || me.shot,
                                },
                        ),
                        se.ended
                    );
                });
                if (re != null && re.error) {
                    h(re.error.message, "error");
                    return;
                }
                (re == null ? void 0 : re.value) === !0 &&
                    (await L({ silent: !1 }));
            },
            [t.youtube.live, s, g, C, p, be, t, x, i, h],
        );
    d.useEffect(() => {
        if (!R || !b) return;
        const N = setInterval(() => {
            p.busy || I("");
        }, On);
        return () => clearInterval(N);
    }, [R == null ? void 0 : R.id, b, I, p.busy]);
    const J = () => {
            const N = r.trim();
            if (!(!N || !R)) {
                if (g) {
                    (x({ author: "host", name: T(t, "me"), text: N }),
                        w(""),
                        I(N));
                    return;
                }
                (x({ author: "me", name: T(t, "me"), text: N }), w(""), I(N));
            }
        },
        oe = () => {
            const N = r.trim() || "加油";
            R &&
                (x({ author: "me-sc", name: T(t, "me"), text: N, amount: M }),
                w(""),
                E(!1),
                I(`${N}（付费留言 ¥${M}）`));
        },
        ae = () => {
            const N = pe("h_");
            (O((K) => [
                ...K.slice(-8),
                { id: N, left: 8 + Math.random() * 40 },
            ]),
                setTimeout(() => O((K) => K.filter((re) => re.id !== N)), 1400),
                i((K) => K && { ...K, likes: (K.likes || 0) + 1 }));
        };
    if (!B && !g)
        return e.jsxs(e.Fragment, {
            children: [
                e.jsx($e, { title: "直播" }),
                e.jsx(ve, { title: "这个角色不在了" }),
            ],
        });
    if (!S)
        return e.jsxs(e.Fragment, {
            children: [
                e.jsx($e, { title: "开一场直播" }),
                e.jsx("div", {
                    className: "yt-scroll",
                    children: e.jsxs("div", {
                        className: "yt-live-setup",
                        children: [
                            e.jsx(ie, {
                                src: Z(t, s),
                                name: T(t, s),
                                size: 80,
                            }),
                            e.jsx("div", {
                                className: "yt-live-setup-name",
                                children: T(t, s),
                            }),
                            e.jsxs("div", {
                                className: "yt-live-setup-handle",
                                children: ["@", ye(t, s)],
                            }),
                            e.jsx("p", {
                                className: "yt-live-setup-note",
                                children: g
                                    ? "你是主播。你打的每一句都是对着镜头说的，模型只生成你面对的那一屋子人 —— 弹幕、付费留言、在线人数。应用内的角色会自己决定要不要来、要不要在公开弹幕区说话。下播时只给来过的人写记忆。"
                                    : "开播之后主播会按自己的节奏往下播，你发的弹幕会混进弹幕流里 —— 被不被读到由他决定。下播时这一场会压成一条记录进入长期记忆。",
                            }),
                            g &&
                                e.jsxs("div", {
                                    className: "ios-list",
                                    style: { width: "100%", marginTop: 16 },
                                    children: [
                                        e.jsx(Es, {
                                            label: "标题",
                                            children: e.jsx(Ws, {
                                                value: ee,
                                                onChange: ce,
                                                placeholder: "直播间标题",
                                            }),
                                        }),
                                        e.jsx(Es, {
                                            label: "类型",
                                            children: e.jsx(Ws, {
                                                value: X,
                                                onChange: fe,
                                                placeholder:
                                                    "日常 / 游戏 / 学习…",
                                            }),
                                        }),
                                    ],
                                }),
                            D &&
                                e.jsxs("div", {
                                    className: "yt-live-setup-warn",
                                    children: [
                                        T(t, D.charId),
                                        " 正在直播中，同一时间只能有一场。",
                                    ],
                                }),
                            e.jsx("textarea", {
                                className: "yt-live-hint",
                                rows: 2,
                                value: o,
                                onChange: (N) => z(N.target.value),
                                placeholder: g
                                    ? "这场想播什么？给观众一点背景，可留空"
                                    : "想让他播点什么？留空就按他自己此刻的状态来",
                            }),
                            e.jsxs("button", {
                                className: `yt-primary ${n ? "is-busy" : ""}`,
                                onClick: n ? p.stop : W,
                                disabled: !n && !!D,
                                children: [
                                    n
                                        ? e.jsx(Ee, { size: 17 })
                                        : e.jsx(ts, { size: 17 }),
                                    e.jsx("span", {
                                        children: n ? "停止连接" : "开始直播",
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            ],
        });
    const Ae = Math.max(0, (S.viewers || 0) + (R ? k : 0)),
        ne = Math.max(
            1,
            Math.round(
                (((P == null ? void 0 : P.endedAt) || Date.now()) -
                    S.startedAt) /
                    6e4,
            ),
        );
    return e.jsxs("div", {
        className: "yt-live-page",
        children: [
            e.jsxs("header", {
                className: "yt-live-head",
                children: [
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        onClick: j.pop,
                        "aria-label": "返回",
                        children: e.jsx(Ze, { size: 24 }),
                    }),
                    e.jsxs("button", {
                        className: "yt-live-account btn-plain",
                        onClick: () => j.openChannel(s),
                        children: [
                            e.jsx(ie, {
                                src: Z(t, s),
                                name: T(t, s),
                                size: 40,
                            }),
                            e.jsxs("div", {
                                className: "yt-live-account-copy",
                                children: [
                                    e.jsxs("div", {
                                        className: "yt-live-account-name",
                                        children: [
                                            T(t, s),
                                            R &&
                                                e.jsxs("span", {
                                                    className:
                                                        "yt-badge-live sm",
                                                    children: [
                                                        e.jsx("span", {
                                                            className:
                                                                "yt-live-dot",
                                                        }),
                                                        "LIVE",
                                                    ],
                                                }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "yt-live-account-meta",
                                        children: [
                                            "@",
                                            ye(t, s),
                                            " · ",
                                            he(de(t, s).subscribers || 0),
                                            " 位订阅者",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "yt-icon-btn",
                        onClick: () => _(!0),
                        "aria-label": "更多",
                        children: e.jsx(We, { size: 20 }),
                    }),
                ],
            }),
            e.jsx("div", {
                className: "yt-live-stage-wrap",
                children: e.jsxs("div", {
                    className: "yt-live-stage",
                    onClick: ae,
                    children: [
                        e.jsx("div", {
                            className: "yt-live-stage-bg",
                            style: {
                                background: `linear-gradient(${us(S.id).angle}deg, #0c0c0c, #2a2a2a 55%, #101010)`,
                            },
                        }),
                        e.jsxs("div", {
                            className: "yt-live-stage-top",
                            children: [
                                R
                                    ? e.jsxs("span", {
                                          className: "yt-badge-live",
                                          children: [
                                              e.jsx("span", {
                                                  className: "yt-live-dot",
                                              }),
                                              "LIVE",
                                          ],
                                      })
                                    : e.jsx("span", {
                                          className: "yt-badge-live ended",
                                          children: "已结束",
                                      }),
                                e.jsxs("span", {
                                    className: "yt-live-stage-count",
                                    children: [e.jsx(Qa, { size: 12 }), he(Ae)],
                                }),
                                e.jsxs("span", {
                                    className: "yt-live-stage-count",
                                    children: [ne, " 分钟"],
                                }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "yt-live-stage-title",
                            children: [
                                S.title,
                                e.jsx("small", { children: S.category }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "yt-live-stage-body",
                            onClick: (N) => N.stopPropagation(),
                            children: [
                                xe &&
                                    e.jsxs(
                                        "div",
                                        {
                                            className: "yt-live-frame",
                                            children: [
                                                e.jsxs("span", {
                                                    className:
                                                        "yt-live-frame-tag",
                                                    children: [
                                                        e.jsx(ks, { size: 12 }),
                                                        "画面",
                                                    ],
                                                }),
                                                e.jsx("p", { children: xe }),
                                            ],
                                        },
                                        xe,
                                    ),
                                Y &&
                                    e.jsx("div", {
                                        className: "yt-live-caption",
                                        children: Y,
                                    }),
                                l.trOf(Y) &&
                                    e.jsx("div", {
                                        className: "yt-live-tr on-stage",
                                        children: l.trOf(Y),
                                    }),
                            ],
                        }),
                        n &&
                            e.jsxs("div", {
                                className: "yt-live-typing",
                                children: [
                                    e.jsx("span", {}),
                                    e.jsx("span", {}),
                                    e.jsx("span", {}),
                                ],
                            }),
                        m.map((N) =>
                            e.jsx(
                                "span",
                                {
                                    className: "yt-live-heart",
                                    style: { right: `${N.left}px` },
                                    children: "♥",
                                },
                                N.id,
                            ),
                        ),
                        e.jsxs("div", {
                            className: "yt-live-stage-foot",
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        he(S.likes || 0),
                                        " 个赞 · 点画面点赞",
                                    ],
                                }),
                                R &&
                                    e.jsx("button", {
                                        className: `yt-live-auto ${b ? "on" : ""}`,
                                        onClick: (N) => {
                                            (N.stopPropagation(), A((K) => !K));
                                        },
                                        children: b ? "自动推进中" : "已暂停",
                                    }),
                            ],
                        }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "yt-live-chat",
                ref: U,
                children: [
                    e.jsxs("div", {
                        className: "yt-live-chat-head",
                        children: [
                            "实时聊天",
                            l.any &&
                                e.jsx("button", {
                                    className: "yt-live-trbtn btn-plain",
                                    onClick: l.toggle,
                                    disabled: l.busy,
                                    children: l.busy
                                        ? "翻译中…"
                                        : l.on
                                          ? "收起翻译"
                                          : "翻译",
                                }),
                        ],
                    }),
                    te.map((N) =>
                        N.author === "system"
                            ? e.jsx(
                                  "div",
                                  {
                                      className: "yt-live-sys",
                                      children: N.text,
                                  },
                                  N.id,
                              )
                            : N.author === "host"
                              ? e.jsxs(
                                    "div",
                                    {
                                        className: "yt-live-msg host",
                                        children: [
                                            e.jsx(ie, {
                                                src: Z(t, s),
                                                name: N.name,
                                                size: 22,
                                            }),
                                            e.jsxs("div", {
                                                children: [
                                                    e.jsxs("span", {
                                                        className:
                                                            "yt-live-name host",
                                                        children: [
                                                            N.name,
                                                            e.jsx("span", {
                                                                className:
                                                                    "yt-live-owner-tag",
                                                                children:
                                                                    "主播",
                                                            }),
                                                        ],
                                                    }),
                                                    e.jsx("span", {
                                                        className:
                                                            "yt-live-text",
                                                        children: N.text,
                                                    }),
                                                    l.trOf(N.text) &&
                                                        e.jsx("span", {
                                                            className:
                                                                "yt-live-tr",
                                                            children: l.trOf(
                                                                N.text,
                                                            ),
                                                        }),
                                                    N.shot &&
                                                        e.jsxs("span", {
                                                            className:
                                                                "yt-live-inline-shot",
                                                            children: [
                                                                "画面：",
                                                                N.shot,
                                                            ],
                                                        }),
                                                    N.readUser &&
                                                        e.jsx("span", {
                                                            className:
                                                                "yt-live-read",
                                                            children:
                                                                "读到了你的弹幕",
                                                        }),
                                                ],
                                            }),
                                            R &&
                                                e.jsx("button", {
                                                    className: "yt-live-drop",
                                                    onClick: () => y(N),
                                                    "aria-label": "删除这条",
                                                    children: e.jsx(ke, {
                                                        size: 13,
                                                    }),
                                                }),
                                        ],
                                    },
                                    N.id,
                                )
                              : N.author === "sc" || N.author === "me-sc"
                                ? e.jsxs(
                                      "div",
                                      {
                                          className: "yt-live-sc",
                                          children: [
                                              e.jsxs("div", {
                                                  className: "yt-live-sc-head",
                                                  children: [
                                                      e.jsx("b", {
                                                          children:
                                                              N.author ===
                                                              "me-sc"
                                                                  ? "你"
                                                                  : N.name,
                                                      }),
                                                      e.jsxs("span", {
                                                          children: [
                                                              "¥",
                                                              N.amount,
                                                          ],
                                                      }),
                                                      R &&
                                                          e.jsx("button", {
                                                              className:
                                                                  "yt-live-drop on-sc",
                                                              onClick: () =>
                                                                  y(N),
                                                              "aria-label":
                                                                  "删除这条",
                                                              children: e.jsx(
                                                                  ke,
                                                                  { size: 13 },
                                                              ),
                                                          }),
                                                  ],
                                              }),
                                              e.jsx("div", {
                                                  className: "yt-live-sc-text",
                                                  children: N.text,
                                              }),
                                              l.trOf(N.text) &&
                                                  e.jsx("div", {
                                                      className: "yt-live-tr",
                                                      children: l.trOf(N.text),
                                                  }),
                                          ],
                                      },
                                      N.id,
                                  )
                                : e.jsxs(
                                      "div",
                                      {
                                          className: `yt-live-msg ${N.author === "me" ? "me" : ""}`,
                                          children: [
                                              e.jsx(ie, {
                                                  src:
                                                      N.author === "me"
                                                          ? Z(t, "me")
                                                          : null,
                                                  name: N.name,
                                                  size: 22,
                                              }),
                                              e.jsxs("div", {
                                                  children: [
                                                      e.jsx("span", {
                                                          className: `yt-live-name ${N.author === "me" ? "me" : ""}`,
                                                          children:
                                                              N.author === "me"
                                                                  ? "你"
                                                                  : N.name,
                                                      }),
                                                      e.jsx("span", {
                                                          className:
                                                              "yt-live-text",
                                                          children: N.text,
                                                      }),
                                                      l.trOf(N.text) &&
                                                          e.jsx("span", {
                                                              className:
                                                                  "yt-live-tr",
                                                              children: l.trOf(
                                                                  N.text,
                                                              ),
                                                          }),
                                                  ],
                                              }),
                                              R &&
                                                  e.jsx("button", {
                                                      className: "yt-live-drop",
                                                      onClick: () => y(N),
                                                      "aria-label": "删除这条",
                                                      children: e.jsx(ke, {
                                                          size: 13,
                                                      }),
                                                  }),
                                          ],
                                      },
                                      N.id,
                                  ),
                    ),
                    !te.length &&
                        e.jsx("div", {
                            className: "yt-empty-hint",
                            style: { padding: 24 },
                            children: "弹幕还没开始",
                        }),
                ],
            }),
            R
                ? e.jsxs("div", {
                      className: "yt-live-compose",
                      children: [
                          e.jsx(ie, {
                              src: Z(t, "me"),
                              name: T(t, "me"),
                              size: 28,
                          }),
                          e.jsx("input", {
                              value: r,
                              onChange: (N) => w(N.target.value),
                              onKeyDown: (N) => {
                                  N.key === "Enter" && J();
                              },
                              placeholder: n
                                  ? g
                                      ? "弹幕在刷…"
                                      : "主播正在说话…"
                                  : g
                                    ? "对着镜头说点什么"
                                    : "发条弹幕",
                          }),
                          !g &&
                              e.jsx("button", {
                                  className: "yt-icon-btn",
                                  onClick: () => E(!0),
                                  "aria-label": "付费留言",
                                  children: e.jsx(Us, { size: 18 }),
                              }),
                          n
                              ? e.jsx("button", {
                                    className: "yt-icon-btn is-busy",
                                    onClick: p.stop,
                                    "aria-label": "停止生成",
                                    title: "停止生成",
                                    children: e.jsx(Ee, { size: 18 }),
                                })
                              : e.jsx("button", {
                                    className: "yt-icon-btn",
                                    onClick: J,
                                    disabled: !r.trim(),
                                    "aria-label": "发送",
                                    children: e.jsx(rs, { size: 18 }),
                                }),
                      ],
                  })
                : e.jsxs("div", {
                      className: "yt-live-ended-bar",
                      children: [
                          "这场直播已结束",
                          P != null && P.highlight ? ` · ${P.highlight}` : "",
                      ],
                  }),
            e.jsx(qe, {
                open: F,
                onClose: () => _(!1),
                title: S.title,
                message: R
                    ? `已播 ${ne} 分钟 · 峰值 ${he(S.peakViewers || S.viewers)} 人`
                    : void 0,
                actions: R
                    ? [
                          {
                              label: n ? "停止这一轮生成" : "立刻推进一轮",
                              onClick: () => (n ? p.stop() : I("")),
                          },
                          {
                              label: b ? "暂停自动推进" : "恢复自动推进",
                              onClick: () => A((N) => !N),
                          },
                          {
                              label: "进入频道",
                              onClick: () => j.openChannel(s),
                          },
                          {
                              label: g ? "下播" : "下播并存档",
                              destructive: !0,
                              onClick: () => L({}),
                          },
                      ]
                    : [{ label: "进入频道", onClick: () => j.openChannel(s) }],
            }),
            e.jsx(gs, {
                open: !!f,
                onClose: () => y(null),
                title: "删除这条",
                message: f
                    ? `${f.author === "host" ? "主播" : (Qe = f.author) != null && Qe.startsWith("me") ? "你" : f.name}：${String(f.text).slice(0, 40)}`
                    : void 0,
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (c(f.id), h("已删除"));
                    },
                },
            }),
            e.jsx(Zt, {
                open: H,
                onClose: () => E(!1),
                title: "付费留言",
                children: e.jsxs("div", {
                    className: "yt-sc-sheet",
                    children: [
                        e.jsx("div", {
                            className: "yt-sc-amounts",
                            children: [10, 30, 66, 128, 520].map((N) =>
                                e.jsxs(
                                    "button",
                                    {
                                        className: `yt-sort ${M === N ? "on" : ""}`,
                                        onClick: () => v(N),
                                        children: ["¥", N],
                                    },
                                    N,
                                ),
                            ),
                        }),
                        e.jsx("input", {
                            className: "yt-sc-input",
                            value: r,
                            onChange: (N) => w(N.target.value),
                            placeholder: "留言内容",
                        }),
                        e.jsx("p", {
                            className: "yt-empty-hint",
                            children:
                                "付费留言会置顶在弹幕里，主播读到的概率更高，但仍然不保证。",
                        }),
                        e.jsxs("button", {
                            className: "yt-primary",
                            onClick: oe,
                            children: [
                                e.jsx(Us, { size: 16 }),
                                e.jsxs("span", { children: ["发送 ¥", M] }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function En({ open: s, onClose: a }) {
    const { state: t } = Q(),
        i = ue(),
        x = Ce(),
        u = Oe(),
        [c, j] = d.useState(null),
        [h, p] = d.useState(""),
        [n, r] = d.useState(!1);
    d.useEffect(() => {
        var y;
        s &&
            !c &&
            j(
                t.activeCharId ||
                    ((y = t.characters[0]) == null ? void 0 : y.id) ||
                    "me",
            );
    }, [s]);
    const w = c === "me",
        f = async (y) => {
            if (!c) {
                x("先选一个人", "error");
                return;
            }
            if (y === "live") {
                (a(), i.openLive(c));
                return;
            }
            if (w) {
                (a(), r(y === "video" ? "video" : "short"));
                return;
            }
            a();
            const b = await u.genVideo(c, { kind: y, hint: h });
            (p(""), b && i.openWatch(c, b));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(Jt, {
                open: s,
                onClose: a,
                title: "创建",
                children: e.jsxs("div", {
                    className: "yt-create",
                    children: [
                        e.jsx("div", {
                            className: "yt-create-label",
                            children: "谁来做这期",
                        }),
                        e.jsxs("div", {
                            className: "yt-create-chars",
                            children: [
                                e.jsxs("button", {
                                    className: `yt-create-char ${w ? "on" : ""}`,
                                    onClick: () => j("me"),
                                    children: [
                                        e.jsx(ie, {
                                            src: Z(t, i.curRef || "me"),
                                            name: T(t, i.curRef || "me"),
                                            size: 46,
                                        }),
                                        e.jsx("span", { children: "我" }),
                                    ],
                                }),
                                t.characters.map((y) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            className: `yt-create-char ${c === y.id ? "on" : ""}`,
                                            onClick: () => j(y.id),
                                            children: [
                                                e.jsx(ie, {
                                                    src: Z(t, y.id),
                                                    name: T(t, y.id),
                                                    size: 46,
                                                }),
                                                e.jsx("span", {
                                                    children: T(t, y.id),
                                                }),
                                            ],
                                        },
                                        y.id,
                                    ),
                                ),
                            ],
                        }),
                        !w &&
                            e.jsxs(e.Fragment, {
                                children: [
                                    e.jsx("div", {
                                        className: "yt-create-label",
                                        children: "方向 · 可留空",
                                    }),
                                    e.jsx("textarea", {
                                        className: "yt-live-hint",
                                        rows: 2,
                                        value: h,
                                        onChange: (y) => p(y.target.value),
                                        placeholder:
                                            "想看他做什么？留空就按他自己此刻的状态来",
                                    }),
                                ],
                            }),
                        u.busy &&
                            e.jsxs("button", {
                                className: "yt-create-stop",
                                onClick: u.stop,
                                children: [
                                    e.jsx(Ee, { size: 17 }),
                                    e.jsx("span", {
                                        children: "正在生成 · 点这里停下",
                                    }),
                                ],
                            }),
                        e.jsx("div", {
                            className: "yt-create-actions",
                            children: w
                                ? e.jsxs(e.Fragment, {
                                      children: [
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("video"),
                                              children: [
                                                  e.jsx(as, { size: 20 }),
                                                  e.jsx("b", {
                                                      children: "我发一期视频",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "填写标题、章节和画面，也可上传真实视频",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("short"),
                                              children: [
                                                  e.jsx(Ge, {}),
                                                  e.jsx("b", {
                                                      children:
                                                          "我发一条短视频",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "填写标题和画面，也可上传真实视频",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("live"),
                                              children: [
                                                  e.jsx(ts, { size: 20 }),
                                                  e.jsx("b", {
                                                      children: "我开一场直播",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "你对着镜头说话，弹幕和观众由这边生成",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  })
                                : e.jsxs(e.Fragment, {
                                      children: [
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("video"),
                                              disabled: u.busy,
                                              children: [
                                                  e.jsx(as, { size: 20 }),
                                                  e.jsx("b", {
                                                      children: "发一期视频",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "按频道定位做一期完整内容",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("short"),
                                              disabled: u.busy,
                                              children: [
                                                  e.jsx(Ge, {}),
                                                  e.jsx("b", {
                                                      children: "发一条短视频",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "一个瞬间、一句自言自语",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              onClick: () => f("live"),
                                              children: [
                                                  e.jsx(ts, { size: 20 }),
                                                  e.jsx("b", {
                                                      children: "开一场直播",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "你可以在弹幕里和他说话",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "yt-create-action",
                                              disabled: u.busy,
                                              onClick: () => {
                                                  c && u.genChannel(c);
                                              },
                                              children: [
                                                  e.jsx(He, { size: 20 }),
                                                  e.jsx("b", {
                                                      children: "重建频道资料",
                                                  }),
                                                  e.jsx("span", {
                                                      children:
                                                          "频道名、@ID、简介、订阅数",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                        }),
                    ],
                }),
            }),
            e.jsx(Ln, {
                open: !!n,
                initialKind: n === "video" ? "video" : "short",
                onClose: () => r(!1),
                ownerRef: i.curRef || "me",
                onPublished: (y, b) => i.openWatch(b, y),
            }),
        ],
    });
}
export {
    Yn as default,
    ln as performTubePostReaction,
    nn as performTubeVideoReaction,
};
