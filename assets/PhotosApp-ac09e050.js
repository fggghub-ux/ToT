import { r as x, j as s } from "./vendor-react-95fb27ea.js";
import {
    I as y,
    G as he,
    u as X,
    a as ce,
    c as J,
    g as q,
    b as se,
    d as Y,
    e as ae,
    A as W,
    T as Z,
    f as ee,
    h as pe,
    i as be,
    j as ie,
    k as fe,
    l as je,
    P as xe,
    m as ke,
    C as re,
    n as ve,
    o as Ce,
    q as Ne,
    p as Ae,
    s as ge,
} from "./app-8da4ef6d.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-icons-9b064e5e.js";
import "./vendor-leaflet-2a0c090c.js";
function B({ name: w, count: p, cover: m, onClick: i }) {
    return s.jsxs("button", {
        className: "btn-plain pa-card",
        onClick: i,
        children: [
            s.jsx(re, { src: m }),
            s.jsx("b", { children: w }),
            s.jsx("small", { children: p }),
        ],
    });
}
function Le({ onClose: w }) {
    const [p, m] = x.useState("albums"),
        [i, G] = x.useState(null),
        [S, t] = x.useState(!1),
        [C, b] = x.useState(null),
        f = (h) => {
            (h != null && h.charId && b(h.charId), G(h));
        };
    return s.jsxs("div", {
        className: "pa",
        children: [
            p === "stickers"
                ? s.jsxs("div", {
                      className: "pa-page",
                      children: [
                          s.jsxs("header", {
                              className: "pa-head",
                              children: [
                                  s.jsx("button", {
                                      className: "btn-plain pa-round",
                                      onClick: w,
                                      "aria-label": "返回",
                                      children: y.back,
                                  }),
                                  s.jsx("h1", { children: "表情包" }),
                                  s.jsx("span", {}),
                              ],
                          }),
                          s.jsx(he, { embedded: !0 }),
                      ],
                  })
                : S
                  ? s.jsx(Se, {
                        onClose: () => t(!1),
                        onOpen: (h) => {
                            (t(!1), f(h));
                        },
                    })
                  : i
                    ? s.jsx(ye, { view: i, onBack: () => f(null) })
                    : s.jsx($e, { onClose: w, onOpen: f, charPick: [C, b] }),
            s.jsxs("nav", {
                className: "pa-tabbar",
                children: [
                    s.jsxs("div", {
                        className: "pa-tabs",
                        children: [
                            s.jsxs("button", {
                                className: `btn-plain ${p === "stickers" ? "on" : ""}`,
                                onClick: () => {
                                    (m("stickers"), t(!1));
                                },
                                children: [
                                    y.face,
                                    s.jsx("span", { children: "表情包" }),
                                ],
                            }),
                            s.jsxs("button", {
                                className: `btn-plain ${p === "albums" ? "on" : ""}`,
                                onClick: () => {
                                    (p === "albums" && f(null),
                                        m("albums"),
                                        t(!1));
                                },
                                children: [
                                    y.stack,
                                    s.jsx("span", { children: "相册" }),
                                ],
                            }),
                        ],
                    }),
                    s.jsx("button", {
                        className: "btn-plain pa-round pa-search",
                        onClick: () => {
                            (m("albums"), t(!0));
                        },
                        "aria-label": "搜索",
                        children: y.search,
                    }),
                ],
            }),
        ],
    });
}
function we([w, p]) {
    var S;
    const { state: m } = X(),
        i = m.characters || [];
    return [
        i.some((t) => t.id === w)
            ? w
            : ((S = i[0]) == null ? void 0 : S.id) || null,
        p,
        i,
    ];
}
function $e({ onClose: w, onOpen: p, charPick: m }) {
    var z, M, u, r, k;
    const { state: i, galleryEdit: G } = X(),
        S = ce(),
        [t, C, b] = we(m),
        [f, h] = x.useState(!1),
        [N, R] = x.useState(!1),
        F = b.find((d) => d.id === t),
        D = F ? J(F) : "TA",
        H = t ? q(i, t) : [],
        U = t ? se(i, t) : [],
        $ =
            (t &&
                ((M = (z = i.gallery) == null ? void 0 : z.charAvatars) == null
                    ? void 0
                    : M[t])) ||
            [],
        L = t ? Y(i, t) : [],
        K = ae(i),
        V = (d, j) => {
            if (d.cover) {
                const v = j(d.cover);
                if (v) return v.src;
            }
            for (const v of d.items || []) {
                const T = j(v);
                if (T) return T.src;
            }
            return null;
        },
        O = new Set($.filter((d) => d.kind === "pair").map((d) => d.pairId))
            .size;
    return s.jsxs("div", {
        className: "pa-page",
        children: [
            s.jsxs("header", {
                className: "pa-head",
                children: [
                    s.jsx("button", {
                        className: "btn-plain pa-round",
                        onClick: w,
                        "aria-label": "返回",
                        children: y.back,
                    }),
                    s.jsx("h1", { children: "相册" }),
                    s.jsx("button", {
                        className: "btn-plain pa-round",
                        onClick: () => R(!0),
                        "aria-label": "新建相册",
                        children: y.plus,
                    }),
                ],
            }),
            b.length === 0
                ? s.jsx("div", {
                      className: "pa-empty",
                      children: "还没有联系人",
                  })
                : s.jsxs(s.Fragment, {
                      children: [
                          s.jsxs("div", {
                              className: "pa-sec",
                              children: [
                                  s.jsx("b", { children: "内置相册" }),
                                  s.jsxs("button", {
                                      className: "btn-plain pa-pill",
                                      onClick: () => h(!0),
                                      children: [
                                          D,
                                          s.jsx("i", { children: y.down }),
                                      ],
                                  }),
                              ],
                          }),
                          s.jsxs("div", {
                              className: "pa-row",
                              children: [
                                  s.jsx(B, {
                                      name: "生图",
                                      count: H.length,
                                      cover:
                                          (u = H[0]) == null ? void 0 : u.src,
                                      onClick: () =>
                                          p({ kind: "gen", charId: t }),
                                  }),
                                  s.jsx(B, {
                                      name: "头像库",
                                      count: `${$.filter((d) => d.kind !== "pair").length}${O ? ` · ${O} 对` : ""}`,
                                      cover:
                                          (r = $[0]) == null
                                              ? void 0
                                              : r.dataUrl,
                                      onClick: () =>
                                          p({ kind: "avatars", charId: t }),
                                  }),
                                  s.jsx(B, {
                                      name: "最近存入",
                                      count: U.length,
                                      cover:
                                          (k = U[0]) == null ? void 0 : k.src,
                                      onClick: () =>
                                          p({ kind: "saved", charId: t }),
                                  }),
                              ],
                          }),
                          s.jsx("div", {
                              className: "pa-sec",
                              children: s.jsxs("b", {
                                  children: [D, "建的相册"],
                              }),
                          }),
                          L.length
                              ? s.jsx("div", {
                                    className: "pa-row wrap",
                                    children: L.map((d) =>
                                        s.jsx(
                                            B,
                                            {
                                                name: d.name,
                                                count: (d.items || []).length,
                                                cover: V(d, (j) => ie(i, t, j)),
                                                onClick: () =>
                                                    p({
                                                        kind: "char",
                                                        charId: t,
                                                        albumId: d.id,
                                                    }),
                                            },
                                            d.id,
                                        ),
                                    ),
                                })
                              : s.jsxs("p", {
                                    className: "pa-note",
                                    children: [
                                        D,
                                        " 还没建过相册。他会自己决定建不建、往里放什么。",
                                    ],
                                }),
                      ],
                  }),
            s.jsxs("div", {
                className: "pa-sec",
                children: [
                    s.jsx("b", { children: "我的相册" }),
                    s.jsx("button", {
                        className: "btn-plain pa-pill",
                        onClick: () => R(!0),
                        children: "新建",
                    }),
                ],
            }),
            K.length
                ? s.jsx("div", {
                      className: "pa-row wrap",
                      children: K.map((d) =>
                          s.jsx(
                              B,
                              {
                                  name: d.name,
                                  count: (d.items || []).length,
                                  cover: V(
                                      d,
                                      (j) =>
                                          (d.items || []).find(
                                              (v) => v.id === (j.id || j),
                                          ) || null,
                                  ),
                                  onClick: () =>
                                      p({ kind: "user", albumId: d.id }),
                              },
                              d.id,
                          ),
                      ),
                  })
                : s.jsx("p", {
                      className: "pa-note",
                      children:
                          "你自己的相册。他只能看，动不了；每张写一句描述，他看到的就是这一句。",
                  }),
            s.jsx("div", { className: "pa-bottom-space" }),
            s.jsx(W, {
                open: f,
                onClose: () => h(!1),
                title: "看谁的相册",
                actions: b.map((d) => ({
                    label: `${d.id === t ? "✓ " : ""}${J(d)}`,
                    onClick: () => C(d.id),
                })),
            }),
            s.jsx(Z, {
                open: N,
                title: "新建我的相册",
                placeholder: "相册名",
                onClose: () => R(!1),
                onSave: (d) => {
                    (G((j) => ({
                        ...j,
                        userAlbums: [
                            ...(j.userAlbums || []),
                            {
                                id: ee("ua_"),
                                name: d.slice(0, 20),
                                items: [],
                                createdAt: Date.now(),
                            },
                        ],
                    })),
                        S("已新建"));
                },
            }),
        ],
    });
}
function ye({ view: w, onBack: p }) {
    const {
            state: m,
            galleryEdit: i,
            galleryRemoveCharPhoto: G,
            patch: S,
        } = X(),
        t = ce(),
        [C, b] = x.useState(!1),
        [f, h] = x.useState([]),
        [N, R] = x.useState(null),
        [F, D] = x.useState(!1),
        [H, U] = x.useState(!1),
        [$, L] = x.useState(null),
        [K, V] = x.useState(!1),
        [O, z] = x.useState(null),
        M = x.useRef(null),
        { kind: u, charId: r, albumId: k } = w,
        d = (m.characters || []).find((e) => e.id === r),
        j = d ? J(d) : "TA";
    let v = "",
        T = "",
        E = [],
        A = null;
    if (
        (u === "gen"
            ? ((v = "生图"),
              (T = `${j} 用生图画的每一张都会自动进这里，他也可以另外放进别的相册。画错了、描述不对，你可以直接改。`),
              (E = q(m, r).map((e) => ({
                  key: `gen:${e.id}`,
                  src: e.src,
                  desc: e.desc,
                  at: e.at,
                  pool: "gen",
                  id: e.id,
                  meta: pe[be(e.key)] || "生图",
                  raw: e,
              }))))
            : u === "saved"
              ? ((v = "最近存入"),
                (T = `${j} 从聊天里存下的你的照片。存不存由他决定，存进来的他之后可以自己发。`),
                (E = se(m, r).map((e) => ({
                    key: `photo:${e.id}`,
                    src: e.src,
                    desc: e.label,
                    at: e.savedAt || e.at,
                    pool: "photo",
                    id: e.id,
                    meta: e.thought ? `他存的时候想：${e.thought}` : "",
                    raw: e,
                }))))
              : u === "char"
                ? ((A = Y(m, r).find((e) => e.id === k)),
                  (v = (A == null ? void 0 : A.name) || "相册"),
                  (T = `${j} 自己建的相册。你也可以改：改描述、移出、重命名、删掉。`),
                  (E = ((A == null ? void 0 : A.items) || [])
                      .map((e) => {
                          const a = ie(m, r, e);
                          return a
                              ? {
                                    key: `${a.pool}:${a.id}`,
                                    ...a,
                                    meta:
                                        a.pool === "gen"
                                            ? "生图"
                                            : "存下的照片",
                                }
                              : null;
                      })
                      .filter(Boolean)))
                : u === "user" &&
                  ((A = ae(m).find((e) => e.id === k)),
                  (v = (A == null ? void 0 : A.name) || "相册"),
                  (T =
                      "你自己的相册。他只能看；每张写一句描述，他看到的就是这一句。"),
                  (E = ((A == null ? void 0 : A.items) || []).map((e) => ({
                      key: `user:${e.id}`,
                      src: e.src,
                      desc: e.desc,
                      at: e.at,
                      pool: "user",
                      id: e.id,
                  })))),
        !A && (u === "char" || u === "user"))
    )
        return s.jsxs("div", {
            className: "pa-page",
            children: [
                s.jsxs("header", {
                    className: "pa-nav",
                    children: [
                        s.jsx("button", {
                            className: "btn-plain pa-round",
                            onClick: p,
                            children: y.back,
                        }),
                        s.jsx("b", { children: "相册" }),
                        s.jsx("span", {}),
                    ],
                }),
                s.jsx("div", {
                    className: "pa-empty",
                    children: "这个相册已经删掉了",
                }),
            ],
        });
    if (u === "avatars") return s.jsx(fe, { charId: r, onBack: p });
    const oe = (e, a) => {
            const n = a.slice(0, 300);
            e.pool === "gen"
                ? i((l) => {
                      var c;
                      return {
                          ...l,
                          charGen: {
                              ...(l.charGen || {}),
                              [r]: (
                                  ((c = l.charGen) == null ? void 0 : c[r]) ||
                                  []
                              ).map((o) =>
                                  o.id === e.id ? { ...o, desc: n } : o,
                              ),
                          },
                      };
                  })
                : e.pool === "photo"
                  ? i((l) => {
                        var c;
                        return {
                            ...l,
                            charPhotos: {
                                ...(l.charPhotos || {}),
                                [r]: (
                                    ((c = l.charPhotos) == null
                                        ? void 0
                                        : c[r]) || []
                                ).map((o) =>
                                    o.id === e.id
                                        ? { ...o, label: n.slice(0, 60) }
                                        : o,
                                ),
                            },
                        };
                    })
                  : e.pool === "user" &&
                    i((l) => ({
                        ...l,
                        userAlbums: (l.userAlbums || []).map((c) =>
                            c.id !== k
                                ? c
                                : {
                                      ...c,
                                      items: c.items.map((o) =>
                                          o.id === e.id ? { ...o, desc: n } : o,
                                      ),
                                  },
                        ),
                    }));
        },
        de = (e) => {
            if (e.length) {
                if (u === "char") {
                    (i((a) => {
                        var n;
                        return {
                            ...a,
                            charAlbums: {
                                ...(a.charAlbums || {}),
                                [r]: (
                                    ((n = a.charAlbums) == null
                                        ? void 0
                                        : n[r]) || []
                                ).map((l) =>
                                    l.id !== k
                                        ? l
                                        : {
                                              ...l,
                                              items: l.items.filter(
                                                  (c) =>
                                                      !e.some(
                                                          (o) =>
                                                              o.pool ===
                                                                  c.pool &&
                                                              o.id === c.id,
                                                      ),
                                              ),
                                          },
                                ),
                            },
                        };
                    }),
                        t(`已从「${v}」移出 ${e.length} 张（图本身还在）`));
                    return;
                }
                if (window.confirm(`删除这 ${e.length} 张？`)) {
                    if (u === "gen") {
                        const a = new Set(e.map((n) => n.id));
                        i((n) => {
                            var l, c;
                            return {
                                ...n,
                                charGen: {
                                    ...(n.charGen || {}),
                                    [r]: (
                                        ((l = n.charGen) == null
                                            ? void 0
                                            : l[r]) || []
                                    ).filter((o) => !a.has(o.id)),
                                },
                                charAlbums: {
                                    ...(n.charAlbums || {}),
                                    [r]: (
                                        ((c = n.charAlbums) == null
                                            ? void 0
                                            : c[r]) || []
                                    ).map((o) => ({
                                        ...o,
                                        items: (o.items || []).filter(
                                            (g) =>
                                                !(
                                                    g.pool === "gen" &&
                                                    a.has(g.id)
                                                ),
                                        ),
                                    })),
                                },
                            };
                        });
                    } else if (u === "saved") e.forEach((a) => G(r, a.id));
                    else if (u === "user") {
                        const a = new Set(e.map((n) => n.id));
                        i((n) => ({
                            ...n,
                            userAlbums: (n.userAlbums || []).map((l) =>
                                l.id !== k
                                    ? l
                                    : {
                                          ...l,
                                          items: l.items.filter(
                                              (c) => !a.has(c.id),
                                          ),
                                      },
                            ),
                        }));
                    }
                    t(`已删除 ${e.length} 张`);
                }
            }
        },
        ne = (e, a, n = "") => {
            (i((l) => {
                var g;
                let c = [
                        ...(((g = l.charAlbums) == null ? void 0 : g[r]) || []),
                    ],
                    o = e;
                return (
                    o ||
                        ((o = ee("al_")),
                        c.push({
                            id: o,
                            name: n.slice(0, 20),
                            items: [],
                            by: "user",
                            createdAt: Date.now(),
                        })),
                    (c = c.map((I) => {
                        if (I.id !== o) return I;
                        const _ = new Set(
                            (I.items || []).map((P) => `${P.pool}:${P.id}`),
                        );
                        return {
                            ...I,
                            items: [
                                ...a
                                    .filter(
                                        (P) =>
                                            !_.has(`${P.pool}:${P.id}`) &&
                                            (_.add(`${P.pool}:${P.id}`), !0),
                                    )
                                    .map((P) => ({ pool: P.pool, id: P.id })),
                                ...(I.items || []),
                            ],
                        };
                    })),
                    { ...l, charAlbums: { ...(l.charAlbums || {}), [r]: c } }
                );
            }),
                t("已放进相册"));
        },
        le = (e) => {
            if (!ve(Ce(m))) {
                t("先在 API 设置里配好生图", "error");
                return;
            }
            const a = e.raw || q(m, r).find((c) => c.id === e.id);
            if (!a) return;
            const n = a.key || `gen:${a.id}`;
            a.key ||
                i((c) => {
                    var o;
                    return {
                        ...c,
                        charGen: {
                            ...(c.charGen || {}),
                            [r]: (
                                ((o = c.charGen) == null ? void 0 : o[r]) || []
                            ).map((g) =>
                                g.id === a.id ? { ...g, key: n } : g,
                            ),
                        },
                    };
                });
            const l = Ne({
                key: n,
                desc: a.desc,
                charId: r,
                context: { at: Date.now() },
                getState: () => m,
                apply: (c) => {
                    if (!n.startsWith("chat:")) return;
                    const o = n.slice(5);
                    S((g) => ({
                        characters: g.characters.map((I) =>
                            I.id !== r
                                ? I
                                : {
                                      ...I,
                                      messages: (I.messages || []).map((_) =>
                                          _.id === o ? { ..._, imgRef: c } : _,
                                      ),
                                  },
                        ),
                    }));
                },
            });
            t(l ? "在后台重新生成，好了会替换这一张" : "这一张已经在生成了");
        },
        ue = (e) => {
            const a = { pool: e.pool, id: e.id };
            (u === "char" &&
                i((n) => {
                    var l;
                    return {
                        ...n,
                        charAlbums: {
                            ...(n.charAlbums || {}),
                            [r]: (
                                ((l = n.charAlbums) == null ? void 0 : l[r]) ||
                                []
                            ).map((c) => (c.id === k ? { ...c, cover: a } : c)),
                        },
                    };
                }),
                u === "user" &&
                    i((n) => ({
                        ...n,
                        userAlbums: (n.userAlbums || []).map((l) =>
                            l.id === k ? { ...l, cover: { id: e.id } } : l,
                        ),
                    })),
                t("已设为封面"));
        },
        me = async (e) => {
            const a = [],
                n = Date.now();
            let l = 0;
            for (const [c, o] of e.entries()) {
                const g = await Ae(o, { note: "我的相册" }).catch(() => null);
                g
                    ? a.push({ id: ee("up_"), src: g, desc: "", at: n - c })
                    : l++;
            }
            (l && t(`${l} 张没能读取，已跳过`, "error"),
                a.length &&
                    (i((c) => ({
                        ...c,
                        userAlbums: (c.userAlbums || []).map((o) =>
                            o.id !== k
                                ? o
                                : { ...o, items: [...a, ...(o.items || [])] },
                        ),
                    })),
                    a[0] &&
                        L({
                            item: { ...a[0], pool: "user" },
                            value: "",
                            chain: a.slice(1),
                        })));
        },
        Q = E.filter((e) => f.includes(e.key)),
        te = (e, a = null) =>
            [
                a && {
                    label: "改描述",
                    sub:
                        u === "user"
                            ? "他看到的就是这一句"
                            : "他以为这张是什么",
                    onClick: () => L({ item: a, value: a.desc || "" }),
                },
                a &&
                    a.src && {
                        label: "保存图片",
                        onClick: () => {
                            ge(
                                a.src,
                                a.desc ? String(a.desc).slice(0, 16) : "litot",
                            ).catch((n) => t(n.message || "保存失败", "error"));
                        },
                    },
                a &&
                    a.pool === "gen" && {
                        label: "重新生成",
                        sub: "按描述再画一次",
                        onClick: () => le(a),
                    },
                u !== "user" && {
                    label: `放进${j}的相册`,
                    sub: "也可以新建一个",
                    onClick: () => z(e),
                },
                a &&
                    (u === "char" || u === "user") && {
                        label: "设为封面",
                        onClick: () => ue(a),
                    },
                {
                    label: u === "char" ? "从这个相册移出" : "删除",
                    destructive: !0,
                    onClick: () => {
                        (de(e), R(null), h([]), b(!1));
                    },
                },
            ].filter(Boolean);
    return s.jsxs("div", {
        className: "pa-page",
        children: [
            s.jsxs("header", {
                className: "pa-nav",
                children: [
                    s.jsx("button", {
                        className: "btn-plain pa-round",
                        onClick: p,
                        children: y.back,
                    }),
                    s.jsx("b", { children: v }),
                    E.length
                        ? s.jsx("button", {
                              className: "btn-plain pa-text",
                              onClick: () => {
                                  (b(!C), h([]));
                              },
                              children: C ? "完成" : "选择",
                          })
                        : u === "user"
                          ? s.jsx("button", {
                                className: "btn-plain pa-round",
                                onClick: () => {
                                    var e;
                                    return (e = M.current) == null
                                        ? void 0
                                        : e.click();
                                },
                                children: y.plus,
                            })
                          : s.jsx("span", {}),
                ],
            }),
            s.jsx("p", { className: "pa-sub", children: T }),
            (u === "char" || u === "user") &&
                s.jsxs("div", {
                    className: "pa-tools",
                    children: [
                        u === "user" &&
                            s.jsx("button", {
                                className: "btn-plain pa-pill",
                                onClick: () => {
                                    var e;
                                    return (e = M.current) == null
                                        ? void 0
                                        : e.click();
                                },
                                children: "添加照片",
                            }),
                        s.jsx("button", {
                            className: "btn-plain pa-pill",
                            onClick: () => U(!0),
                            children: "相册设置",
                        }),
                    ],
                }),
            E.length
                ? s.jsx("div", {
                      className: "pa-grid",
                      children: E.map((e) => {
                          const a = f.includes(e.key);
                          return s.jsxs(
                              "button",
                              {
                                  className: `btn-plain pa-cell ${C && !a ? "dim" : ""}`,
                                  onClick: () =>
                                      C
                                          ? h((n) =>
                                                a
                                                    ? n.filter(
                                                          (l) => l !== e.key,
                                                      )
                                                    : [...n, e.key],
                                            )
                                          : R(e),
                                  children: [
                                      s.jsx(je, {
                                          src: e.src,
                                          alt: "",
                                          loading: "lazy",
                                      }),
                                      !e.desc &&
                                          s.jsx("em", {
                                              className: "pa-warn",
                                              children: "没描述",
                                          }),
                                      C &&
                                          s.jsx("i", {
                                              className: `pa-check ${a ? "on" : ""}`,
                                          }),
                                  ],
                              },
                              e.key,
                          );
                      }),
                  })
                : s.jsx("div", {
                      className: "pa-empty",
                      children:
                          u === "user"
                              ? "还是空的，点右上角加照片"
                              : "这里还什么都没有",
                  }),
            C &&
                f.length > 0 &&
                s.jsxs("div", {
                    className: "pa-selbar",
                    children: [
                        s.jsxs("span", {
                            children: ["已选 ", f.length, " 张"],
                        }),
                        s.jsx("button", {
                            className: "btn-plain pa-pill dark",
                            onClick: () => D(!0),
                            children: "操作",
                        }),
                    ],
                }),
            s.jsx("div", { className: "pa-bottom-space" }),
            s.jsx("input", {
                ref: M,
                type: "file",
                accept: "image/*",
                multiple: !0,
                hidden: !0,
                onChange: (e) => {
                    const a = [...(e.target.files || [])];
                    ((e.target.value = ""), a.length && me(a));
                },
            }),
            s.jsx(W, {
                open: F,
                onClose: () => D(!1),
                message: `已选 ${Q.length} 张`,
                actions: te(Q, Q.length === 1 ? Q[0] : null),
            }),
            s.jsx(xe, {
                item: N ? E.find((e) => e.key === N.key) || N : null,
                onClose: () => R(null),
                who: j,
                actions: N ? te([N], N) : [],
                extra:
                    N &&
                    N.pool === "gen" &&
                    (N.raw || q(m, r).find((e) => e.id === N.id))
                        ? (() => {
                              const e =
                                  N.raw || q(m, r).find((a) => a.id === N.id);
                              return s.jsx(ke, {
                                  dark: !0,
                                  genKey: e.key || `gen:${e.id}`,
                                  fallback: e.brief || "",
                                  onRegen: () => le(N),
                              });
                          })()
                        : null,
            }),
            s.jsx(Z, {
                open: !!$,
                title: $ != null && $.chain ? "这张是什么" : "改描述",
                multiline: !0,
                value: $ == null ? void 0 : $.value,
                placeholder:
                    u === "user"
                        ? "写一句这张是什么，他看到的就是这一句"
                        : "这张是什么",
                onClose: () => L(null),
                onSave: (e) => {
                    (oe($.item, e), R(null));
                    const a = $.chain || [];
                    a.length
                        ? setTimeout(
                              () =>
                                  L({
                                      item: { ...a[0], pool: "user" },
                                      value: "",
                                      chain: a.slice(1),
                                  }),
                              250,
                          )
                        : t("已保存");
                },
            }),
            s.jsx(W, {
                open: !!O,
                onClose: () => z(null),
                title: `放进${j}的相册`,
                actions: [
                    ...Y(m, r)
                        .filter((e) => !(u === "char" && e.id === k))
                        .map((e) => ({
                            label: e.name,
                            onClick: () => ne(e.id, O),
                        })),
                    {
                        label: "新建相册…",
                        onClick: () => {
                            const e = O;
                            setTimeout(() => {
                                const a = window.prompt("相册名");
                                a && a.trim() && ne(null, e, a.trim());
                            }, 200);
                        },
                    },
                ],
            }),
            s.jsx(W, {
                open: H,
                onClose: () => U(!1),
                title: v,
                actions: [
                    { label: "重命名", onClick: () => V(!0) },
                    {
                        label: "删除这个相册",
                        sub:
                            u === "char"
                                ? "里面的图还留在生图 / 最近存入里"
                                : "里面的照片一起删掉",
                        destructive: !0,
                        onClick: () => {
                            window.confirm(`删除相册「${v}」？`) &&
                                (i(
                                    u === "char"
                                        ? (e) => {
                                              var a;
                                              return {
                                                  ...e,
                                                  charAlbums: {
                                                      ...(e.charAlbums || {}),
                                                      [r]: (
                                                          ((a = e.charAlbums) ==
                                                          null
                                                              ? void 0
                                                              : a[r]) || []
                                                      ).filter(
                                                          (n) => n.id !== k,
                                                      ),
                                                  },
                                              };
                                          }
                                        : (e) => ({
                                              ...e,
                                              userAlbums: (
                                                  e.userAlbums || []
                                              ).filter((a) => a.id !== k),
                                          }),
                                ),
                                p());
                        },
                    },
                ],
            }),
            s.jsx(Z, {
                open: K,
                title: "重命名",
                value: v,
                placeholder: "相册名",
                onClose: () => V(!1),
                onSave: (e) => {
                    const a = e.slice(0, 20);
                    i(
                        u === "char"
                            ? (n) => {
                                  var l;
                                  return {
                                      ...n,
                                      charAlbums: {
                                          ...(n.charAlbums || {}),
                                          [r]: (
                                              ((l = n.charAlbums) == null
                                                  ? void 0
                                                  : l[r]) || []
                                          ).map((c) =>
                                              c.id === k
                                                  ? { ...c, name: a }
                                                  : c,
                                          ),
                                      },
                                  };
                              }
                            : (n) => ({
                                  ...n,
                                  userAlbums: (n.userAlbums || []).map((l) =>
                                      l.id === k ? { ...l, name: a } : l,
                                  ),
                              }),
                    );
                },
            }),
        ],
    });
}
function Se({ onClose: w, onOpen: p }) {
    const { state: m } = X(),
        [i, G] = x.useState(""),
        S = x.useMemo(() => {
            const t = i.trim().toLowerCase();
            if (!t) return [];
            const C = [];
            for (const b of m.characters || []) {
                const f = J(b);
                (q(m, b.id).forEach((h) => {
                    String(h.desc || "")
                        .toLowerCase()
                        .includes(t) &&
                        C.push({
                            key: `g${h.id}`,
                            src: h.src,
                            desc: h.desc,
                            where: `${f} · 生图`,
                            view: { kind: "gen", charId: b.id },
                        });
                }),
                    se(m, b.id).forEach((h) => {
                        String(h.label || "")
                            .toLowerCase()
                            .includes(t) &&
                            C.push({
                                key: `p${h.id}`,
                                src: h.src,
                                desc: h.label,
                                where: `${f} · 最近存入`,
                                view: { kind: "saved", charId: b.id },
                            });
                    }));
            }
            return (
                ae(m).forEach((b) =>
                    (b.items || []).forEach((f) => {
                        String(f.desc || "")
                            .toLowerCase()
                            .includes(t) &&
                            C.push({
                                key: `u${f.id}`,
                                src: f.src,
                                desc: f.desc,
                                where: `我的相册 · ${b.name}`,
                                view: { kind: "user", albumId: b.id },
                            });
                    }),
                ),
                C.slice(0, 60)
            );
        }, [i, m]);
    return s.jsxs("div", {
        className: "pa-page",
        children: [
            s.jsxs("header", {
                className: "pa-nav",
                children: [
                    s.jsx("button", {
                        className: "btn-plain pa-round",
                        onClick: w,
                        children: y.back,
                    }),
                    s.jsx("b", { children: "搜索" }),
                    s.jsx("span", {}),
                ],
            }),
            s.jsxs("label", {
                className: "pa-searchbox",
                children: [
                    y.search,
                    s.jsx("input", {
                        autoFocus: !0,
                        value: i,
                        onChange: (t) => G(t.target.value),
                        placeholder: "按描述搜照片",
                    }),
                ],
            }),
            i.trim() &&
                !S.length &&
                s.jsxs("div", {
                    className: "pa-empty",
                    children: ["没有描述里带「", i.trim(), "」的照片"],
                }),
            s.jsx("div", {
                className: "pa-hits",
                children: S.map((t) =>
                    s.jsxs(
                        "button",
                        {
                            className: "btn-plain pa-hit",
                            onClick: () => p(t.view),
                            children: [
                                s.jsx(re, { src: t.src }),
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("b", {
                                            children: t.desc || "（没描述）",
                                        }),
                                        s.jsx("small", { children: t.where }),
                                    ],
                                }),
                            ],
                        },
                        t.key,
                    ),
                ),
            }),
            s.jsx("div", { className: "pa-bottom-space" }),
        ],
    });
}
export { Le as default };
