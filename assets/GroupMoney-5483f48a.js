import { j as e, r as d, R as ze } from "./vendor-react-95fb27ea.js";
import {
    a3 as Be,
    a as ms,
    u as hs,
    nI as xs,
    fN as gs,
    nJ as ps,
    nK as js,
    nL as Ge,
    nM as fs,
    nN as we,
    nO as vs,
    l as D,
    nP as bs,
    nQ as ks,
    bP as Ns,
    nR as ys,
    ca as ws,
    nS as $s,
    nT as Cs,
    bQ as Ss,
    nU as As,
    nV as Ms,
    nW as _s,
    nX as Ps,
    nY as Ts,
    A as Fe,
    cn as Ls,
    c8 as Es,
    nZ as qs,
    n_ as Ve,
    n$ as Rs,
    m$ as Ce,
    mO as Se,
    o0 as Os,
    mV as H,
    o1 as zs,
} from "./app-8da4ef6d.js";
import {
    a as Ie,
    eG as Ue,
    V as Gs,
    Y as Fs,
    T as Ws,
    a4 as Bs,
} from "./vendor-icons-9b064e5e.js";
import { A as Vs, m as Is } from "./vendor-motion-cedbdf27.js";
const me = [0, 20, 60, 150, 300, 600],
    Us = ["潜水", "冒泡", "吐槽", "活跃", "话唠", "传说"],
    Hs = 8;
function ha(s, t = me) {
    let a = 1;
    for (let l = 0; l < t.length; l++) (Number(s) || 0) >= t[l] && (a = l + 1);
    return a;
}
const Ds = 99999;
function xa(s) {
    const t = Array.isArray(s) ? s.map((a) => Math.round(Number(a))) : [];
    if (t.length !== me.length) return me;
    t[0] = 0;
    for (let a = 1; a < t.length; a++)
        if (!Number.isFinite(t[a]) || t[a] <= t[a - 1] || t[a] > Ds) return me;
    return t;
}
const Ks = (s) =>
        String(s ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, Hs),
    Xs = 6,
    Qs = (s) =>
        String(s ?? "")
            .replace(/\s+/g, "")
            .slice(0, Xs);
function Ys(s) {
    const t = Array.isArray(s) ? s : [];
    return Us.map((a, l) => Qs(t[l]) || a);
}
function ga({
    role: s = "member",
    title: t = "",
    level: a = 0,
    showLevel: l = !1,
    levelNames: h = null,
} = {}) {
    const x = [],
        g = s === "owner" || s === "admin" ? s : "member",
        c = Ks(t);
    return (
        c
            ? x.push({ kind: "title", role: g, text: c })
            : g === "owner"
              ? x.push({ kind: "owner", role: g, text: "群主" })
              : g === "admin" &&
                x.push({ kind: "admin", role: g, text: "管理员" }),
        l &&
            a > 0 &&
            x.push({ kind: "level", role: g, text: `LV${a} ${Ys(h)[a - 1]}` }),
        x
    );
}
const Js = Object.freeze({
    owner: { bg: "#F7ECA8", fg: "#2B2A26" },
    admin: { bg: "#C9E0F3", fg: "#262B30" },
    member: { bg: "#F1C9D3", fg: "#2E2729" },
});
function Zs(s) {
    const t = (s == null ? void 0 : s.groupTagColors) || {},
        a = (l) => ({ ...Js[l], ...(t[l] || {}) });
    return { owner: a("owner"), admin: a("admin"), member: a("member") };
}
function ea(s) {
    const t = Zs(s),
        a = {};
    for (const l of ["owner", "admin", "member"])
        ((a[`--gtag-${l}-bg`] = t[l].bg), (a[`--gtag-${l}-fg`] = t[l].fg));
    return a;
}
function pa(s) {
    const t = {};
    for (const a of Array.isArray(s) ? s : []) {
        if (!a || a.role === "system" || a.type === "claim") continue;
        const l = a.role === "user" ? "me" : a.charId;
        l && (t[l] = (t[l] || 0) + 1);
    }
    return t;
}
const We = 200;
function sa(s = []) {
    for (let t = s.length - 1; t >= 0; t--) {
        const a = s[t],
            h =
                a &&
                (a.kind === "system" ||
                    a.role === "system" ||
                    a.type === "system") &&
                String(a.content || "").match(/^(.+?) 发布了群公告/);
        if (h) return { by: h[1], at: a.createdAt || 0 };
    }
    return null;
}
const He = (s) => {
        if (!s) return "";
        const t = new Date(s);
        return `${t.getMonth() + 1}月${t.getDate()}日 ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
    },
    aa = (s) => String(s || "").replace(/\s*[（(]\d+[）)]\s*$/, "");
function De({ title: s, sub: t, onClose: a }) {
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("button", {
                className: "btn-plain gn-x",
                onClick: a,
                "aria-label": "关闭",
                children: e.jsx(Ie, { size: 16 }),
            }),
            e.jsx("span", {
                className: "gn-badge",
                children: e.jsx(Ue, { size: 20, weight: "fill" }),
            }),
            e.jsx("span", {
                className: "gn-eyebrow",
                children: "ANNOUNCEMENT",
            }),
            e.jsx("h3", { className: "gn-title", children: s }),
            t ? e.jsx("div", { className: "gn-sub", children: t }) : null,
        ],
    });
}
function Ke({ meta: s }) {
    return !(s != null && s.by) && !(s != null && s.at)
        ? null
        : e.jsxs("div", {
              className: "gn-sign",
              children: [
                  e.jsx("span", { children: s.by ? `${s.by} 发布` : "" }),
                  e.jsx("time", { children: He(s.at) }),
              ],
          });
}
function na({ open: s, onClose: t, text: a, group: l = "", meta: h = null }) {
    return e.jsx(Be, {
        open: s,
        onClose: t,
        noHead: !0,
        maxWidth: 340,
        children: e.jsxs("div", {
            className: "gn",
            children: [
                e.jsx(De, {
                    title: "群公告",
                    sub: [aa(l), "全体成员可见"].filter(Boolean).join(" · "),
                    onClose: t,
                }),
                e.jsxs("div", {
                    className: "gn-paper",
                    children: [
                        e.jsx("p", { children: a }),
                        e.jsx(Ke, { meta: h }),
                    ],
                }),
                e.jsx("button", {
                    className: "btn-plain gn-ok",
                    onClick: t,
                    children: "我知道了",
                }),
            ],
        }),
    });
}
function ja({ open: s, onClose: t, value: a = "", meta: l = null, onSave: h }) {
    const [x, g] = d.useState("");
    d.useEffect(() => {
        s && g(a || "");
    }, [s, a]);
    const c = x.trim(),
        v = c !== String(a || "").trim();
    return e.jsx(Be, {
        open: s,
        onClose: t,
        noHead: !0,
        maxWidth: 340,
        children: e.jsxs("div", {
            className: "gn",
            children: [
                e.jsx(De, {
                    title: a ? "编辑群公告" : "发布群公告",
                    sub: "发布后将以系统消息通知全体成员。",
                    onClose: t,
                }),
                e.jsxs("div", {
                    className: "gn-paper edit",
                    children: [
                        e.jsx("textarea", {
                            rows: 5,
                            value: x,
                            maxLength: We,
                            placeholder: "公告内容",
                            onChange: (F) => g(F.target.value),
                            autoFocus: !0,
                        }),
                        e.jsxs("div", {
                            className: "gn-sign",
                            children: [
                                e.jsx("span", {
                                    children:
                                        a && l != null && l.at
                                            ? `上次发布 ${He(l.at)}`
                                            : "",
                                }),
                                e.jsxs("time", {
                                    children: [x.length, " / ", We],
                                }),
                            ],
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "gn-acts",
                    children: [
                        a
                            ? e.jsx("button", {
                                  className: "btn-plain gn-ghost danger",
                                  onClick: () => {
                                      (h(""), t());
                                  },
                                  children: "清除公告",
                              })
                            : e.jsx("button", {
                                  className: "btn-plain gn-ghost",
                                  onClick: t,
                                  children: "取消",
                              }),
                        e.jsx("button", {
                            className: "btn-plain gn-ok",
                            disabled: !c || !v,
                            onClick: () => {
                                (h(c), t());
                            },
                            children: "发布",
                        }),
                    ],
                }),
            ],
        }),
    });
}
function fa({ text: s, meta: t, onClick: a }) {
    return e.jsxs("button", {
        className: "btn-plain gn-mini",
        onClick: a,
        disabled: !a,
        children: [e.jsx("p", { children: s }), e.jsx(Ke, { meta: t })],
    });
}
const ta = Object.freeze({ id: "group", name: "" });
function va({
    notice: s = "",
    skinChar: t = null,
    title: a,
    subtitle: l = "",
    faces: h = [],
    onBack: x,
    onMore: g,
    items: c,
    typing: v = [],
    top: F = null,
    note: W = "",
    plusItems: B = [],
    placeholder: K = "",
    onSend: S,
    onVoice: E,
    onSticker: A,
    onCardTap: X,
    active: T = !0,
    members: V = [],
    canAtAll: Q = !1,
    readOnly: M = null,
    wallpaper: p = "",
    groupAvatar: L = "",
    groupAvatarLocal: Xe = !1,
    onDelete: Y = null,
    onEdit: J = null,
    onRegen: Z = null,
    onWithdraw: Ae = null,
}) {
    var qe;
    const q = ms(),
        { state: he } = hs(),
        {
            ui: xe,
            chatPreset: ee,
            chatStyle: Qe,
            ltK: i,
            chatCss: ge,
            chatWall: Ye,
        } = xs(he, t),
        Je = gs(p || ""),
        Me = (p && Je) || Ye;
    ps(T);
    const pe = d.useRef(null);
    js(pe, [T]);
    const R = d.useRef(null),
        Ze = d.useRef(null),
        es = d.useMemo(() => sa(c), [c]),
        [je, fe] = d.useState(!1),
        [ss, as] = d.useState(0),
        [ns, ts] = d.useState(!1),
        [_e, ve] = d.useState(!1),
        [P, se] = d.useState(null),
        [ls, ae] = d.useState(!1),
        [m, Pe] = d.useState(null),
        [w, ne] = d.useState(null),
        [O, be] = d.useState(null),
        [te, le] = d.useState(null),
        [z, ke] = d.useState(null),
        cs = (n) =>
            ne((o) => {
                const u = new Set(o || []);
                return (u.has(n) ? u.delete(n) : u.add(n), u);
            }),
        ce = d.useRef([]),
        re = d.useRef(""),
        ie = d.useRef(X);
    ie.current = X;
    const G = ee === "imessage",
        Te = d.useRef(new Map()),
        Le = d.useRef(new Map()),
        rs = d.useMemo(() => {
            var u;
            const n = [],
                o = new Map();
            for (let j = 0; j < c.length; j++) {
                const r = c[j],
                    b = c[j - 1],
                    k = c[j + 1],
                    N = ($) =>
                        $.kind === "system" ||
                        $.kind === "arrival" ||
                        $.kind === "narration",
                    f = ($, de) => {
                        var Re, Oe;
                        return (
                            $ &&
                            de &&
                            !N($) &&
                            !N(de) &&
                            !!$.out == !!de.out &&
                            ($.out ||
                                ((Re = $.who) == null ? void 0 : Re.key) ===
                                    ((Oe = de.who) == null ? void 0 : Oe.key))
                        );
                    },
                    y = !(f(b, r) && r.createdAt - b.createdAt < Ge),
                    _ = !(f(r, k) && k.createdAt - r.createdAt < Ge),
                    C = !b || r.createdAt - b.createdAt >= fs,
                    I = [
                        r.id,
                        r.kind,
                        r.content,
                        r.createdAt,
                        r.out ? 1 : 0,
                        r.src,
                        r.audioUrl,
                        r.status,
                        r.packetStatus,
                        (u = r.quote) == null ? void 0 : u.text,
                        r.location,
                        r.note,
                        r.tr,
                    ].join("|");
                let ue = Te.current.get(I);
                (ue || (ue = la(r)), o.set(I, ue));
                let U = null;
                if (!r.out && r.who) {
                    const $ = `${r.who.key}|${r.who.name}|${r.who.avatar || ""}`;
                    ((U = Le.current.get($)),
                        U ||
                            ((U = {
                                id: r.who.key,
                                name: r.who.name,
                                avatar: r.who.avatar || "",
                            }),
                            Le.current.set($, U)));
                }
                n.push({ it: r, m: ue, who: U, head: y, tail: _, showDay: C });
            }
            return ((Te.current = o), n);
        }, [c]),
        is = c.length ? `${c[c.length - 1].id}` : "";
    d.useEffect(() => {
        const n = pe.current;
        n && (n.scrollTop = n.scrollHeight);
    }, [is, v.length, W]);
    const Ee = (n) => {
            var r, b, k, N;
            const o = String(
                ((b = (r = R.current) == null ? void 0 : r.getValue) == null
                    ? void 0
                    : b.call(r)) || "",
            ).trim();
            if (!o) {
                n && (S == null || S("", { reply: !0 }));
                return;
            }
            (N = (k = R.current) == null ? void 0 : k.clear) == null ||
                N.call(k);
            const u = [];
            for (const f of ce.current)
                o.includes(`@${f.name}`) &&
                    (f.all
                        ? u.includes("all") || u.push("all")
                        : u.some((y) => y !== "all" && y.__key === f.key) ||
                          u.push({ ...f.ref, __key: f.key }));
            ((ce.current = []), (re.current = ""));
            const j = P;
            (se(null),
                S == null ||
                    S(o, {
                        reply: n,
                        at: u.map((f) =>
                            f === "all"
                                ? "all"
                                : (({ __key: y, ..._ }) => _)(f),
                        ),
                        quote: j,
                    }));
        },
        oe = (n, o = !1) => {
            var b, k, N, f;
            const u = String(
                    ((k = (b = R.current) == null ? void 0 : b.getValue) == null
                        ? void 0
                        : k.call(b)) || "",
                ),
                j = o && u.endsWith("@") ? u.slice(0, -1) : u,
                r = `${j}${j && !/\s$/.test(j) ? " " : ""}@${n.name} `;
            ((f = (N = R.current) == null ? void 0 : N.setValue) == null ||
                f.call(N, r),
                (re.current = r),
                (ce.current = [...ce.current, n]),
                setTimeout(() => {
                    var y, _;
                    return (_ =
                        (y = R.current) == null ? void 0 : y.focusEnd) == null
                        ? void 0
                        : _.call(y);
                }, 30));
        },
        Ne = (n) => V.find((o) => o.key === n),
        os = (n) => {
            (n.length === re.current.length + 1 &&
                n.endsWith("@") &&
                (V.length || Q) &&
                ae(!0),
                (re.current = n));
        },
        us = {
            voice: "[语音]",
            sticker: "[动画表情]",
            photo: "[照片]",
            music: "[音乐]",
            redpacket: "[红包]",
            transfer: "[转账]",
            transfer_response: "[转账回执]",
            location: "[位置]",
            gift: "[礼物]",
            collect: "[收款]",
            record: "[聊天记录]",
        },
        ye = (n) => {
            var o;
            return {
                id: n.id,
                name: n.out
                    ? "我"
                    : ((o = n.who) == null ? void 0 : o.name) || "",
                text: String(us[n.kind] || n.content || "").slice(0, 80),
                ...(n.kind === "sticker"
                    ? { img: n.src || "", media: !0 }
                    : n.kind === "photo"
                      ? { img: n.imgRef || "", media: !0 }
                      : {}),
            };
        },
        ds = G
            ? e.jsxs("div", {
                  className: `ios-nav imessage-nav ${i("nav")}`,
                  children: [
                      e.jsx(we, { at: "nav" }),
                      e.jsx("button", {
                          className: `imessage-back btn-plain ${i("nav-back")}`,
                          onClick: x,
                          "aria-label": "返回",
                          children: e.jsx(vs, {}),
                      }),
                      e.jsxs("button", {
                          className: `imessage-profile btn-plain ${i("nav-title")}`,
                          onClick: g,
                          "aria-label": "群设置",
                          children: [
                              L
                                  ? e.jsx("span", {
                                        className: `imessage-profile-avatar gs-group-ava ${i("nav-avatar")}`,
                                        children: Xe
                                            ? e.jsx(D, { src: L, alt: "" })
                                            : e.jsx("img", { src: L, alt: "" }),
                                    })
                                  : e.jsx("span", {
                                        className: `imessage-profile-avatar gs-mosaic ${i("nav-avatar")}`,
                                        children: h
                                            .slice(0, 4)
                                            .map((n, o) =>
                                                e.jsx(
                                                    "span",
                                                    {
                                                        children:
                                                            n != null &&
                                                            n.avatar
                                                                ? n.local
                                                                    ? e.jsx(D, {
                                                                          src: n.avatar,
                                                                          alt: "",
                                                                      })
                                                                    : e.jsx(
                                                                          "img",
                                                                          {
                                                                              src: n.avatar,
                                                                              alt: "",
                                                                          },
                                                                      )
                                                                : e.jsx("i", {
                                                                      children:
                                                                          (
                                                                              (n ==
                                                                              null
                                                                                  ? void 0
                                                                                  : n.name) ||
                                                                              "·"
                                                                          ).slice(
                                                                              0,
                                                                              1,
                                                                          ),
                                                                  }),
                                                    },
                                                    o,
                                                ),
                                            ),
                                    }),
                              e.jsxs("span", {
                                  className: `imessage-name-pill ${i("nav-name")}`,
                                  children: [
                                      e.jsx("b", { children: a }),
                                      e.jsx(bs, {}),
                                  ],
                              }),
                          ],
                      }),
                      e.jsx("div", {
                          className: "imessage-actions",
                          children: e.jsx("button", {
                              className: `imessage-more btn-plain ${i("nav-more")}`,
                              onClick: g,
                              "aria-label": "群设置",
                              children: e.jsx(ks, {}),
                          }),
                      }),
                  ],
              })
            : e.jsxs("div", {
                  className: `ios-nav ${i("nav")}`,
                  children: [
                      e.jsx(we, { at: "nav" }),
                      e.jsx("div", {
                          className: "nav-left",
                          children: e.jsx("button", {
                              className: `ios-capsule icon-only btn-plain ${i("nav-back")}`,
                              onClick: x,
                              "aria-label": "返回",
                              children: e.jsx("svg", {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 16 16",
                                  fill: "none",
                                  children: e.jsx("path", {
                                      d: "M10 3l-5 5 5 5",
                                      stroke: "currentColor",
                                      strokeWidth: "2",
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                  }),
                              }),
                          }),
                      }),
                      e.jsxs("button", {
                          className: `btn-plain nav-title-c ${i("nav-title")}`,
                          onClick: g,
                          children: [
                              a,
                              l &&
                                  e.jsx("span", {
                                      className: `nav-alt-tag ${i("nav-alt")}`,
                                      children: l,
                                  }),
                          ],
                      }),
                      e.jsx("div", {
                          className: "nav-right",
                          children: e.jsx("button", {
                              className: `ios-capsule icon-only btn-plain ${i("nav-more")}`,
                              onClick: g,
                              "aria-label": "群设置",
                              children: e.jsx(Gs, {
                                  size: 16,
                                  strokeWidth: 2.2,
                              }),
                          }),
                      }),
                  ],
              });
    return e.jsxs(Ns.Provider, {
        value: i,
        children: [
            e.jsxs("div", {
                className: `chat-shell ${G ? "imessage-preset" : "wechat-preset"} gs-shell w-full flex flex-col overflow-hidden ${i("chat")}`,
                style: { ...Qe, ...ea(he.ui) },
                children: [
                    e.jsx(ys, { h: xe.chatNavHeight, dep: ge }),
                    "   ",
                    Me &&
                        e.jsx("div", {
                            className: "chat-wall",
                            "aria-hidden": !0,
                            style: { backgroundImage: `url(${Me})` },
                        }),
                    "   ",
                    ge &&
                        !ws() &&
                        e.jsx("style", {
                            "data-lt-css": "group",
                            children: ge,
                        }),
                    e.jsx(we, { at: "chat" }),
                    ds,
                    s ? e.jsx(ca, { text: s, group: a, meta: es }) : null,
                    e.jsxs("div", {
                        ref: pe,
                        className: `chat-msg-list flex-1 overflow-y-auto overflow-x-hidden px-3 ${i("list")}`,
                        onPointerDownCapture: () => {
                            je && fe(!1);
                        },
                        children: [
                            F,
                            rs.map(
                                ({
                                    it: n,
                                    m: o,
                                    who: u,
                                    head: j,
                                    tail: r,
                                    showDay: b,
                                }) => {
                                    var k, N, f, y, _;
                                    return n.kind === "claim"
                                        ? e.jsx(
                                              ze.Fragment,
                                              {
                                                  children: e.jsx("div", {
                                                      className: `msg-day-sep ${i("system")}`,
                                                      children: e.jsxs("span", {
                                                          className:
                                                              "light gs-claim",
                                                          children: [
                                                              e.jsx(ra, {}),
                                                              n.content,
                                                          ],
                                                      }),
                                                  }),
                                              },
                                              o.id,
                                          )
                                        : n.kind === "narration"
                                          ? e.jsx(
                                                "div",
                                                {
                                                    className: `narration-row ${i("narration", "out")}`,
                                                    children: e.jsx("div", {
                                                        className: `narration-standalone ${i("narration__text", "out")}`,
                                                        children: String(
                                                            n.content || "",
                                                        ).replace(
                                                            /^\*+|\*+$/g,
                                                            "",
                                                        ),
                                                    }),
                                                },
                                                o.id,
                                            )
                                          : n.kind === "arrival"
                                            ? e.jsxs(
                                                  "div",
                                                  {
                                                      className: `gs-arrive${n.gone ? " gone" : ""} ${i("system")}`,
                                                      children: [
                                                          e.jsxs("span", {
                                                              className:
                                                                  "gs-arrive-pair",
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          children:
                                                                              (k =
                                                                                  n.me) !=
                                                                                  null &&
                                                                              k.avatar
                                                                                  ? e.jsx(
                                                                                        "img",
                                                                                        {
                                                                                            src: n
                                                                                                .me
                                                                                                .avatar,
                                                                                            alt: "",
                                                                                        },
                                                                                    )
                                                                                  : e.jsx(
                                                                                        "i",
                                                                                        {
                                                                                            children:
                                                                                                (
                                                                                                    ((N =
                                                                                                        n.me) ==
                                                                                                    null
                                                                                                        ? void 0
                                                                                                        : N.name) ||
                                                                                                    "·"
                                                                                                ).slice(
                                                                                                    0,
                                                                                                    1,
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                      },
                                                                  ),
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          children:
                                                                              (f =
                                                                                  n.char) !=
                                                                                  null &&
                                                                              f.avatar
                                                                                  ? e.jsx(
                                                                                        "img",
                                                                                        {
                                                                                            src: n
                                                                                                .char
                                                                                                .avatar,
                                                                                            alt: "",
                                                                                        },
                                                                                    )
                                                                                  : e.jsx(
                                                                                        "i",
                                                                                        {
                                                                                            children:
                                                                                                (
                                                                                                    ((y =
                                                                                                        n.char) ==
                                                                                                    null
                                                                                                        ? void 0
                                                                                                        : y.name) ||
                                                                                                    "·"
                                                                                                ).slice(
                                                                                                    0,
                                                                                                    1,
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                          e.jsx("span", {
                                                              className:
                                                                  "gs-arrive-text",
                                                              children:
                                                                  n.content,
                                                          }),
                                                          e.jsx("time", {
                                                              children:
                                                                  new Date(
                                                                      n.createdAt,
                                                                  ).toLocaleTimeString(
                                                                      "zh-CN",
                                                                      {
                                                                          hour: "2-digit",
                                                                          minute: "2-digit",
                                                                          hour12: !1,
                                                                      },
                                                                  ),
                                                          }),
                                                      ],
                                                  },
                                                  o.id,
                                              )
                                            : e.jsxs(
                                                  ze.Fragment,
                                                  {
                                                      children: [
                                                          b &&
                                                              e.jsx("div", {
                                                                  className: `msg-day-sep ${G ? "imessage-stamp" : ""} ${i("day")}`,
                                                                  children: G
                                                                      ? e.jsx(
                                                                            "span",
                                                                            {
                                                                                className:
                                                                                    i(
                                                                                        "day-text",
                                                                                    ),
                                                                                children:
                                                                                    $s(
                                                                                        n.createdAt,
                                                                                    ),
                                                                            },
                                                                        )
                                                                      : e.jsx(
                                                                            "span",
                                                                            {
                                                                                className: `day-pill ${i("day-text")}`,
                                                                                children:
                                                                                    Cs(
                                                                                        n.createdAt,
                                                                                    ),
                                                                            },
                                                                        ),
                                                              }),
                                                          e.jsx(Ss, {
                                                              m: o,
                                                              char:
                                                                  u || t || ta,
                                                              me: he.me,
                                                              senderName: n.out
                                                                  ? ""
                                                                  : n.label ||
                                                                    ((_ =
                                                                        n.who) ==
                                                                    null
                                                                        ? void 0
                                                                        : _.name) ||
                                                                    "",
                                                              senderTags: n.out
                                                                  ? null
                                                                  : n.tags,
                                                              isFirstBubble: j,
                                                              isLastBubble: r,
                                                              segmentGroupHead:
                                                                  j,
                                                              segmentGroupTail:
                                                                  r,
                                                              preset: ee,
                                                              showCharAvatar:
                                                                  !0,
                                                              showUserAvatar:
                                                                  xe.showUserAvatar,
                                                              charAvatarMode:
                                                                  "first",
                                                              userAvatarMode:
                                                                  xe.userAvatarMode ||
                                                                  "first",
                                                              onCardTap: () => {
                                                                  var C;
                                                                  return (C =
                                                                      ie.current) ==
                                                                      null
                                                                      ? void 0
                                                                      : C.call(
                                                                            ie,
                                                                            n,
                                                                        );
                                                              },
                                                              onLongPress:
                                                                  M || w
                                                                      ? void 0
                                                                      : (C) =>
                                                                            Pe({
                                                                                ...n,
                                                                                __anchor:
                                                                                    C ==
                                                                                    null
                                                                                        ? void 0
                                                                                        : C.__anchor,
                                                                            }),
                                                              selectionMode:
                                                                  !!w,
                                                              selected: !!(
                                                                  w != null &&
                                                                  w.has(n.id)
                                                              ),
                                                              onSelect: () =>
                                                                  cs(n.id),
                                                              onSwipeQuote: M
                                                                  ? void 0
                                                                  : () =>
                                                                        se(
                                                                            ye(
                                                                                n,
                                                                            ),
                                                                        ),
                                                              onAvatarLongPress:
                                                                  M
                                                                      ? void 0
                                                                      : () => {
                                                                            var I;
                                                                            const C =
                                                                                Ne(
                                                                                    (I =
                                                                                        n.who) ==
                                                                                        null
                                                                                        ? void 0
                                                                                        : I.key,
                                                                                );
                                                                            C &&
                                                                                oe(
                                                                                    C,
                                                                                );
                                                                        },
                                                          }),
                                                      ],
                                                  },
                                                  o.id,
                                              );
                                },
                            ),
                            v.map((n) =>
                                e.jsxs(
                                    "div",
                                    {
                                        className: `msg-row in group-head group-tail has-avatar ${G ? "imessage-message" : ""} ${i("row", "in", "head", "tail")}`,
                                        children: [
                                            e.jsx(As, {
                                                side: "in",
                                                url: n.avatar,
                                                name: n.name,
                                                visible: !0,
                                                className: i("avatar", "in"),
                                            }),
                                            e.jsxs("div", {
                                                className: `msg-slot ${i("slot")}`,
                                                children: [
                                                    e.jsx("div", {
                                                        className: `msg-sender ${i("sender")}`,
                                                        children: n.name,
                                                    }),
                                                    e.jsxs("div", {
                                                        className: `msg-bubble ${i("bubble", "in")} ${i("typing")}`,
                                                        style: {
                                                            padding:
                                                                "10px 14px",
                                                        },
                                                        children: [
                                                            e.jsx("div", {
                                                                className:
                                                                    "typing-dot",
                                                            }),
                                                            e.jsx("div", {
                                                                className:
                                                                    "typing-dot",
                                                                style: {
                                                                    marginLeft: 4,
                                                                },
                                                            }),
                                                            e.jsx("div", {
                                                                className:
                                                                    "typing-dot",
                                                                style: {
                                                                    marginLeft: 4,
                                                                },
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    },
                                    n.key,
                                ),
                            ),
                            W &&
                                e.jsx("div", {
                                    className: `msg-day-sep ${i("system")}`,
                                    children: e.jsx("span", {
                                        className: "light",
                                        children: W,
                                    }),
                                }),
                        ],
                    }),
                    P &&
                        !M &&
                        e.jsxs("div", {
                            className: `px-3 py-2 flex items-center gap-2 ${i("quote-bar")}`,
                            style: {
                                background: "var(--card)",
                                borderTop: "0.5px solid var(--separator)",
                            },
                            children: [
                                e.jsx("div", {
                                    className:
                                        "w-[3px] self-stretch rounded-full",
                                    style: { background: "var(--text-3)" },
                                }),
                                e.jsxs("div", {
                                    className: `flex-1 min-w-0 ${i("quote-bar-text")}`,
                                    children: [
                                        e.jsxs("div", {
                                            className: `ios-caption-1 ${i("quote-bar-name")}`,
                                            style: { color: "var(--text-2)" },
                                            children: ["回复 ", P.name],
                                        }),
                                        !P.media &&
                                            e.jsx("div", {
                                                className: `ios-footnote truncate ${i("quote-bar-body")}`,
                                                style: {
                                                    color: "var(--text-2)",
                                                },
                                                children: P.text,
                                            }),
                                    ],
                                }),
                                P.media &&
                                    (P.img
                                        ? e.jsx(D, {
                                              className:
                                                  "quote-thumb quote-bar-thumb",
                                              src: P.img,
                                              alt: "",
                                              draggable: !1,
                                          })
                                        : e.jsx("span", {
                                              className:
                                                  "quote-thumb is-empty quote-bar-thumb",
                                              "aria-hidden": !0,
                                              children: e.jsxs("svg", {
                                                  viewBox: "0 0 24 24",
                                                  fill: "none",
                                                  stroke: "currentColor",
                                                  strokeWidth: "1.6",
                                                  strokeLinecap: "round",
                                                  strokeLinejoin: "round",
                                                  children: [
                                                      e.jsx("rect", {
                                                          x: "3.5",
                                                          y: "5",
                                                          width: "17",
                                                          height: "14",
                                                          rx: "2.5",
                                                      }),
                                                      e.jsx("circle", {
                                                          cx: "9",
                                                          cy: "10",
                                                          r: "1.6",
                                                      }),
                                                      e.jsx("path", {
                                                          d: "m4 17 5-4.5 4 3.5 3-2.5 4 3.5",
                                                      }),
                                                  ],
                                              }),
                                          })),
                                e.jsx("button", {
                                    className: `btn-plain ${i("quote-bar-close")}`,
                                    onClick: () => se(null),
                                    "aria-label": "取消引用",
                                    children: e.jsx(Ie, { size: 16 }),
                                }),
                            ],
                        }),
                    ls &&
                        !M &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsx("div", {
                                    className: "gs-mpop-mask",
                                    onClick: () => ae(!1),
                                }),
                                e.jsx("div", {
                                    className: "gs-mpop-anchor",
                                    children: e.jsxs("div", {
                                        className: "gs-mpop",
                                        role: "listbox",
                                        "aria-label": "选择要 @ 的人",
                                        children: [
                                            Q &&
                                                e.jsxs("button", {
                                                    className: "btn-plain",
                                                    onClick: () => {
                                                        (ae(!1),
                                                            oe(
                                                                {
                                                                    key: "__all",
                                                                    name: "所有人",
                                                                    all: !0,
                                                                },
                                                                !0,
                                                            ));
                                                    },
                                                    children: [
                                                        e.jsx("span", {
                                                            className:
                                                                "gs-mpop-ava all",
                                                            children: "@",
                                                        }),
                                                        e.jsx("b", {
                                                            children: "所有人",
                                                        }),
                                                    ],
                                                }),
                                            V.map((n) =>
                                                e.jsxs(
                                                    "button",
                                                    {
                                                        className: "btn-plain",
                                                        onClick: () => {
                                                            (ae(!1), oe(n, !0));
                                                        },
                                                        children: [
                                                            e.jsx("span", {
                                                                className:
                                                                    "gs-mpop-ava",
                                                                children:
                                                                    n.avatar
                                                                        ? n.local
                                                                            ? e.jsx(
                                                                                  D,
                                                                                  {
                                                                                      src: n.avatar,
                                                                                      alt: "",
                                                                                  },
                                                                              )
                                                                            : e.jsx(
                                                                                  "img",
                                                                                  {
                                                                                      src: n.avatar,
                                                                                      alt: "",
                                                                                  },
                                                                              )
                                                                        : e.jsx(
                                                                              "i",
                                                                              {
                                                                                  children:
                                                                                      (
                                                                                          n.name ||
                                                                                          "·"
                                                                                      ).slice(
                                                                                          0,
                                                                                          1,
                                                                                      ),
                                                                              },
                                                                          ),
                                                            }),
                                                            e.jsx("b", {
                                                                children:
                                                                    n.name,
                                                            }),
                                                            n.tag
                                                                ? e.jsx("em", {
                                                                      children:
                                                                          n.tag,
                                                                  })
                                                                : null,
                                                        ],
                                                    },
                                                    n.key,
                                                ),
                                            ),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                    w
                        ? e.jsxs("div", {
                              className: `selection-bar ${i("select-bar")}`,
                              children: [
                                  e.jsxs("button", {
                                      className: "btn-plain sel-bar-cancel",
                                      onClick: () => ne(null),
                                      children: [
                                          e.jsx("span", { children: "取消" }),
                                          e.jsx("small", {
                                              children: w.size
                                                  ? e.jsxs(e.Fragment, {
                                                        children: [
                                                            "已选 ",
                                                            e.jsx("b", {
                                                                children:
                                                                    w.size,
                                                            }),
                                                            " 条",
                                                        ],
                                                    })
                                                  : "点按消息选择",
                                          }),
                                      ],
                                  }),
                                  e.jsxs("div", {
                                      className: "sel-bar-acts",
                                      children: [
                                          e.jsxs("button", {
                                              className:
                                                  "btn-plain sel-bar-act",
                                              disabled: !w.size,
                                              onClick: async () => {
                                                  const o = c
                                                      .filter((u) =>
                                                          w.has(u.id),
                                                      )
                                                      .map((u) => {
                                                          var j;
                                                          return `${u.out ? "我" : ((j = u.who) == null ? void 0 : j.name) || ""}：${ye(u).text}`;
                                                      }).join(`
`);
                                                  try {
                                                      (await navigator.clipboard.writeText(
                                                          o,
                                                      ),
                                                          q == null ||
                                                              q(
                                                                  "已复制",
                                                                  "success",
                                                              ));
                                                  } catch {}
                                              },
                                              children: [
                                                  e.jsx(Fs, {
                                                      size: 19,
                                                      strokeWidth: 1.7,
                                                  }),
                                                  e.jsx("span", {
                                                      children: "复制",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className:
                                                  "btn-plain sel-bar-act danger",
                                              disabled: !w.size,
                                              onClick: () => le([...w]),
                                              children: [
                                                  e.jsx(Ws, {
                                                      size: 19,
                                                      strokeWidth: 1.7,
                                                  }),
                                                  e.jsx("span", {
                                                      children: "删除",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          })
                        : M
                          ? e.jsx("div", {
                                className: `gs-readonly ${i("composer")}`,
                                children: M,
                            })
                          : e.jsx(Ms, {
                                ref: R,
                                onValueChange: os,
                                inputRef: Ze,
                                preset: ee,
                                voiceMode: ns,
                                setVoiceMode: ts,
                                noVoice: !E,
                                noEmoji: !A,
                                onVoiceRecord: (n) =>
                                    E == null ? void 0 : E(n),
                                onEmoji: () => ve(!0),
                                onStickerPick: A ? (n) => A(n) : null,
                                placeholder: K,
                                isThinking: !1,
                                onSendOnly: () => Ee(!1),
                                onReply: () => Ee(!0),
                                onPlus: () => fe((n) => !n),
                                showPlus: je,
                            }),
                    e.jsx(Vs, {
                        children:
                            je &&
                            B.length > 0 &&
                            e.jsx(Is.div, {
                                initial: { height: 0, opacity: 0 },
                                animate: { height: "auto", opacity: 1 },
                                exit: { height: 0, opacity: 0 },
                                className: `overflow-hidden wechat-plus-tray ${G ? "imessage-plus-tray" : ""} ${i("plus")}`,
                                children: e.jsx(_s, {
                                    page: ss,
                                    setPage: as,
                                    children: Array.from(
                                        { length: Math.ceil(B.length / 6) },
                                        (n, o) =>
                                            e.jsx(
                                                "div",
                                                {
                                                    className: "plus-page-grid",
                                                    children: B.slice(
                                                        o * 6,
                                                        o * 6 + 6,
                                                    ).map((u) =>
                                                        e.jsx(
                                                            Ps,
                                                            {
                                                                icon: u.icon,
                                                                label: u.label,
                                                                onClick: () => {
                                                                    (fe(!1),
                                                                        u.onClick());
                                                                },
                                                            },
                                                            u.label,
                                                        ),
                                                    ),
                                                },
                                                o,
                                            ),
                                    ),
                                }),
                            }),
                    }),
                ],
            }),
            e.jsx(Ts, {
                open: !!m,
                preset: ee,
                anchor: m == null ? void 0 : m.__anchor,
                onClose: () => Pe(null),
                actions: m
                    ? [
                          ...(m.kind === "text" || m.kind === "voice"
                              ? [
                                    {
                                        label: "复制",
                                        onClick: async () => {
                                            try {
                                                (await navigator.clipboard.writeText(
                                                    String(
                                                        m.raw ??
                                                            m.content ??
                                                            "",
                                                    ),
                                                ),
                                                    q == null ||
                                                        q("已复制", "success"));
                                            } catch {}
                                        },
                                    },
                                ]
                              : []),
                          ...(m.kind !== "system" && m.kind !== "claim"
                              ? [{ label: "引用", onClick: () => se(ye(m)) }]
                              : []),
                          ...(Ae && m.kind !== "system" && m.kind !== "claim"
                              ? [{ label: "撤回", onClick: () => Ae(m.id) }]
                              : []),
                          ...(Y
                              ? [
                                    {
                                        label: "删除",
                                        destructive: !0,
                                        onClick: () => le([m.id]),
                                    },
                                    {
                                        label: "多选",
                                        onClick: () => ne(new Set([m.id])),
                                    },
                                ]
                              : []),
                          ...(J && m.kind === "text"
                              ? [{ label: "编辑", onClick: () => be(m) }]
                              : []),
                          ...(Z && m.kind !== "system" && m.kind !== "claim"
                              ? [
                                    {
                                        label: m.out
                                            ? "让大家重回"
                                            : "重新生成",
                                        onClick: () => ke(m),
                                    },
                                ]
                              : []),
                          ...(!m.out &&
                          Ne((qe = m.who) == null ? void 0 : qe.key)
                              ? [
                                    {
                                        label: `@${m.who.name}`,
                                        onClick: () => oe(Ne(m.who.key)),
                                    },
                                ]
                              : []),
                      ]
                    : [],
            }),
            e.jsx(Fe, {
                open: !!te,
                onClose: () => le(null),
                title: te ? `删除 ${te.length} 条消息？` : "",
                message: "删除后群里的人也不会再看到这些消息。",
                actions: [
                    {
                        label: "删除",
                        destructive: !0,
                        onClick: () => {
                            (Y == null || Y(te), le(null), ne(null));
                        },
                    },
                ],
            }),
            e.jsx(Fe, {
                open: !!z,
                onClose: () => ke(null),
                title: z
                    ? z.out
                        ? "让大家重新回这一句？"
                        : "重新生成这一轮？"
                    : "",
                message: z
                    ? z.out
                        ? "这条之后的消息会被删掉，群里的人重新接话。"
                        : "从这一轮起（含这一轮）的消息会被删掉，群里的人重新接话。"
                    : "",
                actions: [
                    {
                        label: "重新生成",
                        onClick: () => {
                            (Z == null || Z(z), ke(null));
                        },
                    },
                ],
            }),
            e.jsx(Ls, {
                open: !!O,
                onClose: () => be(null),
                title: "编辑消息",
                label: "内容",
                value: O ? String(O.raw ?? O.content ?? "") : "",
                multiline: !0,
                maxLength: 2e3,
                onSave: (n) => {
                    const o = String(n || "").trim();
                    (o && O && (J == null || J(O.id, o)), be(null));
                },
            }),
            e.jsx(Es, {
                open: _e,
                onClose: () => ve(!1),
                title: "表情",
                children:
                    _e &&
                    e.jsx(qs, {
                        onClose: () => ve(!1),
                        onPick: (n) => (A == null ? void 0 : A(n)),
                    }),
            }),
        ],
    });
}
function la(s) {
    const t = s.kind === "system" ? "system" : s.out ? "user" : "assistant",
        a = {
            id: s.id,
            role: t,
            content: s.content,
            createdAt: s.createdAt,
            ...(s.quote
                ? {
                      quoted: {
                          id: s.quote.id || "",
                          name: s.quote.name,
                          content: s.quote.text,
                          role: "assistant",
                          ...(s.quote.type && s.quote.type !== "card"
                              ? { type: s.quote.type, img: s.quote.img || "" }
                              : {}),
                      },
                  }
                : {}),
        };
    switch (s.kind) {
        case "system":
            return { ...a, type: "system" };
        case "voice":
            return {
                ...a,
                type: "voice",
                durationMs: s.durationMs,
                audioUrl: s.audioUrl || void 0,
                mode: s.audioUrl ? "real" : "fake",
                ...(s.tr ? { trText: s.tr } : {}),
            };
        case "sticker":
            return {
                ...a,
                type: "sticker",
                content: s.src || "",
                name: s.name || "",
            };
        case "photo":
            return {
                ...a,
                type: "text_image",
                content: s.content || "",
                ...(s.imgRef ? { imgRef: s.imgRef } : {}),
            };
        case "music":
            return {
                ...a,
                type: "music_card",
                kind: s.musicKind || "song",
                song: s.song,
                note: s.note || "",
                content: "",
            };
        case "redpacket":
            return {
                ...a,
                type: "red_packet_card",
                mode: s.mode,
                packetStatus: s.packetStatus,
                group: !0,
                toName: s.toName || "",
            };
        case "transfer":
            return {
                ...a,
                type: "transfer_card",
                amount: s.amount,
                note: s.note,
                status: s.status || "pending",
            };
        case "transfer_response":
            return {
                ...a,
                type: "transfer_response",
                action: s.action,
                amount: s.amount,
            };
        case "location":
            return {
                ...a,
                type: "location_card",
                location: s.location,
                note: s.note || "",
            };
        case "gift":
            return {
                ...a,
                type: "gift_card",
                content: s.content,
                brand: s.brand || "",
                price: s.price || 0,
                note: s.note || "",
                sent: !0,
            };
        case "narration":
            return { ...a, type: "narration" };
        case "collect":
            return {
                ...a,
                type: "collect_card",
                each: s.each,
                note: s.note,
                members: s.members,
                paid: s.paid,
                closed: s.closed,
            };
        case "record":
            return {
                ...a,
                type: "chat_record_card",
                title: s.title,
                items: s.items || [],
                people: s.people || [],
            };
        default:
            return {
                ...a,
                type: "text",
                ...(s.tr ? { manualTr: { text: s.tr } } : {}),
            };
    }
}
function ca({ text: s, group: t = "", meta: a = null }) {
    const [l, h] = d.useState(!1);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("button", {
                className: "gs-notice btn-plain",
                onClick: () => h(!0),
                "aria-label": "查看群公告",
                children: [
                    e.jsx("span", {
                        className: "gs-notice-ico",
                        children: e.jsx(Ue, { size: 14, weight: "fill" }),
                    }),
                    e.jsx("span", { className: "gs-notice-text", children: s }),
                    e.jsx(Bs, {
                        size: 14,
                        weight: "bold",
                        className: "gs-notice-go",
                    }),
                ],
            }),
            e.jsx(na, {
                open: l,
                onClose: () => h(!1),
                text: s,
                group: t,
                meta: a,
            }),
        ],
    });
}
function ra() {
    return e.jsxs("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: [
            e.jsx("rect", {
                x: "4.5",
                y: "3",
                width: "15",
                height: "18",
                rx: "2.5",
            }),
            e.jsx("path", {
                d: "M4.5 8.5c2.2 1.9 4.7 2.8 7.5 2.8s5.3-.9 7.5-2.8",
            }),
        ],
    });
}
function $e({ src: s, name: t, local: a, size: l = 40 }) {
    const h = e.jsx("i", { children: (t || "·").slice(0, 1) });
    return e.jsx("span", {
        className: "gm-face",
        style: { width: l, height: l },
        children: s
            ? a
                ? e.jsx(D, { src: s, alt: "", fallback: h })
                : e.jsx("img", { src: s, alt: "" })
            : h,
    });
}
const ia = (s) => {
    const t = new Date(s);
    return Number.isFinite(t.getTime())
        ? `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`
        : "";
};
function ba({
    open: s,
    onClose: t,
    onSend: a,
    people: l = 2,
    balance: h = 0,
    targets: x = null,
}) {
    return s
        ? e.jsx(Ve, {
              kind: "packet",
              balance: h,
              onClose: t,
              group: {
                  people: l,
                  targets: x || [],
                  exclusive: !!(x != null && x.length),
                  check: (g) => Rs(g),
              },
              onSend: (g) => a({ ...g, total: Ce(Se(g.total)) }),
          })
        : null;
}
function ka({
    open: s,
    onClose: t,
    onSend: a,
    targets: l = [],
    balance: h = 0,
}) {
    return s
        ? e.jsx(Ve, {
              kind: "transfer",
              balance: h,
              onClose: t,
              group: { people: l.length + 1, targets: l },
              onSend: ({ target: x, amount: g, note: c }) => {
                  const v = zs({ amount: g, balance: h });
                  if (v) throw new Error(v);
                  return a({ target: x, amount: Ce(Se(g)), note: c });
              },
          })
        : null;
}
function Na({
    open: s,
    onClose: t,
    sender: a,
    note: l,
    total: h,
    count: x,
    mode: g,
    state: c,
    grabs: v = [],
    onGrab: F,
    mineIsSender: W = !1,
    toName: B = "",
}) {
    const [K, S] = d.useState(!1),
        [E, A] = d.useState(""),
        [X, T] = d.useState(!1);
    d.useEffect(() => {
        s &&
            (S(!1),
            A(""),
            T(
                (c == null ? void 0 : c.status) !== "fresh" &&
                    (c == null ? void 0 : c.status) !== "others",
            ));
    }, [s]);
    const V = d.useMemo(() => Os(v, x), [v, x]);
    if (!s) return null;
    const Q = async () => {
            (S(!0), A(""));
            try {
                (await F(), T(!0));
            } catch (p) {
                (A((p == null ? void 0 : p.message) || "没抢到"), T(!0));
            } finally {
                S(!1);
            }
        },
        M = v.reduce((p, L) => p + Se(L.amount), 0);
    return e.jsx("div", {
        className: "gm-mask",
        onClick: t,
        children: X
            ? e.jsxs("div", {
                  className: "gm-detail",
                  onClick: (p) => p.stopPropagation(),
                  children: [
                      e.jsxs("div", {
                          className: "gm-detail-head",
                          children: [
                              e.jsx($e, {
                                  src: a == null ? void 0 : a.avatar,
                                  name: a == null ? void 0 : a.name,
                                  local: a == null ? void 0 : a.local,
                                  size: 48,
                              }),
                              e.jsxs("b", {
                                  children: [
                                      (a == null ? void 0 : a.name) || "有人",
                                      " 的红包",
                                      g === "lucky"
                                          ? e.jsx("em", { children: "拼" })
                                          : g === "exclusive"
                                            ? e.jsx("em", { children: "专属" })
                                            : null,
                                  ],
                              }),
                              e.jsx("p", {
                                  children: l || "恭喜发财，大吉大利",
                              }),
                              (c == null ? void 0 : c.status) === "grabbed"
                                  ? e.jsxs("div", {
                                        className: "gm-got",
                                        children: [
                                            H(c.amount),
                                            e.jsx("small", { children: "元" }),
                                        ],
                                    })
                                  : e.jsx("div", {
                                        className: "gm-miss",
                                        children:
                                            E ||
                                            ((c == null ? void 0 : c.status) ===
                                            "expired"
                                                ? "红包已过期"
                                                : W
                                                  ? ""
                                                  : (c == null
                                                          ? void 0
                                                          : c.status) ===
                                                      "empty"
                                                    ? "手慢了，红包派完了"
                                                    : ""),
                                    }),
                          ],
                      }),
                      e.jsx("div", {
                          className: "gm-detail-sum",
                          children:
                              v.length >= x
                                  ? `${x} 个红包共 ${H(h)} 元，已被领完`
                                  : `已领取 ${v.length}/${x} 个，共 ${H(Ce(M))}/${H(h)} 元`,
                      }),
                      e.jsxs("div", {
                          className: "gm-grabs",
                          children: [
                              v.map((p, L) =>
                                  e.jsxs(
                                      "div",
                                      {
                                          className: "gm-grab",
                                          children: [
                                              e.jsx($e, {
                                                  src: p.avatar,
                                                  name: p.name,
                                                  local: p.local,
                                                  size: 38,
                                              }),
                                              e.jsxs("div", {
                                                  children: [
                                                      e.jsx("b", {
                                                          children: p.name,
                                                      }),
                                                      e.jsx("small", {
                                                          children: ia(p.at),
                                                      }),
                                                  ],
                                              }),
                                              e.jsxs("span", {
                                                  className: "gm-grab-amt",
                                                  children: [
                                                      H(p.amount),
                                                      " 元",
                                                      V === p
                                                          ? e.jsx("em", {
                                                                children:
                                                                    "手气最佳",
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                          ],
                                      },
                                      L,
                                  ),
                              ),
                              !v.length &&
                                  e.jsx("p", {
                                      className: "gm-hint center",
                                      children: "还没人领",
                                  }),
                          ],
                      }),
                      e.jsx("button", {
                          className: "gm-close",
                          onClick: t,
                          children: "关闭",
                      }),
                  ],
              })
            : e.jsxs("div", {
                  className: "gm-envelope",
                  onClick: (p) => p.stopPropagation(),
                  children: [
                      e.jsxs("div", {
                          className: "gm-env-top",
                          children: [
                              e.jsx($e, {
                                  src: a == null ? void 0 : a.avatar,
                                  name: a == null ? void 0 : a.name,
                                  local: a == null ? void 0 : a.local,
                                  size: 44,
                              }),
                              e.jsxs("b", {
                                  children: [
                                      (a == null ? void 0 : a.name) || "有人",
                                      " 的红包",
                                  ],
                              }),
                              e.jsx("p", {
                                  children: l || "恭喜发财，大吉大利",
                              }),
                          ],
                      }),
                      (c == null ? void 0 : c.status) === "others"
                          ? e.jsxs("p", {
                                className: "gm-env-excl",
                                children: [B, " 的专属红包，只有 TA 可以领取"],
                            })
                          : e.jsx("button", {
                                className: "gm-open",
                                disabled: K,
                                onClick: Q,
                                "aria-label": "开红包",
                                children: K ? "…" : "開",
                            }),
                      e.jsx("button", {
                          className: "gm-env-link",
                          onClick: () => T(!0),
                          children: "看看大家的手气 ›",
                      }),
                  ],
              }),
    });
}
export {
    va as G,
    Ds as L,
    fa as N,
    ba as R,
    Hs as T,
    ea as a,
    Qs as b,
    Ks as c,
    ja as d,
    na as e,
    xa as f,
    Zs as g,
    Xs as h,
    me as i,
    Us as j,
    ka as k,
    Ys as l,
    Na as m,
    sa as n,
    ga as o,
    ha as p,
    pa as s,
};
