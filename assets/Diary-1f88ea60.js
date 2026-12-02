import { r as f, j as e, R as Ie } from "./vendor-react-95fb27ea.js";
import {
    u as M,
    a as V,
    bc as ue,
    bd as $e,
    be as Me,
    A as oe,
    bf as E,
    bg as de,
    bh as Re,
    bi as Le,
    c as Y,
    f as U,
    bj as Z,
    bk as Be,
    bl as De,
    bm as je,
    bn as Ee,
    bo as Fe,
    bp as Pe,
    l as Q,
    a3 as We,
    bq as He,
    br as _e,
    bs as Ge,
    bt as Oe,
    p as Ye,
    bu as qe,
    bv as Je,
} from "./app-8da4ef6d.js";
import {
    b8 as Ve,
    dd as Ke,
    bH as Ue,
    b as W,
    S as he,
    a as xe,
    bN as H,
    b5 as pe,
    be,
    cZ as q,
    de as fe,
    bA as Ze,
    a$ as ge,
    Z as Qe,
    b4 as Xe,
    df as es,
    P as Ne,
    a_ as ss,
    V as as,
} from "./vendor-icons-9b064e5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const ts = [
        "星期日",
        "星期一",
        "星期二",
        "星期三",
        "星期四",
        "星期五",
        "星期六",
    ],
    ns = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ],
    F = (a) => String(a).padStart(2, "0"),
    L = (a) => {
        const s = new Date(a);
        return `${s.getFullYear()}-${F(s.getMonth() + 1)}-${F(s.getDate())} ${F(s.getHours())}:${F(s.getMinutes())}`;
    },
    ye = (a) => {
        const s = new Date(a);
        return `${F(s.getHours())}:${F(s.getMinutes())}`;
    };
function is() {
    const { state: a } = M();
    return (s) => {
        var o, l, c;
        const t =
            typeof s == "string" ? s : s.author === "me" ? "me" : s.charId;
        if (t === "me") {
            const j = (a.accounts || []).find(
                (x) => x.id === a.activeAccountId,
            );
            return {
                id: "me",
                name: Le(a.me) || "我",
                handle:
                    (j == null ? void 0 : j.handle) ||
                    ((o = a.me) == null ? void 0 : o.wechatId) ||
                    "me",
                avatar: ((l = a.me) == null ? void 0 : l.avatar) || null,
                line: ((c = a.me) == null ? void 0 : c.signature) || "",
            };
        }
        const i = (a.characters || []).find((j) => j.id === t);
        return {
            id: t,
            name: Y(i) || "TA",
            handle:
                (i == null ? void 0 : i.wechatId) ||
                (i != null && i.name ? String(i.name).toLowerCase() : "ta"),
            avatar: (i == null ? void 0 : i.avatar) || null,
            line: (i == null ? void 0 : i.signature) || "",
            char: i,
        };
    };
}
function B({ src: a, name: s, size: t = 40 }) {
    return e.jsx("span", {
        className: "ic-av",
        style: { width: t, height: t },
        children: a
            ? e.jsx(Q, { src: a, alt: "" })
            : e.jsx("b", {
                  style: { fontSize: Math.round(t * 0.4) },
                  children: String(s || "·").slice(0, 1),
              }),
    });
}
function ks({ onBack: a, onOpenChat: s }) {
    var re;
    const { state: t, patch: i, patchChar: o } = M(),
        l = V(),
        c = is(),
        j = ue(),
        x = $e(t),
        m = f.useMemo(
            () => new Set((t.characters || []).map((n) => n.id)),
            [t.characters],
        ),
        p = m.has(t.icitySpace)
            ? t.icitySpace
            : ((re = (t.characters || [])[0]) == null ? void 0 : re.id) || null,
        d = (n) => i({ icitySpace: n }),
        N = f.useMemo(
            () =>
                x.entries
                    .filter(
                        (n) =>
                            (n.author === "me" || m.has(n.charId)) &&
                            (!p || Me(n, p)),
                    )
                    .sort((n, g) => g.createdAt - n.createdAt),
            [x.entries, m, p],
        ),
        [y, I] = f.useState("home"),
        [k, T] = f.useState([]),
        b = k[k.length - 1] || null,
        h = (n) => T((g) => [...g, n]),
        u = () => T((n) => n.slice(0, -1)),
        [z, C] = f.useState(!1),
        [r, w] = f.useState(null),
        [_, se] = f.useState(null),
        [P, G] = f.useState(null),
        [R, ae] = f.useState(null),
        [te, ne] = f.useState(null),
        ie = (n) => {
            var S;
            if (n.author !== "char" || ((S = n.readBy) != null && S.me)) return;
            const g = Date.now();
            E(i, n.id, ($) => ({ readBy: { ...($.readBy || {}), me: g } }));
            const v = (t.characters || []).find(($) => $.id === n.charId);
            (v &&
                o(v.id, ($) => ({
                    messages: [
                        ...($.messages || []),
                        {
                            id: U("m_"),
                            role: "system",
                            type: "system",
                            createdAt: g,
                            content: `你看了 ${Y(v)} ${L(n.createdAt).slice(5)} 写的${n.private ? "私密" : ""}日记 —— TA 知道你看过`,
                        },
                    ],
                })),
                G({ entry: n, at: g }));
        },
        we = (n) => {
            var g;
            if (
                n.author === "char" &&
                n.private &&
                !((g = n.readBy) != null && g.me)
            ) {
                se(n);
                return;
            }
            (ie(n), h({ name: "detail", id: n.id }));
        },
        Se = () => {
            if (!P) return;
            const { entry: n, at: g } = P;
            (o(n.charId, () => ({ icityTalk: { entryId: n.id, at: g } })),
                G(null),
                s == null || s(n.charId));
        },
        ce = (n) => {
            const g = c(n);
            ae({
                card: {
                    platform: "icity",
                    kind: "diary",
                    text: n.text,
                    author: {
                        name: g.name,
                        handle: g.handle,
                        avatar: g.avatar,
                    },
                    image: (n.images || [])[0] || "",
                    meta: [L(n.createdAt), n.private ? "私密" : "", n.location]
                        .filter(Boolean)
                        .join(" · "),
                    refId: n.id,
                    ownerId: n.author === "me" ? "me" : n.charId,
                },
                defaultCharId: n.author === "char" ? n.charId : null,
            });
        },
        Ae = (n) => {
            n.author === "char" &&
                E(i, n.id, (g) => {
                    const v = { ...(g.likes || {}) };
                    return (
                        v.me ? delete v.me : (v.me = Date.now()),
                        { likes: v }
                    );
                });
        },
        Te = (n) =>
            Z(i, (g) => ({
                ...g,
                entries: g.entries.filter((v) => v.id !== n.id),
            })),
        K = async (n, g) => {
            const v = (t.characters || []).find(($) => $.id === n);
            if (!v) return;
            const S = await j.run(($) =>
                Be(t, i, v, { privacy: g, signal: $ }),
            );
            S != null && S.aborted
                ? l("已停止")
                : S != null && S.error
                  ? l(S.error.message, "error")
                  : S != null &&
                    S.value &&
                    l(`${Y(v)} 写了一篇${S.value.private ? "私密" : ""}日记`);
        },
        ze = async (n) => {
            if (!n || n.private || !n.forCharId) return;
            const g = (t.characters || []).find((S) => S.id === n.forCharId);
            if (!g) return;
            const v = await j.run((S) => De(t, i, g, n, { signal: S }));
            v != null && v.aborted
                ? l("已停止")
                : v != null && v.error && l(v.error.message, "error");
        },
        O = {
            entries: N,
            who: c,
            openEntry: we,
            shareEntry: ce,
            toggleLike: Ae,
            push: h,
            pop: u,
            space: p,
            setSpace: d,
            openMenu: ne,
            openPerson: (n) =>
                n === "me"
                    ? (I("mine"), T([]))
                    : h({ name: "person", charId: n }),
            compose: () => C(!0),
            askWrite: w,
            busy: j.busy,
            stop: j.stop,
        },
        le =
            (b == null ? void 0 : b.name) === "detail"
                ? N.find((n) => n.id === b.id)
                : null;
    let D;
    (b == null ? void 0 : b.name) === "detail"
        ? (D = le ? e.jsx(us, { ctx: O, entry: le }) : e.jsx(js, { onBack: u }))
        : (b == null ? void 0 : b.name) === "person"
          ? (D = e.jsx(ms, { ctx: O, charId: b.charId }))
          : (b == null ? void 0 : b.name) === "settings"
            ? (D = e.jsx(ps, { charId: b.charId, onBack: u }))
            : y === "home"
              ? (D = e.jsx(cs, { ctx: O, onBack: a }))
              : (D = e.jsx(ke, {
                    ctx: O,
                    title: p ? `写给 ${c(p).name}` : `${c("me").name} · 日记`,
                    list: N.filter((n) => n.author === "me"),
                    onBack: a,
                    backIsExit: !0,
                }));
    const A = te ? N.find((n) => n.id === te) : null;
    return e.jsxs("div", {
        className: "ic-shell",
        children: [
            e.jsx("div", { className: "ic-body", children: D }),
            !b &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("button", {
                            className: "ic-fab btn-plain",
                            onClick: () => C(!0),
                            "aria-label": "写日记",
                            children: e.jsx(Ve, { size: 22 }),
                        }),
                        e.jsxs("nav", {
                            className: "ic-tabbar",
                            children: [
                                e.jsx("button", {
                                    className: y === "home" ? "on" : "",
                                    onClick: () => I("home"),
                                    "aria-label": "首页",
                                    children: e.jsx(Ke, {
                                        size: 25,
                                        fill:
                                            y === "home"
                                                ? "currentColor"
                                                : "none",
                                    }),
                                }),
                                e.jsx("button", {
                                    className: y === "mine" ? "on" : "",
                                    onClick: () => I("mine"),
                                    "aria-label": "日记",
                                    children: e.jsx(Ue, {
                                        size: 25,
                                        fill:
                                            y === "mine"
                                                ? "currentColor"
                                                : "none",
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
            e.jsx(xs, {
                open: z,
                onClose: () => C(!1),
                space: p,
                spaceName: p ? c(p).name : "",
                onPublished: ze,
            }),
            e.jsx(oe, {
                open: !!r,
                onClose: () => w(null),
                title: r ? `让 ${c(r).name} 现在写一篇` : "",
                actions: [
                    {
                        label: "TA 自己决定公开还是私密",
                        onClick: () => K(r, "auto"),
                    },
                    {
                        label: "公开",
                        sub: "写的时候知道你会看",
                        onClick: () => K(r, "public"),
                    },
                    {
                        label: "私密",
                        sub: "你要点开才看得到，点开 TA 会知道",
                        onClick: () => K(r, "private"),
                    },
                ],
            }),
            e.jsx(oe, {
                open: !!A,
                onClose: () => ne(null),
                title: A ? L(A.createdAt) : "",
                actions: A
                    ? [
                          { label: "转发到聊天", onClick: () => ce(A) },
                          A.author === "me" &&
                              !A.forCharId &&
                              p && {
                                  label: `只给 ${c(p).name} 看`,
                                  sub: "这篇是旧日记，目前所有人都能看到",
                                  onClick: () =>
                                      E(i, A.id, () => ({ forCharId: p })),
                              },
                          A.author === "me" && {
                              label: A.private ? "改为公开" : "改为私密",
                              sub: A.private
                                  ? "TA 之后会读到"
                                  : "TA 读过的不会因此忘掉",
                              onClick: () =>
                                  E(i, A.id, (n) => ({ private: !n.private })),
                          },
                          A.author === "char" && {
                              label: `和 ${c(A).name} 聊聊这篇`,
                              onClick: () => {
                                  G({ entry: A, at: Date.now() });
                              },
                          },
                          {
                              label: "删除",
                              destructive: !0,
                              onClick: () => {
                                  (Te(A),
                                      (b == null ? void 0 : b.name) ===
                                          "detail" && u());
                              },
                          },
                      ].filter(Boolean)
                    : [],
            }),
            e.jsx(de, {
                open: !!_,
                onClose: () => se(null),
                title: "这是一篇私密日记",
                message: _
                    ? `${c(_).name} 没打算给你看。点开的话，TA 会知道你看过。`
                    : "",
                cancelLabel: "不看了",
                confirm: {
                    label: "看",
                    onClick: () => {
                        const n = _;
                        (ie(n), h({ name: "detail", id: n.id }));
                    },
                },
            }),
            e.jsx(de, {
                open: !!P,
                onClose: () => G(null),
                title: P ? `${c(P.entry).name} 知道你看了` : "",
                message: "要去聊天吗？TA 会先开口。",
                cancelLabel: "先不",
                confirm: { label: "去聊天", onClick: Se },
            }),
            e.jsx(Re, {
                open: !!R,
                onClose: () => ae(null),
                card: R == null ? void 0 : R.card,
                defaultCharId: R == null ? void 0 : R.defaultCharId,
            }),
        ],
    });
}
function cs({ ctx: a, onBack: s }) {
    const { state: t } = M(),
        [i, o] = f.useState(null),
        l = a.entries.find((d) => d.author === "char"),
        c = a.space ? a.who(a.space) : null,
        j = c
            ? c.line ||
              (l && !l.private
                  ? String(l.text).split(`
`)[0]
                  : "")
            : "",
        x = String(i || "").trim(),
        m = x
            ? a.entries.filter((d) => {
                  var N;
                  return (
                      !(
                          d.author === "char" &&
                          d.private &&
                          !((N = d.readBy) != null && N.me)
                      ) && d.text.includes(x)
                  );
              })
            : a.entries,
        p = (t.characters || []).slice(0, 8);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "ic-top",
                children: [
                    e.jsx("button", {
                        className: "ic-top-back btn-plain",
                        onClick: s,
                        "aria-label": "返回桌面",
                        children: e.jsx(W, { size: 24 }),
                    }),
                    e.jsx("span", { className: "ic-logo", children: "iCity" }),
                    e.jsx("button", {
                        className: "ic-top-icon btn-plain",
                        "aria-label": "搜索",
                        onClick: () => o((d) => (d === null ? "" : null)),
                        children:
                            i === null
                                ? e.jsx(he, { size: 22 })
                                : e.jsx(xe, { size: 22 }),
                    }),
                ],
            }),
            i !== null &&
                e.jsxs("div", {
                    className: "ic-search",
                    children: [
                        e.jsx(he, { size: 15 }),
                        e.jsx("input", {
                            autoFocus: !0,
                            value: i,
                            onChange: (d) => o(d.target.value),
                            placeholder: "搜日记里的字",
                        }),
                    ],
                }),
            e.jsxs("div", {
                className: "ic-scroll",
                children: [
                    p.length > 1 &&
                        e.jsx("div", {
                            className: "ic-people",
                            role: "tablist",
                            "aria-label": "切换日记空间",
                            children: p.map((d) => {
                                const N = a.who(d.id),
                                    y = d.id === a.space;
                                return e.jsxs(
                                    "button",
                                    {
                                        className: `btn-plain ${y ? "on" : ""}`,
                                        role: "tab",
                                        "aria-selected": y,
                                        onClick: () => a.setSpace(d.id),
                                        children: [
                                            e.jsx("span", {
                                                className: "ic-people-ring",
                                                children: e.jsx(B, {
                                                    src: N.avatar,
                                                    name: N.name,
                                                    size: 40,
                                                }),
                                            }),
                                            e.jsx("span", { children: N.name }),
                                        ],
                                    },
                                    d.id,
                                );
                            }),
                        }),
                    !x &&
                        c &&
                        j &&
                        e.jsxs("button", {
                            className: "ic-status btn-plain",
                            onClick: () => a.openPerson(c.id),
                            children: [
                                e.jsx(B, {
                                    src: c.avatar,
                                    name: c.name,
                                    size: 46,
                                }),
                                e.jsxs("span", {
                                    className: "ic-status-copy",
                                    children: [
                                        e.jsx("small", { children: c.name }),
                                        e.jsx("b", {
                                            children: j.slice(0, 40),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    m.length === 0
                        ? e.jsxs("div", {
                              className: "ic-empty",
                              children: [
                                  e.jsx("b", {
                                      children: x ? "没有搜到" : "还没有日记",
                                  }),
                                  !x &&
                                      e.jsxs("span", {
                                          children: [
                                              "点右下角写一篇，只有 ",
                                              (c == null ? void 0 : c.name) ||
                                                  "TA",
                                              " 看得到；也可以进 TA 的日记页，让 TA 写一篇。",
                                          ],
                                      }),
                                  !x &&
                                      a.space &&
                                      e.jsxs("button", {
                                          className: "ic-empty-btn btn-plain",
                                          onClick: () => a.openPerson(a.space),
                                          children: [
                                              "去 ",
                                              a.who(a.space).name,
                                              " 的日记",
                                          ],
                                      }),
                              ],
                          })
                        : m.map((d) => e.jsx(os, { ctx: a, entry: d }, d.id)),
                ],
            }),
        ],
    });
}
function X({ list: a }) {
    return a != null && a.length
        ? e.jsx("div", {
              className: `ic-imgs n${Math.min(a.length, 3)}`,
              children: a
                  .slice(0, 9)
                  .map((s, t) =>
                      e.jsx(
                          "span",
                          { children: e.jsx(Q, { src: s, alt: "" }) },
                          t,
                      ),
                  ),
          })
        : null;
}
function ve({ w: a }) {
    return e.jsxs("div", {
        className: "ic-locked",
        children: [
            e.jsx(H, { size: 16 }),
            e.jsxs("span", { children: [a.name, " 的私密日记"] }),
            e.jsx("small", { children: "点开的话 TA 会知道" }),
        ],
    });
}
const me = e.jsxs("svg", {
        width: "13",
        height: "13",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: [
            e.jsx("path", {
                d: "M4 5h9M8.5 3v2M6 5c.6 3.4 2.6 6 5.5 7.5M11 5c-.8 3.6-3.2 6.6-7 8",
            }),
            e.jsx("path", { d: "M12.5 21l4-10 4 10M14 17.5h5" }),
        ],
    }),
    ls = [
        [/[\uac00-\ud7af]/, "韩语"],
        [/[\u3040-\u30ff]/, "日语"],
        [/[\u0400-\u04ff]/, "俄语"],
        [/[\u0e00-\u0e7f]/, "泰语"],
        [/[\u0600-\u06ff]/, "阿拉伯语"],
    ];
function rs(a, s) {
    var i;
    try {
        const o = (i = qe(s)) == null ? void 0 : i.outputLanguage;
        if (o && o !== "中文") return o;
    } catch {}
    const t = ls.find(([o]) => o.test(a));
    return t ? t[1] : "外文";
}
function J({ text: a, tr: s, charId: t, className: i = "ic-text" }) {
    const { state: o } = M(),
        l = V(),
        c = He(a, s),
        j = !!t && t !== "me" && _e(c.text),
        [x, m] = f.useState(!1),
        [p, d] = f.useState(() => c.tr || (j ? Ge(c.text, t) : "")),
        [N, y] = f.useState(!1);
    if (!j) return e.jsx("p", { className: i, children: c.text });
    const I = async (k) => {
        var T, b;
        if ((k.stopPropagation(), !N)) {
            if (p) {
                m(!0);
                return;
            }
            if (!(
                (b = (T = o.api) == null ? void 0 : T.chat) != null && b.baseUrl
            )) {
                l("先在 API 设置里配好聊天通道", "error");
                return;
            }
            y(!0);
            try {
                const h = await Je(o, c.text, t);
                if (!h) {
                    l("未能翻译", "error");
                    return;
                }
                (d(h), m(!0));
            } catch {
                l("翻译失败", "error");
            } finally {
                y(!1);
            }
        }
    };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("p", { className: i, children: c.text }),
            x
                ? e.jsxs(e.Fragment, {
                      children: [
                          e.jsxs("div", {
                              className: "ic-tr-tag",
                              onClick: (k) => k.stopPropagation(),
                              children: [
                                  e.jsxs("span", {
                                      children: [me, "译自", rs(c.text, t)],
                                  }),
                                  e.jsx("button", {
                                      type: "button",
                                      className: "btn-plain",
                                      onClick: (k) => {
                                          (k.stopPropagation(), m(!1));
                                      },
                                      children: "收起",
                                  }),
                              ],
                          }),
                          e.jsx("p", {
                              className: `${i} ic-tr-text`,
                              children: p,
                          }),
                      ],
                  })
                : e.jsx("div", {
                      className: "ic-tr-tag",
                      onClick: (k) => k.stopPropagation(),
                      children: e.jsxs("button", {
                          type: "button",
                          className: "btn-plain ic-tr-open",
                          onClick: I,
                          children: [me, N ? "翻译中…" : "查看翻译"],
                      }),
                  }),
        ],
    });
}
function os({ ctx: a, entry: s }) {
    var j, x;
    const t = a.who(s),
        i = new Date(s.createdAt),
        o =
            s.author === "char" &&
            s.private &&
            !((j = s.readBy) != null && j.me),
        l =
            s.author === "char"
                ? !!((x = s.likes) != null && x.me)
                : Object.keys(s.likes || {}).some((m) => m !== "me"),
        c = (s.notes || []).length;
    return e.jsxs("article", {
        className: "ic-fcard",
        children: [
            e.jsxs("header", {
                className: "ic-fcard-head",
                children: [
                    e.jsx("button", {
                        className: "btn-plain",
                        onClick: () => a.openPerson(t.id),
                        children: e.jsx(B, {
                            src: t.avatar,
                            name: t.name,
                            size: 44,
                        }),
                    }),
                    e.jsxs("div", {
                        className: "ic-fcard-who",
                        children: [
                            e.jsx("b", { children: t.name }),
                            e.jsxs("span", { children: ["@", t.handle] }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "ic-fcard-date",
                        children: [
                            e.jsxs("span", {
                                children: [
                                    i.getMonth() + 1,
                                    "月",
                                    i.getDate(),
                                    "日 · ",
                                    ts[i.getDay()],
                                ],
                            }),
                            e.jsx("small", { children: i.getFullYear() }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "ic-fcard-body",
                onClick: () => a.openEntry(s),
                children: [
                    o
                        ? e.jsx(ve, { w: t })
                        : e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx(J, {
                                      text: s.text,
                                      tr: s.tr,
                                      charId:
                                          s.author === "char" ? s.charId : null,
                                      className: "ic-text clamp",
                                  }),
                                  e.jsx(X, { list: s.images }),
                              ],
                          }),
                    e.jsxs("div", {
                        className: "ic-fcard-acts",
                        onClick: (m) => m.stopPropagation(),
                        children: [
                            s.private &&
                                e.jsx("span", {
                                    className: "ic-ico",
                                    children: e.jsx(H, { size: 19 }),
                                }),
                            e.jsx("button", {
                                className: `ic-ico btn-plain ${l ? "liked" : ""}`,
                                onClick: () => a.toggleLike(s),
                                "aria-label": "喜欢",
                                children: e.jsx(pe, {
                                    size: 19,
                                    fill: l ? "currentColor" : "none",
                                }),
                            }),
                            e.jsxs("button", {
                                className: "ic-ico btn-plain",
                                onClick: () => a.openEntry(s),
                                "aria-label": "小纸条",
                                children: [
                                    e.jsx(be, { size: 19 }),
                                    c > 0 && e.jsx("i", { children: c }),
                                ],
                            }),
                            e.jsxs("span", {
                                className: "ic-ico ic-clock",
                                children: [
                                    e.jsx(q, { size: 19 }),
                                    ye(s.createdAt),
                                ],
                            }),
                            e.jsx("button", {
                                className: "ic-ico btn-plain",
                                onClick: () => a.openMenu(s.id),
                                "aria-label": "更多",
                                children: e.jsx(fe, { size: 19 }),
                            }),
                        ],
                    }),
                ],
            }),
            s.author === "me" && e.jsx(ee, { ctx: a, entry: s }),
        ],
    });
}
function ee({ ctx: a, entry: s }) {
    if (s.private) return null;
    const t = Object.keys(s.readBy || {}).filter((l) => l !== "me");
    if (!t.length) return null;
    const i = t.map((l) => a.who(l).name).join("、"),
        o = Math.max(...t.map((l) => s.readBy[l]));
    return e.jsxs("div", {
        className: "ic-seen",
        children: [i, " 看过 · ", L(o).slice(5)],
    });
}
function ds(a) {
    const s = [];
    for (const t of a) {
        const i = new Date(t.createdAt),
            o = `${ns[i.getMonth()]} ${i.getFullYear()}`;
        ((!s.length || s[s.length - 1].key !== o) &&
            s.push({ key: o, list: [] }),
            s[s.length - 1].list.push(t));
    }
    return s;
}
function ke({
    ctx: a,
    title: s,
    list: t,
    onBack: i,
    right: o = null,
    backIsExit: l = !1,
    headExtra: c = null,
}) {
    const j = ds(t);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "ic-sub",
                children: [
                    e.jsx("button", {
                        className: "ic-top-back btn-plain",
                        onClick: i,
                        "aria-label": l ? "返回桌面" : "返回",
                        children: e.jsx(W, { size: 24 }),
                    }),
                    e.jsx("b", { children: s }),
                    e.jsx("span", { className: "ic-sub-right", children: o }),
                ],
            }),
            e.jsxs("div", {
                className: "ic-scroll",
                children: [
                    c,
                    t.length === 0 &&
                        e.jsx("div", {
                            className: "ic-empty",
                            children: e.jsx("b", { children: "还没有日记" }),
                        }),
                    j.map((x, m) =>
                        e.jsxs(
                            "section",
                            {
                                children: [
                                    m > 0 || j.length > 1
                                        ? e.jsx("div", {
                                              className: "ic-month",
                                              children: x.key,
                                          })
                                        : null,
                                    x.list.map((p) =>
                                        e.jsx(hs, { ctx: a, entry: p }, p.id),
                                    ),
                                ],
                            },
                            x.key,
                        ),
                    ),
                ],
            }),
        ],
    });
}
function Ce({ ctx: a, entry: s }) {
    var l;
    const t =
            s.author === "char"
                ? !!((l = s.likes) != null && l.me)
                : Object.keys(s.likes || {}).some((c) => c !== "me"),
        i =
            s.author === "me" && t
                ? `喜欢 ${Object.keys(s.likes).filter((c) => c !== "me").length}`
                : "喜欢",
        o = (s.notes || []).length;
    return e.jsxs("div", {
        className: "ic-acts",
        children: [
            e.jsxs("button", {
                className: `btn-plain ${t ? "liked" : ""}`,
                onClick: () => a.toggleLike(s),
                disabled: s.author === "me",
                children: [
                    e.jsx(pe, { size: 20, fill: t ? "currentColor" : "none" }),
                    e.jsx("span", { children: i }),
                ],
            }),
            e.jsx("i", {}),
            e.jsxs("button", {
                className: "btn-plain",
                onClick: () => a.openEntry(s),
                children: [
                    e.jsxs("span", {
                        className: "ic-note-ico",
                        children: [
                            e.jsx(be, { size: 19 }),
                            e.jsx(Ne, { size: 10, strokeWidth: 3 }),
                        ],
                    }),
                    e.jsxs("span", { children: ["小纸条", o ? ` ${o}` : ""] }),
                ],
            }),
            e.jsx("i", {}),
            e.jsxs("button", {
                className: "btn-plain",
                onClick: () => a.shareEntry(s),
                children: [
                    e.jsx(ss, { size: 19 }),
                    e.jsx("span", { children: "转发" }),
                ],
            }),
            e.jsx("i", {}),
            e.jsx("button", {
                className: "btn-plain ic-acts-more",
                onClick: () => a.openMenu(s.id),
                "aria-label": "更多",
                children: e.jsx(as, { size: 20 }),
            }),
        ],
    });
}
function hs({ ctx: a, entry: s }) {
    var o;
    const t = a.who(s),
        i =
            s.author === "char" &&
            s.private &&
            !((o = s.readBy) != null && o.me);
    return e.jsxs("article", {
        className: "ic-dcard",
        children: [
            e.jsxs("div", {
                className: "ic-dcard-who",
                onClick: () => a.openEntry(s),
                children: [
                    e.jsx(B, { src: t.avatar, name: t.name, size: 46 }),
                    e.jsxs("div", {
                        children: [
                            e.jsx("b", { children: t.name }),
                            e.jsxs("span", { children: ["@", t.handle] }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "ic-dcard-body",
                onClick: () => a.openEntry(s),
                children: i
                    ? e.jsx(ve, { w: t })
                    : e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(J, {
                                  text: s.text,
                                  tr: s.tr,
                                  charId: s.author === "char" ? s.charId : null,
                                  className: "ic-text clamp",
                              }),
                              e.jsx(X, { list: s.images }),
                          ],
                      }),
            }),
            e.jsxs("div", {
                className: "ic-dcard-meta",
                children: [
                    e.jsxs("span", {
                        children: [e.jsx(q, { size: 16 }), L(s.createdAt)],
                    }),
                    s.private &&
                        e.jsxs("span", {
                            className: "ic-private",
                            children: [e.jsx(H, { size: 16 }), "私密"],
                        }),
                ],
            }),
            s.author === "me" && e.jsx(ee, { ctx: a, entry: s }),
            e.jsx(Ce, { ctx: a, entry: s }),
        ],
    });
}
function ms({ ctx: a, charId: s }) {
    const t = a.who(s),
        i = a.entries.filter((c) => c.author === "char" && c.charId === s),
        { state: o } = M(),
        l = je(o, s);
    return e.jsx(ke, {
        ctx: a,
        title: `${t.name} · 日记`,
        list: i,
        onBack: a.pop,
        right: e.jsx("button", {
            className: "ic-top-icon btn-plain",
            onClick: () => a.push({ name: "settings", charId: s }),
            "aria-label": "日记设置",
            children: e.jsx(Ze, { size: 21 }),
        }),
        headExtra: e.jsxs("div", {
            className: "ic-person",
            children: [
                e.jsx(B, { src: t.avatar, name: t.name, size: 60 }),
                e.jsxs("div", {
                    className: "ic-person-copy",
                    children: [
                        e.jsx("b", { children: t.name }),
                        e.jsxs("span", {
                            children: [
                                "@",
                                t.handle,
                                " · ",
                                i.length,
                                " 篇日记",
                            ],
                        }),
                        e.jsx("small", {
                            children: l.times.length
                                ? `每天 ${l.times.join("、")} 写`
                                : "没有设定时间",
                        }),
                    ],
                }),
                e.jsx("button", {
                    className: `ic-person-btn btn-plain ${a.busy ? "busy" : ""}`,
                    onClick: () => (a.busy ? a.stop() : a.askWrite(s)),
                    children: a.busy ? "正在写… 点这里停下" : "让 TA 写一篇",
                }),
            ],
        }),
    });
}
function us({ ctx: a, entry: s }) {
    var k, T, b;
    const { state: t, patch: i } = M(),
        o = V(),
        l = ue(),
        c = a.who(s),
        [j, x] = f.useState(""),
        m = f.useRef(null),
        p =
            s.author === "char"
                ? s.charId
                : ((k = (s.notes || [])
                      .filter((h) => h.by !== "me")
                      .slice(-1)[0]) == null
                      ? void 0
                      : k.by) ||
                  s.replyCharId ||
                  t.activeCharId ||
                  ((T = (t.characters || [])[0]) == null ? void 0 : T.id),
        d = (t.characters || []).find((h) => h.id === p),
        N = d && (s.author === "char" || Ee(d, s)),
        y = async () => {
            const h = j.trim();
            if (!h) return;
            x("");
            const u = {
                id: U("icn_"),
                by: "me",
                text: h,
                at: Date.now(),
                pending: !!N,
            };
            if (
                (E(i, s.id, (r) => ({
                    notes: [...(r.notes || []), u],
                    ...(r.author === "me" && N ? { replyCharId: p } : null),
                })),
                !N)
            )
                return;
            const z = { ...s, notes: [...(s.notes || []), u] },
                C = await l.run((r) => Oe(t, i, d, z, { signal: r }));
            C != null && C.error && o("TA 暂时没回，稍后会在后台再试", "error");
        },
        I = (h) =>
            E(i, s.id, (u) => ({
                notes: (u.notes || []).filter((z) => z.id !== h),
            }));
    return e.jsxs("div", {
        className: "ic-detail",
        children: [
            e.jsxs("header", {
                className: "ic-sub",
                children: [
                    e.jsx("button", {
                        className: "ic-top-back btn-plain",
                        onClick: a.pop,
                        "aria-label": "返回",
                        children: e.jsx(W, { size: 24 }),
                    }),
                    e.jsxs("b", { children: [c.name, " · 日记"] }),
                    e.jsx("span", { className: "ic-sub-right" }),
                ],
            }),
            e.jsx("div", {
                className: "ic-scroll",
                children: e.jsxs("article", {
                    className: "ic-dcard detail",
                    children: [
                        e.jsxs("div", {
                            className: "ic-dcard-who",
                            onClick: () => a.openPerson(c.id),
                            children: [
                                e.jsx(B, {
                                    src: c.avatar,
                                    name: c.name,
                                    size: 50,
                                }),
                                e.jsxs("div", {
                                    children: [
                                        e.jsx("b", { children: c.name }),
                                        e.jsxs("span", {
                                            children: ["@", c.handle],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx(J, {
                            text: s.text,
                            tr: s.tr,
                            charId: s.author === "char" ? s.charId : null,
                            className: "ic-text",
                        }),
                        e.jsx(X, { list: s.images }),
                        (s.location || s.weather) &&
                            e.jsxs("div", {
                                className: "ic-line",
                                children: [
                                    e.jsx(ge, { size: 16 }),
                                    [s.location, s.weather]
                                        .filter(Boolean)
                                        .join(" "),
                                ],
                            }),
                        e.jsxs("div", {
                            className: "ic-line",
                            children: [
                                e.jsx(q, { size: 16 }),
                                L(s.createdAt),
                                s.private &&
                                    e.jsxs("span", {
                                        className: "ic-private right",
                                        children: [
                                            e.jsx(H, { size: 15 }),
                                            "私密",
                                        ],
                                    }),
                            ],
                        }),
                        s.author === "me" && e.jsx(ee, { ctx: a, entry: s }),
                        s.author === "char" &&
                            ((b = s.readBy) == null ? void 0 : b.me) &&
                            e.jsxs("div", {
                                className: "ic-seen",
                                children: [
                                    "你 ",
                                    L(s.readBy.me).slice(5),
                                    " 看过 · ",
                                    c.name,
                                    " 知道",
                                ],
                            }),
                        e.jsx(Ce, { ctx: a, entry: s }),
                        (s.notes || []).map((h) => {
                            const u = a.who(h.by === "me" ? "me" : h.by);
                            return e.jsxs(
                                "div",
                                {
                                    className: "ic-note",
                                    children: [
                                        e.jsx(B, {
                                            src: u.avatar,
                                            name: u.name,
                                            size: 40,
                                        }),
                                        e.jsxs("div", {
                                            className: "ic-note-copy",
                                            children: [
                                                e.jsxs("div", {
                                                    className: "ic-note-head",
                                                    children: [
                                                        e.jsx("b", {
                                                            children: u.name,
                                                        }),
                                                        e.jsxs("span", {
                                                            children: [
                                                                e.jsx(q, {
                                                                    size: 14,
                                                                }),
                                                                ye(h.at),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                e.jsx(J, {
                                                    text: h.text,
                                                    tr: h.tr,
                                                    charId:
                                                        h.by !== "me"
                                                            ? h.by
                                                            : null,
                                                    className: "ic-note-text",
                                                }),
                                            ],
                                        }),
                                        h.by === "me" &&
                                            e.jsx("button", {
                                                className:
                                                    "btn-plain ic-note-more",
                                                onClick: () => I(h.id),
                                                "aria-label": "删除",
                                                children: e.jsx(fe, {
                                                    size: 17,
                                                }),
                                            }),
                                    ],
                                },
                                h.id,
                            );
                        }),
                        l.busy &&
                            e.jsxs("div", {
                                className: "ic-typing",
                                children: [d ? Y(d) : "TA", " 正在写小纸条…"],
                            }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "ic-reply",
                children: [
                    e.jsx("input", {
                        ref: m,
                        value: j,
                        onChange: (h) => x(h.target.value),
                        placeholder: N
                            ? "写张小纸条"
                            : "写给自己（私密日记 TA 看不到）",
                        onKeyDown: (h) => {
                            h.key === "Enter" && y();
                        },
                    }),
                    e.jsxs("button", {
                        className: "btn-plain",
                        onClick: y,
                        disabled: !j.trim(),
                        children: [
                            e.jsx(Qe, { size: 17 }),
                            e.jsx("span", { children: "发送" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function js({ onBack: a }) {
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "ic-sub",
                children: [
                    e.jsx("button", {
                        className: "ic-top-back btn-plain",
                        onClick: a,
                        children: e.jsx(W, { size: 24 }),
                    }),
                    e.jsx("b", { children: "日记" }),
                    e.jsx("span", { className: "ic-sub-right" }),
                ],
            }),
            e.jsx("div", {
                className: "ic-empty",
                children: e.jsx("b", { children: "这篇日记不在了" }),
            }),
        ],
    });
}
function xs({
    open: a,
    onClose: s,
    space: t = null,
    spaceName: i = "",
    onPublished: o,
}) {
    const { patch: l } = M(),
        c = V(),
        [j, x] = f.useState(""),
        [m, p] = f.useState([]),
        [d, N] = f.useState(""),
        [y, I] = f.useState(!1),
        k = f.useRef(null),
        T = f.useRef(null);
    Ie.useEffect(() => {
        a && (x(""), p([]), N(""), I(!1), setTimeout(() => Fe(T), 280));
    }, [a]);
    const b = async (u) => {
            const z = [...(u.target.files || [])].slice(0, 9 - m.length);
            u.target.value = "";
            const C = [];
            for (const r of z) {
                const w = await Ye(r, { note: "iCity 日记" });
                w && C.push(w);
            }
            p((r) => [...r, ...C].slice(0, 9));
        },
        h = () => {
            const u = j.trim();
            if (!u && !m.length) return;
            const z = {
                id: U("ic_"),
                author: "me",
                charId: null,
                forCharId: t,
                text: u,
                images: m,
                location: d.trim(),
                weather: "",
                createdAt: Date.now(),
                private: y,
                likes: {},
                readBy: {},
                notes: [],
            };
            (Z(l, (C) => ({ ...C, entries: [z, ...C.entries] })),
                c(
                    y
                        ? "已保存 · 只有你看得到"
                        : `已发布 · 只有 ${i || "TA"} 看得到`,
                ),
                s(),
                o == null || o(z));
        };
    return e.jsx(Pe, {
        open: a,
        onClose: s,
        title: i ? `写给 ${i}` : "写日记",
        rightAction: e.jsx("button", {
            className: "btn-plain ic-publish",
            onClick: h,
            disabled: !j.trim() && !m.length,
            children: "发布",
        }),
        children: e.jsxs("div", {
            className: "ic-compose",
            children: [
                e.jsx("textarea", {
                    ref: T,
                    value: j,
                    onChange: (u) => x(u.target.value),
                    placeholder: "今天发生了什么……",
                    rows: 9,
                }),
                m.length > 0 &&
                    e.jsx("div", {
                        className: "ic-compose-imgs",
                        children: m.map((u, z) =>
                            e.jsxs(
                                "span",
                                {
                                    children: [
                                        e.jsx(Q, { src: u, alt: "" }),
                                        e.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () =>
                                                p((C) =>
                                                    C.filter((r, w) => w !== z),
                                                ),
                                            "aria-label": "移除",
                                            children: e.jsx(xe, { size: 12 }),
                                        }),
                                    ],
                                },
                                z,
                            ),
                        ),
                    }),
                e.jsxs("div", {
                    className: "ic-compose-rows",
                    children: [
                        e.jsxs("button", {
                            className: "btn-plain ic-compose-row",
                            onClick: () => {
                                var u;
                                return (u = k.current) == null
                                    ? void 0
                                    : u.click();
                            },
                            disabled: m.length >= 9,
                            children: [
                                e.jsx(Xe, { size: 19 }),
                                e.jsx("span", { children: "添加图片" }),
                                e.jsx("small", {
                                    children: m.length ? `${m.length}/9` : "",
                                }),
                            ],
                        }),
                        e.jsxs("label", {
                            className: "ic-compose-row",
                            children: [
                                e.jsx(ge, { size: 19 }),
                                e.jsx("input", {
                                    value: d,
                                    onChange: (u) => N(u.target.value),
                                    placeholder: "所在位置（可选）",
                                }),
                            ],
                        }),
                        e.jsxs("button", {
                            className: "btn-plain ic-compose-row",
                            onClick: () => I((u) => !u),
                            children: [
                                y
                                    ? e.jsx(H, { size: 19 })
                                    : e.jsx(es, { size: 19 }),
                                e.jsx("span", {
                                    children: y ? "私密" : "公开",
                                }),
                                e.jsx("small", {
                                    children: y
                                        ? "只有自己看得到，TA 不会知道写过"
                                        : "TA 会读到，可能会留小纸条",
                                }),
                            ],
                        }),
                    ],
                }),
                e.jsx("input", {
                    ref: k,
                    type: "file",
                    accept: "image/*",
                    multiple: !0,
                    hidden: !0,
                    onChange: b,
                }),
            ],
        }),
    });
}
function ps({ charId: a, onBack: s }) {
    var C;
    const { state: t, patch: i, patchChar: o } = M(),
        l = je(t, a),
        c = (t.characters || []).find((r) => r.id === a),
        [j, x] = f.useState(!1),
        [m, p] = f.useState("22:30"),
        d = (r) =>
            Z(i, (w) => ({
                ...w,
                settings: { ...w.settings, [a]: { ...l, ...r } },
            })),
        N =
            ((C = c == null ? void 0 : c.autonomy) == null
                ? void 0
                : C.checkMyDiary) !== !1,
        y = [
            ["auto", "TA 自己决定"],
            ["public", "公开"],
            ["private", "私密"],
        ],
        I = [
            ["auto", "由内容决定"],
            [100, "约 100 字"],
            [300, "约 300 字"],
            [600, "约 600 字"],
        ],
        [k, T] = f.useState(
            I.some(([r]) => String(r) === String(l.length))
                ? ""
                : String(l.length || ""),
        ),
        [b, h] = f.useState(l.style || ""),
        [u, z] = f.useState(l.direction || "");
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("header", {
                className: "ic-sub",
                children: [
                    e.jsx("button", {
                        className: "ic-top-back btn-plain",
                        onClick: s,
                        "aria-label": "返回",
                        children: e.jsx(W, { size: 24 }),
                    }),
                    e.jsx("b", { children: "日记设置" }),
                    e.jsx("span", { className: "ic-sub-right" }),
                ],
            }),
            e.jsxs("div", {
                className: "ic-scroll ic-settings",
                children: [
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "每天写日记的时间",
                    }),
                    e.jsxs("div", {
                        className: "ic-set-card",
                        children: [
                            l.times.length === 0 &&
                                e.jsx("div", {
                                    className: "ic-set-row muted",
                                    children:
                                        "还没有 —— 只在你让 TA 写的时候才写",
                                }),
                            l.times.map((r) =>
                                e.jsxs(
                                    "div",
                                    {
                                        className: "ic-set-row",
                                        children: [
                                            e.jsx("span", { children: r }),
                                            e.jsx("button", {
                                                className: "btn-plain danger",
                                                onClick: () =>
                                                    d({
                                                        times: l.times.filter(
                                                            (w) => w !== r,
                                                        ),
                                                    }),
                                                children: "移除",
                                            }),
                                        ],
                                    },
                                    r,
                                ),
                            ),
                            e.jsxs("button", {
                                className: "ic-set-row btn-plain add",
                                onClick: () => x(!0),
                                children: [
                                    e.jsx(Ne, { size: 16 }),
                                    "添加一个时间",
                                ],
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children:
                            "一天可以写不止一篇。到点之后 45 分钟内打开过 app 就会写；错过了不补。",
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "公开还是私密",
                    }),
                    e.jsx("div", {
                        className: "ic-set-card",
                        children: y.map(([r, w]) =>
                            e.jsxs(
                                "button",
                                {
                                    className: "ic-set-row btn-plain",
                                    onClick: () => d({ privacy: r }),
                                    children: [
                                        e.jsx("span", { children: w }),
                                        l.privacy === r &&
                                            e.jsx("b", {
                                                className: "check",
                                                children: "✓",
                                            }),
                                    ],
                                },
                                r,
                            ),
                        ),
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children: "私密的那篇你也能点开，但 TA 会知道你看过。",
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "字数",
                    }),
                    e.jsxs("div", {
                        className: "ic-set-card",
                        children: [
                            I.map(([r, w]) =>
                                e.jsxs(
                                    "button",
                                    {
                                        className: "ic-set-row btn-plain",
                                        onClick: () => d({ length: r }),
                                        children: [
                                            e.jsx("span", { children: w }),
                                            String(l.length) === String(r) &&
                                                e.jsx("b", {
                                                    className: "check",
                                                    children: "✓",
                                                }),
                                        ],
                                    },
                                    r,
                                ),
                            ),
                            e.jsxs("label", {
                                className: "ic-set-row",
                                children: [
                                    e.jsx("span", { children: "自定义" }),
                                    e.jsxs("span", {
                                        className: "ic-set-num",
                                        children: [
                                            "约 ",
                                            e.jsx("input", {
                                                type: "number",
                                                inputMode: "numeric",
                                                min: "20",
                                                max: "2000",
                                                step: "10",
                                                value: k,
                                                onChange: (r) =>
                                                    T(r.target.value),
                                                onBlur: () => {
                                                    const r = Math.round(
                                                        Number(k),
                                                    );
                                                    r >= 20
                                                        ? d({
                                                              length: Math.min(
                                                                  2e3,
                                                                  r,
                                                              ),
                                                          })
                                                        : T(
                                                              I.some(
                                                                  ([w]) =>
                                                                      String(
                                                                          w,
                                                                      ) ===
                                                                      String(
                                                                          l.length,
                                                                      ),
                                                              )
                                                                  ? ""
                                                                  : String(
                                                                        l.length ||
                                                                            "",
                                                                    ),
                                                          );
                                                },
                                            }),
                                            " 字",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children:
                            "选「由内容决定」时，长短跟着当天想写的多少走。",
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "文风",
                    }),
                    e.jsx("div", {
                        className: "ic-set-card",
                        children: e.jsx("textarea", {
                            className: "ic-set-text",
                            rows: 3,
                            maxLength: 400,
                            value: b,
                            onChange: (r) => h(r.target.value),
                            onBlur: () => d({ style: b.trim() }),
                            placeholder: "留空时按 TA 自己的书写习惯。",
                        }),
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "内容方向",
                    }),
                    e.jsx("div", {
                        className: "ic-set-card",
                        children: e.jsx("textarea", {
                            className: "ic-set-text",
                            rows: 3,
                            maxLength: 400,
                            value: u,
                            onChange: (r) => z(r.target.value),
                            onBlur: () => d({ direction: u.trim() }),
                            placeholder: "留空时由 TA 从当天的经历里挑。",
                        }),
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children:
                            "文风和内容方向只决定怎么写、往哪写；日记里写到的事仍然只来自真实发生过的。",
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "关于你的日记",
                    }),
                    e.jsx("div", {
                        className: "ic-set-card",
                        children: e.jsxs("button", {
                            className: "ic-set-row btn-plain",
                            onClick: () =>
                                o(a, (r) => ({
                                    autonomy: {
                                        ...(r.autonomy || {}),
                                        checkMyDiary: !N,
                                    },
                                })),
                            children: [
                                e.jsx("span", {
                                    children: "允许 TA 读我的公开日记",
                                }),
                                e.jsx("span", {
                                    className: `ic-switch ${N ? "on" : ""}`,
                                    children: e.jsx("i", {}),
                                }),
                            ],
                        }),
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children:
                            "读过之后 TA 会知道你写了什么，也可能留小纸条；你这边会显示「TA 看过」。私密的那些 TA 永远看不到。",
                    }),
                    e.jsx("div", {
                        className: "ic-set-head",
                        children: "小纸条",
                    }),
                    e.jsx("div", {
                        className: "ic-set-card",
                        children: e.jsxs("button", {
                            className: "ic-set-row btn-plain",
                            onClick: () => d({ autoReply: l.autoReply === !1 }),
                            children: [
                                e.jsx("span", {
                                    children: "TA 自动回我的小纸条",
                                }),
                                e.jsx("span", {
                                    className: `ic-switch ${l.autoReply !== !1 ? "on" : ""}`,
                                    children: e.jsx("i", {}),
                                }),
                            ],
                        }),
                    }),
                    e.jsx("div", {
                        className: "ic-set-foot",
                        children:
                            "关闭后，你留下的小纸条不会在后台自动回复。三项都关闭（不设写日记时间、不允许读日记、不自动回小纸条）时，iCity 不会有任何自动调用。",
                    }),
                ],
            }),
            e.jsx(We, {
                open: j,
                onClose: () => x(!1),
                title: "添加时间",
                maxWidth: 300,
                children: e.jsxs("div", {
                    className: "np-body",
                    children: [
                        e.jsx("input", {
                            type: "time",
                            value: m,
                            onChange: (r) => p(r.target.value),
                            className: "ic-time-input",
                        }),
                        e.jsx("div", {
                            className: "np-note",
                            style: { textAlign: "center" },
                            children: l.times.includes(m)
                                ? "该时间已存在。"
                                : "每天到此时间后写一篇日记。",
                        }),
                        e.jsxs("div", {
                            className: "np-actions",
                            children: [
                                e.jsx("button", {
                                    className: "btn-plain np-btn",
                                    onClick: () => x(!1),
                                    children: "取消",
                                }),
                                e.jsx("button", {
                                    className: "btn-plain np-btn primary",
                                    disabled: !m || l.times.includes(m),
                                    onClick: () => {
                                        (d({ times: [...l.times, m].sort() }),
                                            x(!1));
                                    },
                                    children: "添加",
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
export { ks as default };
