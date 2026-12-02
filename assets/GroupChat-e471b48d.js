import { r as C, j as t, R as it } from "./vendor-react-95fb27ea.js";
import {
    a3 as Fe,
    l as Ce,
    dK as ie,
    u as Ct,
    mr as nt,
    ms as Ne,
    dH as Nt,
    cz as Ft,
    mt as zt,
    dQ as ce,
    mu as z,
    mv as ne,
    mw as De,
    d3 as jt,
    mx as ve,
    bp as St,
    my as qt,
    mz as ot,
    mA as Qe,
    mB as At,
    bu as lt,
    A as _t,
    mC as Vt,
    bg as Bt,
    p as It,
    dv as Ut,
    mD as U,
    mE as Ge,
    mF as Mt,
    a as Wt,
    mG as Ht,
    mH as $e,
    mI as Jt,
    an as Xt,
    mJ as Yt,
    mK as Kt,
    mL as Qt,
    mM as Zt,
    mN as es,
    f as W,
    mO as Ze,
    mP as ts,
    mQ as et,
    mR as ss,
    mS as as,
    mT as ns,
    mU as os,
    mV as vt,
    ay as Pe,
    aB as ls,
    dG as bt,
    mW as rs,
    aD as is,
    mX as cs,
    mY as ds,
    mZ as ms,
    m_ as us,
    m$ as gs,
} from "./app-8da4ef6d.js";
import {
    ac as Tt,
    cf as ps,
    t as hs,
    ch as fs,
    dE as xs,
    bs as js,
    o as vs,
    dG as bs,
    eD as ys,
    cE as ks,
} from "./vendor-icons-9b064e5e.js";
import {
    g as ws,
    n as $s,
    a as Cs,
    N as Ns,
    T as tt,
    c as yt,
    b as Lt,
    d as Ss,
    e as As,
    l as kt,
    f as rt,
    L as _s,
    h as wt,
    i as st,
    j as at,
    s as Is,
    G as Ms,
    R as Ts,
    k as Ls,
    m as Es,
    o as Os,
    p as Rs,
} from "./GroupMoney-5483f48a.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const Ds = { photo: "文字图", loc: "定位", gift: "礼物", narr: "插入旁白" };
function Gs({ members: i, picked: $, onToggle: u, multi: k }) {
    return t.jsxs("div", {
        className: "gp-pick",
        children: [
            i.map((x) => {
                const j = $.includes(x.id);
                return t.jsxs(
                    "button",
                    {
                        className: `btn-plain gp-chip${j ? " on" : ""}`,
                        onClick: () => u(x.id),
                        "aria-pressed": j,
                        children: [
                            t.jsxs("span", {
                                className: "gp-ava",
                                children: [
                                    x.avatar
                                        ? t.jsx(Ce, { src: x.avatar, alt: "" })
                                        : t.jsx("i", {
                                              children: (x.name || "·").slice(
                                                  0,
                                                  1,
                                              ),
                                          }),
                                    j &&
                                        t.jsx("b", {
                                            children: t.jsx(Tt, {
                                                size: 10,
                                                weight: "bold",
                                            }),
                                        }),
                                ],
                            }),
                            t.jsx("small", { children: x.name }),
                        ],
                    },
                    x.id,
                );
            }),
            k &&
                i.length > 1 &&
                t.jsx("button", {
                    className: "btn-plain gp-all",
                    onClick: () => u("__all"),
                    children: $.length === i.length ? "全不选" : "全选",
                }),
        ],
    });
}
function Ps({ kind: i, onClose: $, members: u = [], onSend: k }) {
    const [x, j] = C.useState([]),
        [f, y] = C.useState(""),
        [q, b] = C.useState(""),
        [ee, B] = C.useState("");
    C.useEffect(() => {
        i && (j([]), y(""), b(""), B(""));
    }, [i]);
    const le = (S) => j((ge) => (ge[0] === S ? [] : [S]));
    let G = null,
        N = !1,
        O = () => {},
        K = "发送";
    return (
        i === "photo"
            ? ((N = !!f.trim()),
              (O = () => k({ type: "text_image", content: f.trim() })),
              (G = t.jsx("textarea", {
                  className: "gp-input",
                  rows: 4,
                  value: f,
                  maxLength: 300,
                  onChange: (S) => y(S.target.value),
                  placeholder: "画面描述",
                  autoFocus: !0,
              })))
            : i === "loc"
              ? ((N = !!f.trim()),
                (O = () =>
                    k({
                        type: "location_card",
                        location: f.trim(),
                        note: q.trim(),
                        content: f.trim(),
                    })),
                (G = t.jsxs(t.Fragment, {
                    children: [
                        t.jsx("input", {
                            className: "gp-input",
                            value: f,
                            maxLength: 60,
                            onChange: (S) => y(S.target.value),
                            placeholder: "地点",
                            autoFocus: !0,
                        }),
                        t.jsx("input", {
                            className: "gp-input",
                            value: q,
                            maxLength: 40,
                            onChange: (S) => b(S.target.value),
                            placeholder: "附言（选填）",
                        }),
                    ],
                })))
              : i === "gift"
                ? ((N = x.length === 1 && !!f.trim()),
                  (O = () =>
                      k({
                          type: "gift_card",
                          to: x[0],
                          content: f.trim(),
                          brand: q.trim(),
                          note: ee.trim(),
                      })),
                  (G = t.jsxs(t.Fragment, {
                      children: [
                          t.jsx("div", {
                              className: "gp-label",
                              children: "送给",
                          }),
                          t.jsx(Gs, { members: u, picked: x, onToggle: le }),
                          t.jsx("input", {
                              className: "gp-input",
                              value: f,
                              maxLength: 40,
                              onChange: (S) => y(S.target.value),
                              placeholder: "礼物名称",
                          }),
                          t.jsx("input", {
                              className: "gp-input",
                              value: q,
                              maxLength: 20,
                              onChange: (S) => b(S.target.value),
                              placeholder: "品牌（选填）",
                          }),
                          t.jsx("input", {
                              className: "gp-input",
                              value: ee,
                              maxLength: 40,
                              onChange: (S) => B(S.target.value),
                              placeholder: "附言（选填）",
                          }),
                      ],
                  })))
                : i === "narr" &&
                  ((N = !!f.trim()),
                  (K = "插入"),
                  (O = () =>
                      k(
                          {
                              type: "narration",
                              content: `*${f.trim().replace(/^\*+|\*+$/g, "")}*`,
                          },
                          { reply: !1 },
                      )),
                  (G = t.jsxs(t.Fragment, {
                      children: [
                          t.jsx("textarea", {
                              className: "gp-input",
                              rows: 4,
                              value: f,
                              maxLength: 400,
                              onChange: (S) => y(S.target.value),
                              placeholder: "描述此刻的场景或动作",
                              autoFocus: !0,
                          }),
                          t.jsx("p", {
                              className: "gp-note",
                              children: "旁白会居中显示，所有成员都能看到。",
                          }),
                      ],
                  }))),
        t.jsx(Fe, {
            open: !!i,
            onClose: $,
            title: Ds[i] || "",
            maxWidth: 350,
            children:
                i &&
                t.jsxs("div", {
                    className: "gp-body",
                    children: [
                        G,
                        t.jsxs("div", {
                            className: "gp-acts",
                            children: [
                                t.jsx("button", {
                                    className: "btn-plain",
                                    onClick: $,
                                    children: "取消",
                                }),
                                t.jsx("button", {
                                    className: "btn-plain primary",
                                    disabled: !N,
                                    onClick: O,
                                    children: K,
                                }),
                            ],
                        }),
                    ],
                }),
        })
    );
}
const Fs = [
    ["owner", "群主", "群主头衔"],
    ["admin", "管理员", "管理员头衔"],
    ["member", "成员", "成员头衔"],
];
function zs({ ui: i, onChange: $ }) {
    const u = ws(i),
        k = (j, f, y) =>
            $({
                ...((i == null ? void 0 : i.groupTagColors) || {}),
                [j]: { ...u[j], [f]: y },
            }),
        x =
            !!(i != null && i.groupTagColors) &&
            Object.keys(i.groupTagColors).length > 0;
    return t.jsxs(ie, {
        header: "群聊美化 · 头衔配色",
        footer: "群聊中名字前的标签。有头衔时显示头衔，没有时显示「群主」「管理员」；底色区分身份。",
        children: [
            Fs.map(([j, f, y]) =>
                t.jsxs(
                    "div",
                    {
                        className: "ios-row gtc-row",
                        children: [
                            t.jsx("span", {
                                className: "row-title",
                                children: f,
                            }),
                            t.jsx("b", {
                                className: "gtc-pill",
                                style: { background: u[j].bg, color: u[j].fg },
                                children: y,
                            }),
                            t.jsxs("label", {
                                className: "gtc-dot",
                                title: "底色",
                                children: [
                                    t.jsx("i", {
                                        style: { background: u[j].bg },
                                    }),
                                    t.jsx("small", { children: "底色" }),
                                    t.jsx("input", {
                                        type: "color",
                                        value: u[j].bg,
                                        onChange: (q) =>
                                            k(j, "bg", q.target.value),
                                        "aria-label": `${f}底色`,
                                    }),
                                ],
                            }),
                            t.jsxs("label", {
                                className: "gtc-dot",
                                title: "文字",
                                children: [
                                    t.jsx("i", {
                                        style: { background: u[j].fg },
                                    }),
                                    t.jsx("small", { children: "文字" }),
                                    t.jsx("input", {
                                        type: "color",
                                        value: u[j].fg,
                                        onChange: (q) =>
                                            k(j, "fg", q.target.value),
                                        "aria-label": `${f}文字色`,
                                    }),
                                ],
                            }),
                        ],
                    },
                    j,
                ),
            ),
            x &&
                t.jsx("div", {
                    className: "ios-row",
                    style: { cursor: "pointer" },
                    onClick: () => $(void 0),
                    children: t.jsx("div", {
                        className: "row-title",
                        children: "恢复默认配色",
                    }),
                }),
        ],
    });
}
function qs({ groupId: i, onClose: $, onLeft: u }) {
    var Ee;
    const { state: k, patch: x } = Ct(),
        j = nt(k, i),
        f = k.characters || [],
        [y, q] = C.useState(!1),
        [b, ee] = C.useState(null),
        [B, le] = C.useState(null),
        [G, N] = C.useState(null),
        [O, K] = C.useState(!1),
        [S, ge] = C.useState(!1),
        [Se, be] = C.useState(!1),
        [Ae, te] = C.useState(!1),
        pe = C.useRef(null),
        he = C.useRef(null),
        [_e, re] = C.useState(!1),
        de = (s, c) =>
            L((g) => ({ memberLang: { ...(g.memberLang || {}), [s]: c } })),
        L = (s) =>
            x((c) => ({
                groups: (c.groups || []).map((g) =>
                    g.id === i
                        ? { ...g, ...(typeof s == "function" ? s(Ne(g)) : s) }
                        : g,
                ),
            }));
    if (!j) return null;
    const l = Ne(j),
        E = Nt(k.me),
        ye = l.memberIds.map((s) => f.find((c) => c.id === s)).filter(Boolean),
        Q = l.ownerId === "me",
        m = Q || l.adminIds.includes("me"),
        H = l.notice ? $s(l.messages) : null,
        Y = async (s) => {
            var A;
            const c = (A = s.target.files) == null ? void 0 : A[0];
            if (((s.target.value = ""), !c)) return;
            const g = await It(c, { note: "群聊背景" });
            g && L({ wallpaper: g });
        },
        se = async (s) => {
            var A;
            const c = (A = s.target.files) == null ? void 0 : A[0];
            if (((s.target.value = ""), !c)) return;
            const g = await Ut(
                c,
                { aspect: 1, shape: "rounded", title: "头像" },
                { note: "群头像" },
            );
            g &&
                L((me) => ({
                    avatar: g,
                    messages: [...me.messages, U(`${E} 修改了群头像`)],
                }));
        },
        w = (s, c) =>
            L((g) => ({ titles: { ...g.titles, [s]: c.slice(0, tt) } })),
        fe = (s) =>
            L((c) => ({
                showLevel: s,
                messages: [
                    ...c.messages,
                    U(s ? "群主开启了群活跃等级" : "群主关闭了群活跃等级"),
                ],
            })),
        ze = f.filter((s) => Ft(s) && !l.memberIds.includes(s.id)),
        Ie = (s) => {
            if (!s.length) return;
            const c = s
                .map((g) =>
                    z(
                        l,
                        f.find((A) => A.id === g),
                    ),
                )
                .join("、");
            (L((g) => ({
                memberIds: [...g.memberIds, ...s],
                messages: [...g.messages, U(`${E} 把 ${c} 拉进了群`)],
            })),
                q(!1));
        },
        Me = (s) => {
            const c = z(
                l,
                f.find((g) => g.id === s),
            );
            (L((g) => ({
                memberIds: g.memberIds.filter((A) => A !== s),
                adminIds: g.adminIds.filter((A) => A !== s),
                messages: [...g.messages, U(`${c} 被移出了群聊`)],
            })),
                ee(null));
        },
        qe = (s) => {
            const c = z(
                    l,
                    f.find((A) => A.id === s),
                ),
                g = l.adminIds.includes(s);
            L((A) => ({
                adminIds: g
                    ? A.adminIds.filter((me) => me !== s)
                    : [...A.adminIds, s],
                messages: [
                    ...A.messages,
                    U(g ? `${c} 不再是管理员` : `${c} 成为管理员`),
                ],
            }));
        },
        Ve = (s) => {
            const c = z(
                l,
                f.find((g) => g.id === s),
            );
            (L((g) => ({
                ownerId: s,
                adminIds: g.adminIds.filter((A) => A !== s),
                messages: [...g.messages, U(`群主已经转让给 ${c}`)],
            })),
                ee(null));
        },
        Be = (s, c) => {
            if ((l.aliases[s.id] || "") === c) return;
            const g = z(l, s);
            L((A) => ({
                aliases: { ...A.aliases, [s.id]: c },
                aliasBy: { ...A.aliasBy, [s.id]: "me" },
                messages: [
                    ...A.messages,
                    U(
                        c
                            ? `${E} 把 ${g} 的群昵称改成了「${c}」`
                            : `${E} 去掉了 ${g} 的群昵称`,
                    ),
                ],
            }));
        },
        Z = (s) => {
            const c = !l.mutedIds.includes(s.id);
            L((g) => ({
                mutedIds: c
                    ? [...new Set([...g.mutedIds, s.id])]
                    : g.mutedIds.filter((A) => A !== s.id),
                messages: [
                    ...g.messages,
                    U(
                        c
                            ? `${z(l, s)} 被 ${E} 禁言`
                            : `${E} 解除了 ${z(l, s)} 的禁言`,
                    ),
                ],
            }));
        },
        Ue = (s) =>
            L((c) => ({
                allMuted: s,
                messages: [
                    ...c.messages,
                    U(s ? `${E} 开启了全员禁言` : `${E} 关闭了全员禁言`),
                ],
            })),
        We = (s, c, g) =>
            L((A) => ({
                memory: {
                    ...A.memory,
                    perMember: {
                        ...A.memory.perMember,
                        [s]: { ...(A.memory.perMember[s] || {}), [c]: g },
                    },
                },
            })),
        He = () => {
            (Q
                ? x((s) => ({
                      groups: (s.groups || []).filter((c) => c.id !== i),
                  }))
                : L((s) => ({
                      messages: [...s.messages, U(`${E} 退出了群聊`)],
                      left: !0,
                  })),
                u == null || u());
        },
        Te = l.createdAt
            ? (() => {
                  const s = new Date(l.createdAt);
                  return `${s.getFullYear()}年${s.getMonth() + 1}月${s.getDate()}日`;
              })()
            : "",
        xe = (s) => N(s),
        Le = (s) => {
            const c = Ge(l, s);
            return c === "member"
                ? null
                : t.jsx("em", { className: `gs-role ${c}`, children: Mt[c] });
        },
        ke = ({ src: s, name: c, local: g }) =>
            t.jsx("div", {
                className: "gs-mava",
                children: s
                    ? g
                        ? t.jsx(Ce, { src: s, alt: "" })
                        : t.jsx("img", { src: s, alt: "" })
                    : t.jsx("i", { children: (c || "·").slice(0, 1) }),
            });
    return t.jsxs(zt, {
        title: `群设置（${ye.length + 1}）`,
        onClose: $,
        className: "gs-set",
        style: Cs(k.ui),
        children: [
            t.jsxs("div", {
                className: "pb-8",
                children: [
                    t.jsxs("div", {
                        className: "gs-members",
                        children: [
                            t.jsxs("div", {
                                className: "gs-member",
                                children: [
                                    t.jsx(ke, {
                                        src:
                                            (Ee = k.me) == null
                                                ? void 0
                                                : Ee.avatar,
                                        name: E,
                                        local: !0,
                                    }),
                                    t.jsx("span", { children: l.myAlias || E }),
                                    Q &&
                                        t.jsx("em", {
                                            className: "gs-role owner",
                                            children: "群主",
                                        }),
                                ],
                            }),
                            ye.map((s) =>
                                t.jsxs(
                                    "button",
                                    {
                                        className: "gs-member btn-plain",
                                        onClick: () => ee(s),
                                        children: [
                                            t.jsxs("span", {
                                                className: "gs-mava-wrap",
                                                children: [
                                                    t.jsx(ke, {
                                                        src: ce(s),
                                                        name: z(l, s),
                                                        local: !0,
                                                    }),
                                                    l.mutedIds.includes(s.id) &&
                                                        t.jsx("b", {
                                                            className:
                                                                "gs-muted",
                                                            "aria-label":
                                                                "已禁言",
                                                            children: "禁",
                                                        }),
                                                ],
                                            }),
                                            t.jsx("span", {
                                                children: z(l, s),
                                            }),
                                            Le(s.id),
                                        ],
                                    },
                                    s.id,
                                ),
                            ),
                            t.jsxs("button", {
                                className: "gs-member btn-plain",
                                onClick: () => q(!0),
                                children: [
                                    t.jsx("div", {
                                        className: "gs-mava add",
                                        children: t.jsx(ps, { size: 20 }),
                                    }),
                                    t.jsx("span", { children: "添加" }),
                                ],
                            }),
                        ],
                    }),
                    t.jsxs(ie, {
                        header: "群资料",
                        children: [
                            t.jsx(ne, {
                                title: "群聊名称",
                                value: l.name || De(l, f),
                                onClick: () =>
                                    xe({
                                        title: "群聊名称",
                                        value: l.name,
                                        max: 24,
                                        placeholder: De(l, f),
                                        onSave: (s) => L({ name: s }),
                                    }),
                            }),
                            t.jsx(ne, {
                                title: "群头像",
                                onClick: m
                                    ? async () => {
                                          var c;
                                          const s = await jt({
                                              current: l.avatar,
                                          });
                                          s === "file"
                                              ? (c = pe.current) == null ||
                                                c.click()
                                              : s != null &&
                                                s.url &&
                                                L((g) => ({
                                                    avatar: s.url,
                                                    messages: [
                                                        ...g.messages,
                                                        U(`${E} 修改了群头像`),
                                                    ],
                                                }));
                                      }
                                    : void 0,
                                chevron: m,
                                children: l.avatar
                                    ? t.jsx("span", {
                                          className: "gs-gava",
                                          children: t.jsx(Ce, {
                                              src: l.avatar,
                                              alt: "",
                                          }),
                                      })
                                    : t.jsx("span", {
                                          className: "row-value",
                                          children: "未设置",
                                      }),
                            }),
                            t.jsx("input", {
                                ref: pe,
                                type: "file",
                                accept: "image/*",
                                hidden: !0,
                                onChange: se,
                            }),
                            t.jsx(ne, {
                                title: "聊天背景",
                                onClick: async () => {
                                    var c;
                                    const s = await jt({
                                        current: l.wallpaper || "",
                                    });
                                    s === "file"
                                        ? (c = he.current) == null || c.click()
                                        : s != null &&
                                          s.url &&
                                          L({ wallpaper: s.url });
                                },
                                children: l.wallpaper
                                    ? t.jsx("span", {
                                          className: "gs-gava",
                                          children: t.jsx(Ce, {
                                              src: l.wallpaper,
                                              alt: "",
                                          }),
                                      })
                                    : t.jsx("span", {
                                          className: "row-value",
                                          children: "默认",
                                      }),
                            }),
                            l.wallpaper &&
                                t.jsx(ne, {
                                    title: "恢复默认背景",
                                    onClick: () => L({ wallpaper: "" }),
                                }),
                            t.jsx("input", {
                                ref: he,
                                type: "file",
                                accept: "image/*",
                                hidden: !0,
                                onChange: Y,
                            }),
                            t.jsx(ne, {
                                title: "群公告",
                                value: l.notice ? (m ? "编辑" : "") : "未设置",
                                onClick: m ? () => be(!0) : void 0,
                                chevron: m,
                            }),
                            l.notice &&
                                t.jsx(Ns, {
                                    text: l.notice,
                                    meta: H,
                                    onClick: () => (m ? be(!0) : te(!0)),
                                }),
                            Te &&
                                t.jsx(ne, {
                                    title: "建群日期",
                                    value: Te,
                                    chevron: !1,
                                }),
                        ],
                    }),
                    t.jsxs(ie, {
                        header: "我在本群",
                        children: [
                            t.jsx(ne, {
                                title: "我的群昵称",
                                value: l.myAlias || E,
                                onClick: () =>
                                    xe({
                                        title: "我的群昵称",
                                        value: l.myAlias,
                                        max: 16,
                                        placeholder: E,
                                        onSave: (s) => L({ myAlias: s }),
                                    }),
                            }),
                            Q &&
                                t.jsx(ne, {
                                    title: "我的群头衔",
                                    value: l.titles.me || "未设置",
                                    onClick: () =>
                                        xe({
                                            title: "我的群头衔",
                                            value: l.titles.me || "",
                                            max: tt,
                                            placeholder: "最多 8 个字",
                                            onSave: (s) => w("me", yt(s)),
                                        }),
                                }),
                        ],
                    }),
                    m &&
                        t.jsxs(ie, {
                            header: "群管理",
                            footer: "全员禁言时，群主和管理员仍可发言。",
                            children: [
                                t.jsx(ve, {
                                    title: "全员禁言",
                                    on: !!l.allMuted,
                                    onChange: Ue,
                                }),
                                Q
                                    ? t.jsx(ve, {
                                          title: "群活跃等级",
                                          on: !!l.showLevel,
                                          onChange: fe,
                                      })
                                    : t.jsx(ne, {
                                          title: "群活跃等级",
                                          value: l.showLevel
                                              ? "已开启"
                                              : "未开启",
                                          chevron: !1,
                                      }),
                                Q &&
                                    l.showLevel &&
                                    t.jsx(ne, {
                                        title: "等级头衔",
                                        value:
                                            (l.levelNames || []).some((s) =>
                                                Lt(s),
                                            ) || (l.levelSteps || []).length
                                                ? "已自定义"
                                                : "默认",
                                        onClick: () => re(!0),
                                    }),
                            ],
                        }),
                    t.jsx(zs, {
                        ui: k.ui,
                        onChange: (s) =>
                            x((c) => ({ ui: { ...c.ui, groupTagColors: s } })),
                    }),
                    t.jsxs(ie, {
                        children: [
                            t.jsx(ve, {
                                title: "消息免打扰",
                                on: !!l.muted,
                                onChange: (s) => L({ muted: s }),
                            }),
                            t.jsx(ve, {
                                title: "置顶聊天",
                                on: !!l.pinned,
                                onChange: (s) => L({ pinned: s }),
                            }),
                            t.jsx(ve, {
                                title: "我不在时他们也会聊",
                                on: l.awayChat !== !1,
                                onChange: (s) => L({ awayChat: s }),
                            }),
                        ],
                    }),
                    t.jsxs(ie, {
                        header: "记忆",
                        footer: "带进群：成员在群里会记得和你的私事。记回私聊：成员单聊时会记得群里的事。",
                        children: [
                            t.jsx(ve, {
                                title: "私事带进群",
                                on: !!l.memory.inbound,
                                onChange: (s) =>
                                    L((c) => ({
                                        memory: { ...c.memory, inbound: s },
                                    })),
                            }),
                            t.jsx(ve, {
                                title: "群里的事记回私聊",
                                on: !!l.memory.outbound,
                                onChange: (s) =>
                                    L((c) => ({
                                        memory: { ...c.memory, outbound: s },
                                    })),
                            }),
                            t.jsx(ne, {
                                title: "按成员设置",
                                onClick: () => K(!0),
                            }),
                        ],
                    }),
                    t.jsx(ie, {
                        children: t.jsx(ne, {
                            title: Q ? "解散群聊" : "退出群聊",
                            danger: !0,
                            chevron: !1,
                            onClick: () => ge(!0),
                        }),
                    }),
                ],
            }),
            t.jsx(Bs, { edit: G, onClose: () => N(null) }),
            t.jsx(Ss, {
                open: Se,
                onClose: () => be(!1),
                value: l.notice || "",
                meta: H,
                onSave: (s) =>
                    L((c) => ({
                        notice: s,
                        messages: s
                            ? [...c.messages, U(`${E} 发布了群公告：${s}`)]
                            : c.messages,
                    })),
            }),
            t.jsx(As, {
                open: Ae,
                onClose: () => te(!1),
                text: l.notice || "",
                group: l.name || De(l, f),
                meta: H,
            }),
            t.jsx(St, {
                open: O,
                onClose: () => K(!1),
                title: "按成员设置记忆",
                children: t.jsx("div", {
                    className: "pb-8",
                    children: ye.map((s) =>
                        t.jsx(
                            ie,
                            {
                                header: z(l, s),
                                children: ["inbound", "outbound"].map((c) =>
                                    t.jsxs(
                                        "div",
                                        {
                                            className: "ios-row gs-mem-seg",
                                            children: [
                                                t.jsx("span", {
                                                    className: "row-title",
                                                    children:
                                                        c === "inbound"
                                                            ? "私事带进群"
                                                            : "记回私聊",
                                                }),
                                                t.jsx("div", {
                                                    className: "ios-seg-pill",
                                                    children: Object.entries(
                                                        qt,
                                                    ).map(([g, A]) => {
                                                        var me;
                                                        return t.jsx(
                                                            "button",
                                                            {
                                                                className:
                                                                    (((me =
                                                                        l.memory
                                                                            .perMember[
                                                                            s.id
                                                                        ]) ==
                                                                    null
                                                                        ? void 0
                                                                        : me[
                                                                              c
                                                                          ]) ||
                                                                        "inherit") ===
                                                                    g
                                                                        ? "on"
                                                                        : "",
                                                                onClick: () =>
                                                                    We(
                                                                        s.id,
                                                                        c,
                                                                        g,
                                                                    ),
                                                                children:
                                                                    g ===
                                                                    "inherit"
                                                                        ? `跟随（${ot(l, s.id, c) ? "开" : "关"}）`
                                                                        : A,
                                                            },
                                                            g,
                                                        );
                                                    }),
                                                }),
                                            ],
                                        },
                                        c,
                                    ),
                                ),
                            },
                            s.id,
                        ),
                    ),
                }),
            }),
            t.jsx(Us, {
                open: y,
                candidates: ze,
                group: l,
                onClose: () => q(!1),
                onDone: Ie,
            }),
            t.jsx(Vs, {
                open: _e,
                names: l.levelNames,
                steps: l.levelSteps,
                onClose: () => re(!1),
                onSave: (s, c) =>
                    L((g) => ({
                        levelNames: s,
                        levelSteps: c,
                        messages: [...g.messages, U("群主修改了等级头衔")],
                    })),
            }),
            t.jsx(Fe, {
                open: !!b,
                onClose: () => ee(null),
                title: b ? z(l, b) : "",
                maxWidth: 340,
                children:
                    b &&
                    t.jsxs("div", {
                        className: "gs-msheet",
                        children: [
                            t.jsxs("div", {
                                className: "gs-msheet-head",
                                children: [
                                    t.jsx(ke, {
                                        src: ce(b),
                                        name: z(l, b),
                                        local: !0,
                                    }),
                                    Le(b.id) ||
                                        t.jsx("em", {
                                            className: "gs-role member",
                                            children: "成员",
                                        }),
                                ],
                            }),
                            t.jsxs("div", {
                                className: "gs-msheet-list",
                                children: [
                                    t.jsxs("button", {
                                        className: "btn-plain",
                                        disabled: !Qe(l, "me", "alias", b.id),
                                        onClick: () =>
                                            xe({
                                                title: "群昵称",
                                                value: l.aliases[b.id] || "",
                                                max: 16,
                                                placeholder:
                                                    b.nickname || b.name,
                                                onSave: (s) => Be(b, s),
                                            }),
                                        children: [
                                            t.jsx("span", {
                                                children: "群昵称",
                                            }),
                                            t.jsx("small", {
                                                children:
                                                    l.aliases[b.id] || "未设置",
                                            }),
                                        ],
                                    }),
                                    (() => {
                                        const s = At(l, b.id, lt(b.id));
                                        return t.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: () => le(b),
                                            children: [
                                                t.jsx("span", {
                                                    children: "语言与翻译",
                                                }),
                                                t.jsx("small", {
                                                    children: s.overridden
                                                        ? s.out
                                                            ? `${s.out} · 译为${s.tr}`
                                                            : "中文"
                                                        : `跟随单聊 · ${s.out ? `${s.out} · 译为${s.tr}` : "中文"}`,
                                                }),
                                            ],
                                        });
                                    })(),
                                    Q &&
                                        t.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: () =>
                                                xe({
                                                    title: "群头衔",
                                                    value: l.titles[b.id] || "",
                                                    max: tt,
                                                    placeholder: "最多 8 个字",
                                                    onSave: (s) =>
                                                        w(b.id, yt(s)),
                                                }),
                                            children: [
                                                t.jsx("span", {
                                                    children: "群头衔",
                                                }),
                                                t.jsx("small", {
                                                    children:
                                                        l.titles[b.id] ||
                                                        "未设置",
                                                }),
                                            ],
                                        }),
                                    Qe(l, "me", "mute", b.id) &&
                                        t.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => Z(b),
                                            children: t.jsx("span", {
                                                children: l.mutedIds.includes(
                                                    b.id,
                                                )
                                                    ? "解除禁言"
                                                    : "禁言",
                                            }),
                                        }),
                                    Q &&
                                        t.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => qe(b.id),
                                            children: t.jsx("span", {
                                                children: l.adminIds.includes(
                                                    b.id,
                                                )
                                                    ? "撤销管理员"
                                                    : "设为管理员",
                                            }),
                                        }),
                                    Q &&
                                        t.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => Ve(b.id),
                                            children: t.jsx("span", {
                                                children: "转让群主",
                                            }),
                                        }),
                                    Qe(l, "me", "kick", b.id) &&
                                        t.jsx("button", {
                                            className: "btn-plain danger",
                                            onClick: () => Me(b.id),
                                            children: t.jsx("span", {
                                                children: "移出群聊",
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    }),
            }),
            t.jsx(_t, {
                open: !!B,
                onClose: () => le(null),
                title: B ? `${z(l, B)} 在群里使用的语言` : "",
                message: "使用外语的成员，每条消息会附上译文。",
                actions: B
                    ? [
                          {
                              label: "跟随单聊设置",
                              sub: (() => {
                                  const s = lt(B.id);
                                  return s.outputLanguage
                                      ? `${s.outputLanguage} · 译为${s.translationLanguage}`
                                      : "中文";
                              })(),
                              onClick: () => de(B.id, ""),
                          },
                          { label: "中文", onClick: () => de(B.id, "zh") },
                          ...Vt.map((s) => ({
                              label: s,
                              onClick: () => de(B.id, s),
                          })),
                      ]
                    : [],
            }),
            t.jsx(Bt, {
                open: S,
                onClose: () => ge(!1),
                title: Q ? "解散群聊" : "退出群聊",
                message: Q
                    ? "群聊和其中的消息都会删除。"
                    : "你与成员各自的私聊不受影响。",
                confirm: {
                    label: Q ? "解散" : "退出",
                    destructive: !0,
                    onClick: He,
                },
            }),
        ],
    });
}
function Vs({ open: i, names: $, steps: u, onClose: k, onSave: x }) {
    const [j, f] = C.useState(() => kt($)),
        [y, q] = C.useState(() => rt(u).map(String));
    it.useEffect(() => {
        i && (f(kt($)), q(rt(u).map(String)));
    }, [i, $, u]);
    const b = (G, N) => f((O) => O.map((K, S) => (S === G ? N : K))),
        ee = (G, N) =>
            q((O) =>
                O.map((K, S) =>
                    S === G ? N.replace(/\D/g, "").slice(0, 5) : K,
                ),
            ),
        B = y.map((G, N) => (N === 0 ? 0 : Number(G))),
        le = B.every((G, N) => N === 0 || (G > B[N - 1] && G <= _s));
    return t.jsx(Fe, {
        open: i,
        onClose: k,
        title: "等级头衔",
        maxWidth: 340,
        children:
            i &&
            t.jsxs("div", {
                className: "gs-edit gs-lv",
                children: [
                    t.jsxs("p", {
                        className: "gs-lv-note",
                        children: [
                            "按成员在本群的发言条数自动升级。点条数可修改门槛；名称最多 ",
                            wt,
                            " 个字，留空时使用默认名称。",
                        ],
                    }),
                    t.jsx("div", {
                        className: "gs-lv-list",
                        children: st.map((G, N) =>
                            t.jsxs(
                                "div",
                                {
                                    className: "gs-lv-row",
                                    children: [
                                        t.jsxs("span", {
                                            className: "gs-lv-k",
                                            children: [
                                                t.jsxs("b", {
                                                    children: ["LV", N + 1],
                                                }),
                                                N === 0
                                                    ? t.jsx("small", {
                                                          children: "起始",
                                                      })
                                                    : t.jsxs("small", {
                                                          className:
                                                              "gs-lv-step",
                                                          children: [
                                                              t.jsx("input", {
                                                                  className:
                                                                      "gs-lv-min",
                                                                  inputMode:
                                                                      "numeric",
                                                                  value: y[N],
                                                                  "aria-label": `LV${N + 1} 起点条数`,
                                                                  onChange: (
                                                                      O,
                                                                  ) =>
                                                                      ee(
                                                                          N,
                                                                          O
                                                                              .target
                                                                              .value,
                                                                      ),
                                                                  onClick: (
                                                                      O,
                                                                  ) =>
                                                                      O.stopPropagation(),
                                                              }),
                                                              " 条起",
                                                          ],
                                                      }),
                                            ],
                                        }),
                                        t.jsx("input", {
                                            value: j[N],
                                            maxLength: wt,
                                            placeholder: at[N],
                                            onChange: (O) =>
                                                b(N, O.target.value),
                                        }),
                                    ],
                                },
                                N,
                            ),
                        ),
                    }),
                    !le &&
                        t.jsx("p", {
                            className: "gs-lv-note gs-lv-warn",
                            children: "每一档的条数要比上一档多。",
                        }),
                    t.jsx("button", {
                        className: "btn-plain gs-lv-reset",
                        onClick: () => {
                            (f([...at]), q(st.map(String)));
                        },
                        children: "恢复默认",
                    }),
                    t.jsxs("div", {
                        className: "gs-edit-acts",
                        children: [
                            t.jsx("button", {
                                className: "btn-plain",
                                onClick: k,
                                children: "取消",
                            }),
                            t.jsx("button", {
                                className: "btn-plain primary",
                                disabled: !le,
                                onClick: () => {
                                    const G = j.map((O, K) => {
                                            const S = Lt(O);
                                            return S && S !== at[K] ? S : "";
                                        }),
                                        N = B.every((O, K) => O === st[K]);
                                    (x(G.some(Boolean) ? G : [], N ? [] : B),
                                        k());
                                },
                                children: "完成",
                            }),
                        ],
                    }),
                ],
            }),
    });
}
function Bs({ edit: i, onClose: $ }) {
    const [u, k] = C.useState("");
    return (
        it.useEffect(() => {
            i && k(i.value || "");
        }, [i]),
        t.jsx(Fe, {
            open: !!i,
            onClose: $,
            title: (i == null ? void 0 : i.title) || "",
            maxWidth: 340,
            children:
                i &&
                t.jsxs("div", {
                    className: "gs-edit",
                    children: [
                        i.multiline
                            ? t.jsx("textarea", {
                                  rows: 4,
                                  value: u,
                                  maxLength: i.max,
                                  placeholder: i.placeholder,
                                  onChange: (x) => k(x.target.value),
                                  autoFocus: !0,
                              })
                            : t.jsx("input", {
                                  value: u,
                                  maxLength: i.max,
                                  placeholder: i.placeholder,
                                  onChange: (x) => k(x.target.value),
                                  autoFocus: !0,
                              }),
                        t.jsxs("div", {
                            className: "gs-edit-acts",
                            children: [
                                t.jsx("button", {
                                    className: "btn-plain",
                                    onClick: $,
                                    children: "取消",
                                }),
                                t.jsx("button", {
                                    className: "btn-plain primary",
                                    onClick: () => {
                                        (i.onSave(u.trim()), $());
                                    },
                                    children: "完成",
                                }),
                            ],
                        }),
                    ],
                }),
        })
    );
}
function Us({ open: i, candidates: $, group: u, onClose: k, onDone: x }) {
    const [j, f] = C.useState([]);
    return (
        it.useEffect(() => {
            i && f([]);
        }, [i]),
        t.jsx(St, {
            open: i,
            onClose: k,
            title: "添加成员",
            rightAction: t.jsxs("button", {
                className: "ios-capsule btn-plain",
                disabled: !j.length,
                onClick: () => x(j),
                children: ["完成", j.length ? `（${j.length}）` : ""],
            }),
            children: t.jsx("div", {
                className: "pb-8",
                children: $.length
                    ? t.jsx(ie, {
                          children: $.map((y) => {
                              const q = j.includes(y.id);
                              return t.jsxs(
                                  "div",
                                  {
                                      className: "ios-row gs-pick",
                                      onClick: () =>
                                          f((b) =>
                                              q
                                                  ? b.filter(
                                                        (ee) => ee !== y.id,
                                                    )
                                                  : [...b, y.id],
                                          ),
                                      children: [
                                          t.jsx("i", {
                                              className: `gs-check${q ? " on" : ""}`,
                                              children: q
                                                  ? t.jsx(Tt, {
                                                        size: 12,
                                                        weight: "bold",
                                                    })
                                                  : null,
                                          }),
                                          t.jsx("div", {
                                              className: "gs-mava sm",
                                              children: ce(y)
                                                  ? t.jsx(Ce, {
                                                        src: ce(y),
                                                        alt: "",
                                                    })
                                                  : t.jsx("i", {
                                                        children: z(u, y).slice(
                                                            0,
                                                            1,
                                                        ),
                                                    }),
                                          }),
                                          t.jsx("span", {
                                              className: "row-title",
                                              children: z(u, y),
                                          }),
                                      ],
                                  },
                                  y.id,
                              );
                          }),
                      })
                    : t.jsx("div", {
                          className: "py-10 text-center ios-footnote",
                          style: { color: "var(--text-2)" },
                          children: "通讯录中没有可添加的联系人",
                      }),
            }),
        })
    );
}
const Ws = {
        ...Pe,
        chat: (i, $, u) =>
            Pe.chat(i, $, { ...(u || {}), _noTask: !0, _noLog: !0 }),
    },
    Hs = (i) => {
        var k;
        const u = (
            ((k = String(i || "").match(/```(?:json)?\s*([\s\S]*?)```/i)) ==
            null
                ? void 0
                : k[1]) || String(i || "")
        ).match(/\{[\s\S]*\}/);
        if (!u) return null;
        try {
            return JSON.parse(u[0]);
        } catch {
            try {
                return JSON.parse(u[0].replace(/,\s*([}\]])/g, "$1"));
            } catch {
                return null;
            }
        }
    },
    Js = 0.85,
    we = (i, $) => {
        var u, k, x, j, f, y;
        return $ === "me"
            ? Number(
                  (k = (u = i.wallet) == null ? void 0 : u.me) == null
                      ? void 0
                      : k.balance,
              ) || 0
            : Number(
                  ((f =
                      (j = (x = i.wallet) == null ? void 0 : x.chars) == null
                          ? void 0
                          : j[$]) == null
                      ? void 0
                      : f.balance) ??
                      ((y = i.wallet) == null
                          ? void 0
                          : y.defaultCharBalance) ??
                      1e4,
              ) || 0;
    },
    $t = (i, $) => {
        var k;
        const u = i.stickerBindings || {};
        return (((k = i.gallery) == null ? void 0 : k.stickers) || []).filter(
            (x) => {
                const j = u[x.category || "未分类"] || [];
                return j.length === 0 || j.includes($ == null ? void 0 : $.id);
            },
        );
    };
function sa({ groupId: i, onBack: $ }) {
    var ct;
    const { state: u, patch: k, walletAppend: x } = Ct(),
        j = Wt(),
        f = C.useMemo(() => nt(u, i), [u, i]),
        y = u.characters || [],
        [q, b] = C.useState(!1),
        [ee, B] = C.useState(!1),
        [le, G] = C.useState(""),
        [N, O] = C.useState(null),
        [K, S] = C.useState(null),
        [ge, Se] = C.useState(null),
        [be, Ae] = C.useState(null),
        [te, pe] = C.useState(null),
        [he, _e] = C.useState(null),
        re = C.useRef(u);
    re.current = u;
    const de = C.useRef(!1),
        L = C.useRef(new Map()),
        l = (e) =>
            k((a) => ({
                groups: (a.groups || []).map((o) =>
                    o.id === i
                        ? { ...o, ...(typeof e == "function" ? e(Ne(o)) : e) }
                        : o,
                ),
            })),
        E = (...e) => l((a) => ({ messages: [...a.messages, ...e] })),
        ye = C.useRef(null),
        Q = (e) => {
            const a = [...(e.target.files || [])];
            ((e.target.value = ""),
                a.length &&
                    (async () => {
                        var r, v, d, R, p, P;
                        const o = [];
                        for (const I of a.slice(0, 9)) {
                            const M = await It(I);
                            if (!M) continue;
                            const ae = {
                                id: W("gm_"),
                                role: "user",
                                createdAt: Date.now(),
                                type: "text_image",
                                content: "",
                                imgRef: M,
                                real: !0,
                            };
                            (E(ae), o.push(ae));
                        }
                        for (const I of o) {
                            const M =
                                (await Pe.describePhoto(
                                    (r = u.api) == null ? void 0 : r.chat,
                                    (v = u.api) == null ? void 0 : v.chat,
                                    I.imgRef,
                                ).catch(() => "")) ||
                                ((R = (d = u.api) == null ? void 0 : d.insta) !=
                                    null && R.baseUrl
                                    ? await Pe.describePhoto(
                                          (p = u.api) == null
                                              ? void 0
                                              : p.insta,
                                          (P = u.api) == null
                                              ? void 0
                                              : P.insta,
                                          I.imgRef,
                                      ).catch(() => "")
                                    : "");
                            M &&
                                ((I.content = M),
                                l((ae) => ({
                                    messages: ae.messages.map((F) =>
                                        F.id === I.id
                                            ? { ...F, content: M }
                                            : F,
                                    ),
                                })));
                        }
                        o.length && Z(o);
                    })());
        };
    if (
        (C.useEffect(() => {
            if (!f) return;
            const e = Ht(f);
            e || l({ lastReadAt: Date.now() });
            const a = e ? setTimeout(() => Z([], { mode: "away" }), 900) : null;
            return () => {
                clearTimeout(a);
            };
        }, [i]),
        !f)
    )
        return null;
    const m = Ne(f),
        H = Nt(u.me),
        Y = De(m, y),
        se = m.memberIds.map((e) => y.find((a) => a.id === e)).filter(Boolean),
        w = (e) =>
            e === "me"
                ? m.myAlias || H
                : z(
                      m,
                      y.find((a) => a.id === e),
                  ) || "有人",
        fe = () => Ne(nt(re.current, i)),
        ze = () => {
            const e = {};
            for (const a of se) {
                if (!ot(m, a.id, "inbound")) continue;
                const o = [
                        ...ls(a)
                            .filter((d) => d.status !== "archived")
                            .slice(-3)
                            .filter((d) => d.title)
                            .map((d) => `${bt(rs(d))}${d.title}`),
                        ...is(a)
                            .slice(-2)
                            .filter((d) => d.text)
                            .map((d) => `${bt(d.at || d.createdAt)}${d.text}`),
                    ],
                    r = cs(a, {
                        meName: H,
                        charName: z(m, a) || a.name || "他",
                    });
                r.length &&
                    o.push(`私聊里最近说的（私下的话）：${r.join(" ／ ")}`);
                const v = ds(re.current || u, a, { days: 3, limit: 3 });
                (v.length && o.push(`朋友圈：${v.join(" ／ ")}`),
                    o.length && (e[a.id] = o.join("；")));
            }
            return e;
        },
        Ie = (e, a) => {
            const o = fe().messages.find((I) => I.id === e);
            if (!o || o.type !== "red_packet_card") return null;
            let r = L.current.get(e);
            if (
                (r ||
                    ((r = {
                        spent: (o.grabs || []).reduce(
                            (I, M) => I + Ze(M.amount),
                            0,
                        ),
                        who: new Set((o.grabs || []).map((I) => I.who)),
                    }),
                    L.current.set(e, r)),
                r.who.has(a) ||
                    r.who.size >= o.count ||
                    (o.mode === "exclusive" && o.to && a !== o.to) ||
                    et({ count: o.count, createdAt: o.createdAt, grabs: [] })
                        .status === "expired")
            )
                return null;
            const v = ms(Ze(o.total) - r.spent, o.count - r.who.size, o.mode);
            ((r.spent += v), r.who.add(a));
            const d = gs(v),
                R = r.who.size >= o.count,
                p = o.role === "user" ? "me" : o.charId,
                P =
                    a === "me" || p === "me"
                        ? {
                              ...U(
                                  `${a === "me" ? "你" : w(a)} 领取了${p === "me" ? "你" : ` ${w(p)} `}的红包${R ? "，红包已被领完" : ""}`,
                              ),
                              type: "claim",
                              of: e,
                          }
                        : null;
            return (
                l((I) => ({
                    messages: [
                        ...I.messages.map((M) =>
                            M.id === e
                                ? {
                                      ...M,
                                      grabs: [
                                          ...(M.grabs || []),
                                          { who: a, amount: d, at: Date.now() },
                                      ],
                                  }
                                : M,
                        ),
                        ...(P ? [P] : []),
                    ],
                })),
                x(a, {
                    amount: d,
                    note: `抢到 ${w(p)} 的红包（${Y}）`,
                    kind: "redpacket",
                    ref: e,
                }),
                d
            );
        },
        Me = (e, a, o, r = "") => {
            const v = r
                ? r !== "me" && r !== a && m.memberIds.includes(r)
                    ? [r]
                    : []
                : m.memberIds.filter((R) => R !== a && Math.random() < Js);
            let d = 0;
            for (const R of v) {
                const p = 1200 + Math.random() * 7e3;
                ((d = Math.max(d, p)), setTimeout(() => Ie(e, R), p));
            }
            o && setTimeout(o, d + 1200);
        },
        qe = (e, a) => {
            var R;
            const o = fe().messages.find((p) => p.id === e);
            if (
                !o ||
                o.type !== "collect_card" ||
                o.closed ||
                ((R = o.paid) != null && R[a]) ||
                !(o.members || []).includes(a)
            )
                return;
            const r = Number(o.each) || 0;
            if (we(u, a) < r) return;
            const v = { ...(o.paid || {}), [a]: Date.now() },
                d = (o.members || []).every((p) => v[p]);
            (l((p) => ({
                messages: [
                    ...p.messages.map((P) =>
                        P.id === e ? { ...P, paid: v } : P,
                    ),
                    {
                        ...U(
                            `${w(a)} 已付款 ¥${vt(r)}${d ? "，收款已收齐" : ""}`,
                        ),
                        type: "claim",
                        of: e,
                    },
                ],
            })),
                x(a, {
                    amount: -r,
                    note: `群收款（${Y}）`,
                    kind: "transfer",
                    ref: e,
                }),
                x("me", {
                    amount: r,
                    note: `${w(a)} 付的群收款（${Y}）`,
                    kind: "transfer",
                    ref: e,
                }));
        },
        Ve = ({ mode: e, each: a, total: o, members: r, note: v }) => {
            const d = W("gm_"),
                R = {
                    id: d,
                    role: "user",
                    type: "collect_card",
                    mode: e,
                    each: a,
                    total: o,
                    members: r,
                    paid: {},
                    note: v,
                    content: v || "群收款",
                    createdAt: Date.now(),
                };
            E(R);
            const p = r.filter((I) => I !== "me" && Math.random() < us);
            let P = 0;
            for (const I of p) {
                const M = 1500 + Math.random() * 9e3;
                ((P = Math.max(P, M)), setTimeout(() => qe(d, I), M));
            }
            setTimeout(() => Z([]), P + 1200);
        },
        Be = (e) => {
            l((a) => ({
                messages: [
                    ...a.messages.map((o) =>
                        o.id === e ? { ...o, closed: !0 } : o,
                    ),
                    U("你结束了群收款"),
                ],
            }));
        },
        Z = async (e = [], { mode: a = "reply", addressed: o = [] } = {}) => {
            var r, v, d, R;
            if (!de.current) {
                ((de.current = !0), b(!0), G(""));
                try {
                    const p = fe(),
                        P = [...p.messages, ...e],
                        I = P.filter(
                            (n) =>
                                n.type !== "claim" &&
                                (n.content || n.type === "sticker"),
                        ).slice(-24),
                        M = new Map(),
                        ae = I.map((n, h) => {
                            var D;
                            n.role !== "system" && M.set(h + 1, n);
                            const V =
                                    (D = n.quoted) != null && D.id
                                        ? P.find((T) => T.id === n.quoted.id)
                                        : null,
                                X = n.quoted
                                    ? `（回复 ${n.quoted.name}「${String(V ? $e(V, w) : n.quoted.content || "").slice(0, 30)}」）`
                                    : "";
                            return {
                                ref: n.role === "system" ? 0 : h + 1,
                                who:
                                    n.role === "user"
                                        ? H
                                        : n.role === "system"
                                          ? "（系统）"
                                          : z(
                                                m,
                                                y.find(
                                                    (T) => T.id === n.charId,
                                                ),
                                            ) || "有人",
                                text:
                                    n.role === "system"
                                        ? n.content
                                        : `${X}${$e(n, w)}`,
                                at: (n.at || []).map((T) =>
                                    T === "all" ? "所有人" : w(T),
                                ),
                                time: n.createdAt || 0,
                            };
                        });
                    for (const n of P.filter(
                        (h) =>
                            h.type === "red_packet_card" &&
                            (h.grabs || []).length,
                    ).slice(-3))
                        ae.push({
                            who: "（系统）",
                            text: `${w(n.role === "user" ? "me" : n.charId)} 的红包：${n.grabs.map((h) => `${w(h.who)} 抢到 ¥${h.amount}`).join("，")}${n.grabs.length >= n.count ? "（已领完）" : ""}`,
                        });
                    const F = re.current,
                        je = {},
                        dt = {};
                    for (const n of se)
                        ((je[n.id] =
                            ((r = n.autonomy) == null
                                ? void 0
                                : r.sendSticker) === !1
                                ? []
                                : [
                                      ...new Set(
                                          $t(F, n)
                                              .map((h) => (h.name || "").trim())
                                              .filter(Boolean),
                                      ),
                                  ]),
                            (dt[n.id] = we(F, n.id)));
                    const mt = P.filter(
                            (n) =>
                                n.type === "transfer_card" &&
                                n.role === "user" &&
                                (n.status || "pending") === "pending" &&
                                m.memberIds.includes(n.to),
                        ),
                        ut = {};
                    for (const n of se) {
                        const h = Jt(n, { deviceTz: Xt() });
                        h && (ut[n.id] = h);
                    }
                    const gt = {},
                        pt = {};
                    for (const n of se) {
                        const h = Yt(n, {
                            offlineFloors: (F.offlineChat || []).filter(
                                (D) => D.charId === n.id && !D.theaterId,
                            ),
                        });
                        h &&
                            (gt[n.id] = {
                                ...h,
                                stage: ot(m, n.id, "inbound")
                                    ? String(
                                          ((v = n.relationStage) == null
                                              ? void 0
                                              : v.label) || "",
                                      )
                                    : "",
                            });
                        const V = p.messages
                                .filter(
                                    (D) =>
                                        D.role === "assistant" &&
                                        D.charId === n.id &&
                                        (D.type === "text" ||
                                            D.type === "voice"),
                                )
                                .slice(-20)
                                .map((D) => String(D.content || "")),
                            X = Kt(V, { max: 3 });
                        X.length && (pt[n.id] = X.map((D) => D.quote));
                    }
                    const Dt = Object.fromEntries(
                            se.map((n) => [n.id, At(p, n.id, lt(n.id))]),
                        ),
                        Gt = Qt({
                            group: p,
                            chars: y,
                            meName: H,
                            recent: ae,
                            privateNotes: ze(),
                            situations: ut,
                            arcs: gt,
                            stockLines: pt,
                            langs: Dt,
                            mode: a,
                            addressed: o,
                            stickers: je,
                            balances: dt,
                            pendingTransfers: mt.map((n) => ({
                                id: n.id,
                                name: w(n.to),
                                amount: n.amount,
                                note: n.note,
                            })),
                        }),
                        Ye = await Ws.memory(
                            (d = F.api) == null ? void 0 : d.chat,
                            Gt,
                            {
                                fallback: (R = F.api) == null ? void 0 : R.chat,
                                max_tokens: 1600,
                                temperature: 0.92,
                                _noTask: !0,
                                _noLog: !0,
                            },
                        ),
                        ht = Hs(Ye == null ? void 0 : Ye.content),
                        Oe = Zt(ht, new Set(o.length ? o : m.memberIds), {
                            group: p,
                            chars: y,
                        }),
                        J = es(ht, m.memberIds, { group: p, chars: y }),
                        ft = (n, h) => {
                            const V = [];
                            if (
                                (n.text &&
                                    V.push(
                                        n.voice
                                            ? {
                                                  ...h,
                                                  id: W("gm_"),
                                                  type: "voice",
                                                  content: n.text,
                                                  durationMs: Math.min(
                                                      6e4,
                                                      Math.max(
                                                          1500,
                                                          n.text.length * 260,
                                                      ),
                                                  ),
                                                  ...(n.tr
                                                      ? { tr: n.tr }
                                                      : null),
                                              }
                                            : {
                                                  ...h,
                                                  id: W("gm_"),
                                                  type: "text",
                                                  content: n.text,
                                                  ...(n.tr
                                                      ? { tr: n.tr }
                                                      : null),
                                              },
                                    ),
                                n.photo &&
                                    V.push({
                                        ...h,
                                        id: W("gm_"),
                                        at: [],
                                        type: "text_image",
                                        content: n.photo,
                                    }),
                                n.music &&
                                    V.push({
                                        ...h,
                                        id: W("gm_"),
                                        at: [],
                                        type: "music_card",
                                        kind: "song",
                                        note: n.music.note || "",
                                        content: "",
                                        song: {
                                            key: `search:${n.music.title}|${n.music.artist || ""}`,
                                            source: "search",
                                            sid: `${n.music.title}|${n.music.artist || ""}`,
                                            title: n.music.title,
                                            artist: n.music.artist || "",
                                        },
                                    }),
                                n.sticker)
                            ) {
                                const X = y.find((oe) => oe.id === n.charId),
                                    D = $t(F, X),
                                    T = n.sticker.toLowerCase(),
                                    ue =
                                        D.find(
                                            (oe) =>
                                                (
                                                    oe.name || ""
                                                ).toLowerCase() === T,
                                        ) ||
                                        D.find((oe) =>
                                            (oe.name || "")
                                                .toLowerCase()
                                                .includes(T),
                                        );
                                ue &&
                                    V.push({
                                        ...h,
                                        id: W("gm_"),
                                        at: [],
                                        type: "sticker",
                                        content: ue.dataUrl,
                                        name: ue.name || "",
                                        stickerId: ue.id,
                                    });
                            }
                            return V;
                        },
                        Ke = (J.pats || []).map((n) => {
                            const h = (V) =>
                                V === "me" ? p.myAlias || H : w(V);
                            return {
                                id: W("gm_"),
                                role: "system",
                                type: "pat",
                                by: n.by,
                                target: n.target,
                                content: `"${h(n.by)}"拍了拍${n.target === "me" ? "你" : `"${h(n.target)}"`}`,
                                createdAt: Date.now(),
                            };
                        });
                    for (const n of J.replies) {
                        const h = mt.find((V) => V.id === n.id);
                        h &&
                            (l((V) => ({
                                messages: V.messages.map((X) =>
                                    X.id === h.id
                                        ? {
                                              ...X,
                                              status:
                                                  n.action === "accept"
                                                      ? "accepted"
                                                      : "rejected",
                                          }
                                        : X,
                                ),
                            })),
                            E({
                                id: W("gm_"),
                                role: "assistant",
                                charId: h.to,
                                type: "transfer_response",
                                action: n.action,
                                amount: h.amount,
                                content:
                                    n.action === "accept" ? "已收款" : "已退还",
                                createdAt: Date.now(),
                            }),
                            n.action === "accept"
                                ? x(h.to, {
                                      amount: h.amount,
                                      note: `${H} 的转账（${Y}）`,
                                      kind: "transfer",
                                      ref: h.id,
                                  })
                                : x("me", {
                                      amount: h.amount,
                                      note: `转账被退回（${Y}）`,
                                      kind: "transfer",
                                      ref: h.id,
                                  }));
                    }
                    if (
                        (Ue(J.ops),
                        Ke.length && a !== "away" && E(...Ke),
                        !Oe.length &&
                            !J.redpacket &&
                            !J.transfer &&
                            !J.replies.length &&
                            !J.ops.length &&
                            !Ke.length)
                    ) {
                        a === "reply" &&
                            G("这一轮没人接话 —— 群里本来就常常是这样。");
                        return;
                    }
                    if (a === "away") {
                        const n = Math.max(
                                0,
                                ...p.messages.map(
                                    (T) => Number(T.createdAt) || 0,
                                ),
                            ),
                            h = Math.max(5 * 6e4, Date.now() - n),
                            V = Oe.length * 3 * 6e4;
                        let X =
                            n +
                            Math.max(
                                6e4,
                                (h - V) * (0.3 + Math.random() * 0.55),
                            );
                        const D = [];
                        (Oe.forEach((T) => {
                            ((X += 3e4 + Math.random() * 15e4),
                                (X = Math.min(X, Date.now() - 6e4)));
                            const ue = [...p.messages, ...D],
                                oe = T.replyTo
                                    ? [...ue]
                                          .reverse()
                                          .find(
                                              (Re) =>
                                                  (T.replyTo === "me"
                                                      ? Re.role === "user"
                                                      : Re.charId ===
                                                        T.replyTo) &&
                                                  Re.role !== "system" &&
                                                  Re.type !== "claim",
                                          )
                                    : null,
                                xt = oe
                                    ? {
                                          id: oe.id,
                                          name:
                                              oe.role === "user"
                                                  ? H
                                                  : w(oe.charId),
                                          content: $e(oe, w).slice(0, 80),
                                      }
                                    : null,
                                Pt = {
                                    role: "assistant",
                                    charId: T.charId,
                                    replyTo: T.replyTo || "",
                                    at: T.at || [],
                                    createdAt: Math.round(X),
                                    ...(xt ? { quoted: xt } : {}),
                                };
                            D.push(...ft(T, Pt));
                        }),
                            D.sort((T, ue) => T.createdAt - ue.createdAt),
                            l((T) => ({
                                messages: [...T.messages, ...D],
                                lastAwayAt: Date.now(),
                            })));
                        return;
                    }
                    for (const n of Oe) {
                        (_e(n.charId),
                            await new Promise((T) =>
                                setTimeout(
                                    T,
                                    420 +
                                        Math.random() * 680 +
                                        Math.min(
                                            1800,
                                            (n.text || "").length * 45,
                                        ),
                                ),
                            ));
                        const h = n.quote
                                ? M.get(n.quote)
                                : n.replyTo
                                  ? [...fe().messages]
                                        .reverse()
                                        .find(
                                            (T) =>
                                                (n.replyTo === "me"
                                                    ? T.role === "user"
                                                    : T.charId === n.replyTo) &&
                                                T.role !== "system" &&
                                                T.type !== "claim",
                                        )
                                  : null,
                            V = h
                                ? {
                                      id: h.id,
                                      name: h.role === "user" ? H : w(h.charId),
                                      content: $e(h, w).slice(0, 80),
                                  }
                                : null,
                            X = {
                                role: "assistant",
                                charId: n.charId,
                                replyTo: n.replyTo || "",
                                at: n.at || [],
                                createdAt: Date.now(),
                                ...(V ? { quoted: V } : {}),
                            },
                            D = ft(n, X);
                        D.length && E(...D);
                    }
                    if (
                        J.transfer &&
                        J.transfer.amount <= we(re.current, J.transfer.charId)
                    ) {
                        const n = J.transfer;
                        (E({
                            id: W("gm_"),
                            role: "assistant",
                            charId: n.charId,
                            type: "transfer_card",
                            amount: n.amount,
                            note: n.note,
                            to: "me",
                            status: "pending",
                            content: n.note,
                            createdAt: Date.now(),
                        }),
                            x(n.charId, {
                                amount: -n.amount,
                                note: `转账给 ${H}（${Y}）`,
                                kind: "transfer",
                            }));
                    }
                    if (
                        J.redpacket &&
                        J.redpacket.total <=
                            we(re.current, J.redpacket.charId) &&
                        Ze(J.redpacket.total) >= J.redpacket.count
                    ) {
                        const n = J.redpacket,
                            h = W("gm_");
                        (E({
                            id: h,
                            role: "assistant",
                            charId: n.charId,
                            type: "red_packet_card",
                            content: n.note || "恭喜发财，大吉大利",
                            total: n.total,
                            count: n.count,
                            mode: n.mode,
                            ...(n.to ? { to: n.to } : null),
                            grabs: [],
                            createdAt: Date.now(),
                        }),
                            x(n.charId, {
                                amount: -n.total,
                                note: n.to
                                    ? `给 ${w(n.to)} 的专属红包（${Y}）`
                                    : `群红包（${Y}）`,
                                kind: "redpacket",
                            }),
                            setTimeout(
                                () => Me(h, n.charId, void 0, n.to || ""),
                                300,
                            ));
                    }
                } catch (p) {
                    G(
                        (p == null ? void 0 : p.message) ||
                            "这一轮没发出去，检查一下聊天 API。",
                    );
                } finally {
                    ((de.current = !1),
                        b(!1),
                        _e(null),
                        a === "away" &&
                            l({
                                lastAwayAt: Date.now(),
                                lastReadAt: Date.now(),
                            }));
                }
            }
        },
        Ue = (e = []) => {
            for (const a of e) {
                const o = w(a.by);
                if (a.kind === "rename")
                    l((r) => ({
                        name: a.name,
                        messages: [
                            ...r.messages,
                            U(`${o} 修改群名为「${a.name}」`),
                        ],
                    }));
                else if (a.kind === "alias") {
                    const r = a.target === a.by,
                        v = w(a.target);
                    l((d) =>
                        a.target === "me"
                            ? {
                                  myAlias: a.name,
                                  aliasBy: { ...d.aliasBy, me: a.by },
                                  messages: [
                                      ...d.messages,
                                      U(
                                          `${o} 把你的群昵称改成了「${a.name || H}」`,
                                      ),
                                  ],
                              }
                            : {
                                  aliases: { ...d.aliases, [a.target]: a.name },
                                  aliasBy: { ...d.aliasBy, [a.target]: a.by },
                                  messages: [
                                      ...d.messages,
                                      U(
                                          r
                                              ? `${v} 把自己的群昵称改成了「${a.name}」`
                                              : `${o} 把 ${v} 的群昵称改成了「${a.name}」`,
                                      ),
                                  ],
                              },
                    );
                } else if (a.kind === "mute") {
                    const r = a.target === "me" ? "你" : w(a.target);
                    l((v) => ({
                        mutedIds: a.on
                            ? [...new Set([...v.mutedIds, a.target])]
                            : v.mutedIds.filter((d) => d !== a.target),
                        messages: [
                            ...v.messages,
                            U(
                                a.on
                                    ? `${r} 被 ${o} 禁言`
                                    : `${o} 解除了 ${r} 的禁言`,
                            ),
                        ],
                    }));
                } else
                    a.kind === "muteAll" &&
                        l((r) => ({
                            allMuted: a.on,
                            messages: [
                                ...r.messages,
                                U(
                                    a.on
                                        ? `${o} 开启了全员禁言`
                                        : `${o} 关闭了全员禁言`,
                                ),
                            ],
                        }));
            }
        },
        We = (e, { reply: a = !1, at: o = [], quote: r = null } = {}) => {
            if (!e) {
                a && Z([]);
                return;
            }
            const v = r ? { id: r.id, name: r.name, content: r.text } : null,
                d = {
                    id: W("gm_"),
                    role: "user",
                    type: "text",
                    content: e,
                    at: o,
                    createdAt: Date.now(),
                    ...(v ? { quoted: v } : {}),
                };
            l((p) => ({
                messages: [...p.messages, d],
                lastReadAt: Date.now(),
            }));
            const R = (o || []).filter(
                (p) => p && p !== "all" && m.memberIds.includes(String(p)),
            );
            R.length
                ? Z([d], { addressed: [...new Set(R.map(String))] })
                : a && Z([d]);
        },
        He = (e) => {
            const a = {
                id: W("gm_"),
                role: "user",
                type: "voice",
                content: e.text || "",
                durationMs: e.durationMs,
                mode: e.mode,
                audioUrl: e.audioUrl,
                createdAt: Date.now(),
            };
            (E(a), Z([a]));
        },
        Te = (e) => {
            const a = {
                id: W("gm_"),
                role: "user",
                type: "sticker",
                content: e.dataUrl,
                name: e.name || "",
                stickerId: e.id,
                createdAt: Date.now(),
            };
            (E(a), Z([a]));
        },
        xe = ({ total: e, count: a, mode: o, note: r, to: v = "" }) => {
            const d = W("gm_"),
                R = {
                    id: d,
                    role: "user",
                    type: "red_packet_card",
                    content: r || "恭喜发财，大吉大利",
                    total: e,
                    count: a,
                    mode: o,
                    ...(o === "exclusive" && v ? { to: v } : null),
                    grabs: [],
                    createdAt: Date.now(),
                };
            (E(R),
                x("me", {
                    amount: -e,
                    note:
                        o === "exclusive" && v
                            ? `给 ${w(v)} 的专属红包（${Y}）`
                            : `群红包（${Y}）`,
                    kind: "redpacket",
                }),
                Me(d, "me", () => Z([]), o === "exclusive" ? v : ""));
        },
        Le = ({ target: e, amount: a, note: o }) => {
            const r = {
                id: W("gm_"),
                role: "user",
                type: "transfer_card",
                amount: a,
                note: o,
                to: e.key,
                status: "pending",
                content: o,
                createdAt: Date.now(),
            };
            (E(r),
                x("me", {
                    amount: -a,
                    note: `转账给 ${e.name}（${Y}）`,
                    kind: "transfer",
                }),
                Z([r]));
        },
        ke = (e, a) => {
            (l((o) => ({
                messages: o.messages.map((r) =>
                    r.id === e.id
                        ? {
                              ...r,
                              status: a === "accept" ? "accepted" : "rejected",
                          }
                        : r,
                ),
            })),
                E({
                    id: W("gm_"),
                    role: "user",
                    type: "transfer_response",
                    action: a,
                    amount: e.amount,
                    content: a === "accept" ? "已收款" : "已退还",
                    createdAt: Date.now(),
                }),
                a === "accept"
                    ? x("me", {
                          amount: e.amount,
                          note: `${w(e.charId)} 的转账（${Y}）`,
                          kind: "transfer",
                          ref: e.id,
                      })
                    : x(e.charId, {
                          amount: e.amount,
                          note: `转账被退回（${Y}）`,
                          kind: "transfer",
                          ref: e.id,
                      }));
        },
        Ee = (e) => {
            const a = m.messages.find((o) => (o.id || "") === e.id);
            if (a) {
                if (a.type === "red_packet_card") {
                    Se(a.id);
                    return;
                }
                if (a.type === "collect_card") {
                    Ae(a.id);
                    return;
                }
                if (a.type === "transfer_card") {
                    const o = a.status || "pending";
                    a.to === "me" && o === "pending"
                        ? pe(a)
                        : j == null ||
                          j(
                              o === "accepted"
                                  ? "对方已收款"
                                  : o === "rejected"
                                    ? "已退还"
                                    : "等对方收款",
                              "success",
                          );
                }
            }
        },
        s = m.showLevel ? Is(m.messages) : {},
        c = (e) =>
            Os({
                role: Ge(m, e),
                title: m.titles[e] || "",
                level: m.showLevel ? Rs(s[e] || 0, rt(m.levelSteps)) : 0,
                showLevel: !!m.showLevel,
                levelNames: m.levelNames,
            }),
        g = m.messages.map((e, a) => {
            const o = e.id || `gm${a}`,
                r = e.createdAt || 0;
            if (e.type === "claim")
                return {
                    id: o,
                    kind: "claim",
                    content: e.content,
                    createdAt: r,
                };
            if (e.type === "withdrawn")
                return {
                    id: o,
                    kind: "system",
                    content:
                        e.by === "me"
                            ? "你撤回了一条消息"
                            : `"${w(e.by)}" 撤回了一条消息`,
                    createdAt: r,
                };
            if (e.role === "system")
                return {
                    id: o,
                    kind: "system",
                    content: e.content,
                    createdAt: r,
                };
            const v = e.role === "user";
            let d = null,
                R = "";
            if (!v) {
                const P = y.find((M) => M.id === e.charId),
                    I = z(m, P) || "已退群的人";
                ((R = I),
                    (d = { key: e.charId || "gone", name: I, avatar: ce(P) }));
            }
            const p = {
                id: o,
                out: v,
                createdAt: r,
                who: d,
                label: R,
                tags: v ? null : c(e.charId),
            };
            switch (e.type) {
                case "voice":
                    return {
                        ...p,
                        kind: "voice",
                        content: e.content,
                        durationMs: e.durationMs,
                        audioUrl: e.audioUrl,
                        ...(e.tr ? { tr: e.tr } : null),
                    };
                case "sticker":
                    return {
                        ...p,
                        kind: "sticker",
                        src: e.content,
                        name: e.name,
                    };
                case "text_image":
                    return {
                        ...p,
                        kind: "photo",
                        content: e.content,
                        imgRef: e.imgRef || "",
                    };
                case "location_card":
                    return {
                        ...p,
                        kind: "location",
                        location: e.location,
                        note: e.note || "",
                    };
                case "gift_card":
                    return {
                        ...p,
                        kind: "gift",
                        content: e.content,
                        brand: e.brand || "",
                        price: e.price || 0,
                        note: `送给${e.to === "me" ? "你" : w(e.to)}${e.note ? ` · ${e.note}` : ""}`,
                    };
                case "narration":
                    return { ...p, kind: "narration", content: e.content };
                case "music_card":
                    return {
                        ...p,
                        kind: "music",
                        content: "",
                        song: e.song,
                        note: e.note,
                        musicKind: e.kind,
                    };
                case "red_packet_card":
                    return {
                        ...p,
                        kind: "redpacket",
                        content: e.content,
                        mode: e.mode,
                        toName: e.to ? (e.to === "me" ? "你" : w(e.to)) : "",
                        packetStatus: et({
                            count: e.count,
                            createdAt: r,
                            grabs: e.grabs || [],
                            me: "me",
                            to: e.to,
                        }).status,
                    };
                case "transfer_card":
                    return {
                        ...p,
                        kind: "transfer",
                        amount: e.amount,
                        note: `转给${e.to === "me" ? "你" : w(e.to)}${e.note ? ` · ${e.note}` : ""}`,
                        status: e.status || "pending",
                    };
                case "transfer_response":
                    return {
                        ...p,
                        kind: "transfer_response",
                        action: e.action,
                        amount: e.amount,
                        content: e.content,
                    };
                case "collect_card":
                    return {
                        ...p,
                        kind: "collect",
                        each: e.each,
                        note: e.note || "",
                        members: e.members || [],
                        paid: e.paid || {},
                        closed: !!e.closed,
                    };
                case "chat_record_card":
                    return {
                        ...p,
                        kind: "record",
                        title: e.title,
                        items: e.items,
                        people: e.people,
                    };
                default: {
                    const P = (e.at || [])
                            .map((F) => `@${F === "all" ? "所有人" : w(F)} `)
                            .filter(
                                (F) =>
                                    !String(e.content || "").includes(F.trim()),
                            )
                            .join(""),
                        I =
                            e.quoted ||
                            (e.replyTo
                                ? (() => {
                                      const F = [...m.messages.slice(0, a)]
                                          .reverse()
                                          .find(
                                              (je) =>
                                                  (e.replyTo === "me"
                                                      ? je.role === "user"
                                                      : je.charId ===
                                                        e.replyTo) &&
                                                  je.role !== "system" &&
                                                  je.type !== "claim",
                                          );
                                      return F
                                          ? {
                                                id: F.id,
                                                name:
                                                    F.role === "user"
                                                        ? m.myAlias || H
                                                        : w(F.charId),
                                                content: $e(F, w).slice(0, 80),
                                            }
                                          : null;
                                  })()
                                : null),
                        M =
                            I != null && I.id
                                ? m.messages.find((F) => F.id === I.id)
                                : null,
                        ae =
                            !M || !M.type || M.type === "text"
                                ? null
                                : M.type === "sticker"
                                  ? {
                                        type: "sticker",
                                        text: "[动画表情]",
                                        img: M.content || "",
                                    }
                                  : M.type === "text_image"
                                    ? {
                                          type: "text_image",
                                          text: "[照片]",
                                          img: M.imgRef || "",
                                      }
                                    : {
                                          type: "card",
                                          text:
                                              String(ts(M) || "").trim() ||
                                              "[消息]",
                                      };
                    return {
                        ...p,
                        kind: "text",
                        raw: e.content,
                        content: `${P}${e.content}`,
                        ...(e.tr ? { tr: e.tr } : null),
                        ...(I
                            ? {
                                  quote: {
                                      id: I.id || "",
                                      name: I.name,
                                      text: ae
                                          ? ae.text
                                          : M
                                            ? String(M.content || "").slice(
                                                  0,
                                                  80,
                                              )
                                            : I.content,
                                      ...(ae
                                          ? { type: ae.type, img: ae.img || "" }
                                          : {}),
                                  },
                              }
                            : {}),
                    };
                }
            }
        }),
        A = (e) => {
            const a = new Set(e || []);
            l((o) => ({ messages: o.messages.filter((r) => !a.has(r.id)) }));
        },
        me = (e) =>
            l((a) => ({
                messages: a.messages.map((o) => {
                    if (o.id !== e || o.role === "system") return o;
                    const r = o.role === "user" ? "me" : o.charId;
                    return {
                        id: o.id,
                        role: "system",
                        type: "withdrawn",
                        by: r,
                        content: `${r === "me" ? a.myAlias || H : w(r)} 撤回了一条消息`,
                        createdAt: o.createdAt,
                    };
                }),
            })),
        Et = (e, a) =>
            l((o) => ({
                messages: o.messages.map((r) =>
                    r.id === e ? { ...r, content: a, edited: !0 } : r,
                ),
            })),
        Ot = (e) => {
            if (de.current) return;
            const a = fe().messages,
                o = a.findIndex((d) => d.id === e.id);
            if (o < 0) return;
            let r = o + 1;
            if (a[o].role !== "user") {
                let d = o - 1;
                for (; d >= 0 && a[d].role !== "user";) d -= 1;
                r = d >= 0 ? d + 1 : o;
            }
            const v = new Set(a.slice(0, r).map((d) => d.id));
            (l((d) => ({ messages: d.messages.filter((R) => v.has(R.id)) })),
                setTimeout(() => Z([]), 60));
        },
        _ = ge ? m.messages.find((e) => e.id === ge) : null,
        Je = (e) => {
            var a, o;
            return e === "me"
                ? {
                      name: m.myAlias || H,
                      avatar: (a = u.me) == null ? void 0 : a.avatar,
                      local: !0,
                  }
                : {
                      name: w(e),
                      avatar:
                          (o = y.find((r) => r.id === e)) == null
                              ? void 0
                              : o.avatar,
                      local: !0,
                  };
        },
        Rt = _ ? (_.grabs || []).map((e) => ({ ...e, ...Je(e.who) })) : [],
        Xe = se.map((e) => ({
            key: e.id,
            name: z(m, e),
            avatar: ce(e),
            local: !0,
        }));
    return t.jsxs(t.Fragment, {
        children: [
            t.jsx(Ms, {
                wallpaper: m.wallpaper || "",
                title: `${Y}(${se.length + 1})`,
                subtitle: m.muted ? "免打扰" : "",
                faces: se
                    .slice(0, 4)
                    .map((e) => ({ name: z(m, e), avatar: ce(e), local: !0 })),
                groupAvatar: m.avatar || "",
                groupAvatarLocal: !0,
                onBack: $,
                onMore: () => B(!0),
                items: g,
                typing: he
                    ? [
                          {
                              key: he,
                              name: w(he),
                              avatar:
                                  (ct = y.find((e) => e.id === he)) == null
                                      ? void 0
                                      : ct.avatar,
                          },
                      ]
                    : q
                      ? [{ key: "__group", name: "群里有人在输入" }]
                      : [],
                note: le,
                placeholder: "",
                active: !ee,
                notice: m.notice || "",
                top: t.jsx(t.Fragment, {
                    children:
                        !m.messages.length &&
                        t.jsxs("div", {
                            className: "gc-empty",
                            children: [
                                "这个群还没有人说话。",
                                t.jsx("br", {}),
                                "你先开个头，看看谁会接。",
                            ],
                        }),
                }),
                plusItems: [
                    {
                        label: "红包转账",
                        icon: t.jsx(hs, { size: 26, weight: "regular" }),
                        onClick: () => O("money"),
                    },
                    {
                        label: "照片",
                        icon: t.jsx(fs, { size: 26, weight: "regular" }),
                        onClick: () => {
                            var e;
                            return (e = ye.current) == null
                                ? void 0
                                : e.click();
                        },
                    },
                    {
                        label: "文字图",
                        icon: t.jsx(xs, { size: 26, weight: "regular" }),
                        onClick: () => S("photo"),
                    },
                    {
                        label: "定位",
                        icon: t.jsx(js, { size: 26, weight: "regular" }),
                        onClick: () => S("loc"),
                    },
                    {
                        label: "礼物",
                        icon: t.jsx(vs, { size: 26, weight: "regular" }),
                        onClick: () => S("gift"),
                    },
                    {
                        label: "插入旁白",
                        icon: t.jsx(bs, { size: 26, weight: "regular" }),
                        onClick: () => S("narr"),
                    },
                    {
                        label: "继续",
                        icon: t.jsx(ys, { size: 26, weight: "regular" }),
                        onClick: () => Z([], { mode: "follow" }),
                    },
                    {
                        label: "群设置",
                        icon: t.jsx(ks, { size: 26, weight: "regular" }),
                        onClick: () => B(!0),
                    },
                ],
                onSend: We,
                onDelete: A,
                onWithdraw: me,
                onEdit: Et,
                onRegen: Ot,
                onVoice: He,
                onSticker: Te,
                onCardTap: Ee,
                members: se.map((e) => ({
                    key: e.id,
                    name: z(m, e),
                    avatar: ce(e),
                    local: !0,
                    ref: e.id,
                    tag: Ge(m, e.id) !== "member" ? Mt[Ge(m, e.id)] : "",
                })),
                canAtAll: m.ownerId === "me" || m.adminIds.includes("me"),
                readOnly: m.left
                    ? "你已退出该群聊，无法发送消息"
                    : m.mutedIds.includes("me")
                      ? "你已被禁言"
                      : ss(m, "me")
                        ? null
                        : "全员禁言中，只有群主和管理员可以发言",
            }),
            t.jsx(as, {
                open: N === "money",
                group: !0,
                onClose: () => O((e) => (e === "money" ? null : e)),
                onPick: (e) => O(e),
            }),
            t.jsx(Ts, {
                open: N === "packet",
                onClose: () => O(null),
                onSend: xe,
                people: se.length + 1,
                balance: we(u, "me"),
                targets: Xe,
            }),
            N === "collect" &&
                t.jsx(ns, {
                    group: { targets: Xe },
                    onClose: () => O(null),
                    onSend: Ve,
                }),
            (() => {
                const e = be ? m.messages.find((a) => a.id === be) : null;
                return e
                    ? t.jsx(os, {
                          m: e,
                          faceOf: Je,
                          onEnd: e.role === "user" ? () => Be(e.id) : null,
                          onClose: () => Ae(null),
                      })
                    : null;
            })(),
            t.jsx(Ls, {
                open: N === "transfer",
                onClose: () => O(null),
                onSend: Le,
                targets: Xe,
                balance: we(u, "me"),
            }),
            t.jsx(Es, {
                open: !!_,
                onClose: () => Se(null),
                sender: _ ? Je(_.role === "user" ? "me" : _.charId) : null,
                note: _ == null ? void 0 : _.content,
                total: _ == null ? void 0 : _.total,
                count: _ == null ? void 0 : _.count,
                mode: _ == null ? void 0 : _.mode,
                toName:
                    _ != null && _.to ? (_.to === "me" ? "你" : w(_.to)) : "",
                state: _
                    ? et({
                          count: _.count,
                          createdAt: _.createdAt,
                          grabs: _.grabs || [],
                          me: "me",
                          to: _.to,
                      })
                    : null,
                grabs: Rt,
                mineIsSender: (_ == null ? void 0 : _.role) === "user",
                onGrab: async () => {
                    if (Ie(_.id, "me") == null)
                        throw new Error("手慢了，红包派完了");
                },
            }),
            t.jsx(_t, {
                open: !!te,
                onClose: () => pe(null),
                title: te ? `${w(te.charId)} 转给你 ¥${vt(te.amount)}` : "",
                message: (te == null ? void 0 : te.note) || "",
                actions: te
                    ? [
                          {
                              label: "收款",
                              onClick: () => {
                                  const e = te;
                                  (pe(null), ke(e, "accept"));
                              },
                          },
                          {
                              label: "退还",
                              destructive: !0,
                              onClick: () => {
                                  const e = te;
                                  (pe(null), ke(e, "reject"));
                              },
                          },
                      ]
                    : [],
            }),
            t.jsx("input", {
                ref: ye,
                type: "file",
                accept: "image/*",
                multiple: !0,
                hidden: !0,
                onChange: Q,
            }),
            t.jsx(Ps, {
                kind: K,
                onClose: () => S(null),
                members: se.map((e) => ({
                    id: e.id,
                    name: z(m, e),
                    avatar: ce(e),
                })),
                onSend: (e, { reply: a = !0 } = {}) => {
                    S(null);
                    const o = {
                        id: W("gm_"),
                        role: "user",
                        createdAt: Date.now(),
                        ...e,
                    };
                    (E(o), a && Z([o]));
                },
            }),
            ee &&
                t.jsx(qs, {
                    groupId: i,
                    onClose: () => B(!1),
                    onLeft: () => {
                        (B(!1), $ == null || $());
                    },
                }),
        ],
    });
}
export { sa as default };
