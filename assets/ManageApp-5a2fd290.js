import { r as m, j as e, R as ke, a as Je } from "./vendor-react-95fb27ea.js";
import {
    ce as Ze,
    a as R,
    bg as ne,
    hZ as es,
    h_ as ss,
    h$ as xe,
    i0 as ce,
    A as fe,
    i1 as ts,
    i2 as ns,
    i3 as as,
    i4 as we,
    i5 as ls,
    i6 as cs,
    i7 as Oe,
    i8 as is,
    i9 as Qe,
    ia as rs,
    ib as os,
    cn as X,
    ic as ds,
    id as ms,
    ie as us,
    ig as ee,
    ih as Ie,
    c6 as hs,
    ii as ps,
    ij as xs,
    a3 as le,
    ik as Se,
    il as Ne,
    im as gs,
    io as js,
    ip as me,
    iq as se,
    ir as Fe,
    is as G,
    it as Ce,
    iu as vs,
    iv as bs,
    iw as $e,
    ix as fs,
    iy as Ns,
    iz as ys,
    iA as _s,
    iB as ks,
    iC as be,
    iD as ws,
    iE as Ss,
    iF as Cs,
    iG as $s,
    iH as Ms,
    iI as Es,
    iJ as Ls,
    iK as Ds,
    iL as Ts,
    iM as Pe,
    iN as As,
    iO as Ye,
    iP as Me,
    iQ as Bs,
    iR as Rs,
    iS as qs,
    iT as Os,
    iU as Qs,
    iV as Is,
    iW as Ee,
    iX as Fs,
    iY as Ps,
    iZ as Ys,
    i_ as Hs,
    i$ as Le,
    j0 as He,
    j1 as Us,
    j2 as Ks,
    j3 as Ws,
} from "./app-8da4ef6d.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-icons-9b064e5e.js";
import "./vendor-leaflet-2a0c090c.js";
const De = 20;
function oe(s, { empty: t = "没有日期" } = {}) {
    if (!s) return ["~", t];
    const l = new Date(s);
    if (Number.isNaN(l.getTime())) return ["~", t];
    const r = `${l.getFullYear()}-${String(l.getMonth() + 1).padStart(2, "0")}-${String(l.getDate()).padStart(2, "0")}`,
        n = new Date();
    n.setHours(0, 0, 0, 0);
    const o = Math.round(
            (n - new Date(l.getFullYear(), l.getMonth(), l.getDate())) / 864e5,
        ),
        c =
            o === 0
                ? "今天"
                : o === 1
                  ? "昨天"
                  : l.getFullYear() === n.getFullYear()
                    ? `${l.getMonth() + 1}月${l.getDate()}日`
                    : `${l.getFullYear()}年${l.getMonth() + 1}月${l.getDate()}日`;
    return [r, c];
}
function ve({
    items: s,
    groupOf: t,
    render: l,
    variant: r = "grp",
    keyOf: n = (a) => a.id,
    resetKey: o = "",
    openAll: c = !1,
}) {
    const a = m.useMemo(() => {
            const u = [],
                i = new Map();
            for (const j of s || []) {
                const [x, y] = t(j);
                (i.has(x) ||
                    (i.set(x, u.length), u.push({ k: x, label: y, list: [] })),
                    u[i.get(x)].list.push(j));
            }
            return u;
        }, [s, t]),
        [h, d] = m.useState({}),
        [p, g] = m.useState({});
    return (
        m.useEffect(() => {
            (d({}), g({}));
        }, [o]),
        a.map((u, i) => {
            const j = h[u.k] ?? (c || i === 0),
                x = p[u.k] || De,
                y = u.list.slice(0, x),
                b = u.list.length - y.length;
            return e.jsxs(
                "section",
                {
                    className: `mg-gsec${j ? " on" : ""}`,
                    children: [
                        e.jsxs("button", {
                            type: "button",
                            className: "mg-gh",
                            "aria-expanded": j,
                            onClick: () => d((S) => ({ ...S, [u.k]: !j })),
                            children: [
                                e.jsx("b", { children: u.label }),
                                e.jsx("span", { children: u.list.length }),
                                e.jsx("i", { "aria-hidden": !0 }),
                            ],
                        }),
                        j &&
                            (r === "grp"
                                ? e.jsx("div", {
                                      className: "mg-grp",
                                      children: y.map((S) =>
                                          e.jsx(
                                              ke.Fragment,
                                              { children: l(S) },
                                              n(S),
                                          ),
                                      ),
                                  })
                                : y.map((S) =>
                                      e.jsx(
                                          ke.Fragment,
                                          { children: l(S) },
                                          n(S),
                                      ),
                                  )),
                        j &&
                            b > 0 &&
                            e.jsxs("button", {
                                type: "button",
                                className: "mg-more",
                                onClick: () =>
                                    g((S) => ({ ...S, [u.k]: x + De })),
                                children: ["显示更多 · 还有 ", b, " 条"],
                            }),
                    ],
                },
                u.k,
            );
        })
    );
}
function Gs({ src: s, active: t, onZoom: l }) {
    const r = m.useRef(null),
        n = m.useRef({ s: 1, x: 0, y: 0 }),
        o = m.useRef(null),
        c = m.useRef(0),
        a = () => {
            const u = r.current;
            if (!u) return;
            const { s: i, x: j, y: x } = n.current;
            ((u.style.transform = `translate(${j}px, ${x}px) scale(${i})`),
                (u.style.touchAction = i > 1.01 ? "none" : "pan-x"),
                l == null || l(i > 1.01));
        },
        h = () => {
            const u = r.current;
            if (!u) return;
            const i = n.current;
            i.s = Math.max(1, Math.min(5, i.s));
            const j = (u.offsetWidth * (i.s - 1)) / 2,
                x = (u.offsetHeight * (i.s - 1)) / 2;
            ((i.x = Math.max(-j, Math.min(j, i.x))),
                (i.y = Math.max(-x, Math.min(x, i.y))),
                i.s <= 1.01 && ((i.s = 1), (i.x = 0), (i.y = 0)));
        },
        d = (u, i, j) => {
            const x = r.current;
            if (!x) return;
            const y = x.getBoundingClientRect(),
                b = n.current,
                S = i - (y.left + y.width / 2),
                v = j - (y.top + y.height / 2),
                f = u / b.s;
            ((b.x = b.x - S * (f - 1)),
                (b.y = b.y - v * (f - 1)),
                (b.s = u),
                h(),
                a());
        },
        p = (u, i) => {
            n.current.s > 1.01
                ? ((n.current = { s: 1, x: 0, y: 0 }), a())
                : d(2.5, u, i);
        };
    (m.useEffect(() => {
        !t && n.current.s !== 1 && ((n.current = { s: 1, x: 0, y: 0 }), a());
    }, [t]),
        m.useEffect(() => {
            const u = r.current;
            if (!u) return;
            const i = (v) =>
                    Math.hypot(
                        v[0].clientX - v[1].clientX,
                        v[0].clientY - v[1].clientY,
                    ),
                j = (v) => [
                    (v[0].clientX + v[1].clientX) / 2,
                    (v[0].clientY + v[1].clientY) / 2,
                ],
                x = (v) => {
                    const f = v.touches;
                    if (f.length === 2) {
                        const [w, L] = j(f);
                        ((o.current = {
                            pinch: !0,
                            d0: i(f),
                            s0: n.current.s,
                            cx: w,
                            cy: L,
                        }),
                            v.preventDefault());
                        return;
                    }
                    if (f.length === 1) {
                        const w = Date.now();
                        if (w - c.current < 280) {
                            ((c.current = 0),
                                (o.current = null),
                                p(f[0].clientX, f[0].clientY),
                                v.preventDefault());
                            return;
                        }
                        ((c.current = w),
                            n.current.s > 1.01 &&
                                (o.current = {
                                    pan: !0,
                                    px: f[0].clientX,
                                    py: f[0].clientY,
                                    x0: n.current.x,
                                    y0: n.current.y,
                                }));
                    }
                },
                y = (v) => {
                    const f = v.touches,
                        w = o.current;
                    if (w)
                        if (w.pinch && f.length === 2) {
                            const [L, q] = j(f);
                            (d(
                                Math.max(1, Math.min(5, w.s0 * (i(f) / w.d0))),
                                w.cx,
                                w.cy,
                            ),
                                (n.current.x += L - w.cx),
                                (n.current.y += q - w.cy),
                                (w.cx = L),
                                (w.cy = q),
                                h(),
                                a(),
                                v.preventDefault());
                        } else
                            w.pan &&
                                f.length === 1 &&
                                ((n.current.x = w.x0 + (f[0].clientX - w.px)),
                                (n.current.y = w.y0 + (f[0].clientY - w.py)),
                                h(),
                                a(),
                                v.preventDefault());
                },
                b = (v) => {
                    if (v.touches.length === 1 && n.current.s > 1.01) {
                        const f = v.touches[0];
                        o.current = {
                            pan: !0,
                            px: f.clientX,
                            py: f.clientY,
                            x0: n.current.x,
                            y0: n.current.y,
                        };
                        return;
                    }
                    v.touches.length || ((o.current = null), h(), a());
                },
                S = (v) => v.preventDefault();
            return (
                u.addEventListener("gesturestart", S),
                u.addEventListener("touchstart", x, { passive: !1 }),
                u.addEventListener("touchmove", y, { passive: !1 }),
                u.addEventListener("touchend", b),
                u.addEventListener("touchcancel", b),
                () => {
                    (u.removeEventListener("gesturestart", S),
                        u.removeEventListener("touchstart", x),
                        u.removeEventListener("touchmove", y),
                        u.removeEventListener("touchend", b),
                        u.removeEventListener("touchcancel", b));
                }
            );
        }, []));
    const g = (u) => {
        if (n.current.s <= 1.01) return;
        const i = {
                px: u.clientX,
                py: u.clientY,
                x0: n.current.x,
                y0: n.current.y,
            },
            j = (y) => {
                ((n.current.x = i.x0 + y.clientX - i.px),
                    (n.current.y = i.y0 + y.clientY - i.py),
                    h(),
                    a());
            },
            x = () => {
                (window.removeEventListener("mousemove", j),
                    window.removeEventListener("mouseup", x));
            };
        (window.addEventListener("mousemove", j),
            window.addEventListener("mouseup", x));
    };
    return e.jsx("img", {
        ref: r,
        src: s,
        alt: "",
        draggable: !1,
        className: "mg-gal-zoom",
        style: { touchAction: "pan-x" },
        onDoubleClick: (u) => p(u.clientX, u.clientY),
        onMouseDown: g,
    });
}
function Ue({ images: s, index: t, onClose: l }) {
    var g;
    const r = t != null && (s || []).length > 0;
    Ze(r, l);
    const n = m.useRef(null),
        [o, c] = m.useState(t || 0),
        [a, h] = m.useState(!1);
    if (
        (m.useLayoutEffect(() => {
            !r ||
                !n.current ||
                ((n.current.scrollLeft = (t || 0) * n.current.clientWidth),
                c(t || 0));
        }, [r, t]),
        m.useEffect(() => {
            if (!r) return;
            const u = (j) => {
                    const x = n.current;
                    x &&
                        x.scrollTo({
                            left:
                                (Math.round(x.scrollLeft / x.clientWidth) + j) *
                                x.clientWidth,
                            behavior: "smooth",
                        });
                },
                i = (j) => {
                    j.key === "ArrowRight"
                        ? u(1)
                        : j.key === "ArrowLeft"
                          ? u(-1)
                          : j.key === "Escape" && l();
                };
            return (
                window.addEventListener("keydown", i),
                () => window.removeEventListener("keydown", i)
            );
        }, [r, l]),
        !r)
    )
        return null;
    const d = (u) => {
            const i = u.currentTarget,
                j = Math.round(i.scrollLeft / Math.max(1, i.clientWidth));
            j !== o && c(j);
        },
        p = (g = s[o]) == null ? void 0 : g.label;
    return Je.createPortal(
        e.jsxs("div", {
            className: "mg-gal",
            role: "dialog",
            "aria-label": "查看图片",
            children: [
                e.jsxs("div", {
                    className: "mg-gal-top",
                    children: [
                        e.jsxs("span", {
                            className: "mg-gal-n",
                            children: [
                                o + 1,
                                " / ",
                                s.length,
                                p ? e.jsx("em", { children: p }) : null,
                            ],
                        }),
                        e.jsx("button", {
                            type: "button",
                            className: "mg-gal-x",
                            onClick: l,
                            "aria-label": "关闭",
                        }),
                    ],
                }),
                e.jsx("div", {
                    className: `mg-gal-track${a ? " zoomed" : ""}`,
                    ref: n,
                    onScroll: d,
                    children: s.map((u, i) =>
                        e.jsx(
                            "div",
                            {
                                className: "mg-gal-slide",
                                onClick: (j) => {
                                    j.target === j.currentTarget && !a && l();
                                },
                                children: e.jsx(Gs, {
                                    src: u.src,
                                    active: i === o,
                                    onZoom: i === o ? h : void 0,
                                }),
                            },
                            i,
                        ),
                    ),
                }),
                e.jsx("p", {
                    className: "mg-gal-hint",
                    children: a ? "拖动查看 · 双击还原" : "双指或双击放大",
                }),
                s.length > 1 &&
                    e.jsx("div", {
                        className: "mg-gal-dots",
                        "aria-hidden": !0,
                        children: s.map((u, i) =>
                            e.jsx("i", { className: i === o ? "on" : "" }, i),
                        ),
                    }),
            ],
        }),
        document.body,
    );
}
const ie = (s) => {
        var t, l;
        return (
            {
                not_found: "没有这个账号。",
                no_such_user: "没有这个账号。",
                not_admin: "只有站主可以进行这项操作。",
                tavern_paused:
                    "酒馆许可未开放，可在「设置 → 酒馆许可」中开启。",
            }[
                ((t = s == null ? void 0 : s.payload) == null
                    ? void 0
                    : t.error) || (s == null ? void 0 : s.message)
            ] ||
            `操作失败（${((l = s == null ? void 0 : s.payload) == null ? void 0 : l.error) || (s == null ? void 0 : s.message) || "网络异常"}）`
        );
    },
    W = (s) => {
        if (!s) return "—";
        const t = new Date(s);
        return `${t.getMonth() + 1}/${t.getDate()}`;
    },
    Te = (s) =>
        s >= 3600
            ? `${(s / 3600).toFixed(1)} 小时`
            : `${Math.round((s || 0) / 60)} 分钟`;
function zs(s) {
    if (!s) return "从未登录";
    const t = Math.max(0, (Date.now() - new Date(s).getTime()) / 1e3);
    return t < 120
        ? "刚刚"
        : t < 3600
          ? `${Math.round(t / 60)} 分钟前`
          : t < 86400
            ? `${Math.round(t / 3600)} 小时前`
            : `${Math.round(t / 86400)} 天前`;
}
function Ke({ items: s, value: t, onChange: l }) {
    return e.jsx("div", {
        className: "mg-seg",
        children: s.map(([r, n]) =>
            e.jsx(
                "button",
                {
                    type: "button",
                    className: t === r ? "on" : "",
                    onClick: () => l(r),
                    children: n,
                },
                r,
            ),
        ),
    });
}
function Vs({ u: s, onAct: t, paused: l = !1, materials: r = [] }) {
    R();
    const [n, o] = m.useState(null),
        [c, a] = m.useState(null);
    return (
        m.useEffect(() => {
            s.files &&
                !s.tavern_ok_at &&
                es(s.handle)
                    .then((h) => o(h.images || []))
                    .catch(() => o([]));
        }, [s.handle, s.files]),
        e.jsxs("div", {
            className: "mg-it mg-tv",
            children: [
                e.jsxs("span", {
                    className: "tt",
                    children: [
                        e.jsx("b", { children: s.display_handle || s.handle }),
                        e.jsx("small", {
                            children: s.tavern_ok_at
                                ? `开通于 ${W(s.tavern_ok_at)}`
                                : `申请于 ${W(s.tavern_requested_at)}`,
                        }),
                        !s.tavern_ok_at &&
                        s.tavern_request_answers &&
                        Object.keys(s.tavern_request_answers).length
                            ? e.jsx("span", {
                                  className: "mg-tv-ans",
                                  children: Object.entries(
                                      s.tavern_request_answers,
                                  ).map(([h, d]) => {
                                      var p;
                                      return e.jsxs(
                                          "span",
                                          {
                                              children: [
                                                  e.jsx("em", {
                                                      children:
                                                          ((p = r.find(
                                                              (g) => g.id === h,
                                                          )) == null
                                                              ? void 0
                                                              : p.label) ||
                                                          "其他",
                                                  }),
                                                  d,
                                              ],
                                          },
                                          h,
                                      );
                                  }),
                              })
                            : !s.tavern_ok_at && s.tavern_request_note
                              ? e.jsx("span", {
                                    className: "mg-tv-note",
                                    children: s.tavern_request_note,
                                })
                              : null,
                        !s.tavern_ok_at &&
                            s.files > 0 &&
                            e.jsx("span", {
                                className: "mg-thumbs",
                                children: n
                                    ? n.map((h, d) =>
                                          e.jsx(
                                              "button",
                                              {
                                                  type: "button",
                                                  onClick: () => a(d),
                                                  children: e.jsx("img", {
                                                      src: h,
                                                      alt: "",
                                                  }),
                                              },
                                              d,
                                          ),
                                      )
                                    : Array.from({ length: s.files }, (h, d) =>
                                          e.jsx("i", {}, d),
                                      ),
                            }),
                        !s.tavern_ok_at && !s.files
                            ? e.jsx("span", {
                                  className: "mg-tv-note muted",
                                  children: "未附截图",
                              })
                            : null,
                    ],
                }),
                s.tavern_ok_at
                    ? e.jsx("button", {
                          type: "button",
                          className: "mg-link danger",
                          onClick: () => t(s, "revoke"),
                          children: "收回",
                      })
                    : e.jsxs("span", {
                          className: "mg-tv-acts",
                          children: [
                              e.jsx("button", {
                                  type: "button",
                                  className: "mg-link",
                                  onClick: () => t(s, "reject"),
                                  children: "不通过",
                              }),
                              l
                                  ? e.jsx("span", {
                                        className: "mg-tv-paused",
                                        children: "暂停开通",
                                    })
                                  : e.jsx("button", {
                                        type: "button",
                                        className: "mg-mini",
                                        onClick: () => t(s, "approve"),
                                        children: "通过",
                                    }),
                          ],
                      }),
                e.jsx(Ue, {
                    images: (n || []).map((h) => ({ src: h })),
                    index: c,
                    onClose: () => a(null),
                }),
            ],
        })
    );
}
function Xs({ onDone: s }) {
    const t = R(),
        [l, r] = m.useState(""),
        [n, o] = m.useState(null),
        [c, a] = m.useState(""),
        h = (p) =>
            ts(p)
                .then((g) => o(g.users || []))
                .catch((g) => {
                    (o([]), t(ie(g), "error"));
                });
    m.useEffect(() => {
        const p = l.trim();
        if (!p) {
            o(null);
            return;
        }
        const g = setTimeout(() => h(p), 300);
        return () => clearTimeout(g);
    }, [l]);
    const d = async (p) => {
        a(p.handle);
        try {
            (await xe(p.handle, "grant"),
                t(`已为 ${p.display_handle || p.handle} 开通`),
                await h(l.trim()),
                s == null || s());
        } catch (g) {
            t(ie(g), "error");
        } finally {
            a("");
        }
    };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("input", {
                className: "mg-ipt mg-search",
                value: l,
                onChange: (p) => r(p.target.value),
                placeholder: "搜索账号名，直接开通",
                autoCapitalize: "none",
                autoCorrect: "off",
                spellCheck: !1,
            }),
            n &&
                e.jsxs("div", {
                    className: "mg-grp mg-gap",
                    children: [
                        !n.length &&
                            e.jsx("div", {
                                className: "mg-it",
                                children: e.jsx("span", {
                                    className: "tt muted",
                                    children: "没有找到这个账号。",
                                }),
                            }),
                        (n || []).map((p) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "mg-it",
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                e.jsx("b", {
                                                    children:
                                                        p.display_handle ||
                                                        p.handle,
                                                }),
                                                e.jsx("small", {
                                                    children: p.tavern_ok_at
                                                        ? `已开通 · ${W(p.tavern_ok_at)}`
                                                        : p.tavern_requested_at
                                                          ? `已申请 · ${W(p.tavern_requested_at)}`
                                                          : `注册于 ${W(p.created_at)}`,
                                                }),
                                            ],
                                        }),
                                        p.tavern_ok_at
                                            ? e.jsx("span", {
                                                  className: "mg-tv-paused",
                                                  children: "已开通",
                                              })
                                            : e.jsx("button", {
                                                  type: "button",
                                                  className: "mg-mini",
                                                  disabled: c === p.handle,
                                                  onClick: () => d(p),
                                                  children:
                                                      c === p.handle
                                                          ? "开通中"
                                                          : "开通",
                                              }),
                                    ],
                                },
                                p.handle,
                            ),
                        ),
                    ],
                }),
        ],
    });
}
const Js = (s) => oe(s.tavern_requested_at),
    Zs = (s) => oe(s.tavern_ok_at);
function et() {
    const s = R(),
        [t, l] = m.useState(null),
        [r, n] = m.useState(!1),
        [o, c] = m.useState([]),
        [a, h] = m.useState("waiting"),
        [d, p] = m.useState(null),
        g = () =>
            ss()
                .then((x) => {
                    (l(x.users || []), n(!!x.paused), c(x.materials || []));
                })
                .catch((x) => s(ie(x), "error"));
    m.useEffect(() => {
        g();
    }, []);
    const u = async (x, y) => {
            try {
                (await xe(x, y),
                    s(
                        {
                            approve: `已为 ${x} 开通`,
                            revoke: `已收回 ${x} 的许可`,
                            reject: "已标记为不通过，对方可以重新申请",
                        }[y],
                    ),
                    g());
            } catch (b) {
                s(ie(b), "error");
            }
        },
        i = (t || []).filter((x) => !x.tavern_ok_at),
        j = a === "waiting" ? i : (t || []).filter((x) => x.tavern_ok_at);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(Xs, { onDone: g }),
            e.jsx(Ke, {
                value: a,
                onChange: h,
                items: [
                    ["waiting", `待审${i.length ? ` ${i.length}` : ""}`],
                    ["ok", "已开通"],
                ],
            }),
            r &&
                e.jsx("p", {
                    className: "mg-note",
                    children:
                        "酒馆许可的申请未开放：待审的申请保留、暂不能在下面通过；可以在上方搜索账号名直接开通。不通过、收回照常可用。",
                }),
            (!t || !j.length) &&
                e.jsxs("div", {
                    className: "mg-grp mg-gap",
                    children: [
                        !t &&
                            e.jsx("div", {
                                className: "mg-it",
                                children: e.jsx("span", {
                                    className: "tt muted",
                                    children: "正在读取…",
                                }),
                            }),
                        t &&
                            !j.length &&
                            e.jsx("div", {
                                className: "mg-it",
                                children: e.jsx("span", {
                                    className: "tt muted",
                                    children:
                                        a === "waiting"
                                            ? "没有待审核的申请。"
                                            : "还没有开通的账号。",
                                }),
                            }),
                    ],
                }),
            !!j.length &&
                e.jsx(ve, {
                    items: j,
                    groupOf: a === "waiting" ? Js : Zs,
                    resetKey: a,
                    keyOf: (x) => x.handle,
                    render: (x) =>
                        e.jsx(Vs, {
                            u: x,
                            paused: r,
                            materials: o,
                            onAct: (y, b) =>
                                b === "approve"
                                    ? u(y.handle, b)
                                    : p({ u: y, action: b }),
                        }),
                }),
            e.jsx("p", {
                className: "mg-note",
                children:
                    "开通后，该账号可以导入和导出酒馆格式的角色卡。LiToT 自己格式的角色卡不受影响。申请附带的截图在审核结束后删除。",
            }),
            e.jsx(ne, {
                open: !!d,
                onClose: () => p(null),
                title:
                    (d == null ? void 0 : d.action) === "revoke"
                        ? `收回 ${d == null ? void 0 : d.u.handle} 的许可？`
                        : `${(d == null ? void 0 : d.u.handle) || ""} 的申请不通过？`,
                message:
                    (d == null ? void 0 : d.action) === "revoke"
                        ? "收回后该账号无法再导入、导出酒馆格式的角色卡，已导入的角色不受影响。"
                        : "申请和截图会被清除，对方可以重新提交申请。",
                confirm: {
                    label:
                        (d == null ? void 0 : d.action) === "revoke"
                            ? "收回"
                            : "不通过",
                    destructive: !0,
                    onClick: () => u(d.u.handle, d.action),
                },
            }),
        ],
    });
}
const st = [
        ["recent", "最近活跃"],
        ["online", "在线时长"],
        ["new", "新注册"],
        ["risk", "即将回收"],
    ],
    tt = [
        [36e3, "b4", "10 小时以上"],
        [7200, "b3", "2–10 小时"],
        [1, "b2", "不足 2 小时"],
        [0, "b1", "没有在线记录"],
    ],
    nt = {
        recent: (s) =>
            s.online_now
                ? ["now", "此刻在线"]
                : oe(s.last_active, { empty: "从未登录" }),
        new: (s) => oe(s.created_at),
        risk: (s) => oe(s.created_at),
        online: (s) => {
            const t = s.online_15d || 0,
                l = tt.find(([r]) => t >= r);
            return [l[1], `近 15 天在线 ${l[2]}`];
        },
    };
function at({ owner: s = !0, canTavern: t = !0 }) {
    const l = R(),
        [r, n] = m.useState(""),
        [o, c] = m.useState("recent"),
        [a, h] = m.useState(null),
        [d, p] = m.useState(null),
        g = () =>
            ns(r.trim(), o)
                .then((i) => h(i.users || []))
                .catch((i) => l(ie(i), "error"));
    m.useEffect(() => {
        const i = setTimeout(g, 250);
        return () => clearTimeout(i);
    }, [r, o]);
    const u = async (i, j) => {
        try {
            (await i(), l(j), g());
        } catch (x) {
            l(ie(x), "error");
        }
    };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("input", {
                className: "mg-ipt mg-search",
                value: r,
                onChange: (i) => n(i.target.value),
                placeholder: "搜索用户名",
                autoCapitalize: "none",
                autoCorrect: "off",
                spellCheck: !1,
            }),
            e.jsx(Ke, { value: o, onChange: c, items: st }),
            e.jsxs("div", {
                className: "mg-lab",
                children: [
                    "ACCOUNTS",
                    e.jsx("b", {
                        children: a
                            ? `${a.length}${a.length >= 200 ? "+" : ""} 个账号`
                            : "账号",
                    }),
                ],
            }),
            (!a || !a.length) &&
                e.jsxs("div", {
                    className: "mg-grp",
                    children: [
                        !a &&
                            e.jsx("div", {
                                className: "mg-it",
                                children: e.jsx("span", {
                                    className: "tt muted",
                                    children: "正在读取…",
                                }),
                            }),
                        a &&
                            !a.length &&
                            e.jsx("div", {
                                className: "mg-it",
                                children: e.jsx("span", {
                                    className: "tt muted",
                                    children: "没有找到。",
                                }),
                            }),
                    ],
                }),
            !!(a != null && a.length) &&
                e.jsx(ve, {
                    items: a,
                    groupOf: nt[o],
                    resetKey: `${o}:${r.trim()}`,
                    keyOf: (i) => i.handle,
                    render: (i) =>
                        e.jsxs("button", {
                            type: "button",
                            className: "mg-it btn",
                            onClick: () => p(i),
                            children: [
                                e.jsx("span", {
                                    className: `mg-online${i.online_now ? " on" : ""}`,
                                    "aria-label": i.online_now
                                        ? "在线"
                                        : "离线",
                                }),
                                e.jsxs("span", {
                                    className: "tt",
                                    children: [
                                        e.jsx("b", { children: i.handle }),
                                        e.jsxs("small", {
                                            children: [
                                                i.online_now
                                                    ? "在线"
                                                    : `最后活跃 ${zs(i.last_active)}`,
                                                " · 15 天在线 ",
                                                Te(i.online_15d),
                                                " · ",
                                                i.devices,
                                                " 台设备",
                                            ],
                                        }),
                                    ],
                                }),
                                i.at_risk
                                    ? e.jsx(ce, { children: "即将回收" })
                                    : i.tavern_ok_at
                                      ? e.jsx(ce, { children: "酒馆" })
                                      : null,
                            ],
                        }),
                }),
            e.jsx("p", {
                className: "mg-note",
                children:
                    "「在线」指最近 2 分钟内有心跳。「即将回收」指注册满 15 天、近 15 天累计在线不足 2 小时的账号，每天自动清理时会被注销。",
            }),
            e.jsx(fe, {
                open: !!d,
                onClose: () => p(null),
                message: d
                    ? `${d.handle} · 注册于 ${W(d.created_at)} · 15 天在线 ${Te(d.online_15d)}`
                    : void 0,
                actions: d
                    ? [
                          s &&
                              !d.is_admin &&
                              d.devices > 0 && {
                                  label: "让该账号的所有设备退出登录",
                                  destructive: !0,
                                  onClick: () =>
                                      u(
                                          () => as(d.handle),
                                          "已退出登录，下次打开时回到登录页",
                                      ),
                              },
                          t &&
                              (d.tavern_ok_at
                                  ? {
                                        label: "收回酒馆角色卡许可",
                                        destructive: !0,
                                        onClick: () =>
                                            u(
                                                () =>
                                                    s
                                                        ? we(d.handle, !1)
                                                        : xe(
                                                              d.handle,
                                                              "revoke",
                                                          ),
                                                "已收回",
                                            ),
                                    }
                                  : {
                                        label: "开通酒馆角色卡许可",
                                        onClick: () =>
                                            u(
                                                () =>
                                                    s
                                                        ? we(d.handle, !0)
                                                        : xe(d.handle, "grant"),
                                                "已开通",
                                            ),
                                    }),
                          {
                              label: "复制用户名",
                              onClick: () => {
                                  try {
                                      (navigator.clipboard.writeText(d.handle),
                                          l("已复制"));
                                  } catch {
                                      l(d.handle);
                                  }
                              },
                          },
                      ].filter(Boolean)
                    : [],
            }),
        ],
    });
}
function lt() {
    const s = R(),
        [t, l] = m.useState(""),
        [r, n] = m.useState(!1),
        [o, c] = m.useState(null),
        a = /^[a-z0-9_.-]{3,32}$/.test(t.trim().toLowerCase()),
        h = async () => {
            if (!(!a || r)) {
                (n(!0), c(null));
                try {
                    c(await ls(t.trim().toLowerCase()));
                } catch (p) {
                    s(ie(p), "error");
                }
                n(!1);
            }
        };
    let d = null;
    if (o) {
        const p = Math.round((o.required_seconds || 7200) / 60),
            g = o.window_days || 15;
        if (o.exists) {
            const u = o.account || {},
                i = Math.floor((u.online_15d || 0) / 60),
                [j, x, y] = u.in_grace
                    ? [
                          "ok",
                          "账号正常 · 新账号保护期内",
                          `注册于 ${W(u.created_at)}，注册不满 ${g} 天不会被回收。近 ${g} 天在线 ${i} 分钟，当前登录设备 ${u.live_sessions} 台。`,
                      ]
                    : u.at_risk
                      ? [
                            "warn",
                            "账号正常 · 即将被回收",
                            `近 ${g} 天在线 ${i} 分钟，不足 ${p} 分钟，请提醒对方尽快登录并保持在线。当前登录设备 ${u.live_sessions} 台，最近活跃 ${W(u.last_seen_at)}。`,
                        ]
                      : [
                            "ok",
                            "账号正常",
                            `近 ${g} 天在线 ${i} 分钟，已达到保活要求。当前登录设备 ${u.live_sessions} 台，最近活跃 ${W(u.last_seen_at)}。`,
                        ];
            d = {
                tone: j,
                title: x,
                body: y,
                next: "无法登录时多为密码错误或登录设备已满：可在「发码 → 重置码」为该账号生成重置码。",
            };
        } else if (o.retired) {
            const u = o.retired;
            d = {
                tone: "warn",
                title: "账号已被系统注销",
                body: `注销于 ${W(u.retired_at)}，当时近 ${g} 天在线 ${Math.round((u.online_seconds || 0) / 60)} 分钟。${u.restored_at ? `已于 ${W(u.restored_at)} 恢复过一次。` : ""}`,
                next: "可在「发码 → 重置码」为该用户名生成恢复码，使用后账号即可恢复，对方设备上的数据不受影响。",
            };
        } else
            d = {
                tone: "bad",
                title: "没有找到该账号，也没有注销记录",
                body: "可能是用户名记错（不区分大小写、不含空格），或账号在注销记录功能上线前已被清理，两种情况无法区分。",
                next: "处理方式相同：发一张新注册码，请对方用同一个用户名重新注册。对方设备上的数据不受影响。",
            };
    }
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("div", {
                className: "mg-grp mg-gap",
                children: e.jsx("div", {
                    className: "mg-it",
                    children: e.jsx("input", {
                        className: "mg-ipt bare",
                        value: t,
                        onChange: (p) => l(p.target.value),
                        placeholder: "对方提供的用户名",
                        autoCapitalize: "none",
                        autoCorrect: "off",
                        spellCheck: !1,
                        onKeyDown: (p) => {
                            p.key === "Enter" && h();
                        },
                    }),
                }),
            }),
            e.jsx("button", {
                type: "button",
                className: "mg-btn mg-gap",
                disabled: !a || r,
                onClick: h,
                children: r ? "正在查询…" : "查询",
            }),
            d &&
                e.jsxs("div", {
                    className: `mg-result ${d.tone}`,
                    children: [
                        e.jsxs("b", { children: [o.handle, " · ", d.title] }),
                        e.jsx("p", { children: d.body }),
                        e.jsx("p", { className: "next", children: d.next }),
                    ],
                }),
            e.jsx("p", {
                className: "mg-note",
                children:
                    "有人反馈无法登录时，先在这里查清是哪一种情况，再决定发重置码、恢复码还是新注册码。",
            }),
        ],
    });
}
const ct = [
    ["list", "账号列表"],
    ["lookup", "账号查询"],
];
function it({ tab: s = "list", owner: t = !0, canTavern: l = !0 }) {
    return s === "list" ? e.jsx(at, { owner: t, canTavern: l }) : e.jsx(lt, {});
}
const rt = {
        quota_empty: "名额已用完，请联系站主追加。",
        already_reviewed: "这份申请已经处理过了。",
        reason_required: "请填写原因。",
        no_such_user: "没有这个账号。",
        is_owner: "站主不需要添加为管理员。",
        bad_handle: "用户名格式不正确。",
        not_revokable: "已使用的码不能撤回。",
        not_staff: "当前账号没有管理权限。",
        not_owner: "只有站主可以进行这项操作。",
        review_name_required: "请先设置审核名称。",
        name_required: "请填写审核名称。",
        name_taken: "这个审核名称已被使用。",
        contact_blocked: "该 QQ 号已被列入黑名单，不能通过。",
        bad_contact: "QQ 号格式不正确。",
        not_found: "没有找到这条记录。",
        bad_ip: "IP 地址格式不正确。",
        bad_url: "地址必须以 https 开头。",
        bad_subscription: "本机推送订阅失败。",
        push_not_configured: "服务器尚未配置推送密钥。",
    },
    E = (s) => {
        var t, l;
        return (
            rt[
                ((t = s == null ? void 0 : s.payload) == null
                    ? void 0
                    : t.error) || (s == null ? void 0 : s.message)
            ] ||
            `操作失败（${((l = s == null ? void 0 : s.payload) == null ? void 0 : l.error) || (s == null ? void 0 : s.message) || "网络异常"}）`
        );
    },
    ot = (s) => {
        if (!s) return "—";
        const t = new Date(s);
        return `${t.getMonth() + 1}/${t.getDate()}`;
    },
    de = (s) => {
        if (!s) return "—";
        const t = new Date(s);
        return `${t.getMonth() + 1}/${t.getDate()} ${G(t.getHours())}:${G(t.getMinutes())}`;
    },
    Z = (s) => {
        const t = Number(s) || 0;
        return t >= 1 << 30
            ? `${(t / (1 << 30)).toFixed(1)} GB`
            : `${Math.round(t / (1 << 20))} MB`;
    },
    dt = {
        overview: e.jsx("svg", {
            viewBox: "0 0 24 24",
            children: e.jsx("path", {
                d: "M5 19V12M10 19V6M15 19v-9M20 19v-5",
            }),
        }),
        review: e.jsxs("svg", {
            viewBox: "0 0 24 24",
            children: [
                e.jsx("rect", {
                    x: "4.5",
                    y: "4.5",
                    width: "15",
                    height: "15",
                    rx: "3.5",
                }),
                e.jsx("path", { d: "M8.5 12.2l2.4 2.4 4.6-5" }),
            ],
        }),
        codes: e.jsxs("svg", {
            viewBox: "0 0 24 24",
            children: [
                e.jsx("path", {
                    d: "M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h14a1.5 1.5 0 0 1 1.5 1.5v2.1a2.4 2.4 0 0 0 0 4.8v2.1a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-2.1a2.4 2.4 0 0 0 0-4.8z",
                }),
                e.jsx("path", { d: "M15 7.5v1.4M15 11.3v1.4M15 15.1v1.4" }),
            ],
        }),
        accounts: e.jsxs("svg", {
            viewBox: "0 0 24 24",
            children: [
                e.jsx("circle", { cx: "12", cy: "8.5", r: "3.5" }),
                e.jsx("path", {
                    d: "M5 19.5c.8-3.4 3.6-5.5 7-5.5s6.2 2.1 7 5.5",
                }),
            ],
        }),
        settings: e.jsxs("svg", {
            viewBox: "0 0 24 24",
            children: [
                e.jsx("path", { d: "M4 7h9M17 7h3M4 17h3M11 17h9" }),
                e.jsx("circle", { cx: "15", cy: "7", r: "2" }),
                e.jsx("circle", { cx: "9", cy: "17", r: "2" }),
            ],
        }),
    },
    mt = {
        overview: "概览",
        review: "审核",
        codes: "发码",
        accounts: "账号",
        settings: "设置",
    };
function ue({ title: s, sub: t, role: l, onBack: r, right: n }) {
    return e.jsxs("div", {
        className: "mg-top",
        children: [
            e.jsx("button", {
                type: "button",
                className: "mg-close",
                onClick: r,
                "aria-label": "返回桌面",
            }),
            e.jsxs("div", {
                className: "mg-top-r",
                children: [
                    e.jsx("h2", { children: s }),
                    n ||
                        e.jsx("span", {
                            className: "mg-role",
                            children: l === "owner" ? "站主" : "管理员",
                        }),
                ],
            }),
            t ? e.jsx("div", { className: "mg-sub", children: t }) : null,
        ],
    });
}
const B = ({ en: s, children: t }) =>
    e.jsxs("div", {
        className: "mg-lab",
        children: [s, e.jsx("b", { children: t })],
    });
function te({ items: s, value: t, onChange: l }) {
    return e.jsx("div", {
        className: "mg-seg",
        children: s.map(([r, n]) =>
            e.jsx(
                "button",
                {
                    type: "button",
                    className: t === r ? "on" : "",
                    onClick: () => l(r),
                    children: n,
                },
                r,
            ),
        ),
    });
}
function ge({ title: s, sub: t, used: l, value: r, onChange: n, step: o = 1 }) {
    const c = r < 0,
        [a, h] = m.useState(c ? Math.max(10, l + 10) : r);
    return e.jsxs("div", {
        className: "mg-it",
        children: [
            e.jsxs("span", {
                className: "tt",
                children: [
                    s,
                    e.jsx("small", {
                        children: t || `已发 ${l}${c ? " · 在任期间不限" : ""}`,
                    }),
                ],
            }),
            !c &&
                e.jsx(ye, {
                    value: r,
                    min: 0,
                    step: o,
                    onChange: (d) => {
                        (h(d), n(d));
                    },
                }),
            e.jsx("span", {
                className: "mg-perm",
                children: e.jsx("button", {
                    type: "button",
                    className: c ? "on" : "",
                    "aria-pressed": c,
                    onClick: () => n(c ? Math.max(a, l) : -1),
                    children: "不限",
                }),
            }),
        ],
    });
}
function ye({
    value: s,
    onChange: t,
    step: l = 1,
    min: r = 0,
    max: n = 99999,
}) {
    const [o, c] = m.useState(null),
        a = () => {
            if (o == null) return;
            const h = parseInt(String(o).replace(/[^\d]/g, ""), 10);
            (c(null), Number.isFinite(h) && t(Math.min(n, Math.max(r, h))));
        };
    return e.jsxs("span", {
        className: "mg-step",
        children: [
            e.jsx("button", {
                type: "button",
                "aria-label": "减少",
                onClick: () => t(Math.max(r, s - l)),
                children: "−",
            }),
            e.jsx("input", {
                className: "mg-step-in",
                type: "text",
                inputMode: "numeric",
                pattern: "[0-9]*",
                "aria-label": "数量",
                value: o ?? String(s),
                onFocus: (h) => {
                    (c(String(s)),
                        requestAnimationFrame(() => h.target.select()));
                },
                onChange: (h) =>
                    c(h.target.value.replace(/[^\d]/g, "").slice(0, 5)),
                onBlur: a,
                onKeyDown: (h) => {
                    h.key === "Enter" && h.currentTarget.blur();
                },
                style: {
                    width: `${Math.max(2, String(o ?? s).length) + 1.6}ch`,
                },
            }),
            e.jsx("button", {
                type: "button",
                "aria-label": "增加",
                onClick: () => t(Math.min(n, s + l)),
                children: "+",
            }),
        ],
    });
}
function re({ title: s, back: t = "设置", onBack: l, right: r, children: n }) {
    return e.jsxs("div", {
        className: "mg-sub-page",
        children: [
            e.jsxs("div", {
                className: "mg-nav",
                children: [
                    e.jsx("button", {
                        type: "button",
                        className: "mg-back",
                        onClick: l,
                        children: t,
                    }),
                    e.jsx("b", { children: s }),
                    r
                        ? e.jsx("span", { className: "mg-nav-r", children: r })
                        : null,
                ],
            }),
            e.jsx("div", { className: "mg-scroll", children: n }),
        ],
    });
}
function ut({ role: s, me: t, onBack: l, onChanged: r }) {
    var v;
    const n = R(),
        [o, c] = m.useState(!1),
        [a, h] = m.useState(null),
        [d, p] = m.useState(null),
        [g, u] = m.useState(null),
        i = () => {
            (Ms()
                .then(h)
                .catch((f) => n(E(f), "error")),
                Ne()
                    .then(u)
                    .catch(() => {}));
        };
    m.useEffect(() => {
        i();
        const f = setInterval(i, 6e4);
        return () => clearInterval(f);
    }, []);
    const j = m.useMemo(() => {
            const f = new Date();
            f.setMinutes(0, 0, 0);
            const w = new Map(
                ((a == null ? void 0 : a.hourly) || []).map((L) => [
                    new Date(L.hour).getTime(),
                    L.users,
                ]),
            );
            return Array.from({ length: 24 }, (L, q) => {
                const D = f.getTime() - (23 - q) * 36e5;
                return { t: D, n: w.get(D) || 0 };
            });
        }, [a]),
        x = Math.max(1, ...j.map((f) => f.n)),
        y = j[d ?? 23],
        b = a == null ? void 0 : a.server;
    if (o)
        return e.jsx(gt, {
            onBack: () => {
                (c(!1), r == null || r());
            },
        });
    const S = t == null ? void 0 : t.guard;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(ue, {
                title: "概览",
                role: s,
                onBack: l,
                sub: a ? `지금 ${a.online.users}명이 함께 있어요` : " ",
            }),
            e.jsxs("div", {
                className: "mg-scroll",
                children: [
                    e.jsxs("div", {
                        className: "mg-tiles",
                        children: [
                            e.jsxs("div", {
                                className: "mg-tile",
                                children: [
                                    e.jsx("span", { children: "ONLINE" }),
                                    e.jsx("em", { children: "此刻在线" }),
                                    e.jsx("b", {
                                        children:
                                            (a == null
                                                ? void 0
                                                : a.online.users) ?? "—",
                                    }),
                                    e.jsxs("small", {
                                        children: [
                                            "共 ",
                                            (a == null
                                                ? void 0
                                                : a.users.total) ?? "—",
                                            " 个账号",
                                        ],
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mg-tile",
                                children: [
                                    e.jsx("span", { children: "24 HOURS" }),
                                    e.jsx("em", { children: "近 24 小时活跃" }),
                                    e.jsx("b", {
                                        children:
                                            (a == null
                                                ? void 0
                                                : a.active.d1) ?? "—",
                                    }),
                                    e.jsxs("small", {
                                        children: [
                                            "新注册 ",
                                            (a == null
                                                ? void 0
                                                : a.users.new_24h) ?? "—",
                                        ],
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mg-tile",
                                children: [
                                    e.jsx("span", { children: "REVIEW" }),
                                    e.jsx("em", { children: "待审核" }),
                                    e.jsx("b", {
                                        children:
                                            (t == null ? void 0 : t.pending) ??
                                            "—",
                                    }),
                                    e.jsxs("small", {
                                        children: [
                                            "本轮通过 ",
                                            ((v =
                                                g == null
                                                    ? void 0
                                                    : g.counts) == null
                                                ? void 0
                                                : v.approved) ?? "—",
                                            " / ",
                                            (g == null ? void 0 : g.quota) < 0
                                                ? "不限"
                                                : ((g == null
                                                      ? void 0
                                                      : g.quota) ?? "—"),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mg-tile",
                                children: [
                                    e.jsx("span", { children: "7 DAYS" }),
                                    e.jsx("em", { children: "近 7 天活跃" }),
                                    e.jsx("b", {
                                        children:
                                            (a == null
                                                ? void 0
                                                : a.active.d7) ?? "—",
                                    }),
                                    e.jsxs("small", {
                                        children: [
                                            "快被回收 ",
                                            (a == null ? void 0 : a.at_risk) ??
                                                "—",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx(B, { en: "SECURITY", children: "安全" }),
                    e.jsx("div", {
                        className: "mg-grp",
                        children: e.jsxs("button", {
                            type: "button",
                            className: "mg-it btn",
                            onClick: () => c(!0),
                            children: [
                                e.jsx("i", {
                                    className: `mg-gd-dot ${(S == null ? void 0 : S.status) || "ok"}`,
                                    "aria-hidden": "true",
                                }),
                                e.jsxs("span", {
                                    className: "tt",
                                    children: [
                                        e.jsx("b", {
                                            children: S
                                                ? S.status === "danger"
                                                    ? "存在危险"
                                                    : S.status === "warn"
                                                      ? "需要留意"
                                                      : "运行正常"
                                                : "正在读取",
                                        }),
                                        e.jsx("small", {
                                            children:
                                                S != null && S.open
                                                    ? `${S.open} 条提醒未处理`
                                                    : "异常访问会被自动拦截，出现问题时会通知你。",
                                        }),
                                    ],
                                }),
                                e.jsx("span", { className: "mg-chev" }),
                            ],
                        }),
                    }),
                    e.jsxs(Oe, {
                        title: "HOURLY · 24H",
                        className: "mg-win",
                        children: [
                            e.jsxs("div", {
                                className: "mg-chart-h",
                                children: [
                                    e.jsx("span", {
                                        children: "每小时在线人数",
                                    }),
                                    e.jsx("b", {
                                        children: y
                                            ? `${new Date(y.t).getHours()}:00 · ${y.n} 人`
                                            : "",
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "mg-bars",
                                role: "img",
                                "aria-label": `过去 24 小时每小时在线人数，最高 ${x} 人`,
                                children: j.map((f, w) =>
                                    e.jsx(
                                        "button",
                                        {
                                            type: "button",
                                            className:
                                                (d ?? 23) === w ? "k" : "",
                                            style: {
                                                height: `${f.n ? Math.max(6, (f.n / x) * 100) : 4}%`,
                                            },
                                            onClick: () => p(w),
                                            "aria-label": `${new Date(f.t).getHours()} 点 ${f.n} 人`,
                                        },
                                        f.t,
                                    ),
                                ),
                            }),
                            e.jsxs("div", {
                                className: "mg-axis",
                                children: [
                                    e.jsxs("span", {
                                        children: [
                                            new Date(j[0].t).getHours(),
                                            ":00",
                                        ],
                                    }),
                                    e.jsxs("span", {
                                        children: [
                                            new Date(j[6].t).getHours(),
                                            ":00",
                                        ],
                                    }),
                                    e.jsxs("span", {
                                        children: [
                                            new Date(j[12].t).getHours(),
                                            ":00",
                                        ],
                                    }),
                                    e.jsxs("span", {
                                        children: [
                                            new Date(j[18].t).getHours(),
                                            ":00",
                                        ],
                                    }),
                                    e.jsx("span", { children: "NOW" }),
                                ],
                            }),
                        ],
                    }),
                    (a == null ? void 0 : a.community) &&
                        a.community.warn &&
                        e.jsxs("div", {
                            className: "mg-alert",
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        "社区存储已用 ",
                                        Math.round(
                                            (a.community.used /
                                                a.community.cap) *
                                                100,
                                        ),
                                        "%",
                                    ],
                                }),
                                e.jsx("span", {
                                    children:
                                        "达到上限后所有人将无法发布带图片或附件的内容。可以删除部分旧帖，或提前更换服务器。",
                                }),
                            ],
                        }),
                    e.jsx(B, { en: "SERVER", children: "服务器" }),
                    e.jsxs("div", {
                        className: "mg-grp",
                        children: [
                            (b == null ? void 0 : b.disk) &&
                                e.jsxs("div", {
                                    className: "mg-it",
                                    children: [
                                        e.jsx("span", {
                                            className: "tt",
                                            children: "硬盘",
                                        }),
                                        e.jsxs("span", {
                                            className: "v",
                                            children: [
                                                Z(b.disk.total - b.disk.free),
                                                " / ",
                                                Z(b.disk.total),
                                            ],
                                        }),
                                    ],
                                }),
                            b &&
                                e.jsxs("div", {
                                    className: "mg-it",
                                    children: [
                                        e.jsx("span", {
                                            className: "tt",
                                            children: "内存",
                                        }),
                                        e.jsxs("span", {
                                            className: "v",
                                            children: [
                                                Z(
                                                    b.host.total_mem -
                                                        b.host.free_mem,
                                                ),
                                                " / ",
                                                Z(b.host.total_mem),
                                            ],
                                        }),
                                    ],
                                }),
                            b &&
                                e.jsxs("div", {
                                    className: "mg-it",
                                    children: [
                                        e.jsx("span", {
                                            className: "tt",
                                            children: "数据库",
                                        }),
                                        e.jsx("span", {
                                            className: "v",
                                            children: Z(b.db_bytes),
                                        }),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "mg-it",
                                children: [
                                    e.jsxs("span", {
                                        className: "tt",
                                        children: [
                                            "前端版本",
                                            e.jsxs("small", {
                                                children: ["构建于 ", is],
                                            }),
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: "v mono",
                                        children: Qe,
                                    }),
                                ],
                            }),
                            (a == null ? void 0 : a.community) &&
                                e.jsxs("div", {
                                    className: "mg-it",
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                "社区存储",
                                                e.jsx("small", {
                                                    children: a.community.top
                                                        .length
                                                        ? `占用最多：${a.community.top
                                                              .slice(0, 3)
                                                              .map(
                                                                  (f) =>
                                                                      `${f.handle} ${Z(f.bytes)}`,
                                                              )
                                                              .join("、")}`
                                                        : "暂无上传",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("span", {
                                            className: "v",
                                            children: [
                                                Z(a.community.used),
                                                " / ",
                                                Z(a.community.cap),
                                            ],
                                        }),
                                    ],
                                }),
                            !b &&
                                e.jsx("div", {
                                    className: "mg-it",
                                    children: e.jsx("span", {
                                        className: "tt",
                                        children: "正在读取…",
                                    }),
                                }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
const ht = { danger: "危险", warn: "注意", info: "记录" },
    pt = (s) => {
        const t = Math.max(0, (Date.now() - new Date(s).getTime()) / 1e3);
        return t < 60
            ? "刚刚"
            : t < 3600
              ? `${Math.floor(t / 60)} 分钟前`
              : t < 86400
                ? `${Math.floor(t / 3600)} 小时前`
                : de(s);
    },
    xt = (s) => {
        const t = Math.max(
            0,
            Math.round((new Date(s).getTime() - Date.now()) / 6e4),
        );
        return t >= 1440
            ? `${Math.round(t / 1440)} 天后解除`
            : t >= 60
              ? `${Math.round(t / 60)} 小时后解除`
              : `${Math.max(1, t)} 分钟后解除`;
    },
    Ae = () => {
        var s, t;
        try {
            return !!(
                (t =
                    (s = window.Capacitor) == null
                        ? void 0
                        : s.isNativePlatform) != null && t.call(s)
            );
        } catch {
            return !1;
        }
    };
function gt({ onBack: s }) {
    const t = R(),
        [l, r] = m.useState(null),
        [n, o] = m.useState(!1),
        [c, a] = m.useState(null),
        [h, d] = m.useState(!1),
        [p, g] = m.useState(""),
        u = () =>
            Es()
                .then(r)
                .catch((v) => t(E(v), "error"));
    m.useEffect(() => {
        u();
        const v = setInterval(() => {
            document.hidden || u();
        }, 3e4);
        return () => clearInterval(v);
    }, []);
    const i = async (v, f, w) => {
            g(v);
            try {
                const L = await f;
                (w && t(typeof w == "function" ? w(L) : w), await u());
            } catch (L) {
                t(E(L), "error");
            }
            g("");
        },
        j = async () => {
            g("push");
            try {
                const v = await Ls(),
                    f = await Ds(v == null ? void 0 : v.publicKey);
                if (!f.ok) {
                    (t(f.reason, "error"), g(""));
                    return;
                }
                (await Ts(f.subscription), t("本机已开启安全提醒"), await u());
            } catch (v) {
                t(E(v), "error");
            }
            g("");
        },
        x = (v) => {
            const f = (v == null ? void 0 : v.results) || [];
            if (!f.length) return "尚未设置通知方式";
            const w = f.filter((L) => L.ok).length;
            return w === f.length
                ? `已发送测试提醒（${w} 处）`
                : `${w} 处发送成功，${f.length - w} 处失败`;
        },
        y = (l == null ? void 0 : l.status) || "ok",
        b = (l == null ? void 0 : l.live) || {},
        S = ((l == null ? void 0 : l.events) || []).filter(
            (v) => !v.handled_at && v.level !== "info",
        );
    return e.jsxs(re, {
        title: "安全",
        back: "概览",
        onBack: s,
        right: S.length
            ? e.jsx("button", {
                  type: "button",
                  className: "mg-link",
                  disabled: p === "handled",
                  onClick: () => i("handled", rs(), "已全部标为已处理"),
                  children: "全部已处理",
              })
            : null,
        children: [
            !l &&
                e.jsx("div", { className: "mg-empty", children: "正在读取…" }),
            l &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs("div", {
                            className: `mg-gd-hero ${y}`,
                            children: [
                                e.jsx("span", {
                                    className: "mg-gd-en",
                                    children:
                                        y === "danger"
                                            ? "ALERT"
                                            : y === "warn"
                                              ? "NOTICE"
                                              : "ALL CLEAR",
                                }),
                                e.jsx("b", {
                                    children:
                                        y === "danger"
                                            ? "存在危险"
                                            : y === "warn"
                                              ? "需要留意"
                                              : "运行正常",
                                }),
                                e.jsx("small", {
                                    children: S.length
                                        ? `${S.length} 条提醒未处理，处理后点右上角「全部已处理」。`
                                        : "最近 24 小时没有未处理的提醒。",
                                }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "mg-tiles",
                            children: [
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", { children: "REQUESTS" }),
                                        e.jsx("em", { children: "每分钟请求" }),
                                        e.jsx("b", { children: b.rpm ?? "—" }),
                                        e.jsxs("small", {
                                            children: [
                                                "平时约 ",
                                                b.usualRpm ?? "—",
                                                " · 近一小时峰值 ",
                                                b.rpmPeak ?? "—",
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", { children: "BLOCKED" }),
                                        e.jsx("em", {
                                            children: "封禁中的地址",
                                        }),
                                        e.jsx("b", { children: l.bans.length }),
                                        e.jsxs("small", {
                                            children: [
                                                "近 24 小时共 ",
                                                l.bans24h,
                                                " 次",
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", { children: "MEMORY" }),
                                        e.jsx("em", { children: "后端内存" }),
                                        e.jsxs("b", {
                                            children: [
                                                b.memMb ?? "—",
                                                e.jsx("i", {
                                                    className: "mg-gd-unit",
                                                    children: "MB",
                                                }),
                                            ],
                                        }),
                                        e.jsx("small", {
                                            children: b.memLimitMb
                                                ? `上限 ${b.memLimitMb} MB`
                                                : "上限未知",
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", { children: "LATENCY" }),
                                        e.jsx("em", { children: "处理延迟" }),
                                        e.jsxs("b", {
                                            children: [
                                                b.lagMs ?? "—",
                                                e.jsx("i", {
                                                    className: "mg-gd-unit",
                                                    children: "ms",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("small", {
                                            children: [
                                                "报错 ",
                                                b.err ?? 0,
                                                " 次/分钟",
                                                b.diskFreePct != null
                                                    ? ` · 硬盘余 ${b.diskFreePct}%`
                                                    : "",
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx(B, { en: "EVENTS", children: "提醒" }),
                        e.jsxs("div", {
                            className: "mg-grp",
                            children: [
                                !l.events.length &&
                                    e.jsx("div", {
                                        className: "mg-it",
                                        children: e.jsx("span", {
                                            className: "tt muted",
                                            children: "暂无记录。",
                                        }),
                                    }),
                                l.events.slice(0, 30).map((v) => {
                                    var f;
                                    return e.jsxs(
                                        "div",
                                        {
                                            className: `mg-it mg-gd-ev${v.handled_at ? " done" : ""}`,
                                            children: [
                                                e.jsx("i", {
                                                    className: `mg-gd-dot ${v.level}`,
                                                    "aria-label": ht[v.level],
                                                }),
                                                e.jsxs("span", {
                                                    className: "tt",
                                                    children: [
                                                        e.jsx("b", {
                                                            children: v.label,
                                                        }),
                                                        v.count > 1
                                                            ? e.jsxs("em", {
                                                                  className:
                                                                      "mg-tag",
                                                                  children: [
                                                                      "× ",
                                                                      v.count,
                                                                  ],
                                                              })
                                                            : null,
                                                        e.jsx("small", {
                                                            children: [
                                                                v.ip,
                                                                (f =
                                                                    v.detail) ==
                                                                null
                                                                    ? void 0
                                                                    : f.reason,
                                                                pt(v.last_at),
                                                            ]
                                                                .filter(Boolean)
                                                                .join(" · "),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        v.id,
                                    );
                                }),
                            ],
                        }),
                        e.jsx(B, { en: "BLOCKED", children: "封禁中的地址" }),
                        e.jsxs("div", {
                            className: "mg-grp",
                            children: [
                                !l.bans.length &&
                                    e.jsx("div", {
                                        className: "mg-it",
                                        children: e.jsx("span", {
                                            className: "tt muted",
                                            children: "当前没有被封禁的地址。",
                                        }),
                                    }),
                                l.bans.map((v) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            type: "button",
                                            className: "mg-it btn",
                                            onClick: () => a(v),
                                            children: [
                                                e.jsxs("span", {
                                                    className: "tt",
                                                    children: [
                                                        e.jsx("b", {
                                                            className: "mono",
                                                            children: v.ip,
                                                        }),
                                                        v.manual
                                                            ? e.jsx("em", {
                                                                  className:
                                                                      "mg-tag",
                                                                  children:
                                                                      "手动",
                                                              })
                                                            : null,
                                                        e.jsxs("small", {
                                                            children: [
                                                                v.reason,
                                                                " · ",
                                                                xt(v.until),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                e.jsx("span", {
                                                    className: "v",
                                                    children: "解除",
                                                }),
                                            ],
                                        },
                                        v.ip,
                                    ),
                                ),
                                e.jsxs("button", {
                                    type: "button",
                                    className: "mg-it btn",
                                    onClick: () => o(!0),
                                    children: [
                                        e.jsx("span", {
                                            className: "tt",
                                            children: "手动封禁一个地址",
                                        }),
                                        e.jsx("span", { className: "mg-chev" }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("p", {
                            className: "mg-note",
                            children:
                                "封禁只拦截未登录的请求，已登录的用户不受影响，避免误伤共用网络出口的正常用户。",
                        }),
                        e.jsx(B, { en: "NOTIFY", children: "通知方式" }),
                        e.jsxs("div", {
                            className: "mg-grp",
                            children: [
                                e.jsxs("button", {
                                    type: "button",
                                    className: "mg-it btn",
                                    disabled: p === "push" || Ae(),
                                    onClick: j,
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                "本机推送",
                                                e.jsx("small", {
                                                    children: Ae()
                                                        ? "App 内无法接收网页推送，请使用下方的提醒地址。"
                                                        : l.notify.pushReady
                                                          ? "在这台设备上接收安全提醒。"
                                                          : "服务器尚未配置推送密钥。",
                                                }),
                                            ],
                                        }),
                                        e.jsx("span", {
                                            className: "v",
                                            children:
                                                p === "push"
                                                    ? "正在开启"
                                                    : l.notify.push
                                                      ? `已开启 ${l.notify.push} 台`
                                                      : "开启",
                                        }),
                                    ],
                                }),
                                e.jsxs("button", {
                                    type: "button",
                                    className: "mg-it btn",
                                    onClick: () => d(!0),
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                "提醒地址",
                                                e.jsx("small", {
                                                    children: l.notify.urlSet
                                                        ? l.notify.url
                                                        : "填写 Bark、Server酱 等服务提供的地址，可推送到手机或微信。",
                                                }),
                                            ],
                                        }),
                                        e.jsx("span", { className: "mg-chev" }),
                                    ],
                                }),
                                e.jsxs("button", {
                                    type: "button",
                                    className: "mg-it btn",
                                    disabled: p === "test",
                                    onClick: () => i("test", os(), x),
                                    children: [
                                        e.jsx("span", {
                                            className: "tt",
                                            children: "发送测试提醒",
                                        }),
                                        e.jsx("span", {
                                            className: "v",
                                            children:
                                                p === "test" ? "正在发送" : "",
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("p", {
                            className: "mg-note",
                            children:
                                "危险级别的情况会立即通知；需要留意的情况同一类 30 分钟内最多通知一次，每小时最多 8 条。",
                        }),
                        e.jsx(B, { en: "RULES", children: "自动拦截规则" }),
                        e.jsx("div", {
                            className: "mg-grp",
                            children: (l.rules || []).map((v, f) =>
                                e.jsx(
                                    "div",
                                    {
                                        className: "mg-it",
                                        children: e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                v.label,
                                                e.jsxs("small", {
                                                    children: [
                                                        v.mins,
                                                        " 分钟内达到 ",
                                                        v.max,
                                                        " 次 · 暂封 ",
                                                        v.banMin >= 60
                                                            ? `${v.banMin / 60} 小时`
                                                            : `${v.banMin} 分钟`,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    },
                                    f,
                                ),
                            ),
                        }),
                        e.jsx("p", {
                            className: "mg-note",
                            children:
                                "同一地址 24 小时内再次触发时，封禁时长依次乘以 4，最长 24 小时。整站请求突增、报错增多、内存或硬盘不足、处理变慢、注册突增、多个地址同时异常时也会提醒。",
                        }),
                    ],
                }),
            e.jsx(X, {
                open: n,
                onClose: () => o(!1),
                title: "手动封禁",
                label: "IP 地址",
                placeholder: "例如 203.0.113.8",
                confirmLabel: "封禁 24 小时",
                note: "仅拦截该地址未登录的请求，24 小时后自动解除，也可以随时手动解除。",
                onSave: (v) => {
                    (o(!1), i("ban", ds(String(v).trim(), 24), "已封禁"));
                },
            }),
            e.jsx(X, {
                open: h,
                onClose: () => d(!1),
                title: "提醒地址",
                label: "地址",
                value: "",
                maxLength: 500,
                allowEmpty: !0,
                placeholder: "https://api.day.app/你的密钥/{title}/{body}",
                confirmLabel: "保存",
                note: "必须以 https 开头。地址中的 {title}、{body} 会替换为提醒的标题和内容；不含这两处时，以 JSON 方式发送。留空并保存即可取消。",
                onSave: (v) => {
                    (d(!1),
                        i(
                            "url",
                            ms(String(v || "").trim()),
                            String(v || "").trim()
                                ? "已保存提醒地址"
                                : "已取消提醒地址",
                        ));
                },
            }),
            e.jsx(ne, {
                open: !!c,
                onClose: () => a(null),
                title: "解除封禁",
                message: c ? `解除 ${c.ip} 的封禁？` : "",
                confirm: {
                    label: "解除",
                    onClick: () => {
                        const v = c == null ? void 0 : c.ip;
                        v && i("unban", us(v), "已解除");
                    },
                },
            }),
        ],
    });
}
const jt = [
        "截图无法辨认，请重新上传清晰的截图。",
        "材料与本轮要求不符。",
        "联系方式无法联系。",
    ],
    vt = ["重复提交或批量申请。", "转卖或转让注册码。", "提交虚假材料。"];
function We({ open: s, onClose: t, onConfirm: l, busy: r, contact: n = "" }) {
    const [o, c] = m.useState("");
    return (
        m.useEffect(() => {
            s && c("");
        }, [s]),
        e.jsx(le, {
            open: s,
            onClose: t,
            title: "拉黑",
            bare: !0,
            maxWidth: 340,
            children: e.jsxs("div", {
                className: "mg-sheet",
                children: [
                    n
                        ? e.jsxs("div", {
                              className: "mg-blk-who",
                              children: [
                                  e.jsx("span", { children: "QQ 号" }),
                                  e.jsx("b", {
                                      className: "mono",
                                      children: n,
                                  }),
                              ],
                          })
                        : null,
                    e.jsx("div", {
                        className: "mg-reasons",
                        children: vt.map((a) =>
                            e.jsx(
                                "button",
                                {
                                    type: "button",
                                    className: o === a ? "on" : "",
                                    onClick: () => c(a),
                                    children: a,
                                },
                                a,
                            ),
                        ),
                    }),
                    e.jsx("textarea", {
                        className: "mg-ipt ta",
                        rows: 2,
                        value: o,
                        onChange: (a) => c(a.target.value),
                        placeholder: "原因（选填，仅审核人员可见）",
                        maxLength: 200,
                    }),
                    e.jsx("button", {
                        type: "button",
                        className: "mg-btn danger",
                        disabled: r,
                        onClick: () => l(o.trim()),
                        children: "拉黑",
                    }),
                    e.jsx("p", {
                        className: "mg-note c",
                        children:
                            "拉黑后该 QQ 号不能再提交申请；待审的申请标为未通过，已通过但未注册的注册码将被收回。可在「黑名单」中取消。",
                    }),
                ],
            }),
        })
    );
}
function bt({ a: s, materials: t, onDone: l, onNeedName: r }) {
    var T;
    const n = R(),
        [o, c] = m.useState(!1),
        [a, h] = m.useState(!1),
        [d, p] = m.useState(null),
        [g, u] = m.useState(!1),
        [i, j] = m.useState(!1),
        [x, y] = m.useState(""),
        [b, S] = m.useState(null),
        [v, f] = Ie(),
        [w, L] = m.useState(!1),
        q = () => Le(s.id).then(p);
    m.useEffect(() => {
        s.status === "pending" && q().catch(() => {});
    }, [s.id]);
    const D = async () => {
            L(!0);
            try {
                await q();
            } catch (k) {
                n(E(k), "error");
            }
            L(!1);
        },
        H = (d == null ? void 0 : d.materials) || t || [],
        Q =
            (T = d == null ? void 0 : d.application) == null
                ? void 0
                : T.contact,
        C = m.useMemo(
            () =>
                H.filter((k) => k.type === "image").flatMap((k) =>
                    ((d == null ? void 0 : d.images) || [])
                        .filter((M) => M.field === k.id)
                        .map((M) => ({
                            src: M.src,
                            label: k.label,
                            field: k.id,
                        })),
                ),
            [d, H],
        ),
        O = (k) => {
            var _;
            const M =
                ((_ = k == null ? void 0 : k.payload) == null
                    ? void 0
                    : _.error) || (k == null ? void 0 : k.message);
            if (M === "review_name_required") {
                r == null || r();
                return;
            }
            (n(E(k), "error"),
                (M === "already_reviewed" || M === "contact_blocked") &&
                    (j(!1), l()));
        },
        U = async (k) => {
            u(!0);
            try {
                const M = await He({ application_id: s.id, reason: k });
                (c(!1),
                    n(M.revoked ? "已拉黑，未使用的注册码已收回" : "已拉黑"),
                    l());
            } catch (M) {
                O(M);
            }
            u(!1);
        },
        z = async () => {
            u(!0);
            try {
                (await Ye(Q || (await Le(s.id)).application.contact),
                    n("已取消拉黑"),
                    l());
            } catch (k) {
                n(E(k), "error");
            }
            u(!1);
        },
        A = async () => {
            u(!0);
            try {
                const k = await Us(s.id);
                (n(`已通过，注册码 ${ee(k.invite_code)}`), l());
            } catch (k) {
                O(k);
            }
            u(!1);
        },
        K = async () => {
            if (x.trim()) {
                u(!0);
                try {
                    (await Ks(s.id, x.trim()), j(!1), n("已标记为未通过"), l());
                } catch (k) {
                    O(k);
                }
                u(!1);
            }
        },
        Y = (k) =>
            ((d == null ? void 0 : d.images) || []).filter(
                (M) => M.field === k,
            );
    return e.jsxs(Oe, {
        title: `No. ${Pe(s.no)} · ROUND ${G(s.round)}`,
        className: "mg-win mg-rv",
        children: [
            e.jsxs("div", {
                className: "mg-rv-h",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsxs("b", {
                                className: "mono",
                                children: [s.view_hint, "-····"],
                            }),
                            e.jsxs("small", {
                                children: [de(s.created_at), " 提交"],
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        className: "mg-rv-pills",
                        children: [
                            s.blocked
                                ? e.jsx(ce, { children: "已拉黑" })
                                : null,
                            e.jsx(ce, {
                                k: s.status === "approved",
                                children:
                                    s.status === "pending"
                                        ? "待审"
                                        : As(s.status),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "mg-kv",
                children: [
                    e.jsx("span", { children: "联系方式" }),
                    e.jsx("b", {
                        children: e.jsxs("span", {
                            className: "mg-reveal",
                            children: [
                                Q || s.contact,
                                Q
                                    ? e.jsx("button", {
                                          type: "button",
                                          onClick: () => f(Q, "c"),
                                          children:
                                              v === "c" ? "已复制" : "复制",
                                      })
                                    : s.status !== "pending" &&
                                      e.jsx("button", {
                                          type: "button",
                                          disabled: w,
                                          onClick: D,
                                          children: w ? "读取中" : "查看",
                                      }),
                            ],
                        }),
                    }),
                ],
            }),
            H.filter((k) => k.id !== "contact").map((k) => {
                var M;
                return k.type === "image"
                    ? s.status === "pending" && s.files
                        ? e.jsxs(
                              "div",
                              {
                                  className: "mg-kv",
                                  children: [
                                      e.jsx("span", { children: k.label }),
                                      e.jsx("div", {
                                          className: "mg-thumbs",
                                          children: d
                                              ? Y(k.id).map((_, I) =>
                                                    e.jsx(
                                                        "button",
                                                        {
                                                            type: "button",
                                                            onClick: () =>
                                                                S(
                                                                    C.findIndex(
                                                                        (F) =>
                                                                            F.src ===
                                                                            _.src,
                                                                    ),
                                                                ),
                                                            children: e.jsx(
                                                                "img",
                                                                {
                                                                    src: _.src,
                                                                    alt: "",
                                                                },
                                                            ),
                                                        },
                                                        I,
                                                    ),
                                                )
                                              : Array.from(
                                                    {
                                                        length: Math.min(
                                                            3,
                                                            s.files,
                                                        ),
                                                    },
                                                    (_, I) => e.jsx("i", {}, I),
                                                ),
                                      }),
                                  ],
                              },
                              k.id,
                          )
                        : null
                    : (M = s.answers) != null && M[k.id]
                      ? e.jsxs(
                            "div",
                            {
                                className: "mg-kv",
                                children: [
                                    e.jsx("span", { children: k.label }),
                                    e.jsx("b", {
                                        className: "p",
                                        children: s.answers[k.id],
                                    }),
                                ],
                            },
                            k.id,
                        )
                      : null;
            }),
            s.status !== "pending" &&
                e.jsxs("div", {
                    className: "mg-kv",
                    children: [
                        e.jsx("span", { children: "审核人员" }),
                        e.jsxs("b", {
                            children: [
                                s.reviewer_name || s.reviewer || "—",
                                " · ",
                                de(s.reviewed_at),
                            ],
                        }),
                    ],
                }),
            s.status === "approved" &&
                e.jsxs("div", {
                    className: "mg-kv",
                    children: [
                        e.jsx("span", { children: "注册码" }),
                        e.jsxs("b", {
                            className: "mono",
                            children: [
                                ee(s.invite_code),
                                s.registered ? " · 已注册" : " · 未使用",
                            ],
                        }),
                    ],
                }),
            s.status === "rejected" &&
                e.jsxs("div", {
                    className: "mg-kv",
                    children: [
                        e.jsx("span", { children: "原因" }),
                        e.jsx("b", { className: "p", children: s.reason }),
                    ],
                }),
            s.status === "pending" &&
                e.jsxs("div", {
                    className: "mg-rv-acts",
                    children: [
                        e.jsx("button", {
                            type: "button",
                            className: "mg-btn ghost",
                            disabled: g,
                            onClick: () => {
                                (y(""), j(!0));
                            },
                            children: "不通过",
                        }),
                        e.jsx("button", {
                            type: "button",
                            className: "mg-btn",
                            disabled: g,
                            onClick: A,
                            children: "通过并发码",
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "mg-rv-foot",
                children: s.blocked
                    ? e.jsx("button", {
                          type: "button",
                          className: "mg-link sub",
                          disabled: g,
                          onClick: () => h(!0),
                          children: "取消拉黑",
                      })
                    : e.jsx("button", {
                          type: "button",
                          className: "mg-link sub",
                          disabled: g,
                          onClick: () => c(!0),
                          children: "拉黑此 QQ 号",
                      }),
            }),
            e.jsx(We, {
                open: o,
                onClose: () => c(!1),
                busy: g,
                contact: Q || "",
                onConfirm: U,
            }),
            e.jsx(ne, {
                open: a,
                onClose: () => h(!1),
                title: "取消拉黑",
                message:
                    "取消后该 QQ 号可以重新提交申请。已标为未通过的申请不会自动恢复。",
                confirm: { label: "取消拉黑", onClick: z },
            }),
            e.jsx(le, {
                open: i,
                onClose: () => j(!1),
                title: "不通过的原因",
                bare: !0,
                maxWidth: 340,
                children: e.jsxs("div", {
                    className: "mg-sheet",
                    children: [
                        e.jsx("div", {
                            className: "mg-reasons",
                            children: jt.map((k) =>
                                e.jsx(
                                    "button",
                                    {
                                        type: "button",
                                        className: x === k ? "on" : "",
                                        onClick: () => y(k),
                                        children: k,
                                    },
                                    k,
                                ),
                            ),
                        }),
                        e.jsx("textarea", {
                            className: "mg-ipt ta",
                            rows: 3,
                            value: x,
                            onChange: (k) => y(k.target.value),
                            placeholder: "也可以直接填写",
                            maxLength: 200,
                        }),
                        e.jsx("button", {
                            type: "button",
                            className: "mg-btn",
                            disabled: !x.trim() || g,
                            onClick: K,
                            children: "确定",
                        }),
                        e.jsx("p", {
                            className: "mg-note c",
                            children: "申请人用查看码查询时能看到这条原因。",
                        }),
                    ],
                }),
            }),
            e.jsx(Ue, { images: C, index: b, onClose: () => S(null) }),
        ],
    });
}
const ft = (s) => [`r${s.round}`, `第 ${G(s.round)} 轮`];
function Nt() {
    const s = R(),
        [t, l] = m.useState(""),
        r = t.replace(/[^0-9]/g, ""),
        [n, o] = m.useState(null),
        [c, a] = m.useState(null),
        [h, d] = m.useState(""),
        [p, g] = m.useState(!1),
        u = () =>
            Ws(r)
                .then((j) => o(j.blocks || []))
                .catch((j) => s(E(j), "error"));
    m.useEffect(() => {
        const j = setTimeout(u, r ? 300 : 0);
        return () => clearTimeout(j);
    }, [r]);
    const i = async (j) => {
        g(!0);
        try {
            const x = await He({ contact: h, reason: j });
            (d(""),
                s(x.revoked ? "已拉黑，未使用的注册码已收回" : "已拉黑"),
                u());
        } catch (x) {
            s(E(x), "error");
        }
        g(!1);
    };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("input", {
                className: "mg-ipt mg-search",
                value: t,
                onChange: (j) =>
                    l(j.target.value.replace(/[^0-9\s]/g, "").slice(0, 14)),
                placeholder: "按 QQ 号搜索",
                inputMode: "numeric",
                autoComplete: "off",
            }),
            e.jsx(B, {
                en: "BLOCKED",
                children: n
                    ? `黑名单 · ${n.length}${n.length >= 300 ? "+" : ""}`
                    : "黑名单",
            }),
            e.jsxs("div", {
                className: "mg-grp",
                children: [
                    !n &&
                        e.jsx("div", {
                            className: "mg-it",
                            children: e.jsx("span", {
                                className: "tt muted",
                                children: "正在读取…",
                            }),
                        }),
                    n &&
                        !n.length &&
                        e.jsx("div", {
                            className: "mg-it",
                            children: e.jsx("span", {
                                className: "tt muted",
                                children: r
                                    ? "黑名单中没有这个 QQ 号。"
                                    : "黑名单为空。",
                            }),
                        }),
                    n == null
                        ? void 0
                        : n.map((j) =>
                              e.jsxs(
                                  "button",
                                  {
                                      type: "button",
                                      className: "mg-it btn",
                                      onClick: () => a(j),
                                      children: [
                                          e.jsxs("span", {
                                              className: "tt",
                                              children: [
                                                  e.jsx("b", {
                                                      className: "mono",
                                                      children: j.contact,
                                                  }),
                                                  j.application_no
                                                      ? e.jsxs("em", {
                                                            className: "mg-tag",
                                                            children: [
                                                                "No. ",
                                                                Pe(
                                                                    j.application_no,
                                                                ),
                                                            ],
                                                        })
                                                      : null,
                                                  e.jsx("small", {
                                                      children: [
                                                          String(
                                                              j.reason || "",
                                                          ).replace(
                                                              /[。.]$/,
                                                              "",
                                                          ),
                                                          j.by_name,
                                                          ot(j.created_at),
                                                      ]
                                                          .filter(Boolean)
                                                          .join(" · "),
                                                  }),
                                              ],
                                          }),
                                          e.jsx("span", {
                                              className: "v",
                                              children: "取消",
                                          }),
                                      ],
                                  },
                                  j.contact,
                              ),
                          ),
                    e.jsxs("button", {
                        type: "button",
                        className: "mg-it btn",
                        onClick: () => d("ask"),
                        children: [
                            e.jsx("span", {
                                className: "mg-no add",
                                children: "+",
                            }),
                            e.jsx("span", {
                                className: "tt",
                                children: "添加 QQ 号",
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("p", {
                className: "mg-note",
                children:
                    "黑名单中的 QQ 号不能提交或重新提交申请，也不能被审核通过。所有审核人员共用这份名单。",
            }),
            e.jsx(X, {
                open: h === "ask",
                onClose: () => d(""),
                title: "添加到黑名单",
                label: "QQ 号",
                placeholder: "5–12 位数字",
                confirmLabel: "下一步",
                maxLength: 14,
                onSave: (j) => {
                    const x = String(j || "").replace(/[^0-9]/g, "");
                    if (!/^[1-9][0-9]{4,11}$/.test(x)) {
                        s("QQ 号格式不正确。", "error");
                        return;
                    }
                    d(x);
                },
            }),
            e.jsx(We, {
                open: !!h && h !== "ask",
                onClose: () => d(""),
                busy: p,
                contact: h !== "ask" ? h : "",
                onConfirm: i,
            }),
            e.jsx(ne, {
                open: !!c,
                onClose: () => a(null),
                title: "取消拉黑",
                message: c
                    ? `取消后 ${c.contact} 可以重新提交申请。已标为未通过的申请不会自动恢复。`
                    : "",
                confirm: {
                    label: "取消拉黑",
                    onClick: async () => {
                        const j = c == null ? void 0 : c.contact;
                        try {
                            (await Ye(j), s("已取消拉黑"), u());
                        } catch (x) {
                            s(E(x), "error");
                        }
                    },
                },
            }),
        ],
    });
}
function yt({ role: s, me: t, onBack: l, onChanged: r }) {
    var Q;
    const n = R(),
        o = [
            (t == null ? void 0 : t.can_codes) !== !1 && ["apply", "注册申请"],
            ((t == null ? void 0 : t.can_tavern) || s === "owner") && [
                "tavern",
                "酒馆许可",
            ],
        ].filter(Boolean),
        [c, a] = m.useState(((Q = o[0]) == null ? void 0 : Q[0]) || "apply");
    m.useEffect(() => {
        o.length && !o.some(([C]) => C === c) && a(o[0][0]);
    }, [t == null ? void 0 : t.can_codes, t == null ? void 0 : t.can_tavern]);
    const [h, d] = m.useState("pending"),
        [p, g] = m.useState("done"),
        [u, i] = m.useState(!0),
        [j, x] = m.useState(""),
        y = j.replace(/[^0-9]/g, ""),
        [b, S] = m.useState(null),
        [v, f] = m.useState(!1),
        w = h === "done" ? p : "pending",
        L = () => {
            c === "apply" &&
                h !== "blocks" &&
                Me(w, { q: y, mine: s === "owner" && u })
                    .then(S)
                    .catch((C) => n(E(C), "error"));
        };
    m.useEffect(() => {
        S(null);
        const C = setTimeout(L, y ? 300 : 0);
        return () => clearTimeout(C);
    }, [h, c, p, u, y]);
    const q = async (C) => {
        try {
            (await Bs(String(C || "").trim()), n("审核名称已保存"), f(!1), r());
        } catch (O) {
            n(E(O), "error");
        }
    };
    m.useEffect(() => {
        if (c !== "apply" || h !== "pending") return;
        const C = () => {
                document.hidden ||
                    (Me("pending", { q: y })
                        .then(S)
                        .catch(() => {}),
                    r());
            },
            O = setInterval(C, 2e4);
        return (
            document.addEventListener("visibilitychange", C),
            () => {
                (clearInterval(O),
                    document.removeEventListener("visibilitychange", C));
            }
        );
    }, [h, c, y]);
    const D = t == null ? void 0 : t.invite,
        H =
            s === "owner"
                ? "站主发码不设上限"
                : D != null && D.unlimited
                  ? "注册码不限量 · 在任期间有效"
                  : `剩余注册码名额 ${Math.max(0, ((D == null ? void 0 : D.quota) || 0) - ((D == null ? void 0 : D.used) || 0))} / ${(D == null ? void 0 : D.quota) ?? 0}`;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(ue, {
                title: "审核",
                role: s,
                onBack: l,
                sub: c === "tavern" ? "酒馆格式角色卡的导入导出许可" : H,
            }),
            o.length > 1 &&
                e.jsx("div", {
                    className: "mg-tabs-top",
                    children: e.jsx(te, { value: c, onChange: a, items: o }),
                }),
            e.jsx("div", {
                className: "mg-scroll",
                children:
                    c === "tavern"
                        ? e.jsx(et, {})
                        : e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("div", {
                                      className: "mg-grp mg-rname",
                                      children: e.jsxs("button", {
                                          type: "button",
                                          className: "mg-it btn",
                                          onClick: () => f(!0),
                                          children: [
                                              e.jsxs("span", {
                                                  className: "tt",
                                                  children: [
                                                      "审核名称",
                                                      e.jsx("small", {
                                                          children:
                                                              t != null &&
                                                              t.review_name
                                                                  ? "已通过的申请人可以看到，用于 QQ 群验证。"
                                                                  : "尚未设置。设置后才能通过申请。",
                                                      }),
                                                  ],
                                              }),
                                              e.jsx("span", {
                                                  className: `v${t != null && t.review_name ? "" : " muted"}`,
                                                  children:
                                                      (t == null
                                                          ? void 0
                                                          : t.review_name) ||
                                                      "设置",
                                              }),
                                              e.jsx("span", {
                                                  className: "mg-chev",
                                              }),
                                          ],
                                      }),
                                  }),
                                  e.jsx(te, {
                                      value: h,
                                      onChange: (C) => {
                                          (d(C), x(""));
                                      },
                                      items: [
                                          [
                                              "pending",
                                              `待审${t != null && t.pending ? ` ${t.pending}` : ""}`,
                                          ],
                                          ["done", "已处理"],
                                          ["blocks", "黑名单"],
                                      ],
                                  }),
                                  h === "blocks"
                                      ? e.jsx(Nt, {})
                                      : e.jsxs(e.Fragment, {
                                            children: [
                                                e.jsx("input", {
                                                    className:
                                                        "mg-ipt mg-search",
                                                    value: j,
                                                    onChange: (C) =>
                                                        x(
                                                            C.target.value
                                                                .replace(
                                                                    /[^0-9\s]/g,
                                                                    "",
                                                                )
                                                                .slice(0, 14),
                                                        ),
                                                    placeholder: "按 QQ 号搜索",
                                                    inputMode: "numeric",
                                                    autoComplete: "off",
                                                }),
                                                h === "done" &&
                                                    e.jsxs("div", {
                                                        className:
                                                            "mg-rv-filter",
                                                        children: [
                                                            e.jsx(te, {
                                                                value: p,
                                                                onChange: g,
                                                                items: [
                                                                    [
                                                                        "done",
                                                                        "全部",
                                                                    ],
                                                                    [
                                                                        "approved",
                                                                        "已通过",
                                                                    ],
                                                                    [
                                                                        "rejected",
                                                                        "未通过",
                                                                    ],
                                                                ],
                                                            }),
                                                            s === "owner" &&
                                                                e.jsx("span", {
                                                                    className:
                                                                        "mg-perm",
                                                                    children:
                                                                        e.jsx(
                                                                            "button",
                                                                            {
                                                                                type: "button",
                                                                                className:
                                                                                    u
                                                                                        ? "on"
                                                                                        : "",
                                                                                "aria-pressed":
                                                                                    u,
                                                                                onClick:
                                                                                    () =>
                                                                                        i(
                                                                                            !u,
                                                                                        ),
                                                                                children:
                                                                                    "只看我的",
                                                                            },
                                                                        ),
                                                                }),
                                                        ],
                                                    }),
                                                !b &&
                                                    e.jsx("div", {
                                                        className: "mg-empty",
                                                        children: "正在读取…",
                                                    }),
                                                b &&
                                                    !b.applications.length &&
                                                    e.jsx("div", {
                                                        className: "mg-empty",
                                                        children: y
                                                            ? "没有找到这个 QQ 号的申请。"
                                                            : h === "pending"
                                                              ? "没有待审核的申请。"
                                                              : s === "owner" &&
                                                                  !u
                                                                ? "暂无记录。"
                                                                : "你还没有审核过的申请。",
                                                    }),
                                                b &&
                                                    e.jsx(ve, {
                                                        items: b.applications,
                                                        groupOf: ft,
                                                        variant: "cards",
                                                        resetKey: `${h}:${p}:${y}`,
                                                        openAll:
                                                            h === "pending" ||
                                                            !!y,
                                                        keyOf: (C) =>
                                                            `${C.id}:${C.status}:${C.blocked}`,
                                                        render: (C) =>
                                                            e.jsx(bt, {
                                                                a: C,
                                                                materials:
                                                                    b.materials,
                                                                onNeedName:
                                                                    () => {
                                                                        (n(
                                                                            "请先设置审核名称",
                                                                            "error",
                                                                        ),
                                                                            f(
                                                                                !0,
                                                                            ));
                                                                    },
                                                                onDone: () => {
                                                                    (L(), r());
                                                                },
                                                            }),
                                                    }),
                                                b &&
                                                    e.jsxs("p", {
                                                        className: "mg-note",
                                                        children: [
                                                            h === "done"
                                                                ? (s ===
                                                                      "owner" &&
                                                                  !u
                                                                      ? "全部审核人员处理过的申请。"
                                                                      : "你审核过的申请。") +
                                                                  "申请人加入 QQ 群时会在验证信息中填写审核名称，可在此按 QQ 号核对。"
                                                                : "",
                                                            "截图在审核结束后立即删除，未审核的截图保留 30 天。申请中的文字材料在处理 30 天后清除，编号、联系方式、处理记录和注册码保留。",
                                                        ],
                                                    }),
                                            ],
                                        }),
                                  e.jsx(X, {
                                      open: v,
                                      onClose: () => f(!1),
                                      title: "审核名称",
                                      label: "名称",
                                      value:
                                          (t == null
                                              ? void 0
                                              : t.review_name) || "",
                                      maxLength: 16,
                                      placeholder: "1–16 个字",
                                      confirmLabel: "保存",
                                      note: "已通过的申请人会在申请进度中看到这个名称，加入 QQ 群时填写在验证信息中，由你按 QQ 号核对。名称不能与其他审核人员重复。",
                                      onSave: q,
                                  }),
                              ],
                          }),
            }),
        ],
    });
}
const _t = (s) => oe(s.created_at),
    kt = (s) => {
        const t = new Date(s);
        return `${t.getFullYear()}-${G(t.getMonth() + 1)}-${G(t.getDate())} ${G(t.getHours())}:${G(t.getMinutes())}`;
    };
function he(s, { onlyFree: t = !1 } = {}) {
    const l = [...(s || [])].sort(
            (c, a) => (c.batch_no || 0) - (a.batch_no || 0),
        ),
        r = t ? l.filter((c) => !c.used_at && !c.revoked_at) : l;
    if (!r.length) return "";
    const n = `LiToT 注册码 · ${kt(l[0].created_at)} · ${t ? `未使用 ${r.length} 条（本批共 ${l.length} 条）` : `共 ${r.length} 条`}`,
        o = l[0].note ? `备注：${l[0].note}` : "";
    return [
        n,
        o,
        "",
        r.map((c) => `第 ${c.batch_no || "?"} 条：${ee(c.code)}`).join(`

`),
    ].filter((c, a) => c || a === 2).join(`
`);
}
function wt({ role: s, me: t, onBack: l, onChanged: r }) {
    const n = R(),
        [o, c] = m.useState("invite"),
        [a, h] = m.useState(null),
        [d, p] = m.useState(!1),
        [g, u] = m.useState(null),
        [i, j] = m.useState(!1),
        [x, y] = m.useState(""),
        [b, S] = m.useState(null),
        [v, f] = m.useState(null),
        [w, L] = Ie(),
        [q, D] = m.useState(!1),
        [H, Q] = m.useState(10),
        [C, O] = m.useState(""),
        [U, z] = m.useState(null),
        [A, K] = m.useState(null),
        Y = () =>
            Rs(o)
                .then((N) => h(N.codes || []))
                .catch((N) => n(E(N), "error"));
    m.useEffect(() => {
        (h(null), Y());
    }, [o]);
    const T = t == null ? void 0 : t[o],
        k = s === "owner" || !!(T != null && T.unlimited),
        M = k
            ? null
            : Math.max(
                  0,
                  ((T == null ? void 0 : T.quota) || 0) -
                      ((T == null ? void 0 : T.used) || 0),
              ),
        _ = async (N) => {
            var $, V;
            p(!0);
            try {
                const P = await qs({ kind: o, ...N });
                (u(
                    o === "reset"
                        ? {
                              kind: o,
                              code: P.code,
                              handle: ($ = P.reset) == null ? void 0 : $.handle,
                              restore:
                                  ((V = P.reset) == null ? void 0 : V.kind) ===
                                  "restore",
                          }
                        : { kind: o, code: P.invite.code },
                ),
                    Y(),
                    r());
            } catch (P) {
                n(E(P), "error");
            }
            p(!1);
        },
        I = async () => {
            var N;
            p(!0);
            try {
                const $ = await Os(H, C.trim());
                (D(!1), z($.codes || []), Y(), r());
            } catch ($) {
                n(
                    ((N = $ == null ? void 0 : $.data) == null
                        ? void 0
                        : N.error) === "quota_short" || /quota_short/.test(E($))
                        ? "剩余名额不够这一批"
                        : E($),
                    "error",
                );
            }
            p(!1);
        },
        F = async (N) => {
            try {
                const $ = await Qs(N);
                (n(`已撤回 ${$.revoked} 张，名额已退回`), Y(), r());
            } catch ($) {
                n(
                    /not_revokable/.test(E($))
                        ? "这一批没有可撤回的码（都已使用或已撤回）"
                        : E($),
                    "error",
                );
            }
        },
        J = (() => {
            const N = new Map();
            for (const $ of a || [])
                $.batch_id &&
                    N.set($.batch_id, [...(N.get($.batch_id) || []), $]);
            return [...N.entries()].map(([$, V]) => ({
                id: $,
                codes: V.sort((P, Xe) => P.batch_no - Xe.batch_no),
            }));
        })(),
        ae = (N) =>
            N.used_at
                ? o === "reset"
                    ? "已使用"
                    : "已注册"
                : N.revoked_at
                  ? "已撤回"
                  : o === "reset" && new Date(N.expires_at) < new Date()
                    ? "已过期"
                    : "未使用";
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(ue, {
                title: "发码",
                role: s,
                onBack: l,
                sub:
                    o === "reset"
                        ? "重置密码或恢复已注销的账号"
                        : "用于注册新账号",
            }),
            e.jsx("div", {
                className: "mg-tabs-top",
                children: e.jsx(te, {
                    value: o,
                    onChange: c,
                    items: [
                        ["invite", "注册码"],
                        ["reset", "重置码"],
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "mg-scroll",
                children: [
                    e.jsxs("div", {
                        className: "mg-quota",
                        children: [
                            e.jsxs("div", {
                                className: "mg-quota-a",
                                children: [
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("span", {
                                                children: "QUOTA",
                                            }),
                                            e.jsxs("b", {
                                                children: [
                                                    M ?? "∞",
                                                    !k &&
                                                        e.jsxs("em", {
                                                            children: [
                                                                " / ",
                                                                (T == null
                                                                    ? void 0
                                                                    : T.quota) ??
                                                                    0,
                                                            ],
                                                        }),
                                                ],
                                            }),
                                            e.jsx("small", {
                                                children:
                                                    s === "owner"
                                                        ? `站主不设上限 · 已发 ${(T == null ? void 0 : T.used) ?? 0}`
                                                        : k
                                                          ? `不限量 · 在任期间有效 · 已发 ${(T == null ? void 0 : T.used) ?? 0}`
                                                          : "剩余名额 · 由站主分配",
                                            }),
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: "mg-quota-ic",
                                        children: e.jsx(hs, {
                                            size: 34,
                                            fill: "var(--card, #fff)",
                                        }),
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mg-quota-b",
                                children: [
                                    e.jsx("button", {
                                        type: "button",
                                        className: "mg-btn",
                                        disabled: d || M === 0,
                                        onClick: () =>
                                            o === "reset"
                                                ? (y(""), j(!0))
                                                : _({}),
                                        children:
                                            M === 0
                                                ? "名额已用完"
                                                : o === "reset"
                                                  ? "生成一张重置码"
                                                  : "生成一张注册码",
                                    }),
                                    o === "invite" &&
                                        e.jsx("button", {
                                            type: "button",
                                            className: "mg-btn ghost",
                                            disabled: d || M === 0,
                                            onClick: () => {
                                                (Q(
                                                    M == null
                                                        ? 10
                                                        : Math.max(
                                                              1,
                                                              Math.min(10, M),
                                                          ),
                                                ),
                                                    O(""),
                                                    D(!0));
                                            },
                                            children: "批量生成",
                                        }),
                                ],
                            }),
                        ],
                    }),
                    o === "invite" &&
                        J.length > 0 &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsxs(B, {
                                    en: "BATCHES",
                                    children: [
                                        "批量发出的 · ",
                                        J.length,
                                        " 批",
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "mg-grp",
                                    children: J.map((N) => {
                                        const $ = N.codes.filter(
                                                (P) =>
                                                    !P.used_at && !P.revoked_at,
                                            ).length,
                                            V = N.codes.filter(
                                                (P) => P.used_at,
                                            ).length;
                                        return e.jsxs(
                                            "button",
                                            {
                                                type: "button",
                                                className: `mg-it btn mg-code${$ ? "" : " off"}`,
                                                onClick: () => K(N),
                                                children: [
                                                    e.jsxs("span", {
                                                        className: "tt",
                                                        children: [
                                                            e.jsxs("b", {
                                                                children: [
                                                                    de(
                                                                        N
                                                                            .codes[0]
                                                                            .created_at,
                                                                    ),
                                                                    " · ",
                                                                    N.codes
                                                                        .length,
                                                                    " 张",
                                                                ],
                                                            }),
                                                            e.jsx("small", {
                                                                children: [
                                                                    N.codes[0]
                                                                        .note &&
                                                                        `备注：${N.codes[0].note}`,
                                                                    `未使用 ${$}`,
                                                                    V &&
                                                                        `已注册 ${V}`,
                                                                    N.codes
                                                                        .length -
                                                                        $ -
                                                                        V >
                                                                        0 &&
                                                                        `已撤回 ${N.codes.length - $ - V}`,
                                                                ]
                                                                    .filter(
                                                                        Boolean,
                                                                    )
                                                                    .join(
                                                                        " · ",
                                                                    ),
                                                            }),
                                                        ],
                                                    }),
                                                    e.jsx(ce, {
                                                        k: !$,
                                                        children: $
                                                            ? "可发"
                                                            : "已用完",
                                                    }),
                                                ],
                                            },
                                            N.id,
                                        );
                                    }),
                                }),
                            ],
                        }),
                    e.jsxs(B, {
                        en: "ISSUED",
                        children: [
                            "我发出的 · ",
                            (a == null ? void 0 : a.length) ?? 0,
                        ],
                    }),
                    (!a || !a.length) &&
                        e.jsxs("div", {
                            className: "mg-grp",
                            children: [
                                !a &&
                                    e.jsx("div", {
                                        className: "mg-it",
                                        children: e.jsx("span", {
                                            className: "tt",
                                            children: "正在读取…",
                                        }),
                                    }),
                                a &&
                                    !a.length &&
                                    e.jsx("div", {
                                        className: "mg-it",
                                        children: e.jsxs("span", {
                                            className: "tt muted",
                                            children: [
                                                "还没有发过",
                                                o === "reset"
                                                    ? "重置码"
                                                    : "注册码",
                                                "。",
                                            ],
                                        }),
                                    }),
                            ],
                        }),
                    !!(a != null && a.length) &&
                        e.jsx(ve, {
                            items: a,
                            groupOf: _t,
                            resetKey: o,
                            render: (N) => {
                                const $ = ae(N);
                                return e.jsxs("button", {
                                    type: "button",
                                    className: `mg-it btn mg-code${N.revoked_at ? " off" : ""}`,
                                    onClick: () => S(N),
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                e.jsx("b", {
                                                    className: "mono",
                                                    children:
                                                        o === "reset"
                                                            ? N.handle
                                                            : ee(N.code),
                                                }),
                                                e.jsx("small", {
                                                    children: [
                                                        N.batch_id &&
                                                            `批量 · 第 ${N.batch_no} 条`,
                                                        N.note
                                                            ? `备注：${N.note}`
                                                            : N.used_handle
                                                              ? `注册为 ${N.used_handle}`
                                                              : `${de(N.created_at)} 发出`,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(" · "),
                                                }),
                                            ],
                                        }),
                                        e.jsx(ce, {
                                            k: $ === "已注册" || $ === "已使用",
                                            children: $,
                                        }),
                                    ],
                                });
                            },
                        }),
                    e.jsxs("p", {
                        className: "mg-note",
                        children: [
                            "点一张码可以复制、写备注或撤回；已使用的码不能撤回。",
                            o === "reset"
                                ? "重置码只在生成时显示一次，24 小时内有效。"
                                : "",
                        ],
                    }),
                ],
            }),
            e.jsx(fe, {
                open: !!b,
                onClose: () => S(null),
                message: b
                    ? o === "reset"
                        ? `${b.handle} 的重置码`
                        : ee(b.code)
                    : "",
                actions: b
                    ? [
                          o === "invite" && {
                              label: "复制",
                              onClick: () => {
                                  (L(ee(b.code)), n("已复制"));
                              },
                          },
                          {
                              label: b.note ? "修改备注" : "写备注",
                              onClick: () => f(b),
                          },
                          !b.used_at &&
                              !b.revoked_at && {
                                  label: "撤回",
                                  destructive: !0,
                                  onClick: async () => {
                                      try {
                                          (await ps(o, b.id),
                                              n("已撤回，名额已退回"),
                                              Y(),
                                              r());
                                      } catch (N) {
                                          n(E(N), "error");
                                      }
                                  },
                              },
                      ].filter(Boolean)
                    : [],
            }),
            e.jsx(X, {
                open: !!v,
                onClose: () => f(null),
                title: "备注",
                label: "备注",
                value: (v == null ? void 0 : v.note) || "",
                placeholder: "例如发给谁",
                allowEmpty: !0,
                onSave: async (N) => {
                    try {
                        (await xs(o, v.id, N), Y());
                    } catch ($) {
                        n(E($), "error");
                    }
                },
            }),
            e.jsx(X, {
                open: i,
                onClose: () => j(!1),
                title: "生成重置码",
                label: "用户名",
                value: x,
                placeholder: "需要重置密码或恢复的账号",
                note: "账号仍在时生成重置码；账号已被注销时生成恢复码。",
                confirmLabel: "生成",
                onSave: (N) => _({ handle: N.toLowerCase() }),
            }),
            e.jsx(le, {
                open: q,
                onClose: () => D(!1),
                title: "批量生成注册码",
                bare: !0,
                maxWidth: 330,
                children: e.jsxs("div", {
                    className: "mg-sheet",
                    children: [
                        e.jsxs("div", {
                            className: "mg-fl row",
                            children: [
                                e.jsx("b", { children: "数量" }),
                                e.jsx(ye, {
                                    value: H,
                                    min: 1,
                                    max:
                                        M == null
                                            ? 100
                                            : Math.max(1, Math.min(100, M)),
                                    onChange: (N) =>
                                        Q(
                                            Math.max(
                                                1,
                                                Math.min(M ?? 100, 100, N),
                                            ),
                                        ),
                                }),
                            ],
                        }),
                        e.jsxs("label", {
                            className: "mg-fl",
                            children: [
                                e.jsx("b", { children: "备注" }),
                                e.jsx("input", {
                                    className: "mg-ipt",
                                    value: C,
                                    maxLength: 60,
                                    placeholder: "选填，例如这一批发给谁",
                                    onChange: (N) => O(N.target.value),
                                }),
                            ],
                        }),
                        e.jsx("button", {
                            type: "button",
                            className: "mg-btn",
                            disabled: d,
                            onClick: I,
                            children: d ? "正在生成…" : `生成 ${H} 张`,
                        }),
                    ],
                }),
            }),
            e.jsx(le, {
                open: !!U,
                onClose: () => z(null),
                title: `注册码 · ${(U == null ? void 0 : U.length) || 0} 张`,
                bare: !0,
                maxWidth: 340,
                children:
                    U &&
                    e.jsxs("div", {
                        className: "mg-sheet",
                        children: [
                            e.jsx("pre", {
                                className: "mg-batch",
                                children: he(U),
                            }),
                            e.jsx("button", {
                                type: "button",
                                className: "mg-btn",
                                onClick: () => L(he(U), "b"),
                                children: w === "b" ? "已复制" : "复制整批",
                            }),
                        ],
                    }),
            }),
            e.jsx(fe, {
                open: !!A,
                onClose: () => K(null),
                message: A
                    ? `${de(A.codes[0].created_at)} 这一批 · ${A.codes.length} 张`
                    : "",
                actions: A
                    ? [
                          A.codes.some((N) => !N.used_at && !N.revoked_at) && {
                              label: "复制未使用的",
                              onClick: () => {
                                  (L(he(A.codes, { onlyFree: !0 })),
                                      n("已复制"));
                              },
                          },
                          {
                              label: "复制整批",
                              onClick: () => {
                                  (L(he(A.codes)), n("已复制"));
                              },
                          },
                          A.codes.some((N) => !N.used_at && !N.revoked_at) && {
                              label: "撤回整批（未使用的）",
                              destructive: !0,
                              onClick: () => {
                                  window.confirm(
                                      `撤回这一批里还没使用的 ${A.codes.filter((N) => !N.used_at && !N.revoked_at).length} 张？已注册的不受影响。`,
                                  ) && F(A.id);
                              },
                          },
                      ].filter(Boolean)
                    : [],
            }),
            e.jsx(le, {
                open: !!g,
                onClose: () => u(null),
                title:
                    (g == null ? void 0 : g.kind) === "reset"
                        ? g.restore
                            ? "恢复码"
                            : "重置码"
                        : "注册码",
                bare: !0,
                maxWidth: 330,
                children:
                    g &&
                    e.jsxs("div", {
                        className: "mg-sheet",
                        children: [
                            e.jsx("div", {
                                className: "mg-minted mono",
                                children:
                                    g.kind === "reset"
                                        ? g.code.replace(/(.{4})(?=.)/g, "$1-")
                                        : ee(g.code),
                            }),
                            e.jsx("button", {
                                type: "button",
                                className: "mg-btn",
                                onClick: () =>
                                    L(
                                        g.kind === "reset"
                                            ? g.code
                                            : ee(g.code),
                                        "m",
                                    ),
                                children: w === "m" ? "已复制" : "复制",
                            }),
                            e.jsx("p", {
                                className: "mg-note c",
                                children:
                                    g.kind === "reset"
                                        ? `仅可使用一次，24 小时内有效，只显示这一次。用于 ${g.handle}。`
                                        : "仅可使用一次。",
                            }),
                        ],
                    }),
            }),
        ],
    });
}
const Ge = {
        line: "一行文字",
        text: "段落",
        image: "图片",
        choice: "选项",
        verify: "手写核对",
    },
    ze = (s) =>
        [
            Ge[s.type],
            s.required ? "必填" : "选填",
            s.type === "image" ? `最多 ${s.max || 3} 张` : "",
            s.id === "contact" ? "仅用于联系" : "",
            s.note ? "有备注" : "",
        ]
            .filter(Boolean)
            .join(" · ");
function _e({
    value: s,
    onChange: t,
    maxLength: l,
    rows: r = 4,
    placeholder: n,
    className: o = "",
}) {
    const c = m.useRef(null),
        [a, h] = m.useState(!1);
    m.useEffect(() => {
        const p = c.current;
        p &&
            ((p.style.height = "auto"),
            (p.style.height = `${p.scrollHeight + 2}px`));
    }, [s]);
    const d = (p) => {
        const g = c.current,
            u = g ? (g.selectionStart ?? s.length) : s.length,
            i = Is(s, u, p);
        i.value.length > l ||
            (t(i.value),
            requestAnimationFrame(() => {
                g && (g.focus(), g.setSelectionRange(i.caret, i.caret));
            }));
    };
    return e.jsxs("div", {
        className: `mg-ned ${o}`,
        children: [
            e.jsxs("div", {
                className: "mg-ned-bar",
                children: [
                    Se.map(([p, g]) =>
                        e.jsxs(
                            "button",
                            {
                                type: "button",
                                onMouseDown: (u) => u.preventDefault(),
                                onClick: () => d(p),
                                children: [
                                    e.jsx("b", {
                                        className: "mono",
                                        children: p,
                                    }),
                                    g,
                                ],
                            },
                            p,
                        ),
                    ),
                    e.jsx("button", {
                        type: "button",
                        className: `q${a ? " on" : ""}`,
                        onClick: () => h(!a),
                        "aria-label": "写法说明",
                        children: "?",
                    }),
                ],
            }),
            a &&
                e.jsxs("div", {
                    className: "mg-ned-help",
                    children: [
                        Se.map(([p, g, u]) =>
                            e.jsxs(
                                "div",
                                {
                                    children: [
                                        e.jsx("b", {
                                            className: "mono",
                                            children: p,
                                        }),
                                        e.jsxs("span", {
                                            children: [g, " · ", u],
                                        }),
                                    ],
                                },
                                p,
                            ),
                        ),
                        e.jsxs("div", {
                            children: [
                                e.jsx("b", {
                                    className: "mono",
                                    children: "**",
                                }),
                                e.jsx("span", {
                                    children: "行内加粗 · 例如 **拉黑账号**",
                                }),
                            ],
                        }),
                        e.jsx("p", {
                            children:
                                "点按钮会在光标所在行插入；行首的符号可以直接打，全角半角都行。一个符号都不用时和以前一样显示。",
                        }),
                    ],
                }),
            e.jsx("textarea", {
                ref: c,
                className: "mg-ipt ta",
                rows: r,
                value: s,
                maxLength: l,
                placeholder: n,
                onChange: (p) => t(p.target.value),
            }),
            e.jsxs("div", {
                className: "mg-ned-n mono",
                children: [s.length, " / ", l],
            }),
        ],
    });
}
function Ve({ m: s, onClose: t, onSave: l, onDelete: r }) {
    const [n, o] = m.useState(s);
    if ((m.useEffect(() => o(s), [s]), !n))
        return e.jsx(le, { open: !1, onClose: t });
    const c = n.id === "contact";
    return e.jsx(le, {
        open: !!s,
        onClose: t,
        title: s != null && s.isNew ? "添加材料" : "编辑材料",
        bare: !0,
        maxWidth: 340,
        children: e.jsxs("div", {
            className: "mg-sheet",
            children: [
                e.jsxs("label", {
                    className: "mg-fl",
                    children: [
                        e.jsx("b", { children: "名称" }),
                        e.jsx("input", {
                            className: "mg-ipt",
                            value: n.label,
                            maxLength: 30,
                            onChange: (a) => o({ ...n, label: a.target.value }),
                        }),
                    ],
                }),
                e.jsxs("label", {
                    className: "mg-fl",
                    children: [
                        e.jsx("b", { children: "说明" }),
                        e.jsx("input", {
                            className: "mg-ipt",
                            value: n.hint || "",
                            maxLength: 60,
                            placeholder: "选填，显示在名称右侧",
                            onChange: (a) => o({ ...n, hint: a.target.value }),
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "mg-fl",
                    children: [
                        e.jsx("b", { children: "备注" }),
                        e.jsx(_e, {
                            value: n.note || "",
                            maxLength: 800,
                            rows: 5,
                            placeholder: `选填，显示在该项下方，例如
1. 支付宝年龄与 QQ 主页同屏
> 非年龄信息可打码`,
                            onChange: (a) => o({ ...n, note: a }),
                        }),
                    ],
                }),
                !c &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsxs("div", {
                                className: "mg-fl",
                                children: [
                                    e.jsx("b", { children: "类型" }),
                                    e.jsx(te, {
                                        value: n.type,
                                        onChange: (a) => o({ ...n, type: a }),
                                        items: Object.entries(Ge),
                                    }),
                                ],
                            }),
                            n.type === "image" &&
                                e.jsxs("div", {
                                    className: "mg-fl row",
                                    children: [
                                        e.jsx("b", { children: "最多张数" }),
                                        e.jsx(ye, {
                                            value: n.max || 3,
                                            min: 1,
                                            max: 6,
                                            onChange: (a) =>
                                                o({
                                                    ...n,
                                                    max: Math.min(6, a),
                                                }),
                                        }),
                                    ],
                                }),
                            n.type === "verify" &&
                                e.jsxs("label", {
                                    className: "mg-fl",
                                    children: [
                                        e.jsx("b", {
                                            children: "需要照抄的内容",
                                        }),
                                        e.jsx("textarea", {
                                            className: "mg-ipt ta",
                                            rows: 3,
                                            value: n.phrase || "",
                                            maxLength: 200,
                                            placeholder:
                                                "例如：我保证自己是已满 18 岁女性，遵守群内聊天规范。",
                                            onChange: (a) =>
                                                o({
                                                    ...n,
                                                    phrase: a.target.value,
                                                }),
                                        }),
                                    ],
                                }),
                            n.type === "choice" &&
                                e.jsxs("label", {
                                    className: "mg-fl",
                                    children: [
                                        e.jsx("b", { children: "选项" }),
                                        e.jsx("textarea", {
                                            className: "mg-ipt ta",
                                            rows: 3,
                                            value: (n.options || []).join(`
`),
                                            placeholder: "每行一个选项",
                                            onChange: (a) =>
                                                o({
                                                    ...n,
                                                    options: a.target.value
                                                        .split(`
`),
                                                }),
                                        }),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "mg-fl row",
                                children: [
                                    e.jsx("b", { children: "必填" }),
                                    e.jsx(me, {
                                        on: !!n.required,
                                        onChange: (a) =>
                                            o({ ...n, required: a }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                e.jsx("button", {
                    type: "button",
                    className: "mg-btn",
                    disabled:
                        !n.label.trim() ||
                        (n.type === "verify" && !String(n.phrase || "").trim()),
                    onClick: () =>
                        l({
                            ...n,
                            label: n.label.trim(),
                            options: (n.options || [])
                                .map((a) => a.trim())
                                .filter(Boolean),
                        }),
                    children: "完成",
                }),
                !c &&
                    !(s != null && s.isNew) &&
                    e.jsx("button", {
                        type: "button",
                        className: "mg-btn danger",
                        onClick: r,
                        children: "删除这项材料",
                    }),
                c &&
                    e.jsx("p", {
                        className: "mg-note c",
                        children:
                            "联系方式固定为第一项，必填，仅用于联系申请人。",
                    }),
            ],
        }),
    });
}
const St = (s) => {
        const t = String(s || "").trim();
        if (!t) return "";
        try {
            return new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`).origin;
        } catch {
            return "";
        }
    },
    Be = (s) => {
        if (!s) return "";
        const t = new Date(s);
        if (Number.isNaN(t.getTime())) return "";
        const l = (r) => String(r).padStart(2, "0");
        return `${t.getFullYear()}-${l(t.getMonth() + 1)}-${l(t.getDate())}T${l(t.getHours())}:${l(t.getMinutes())}`;
    },
    je = (s) => (s ? new Date(s).toISOString() : null),
    Re = (s) => ({
        ...s,
        opens_at: je(s.opens_at),
        closes_at: je(s.closes_at),
        submit_cap: s.submit_cap < 0 ? null : s.submit_cap,
    }),
    Ct = (s, t, l = 0, r = Date.now()) =>
        s.open
            ? s.opens_at && new Date(s.opens_at).getTime() > r
                ? "upcoming"
                : s.closes_at && new Date(s.closes_at).getTime() <= r
                  ? "ended"
                  : s.quota >= 0 && s.quota - t <= 0
                    ? "full"
                    : s.submit_cap >= 0 && l >= s.submit_cap
                      ? "capped"
                      : "open"
            : "closed",
    pe = (s) => {
        var t, l, r, n;
        return {
            open: s.opened,
            quota: s.quota,
            submit_cap: s.submit_cap == null ? -1 : s.submit_cap,
            opens_at: Be(s.opens_at),
            closes_at: Be(
                s.closes_at ||
                    (s.deadline ? `${s.deadline}T23:59:00+08:00` : null),
            ),
            notice: s.notice,
            materials: s.materials,
            handout: {
                site_url: ((t = s.handout) == null ? void 0 : t.site_url) || "",
                qq_group: ((l = s.handout) == null ? void 0 : l.qq_group) || "",
                note: ((r = s.handout) == null ? void 0 : r.note) || "",
                site_private:
                    ((n = s.handout) == null ? void 0 : n.site_private) !== !1,
            },
        };
    },
    qe = (s) => {
        const t = Math.max(0, Math.floor(s / 6e4)),
            l = Math.floor(t / 1440),
            r = Math.floor((t % 1440) / 60),
            n = t % 60;
        return l ? `${l} 天 ${r} 小时` : r ? `${r} 小时 ${n} 分` : `${n} 分钟`;
    };
function $t({ live: s, onQuick: t, onCloseNow: l }) {
    const r = s.counts || {},
        n = s.state || (s.open ? "open" : "closed"),
        [o, c] = m.useState(Date.now());
    (m.useEffect(() => {
        const g = setInterval(() => c(Date.now()), 3e4);
        return () => clearInterval(g);
    }, []),
        m.useEffect(() => c(Date.now()), [s]));
    const a = s.closes_at ? new Date(s.closes_at).getTime() : 0,
        h = s.opens_at ? new Date(s.opens_at).getTime() : 0,
        d =
            n === "upcoming"
                ? `距开放 ${qe(h - o)}`
                : a && a > o
                  ? `距截止 ${qe(a - o)}`
                  : a
                    ? `已于 ${se(s.closes_at)} 截止`
                    : "截止时间不限",
        p = (g) =>
            t(
                { closes_at: new Date(Math.max(a || 0, o) + g).toISOString() },
                `截止时间已延后至 ${se(Math.max(a || 0, o) + g)}`,
            );
    return e.jsxs("div", {
        className: "mg-live",
        children: [
            e.jsxs("div", {
                className: "mg-live-h",
                children: [
                    e.jsx("span", { children: "LIVE · 每 15 秒更新" }),
                    e.jsx(ce, {
                        dot: n === "open" || n === "upcoming",
                        k: !1,
                        children: Fe[n] || "未开放",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "mg-live-n",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("span", { children: "已投递" }),
                            e.jsxs("b", {
                                children: [
                                    r.submitted ?? 0,
                                    s.submit_cap != null &&
                                        e.jsxs("em", {
                                            children: [" / ", s.submit_cap],
                                        }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsx("span", { children: "待审" }),
                            e.jsx("b", { children: r.pending ?? 0 }),
                        ],
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsx("span", { children: "已通过" }),
                            e.jsxs("b", {
                                children: [
                                    r.approved ?? 0,
                                    e.jsxs("em", {
                                        children: [
                                            " / ",
                                            s.quota < 0 ? "不限" : s.quota,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "mg-live-m",
                children: [
                    "近 1 小时 +",
                    r.last_hour ?? 0,
                    " · 今天 +",
                    r.today ?? 0,
                    " · ",
                    d,
                ],
            }),
            e.jsxs("div", {
                className: "mg-live-q",
                children: [
                    s.quota >= 0 &&
                        e.jsx("button", {
                            type: "button",
                            onClick: () =>
                                t(
                                    { quota: s.quota + 10 },
                                    `通过名额已增加到 ${s.quota + 10}`,
                                ),
                            children: "通过名额 +10",
                        }),
                    s.submit_cap != null &&
                        e.jsx("button", {
                            type: "button",
                            onClick: () =>
                                t(
                                    { submit_cap: s.submit_cap + 20 },
                                    `投递上限已增加到 ${s.submit_cap + 20}`,
                                ),
                            children: "投递上限 +20",
                        }),
                    a > 0 &&
                        e.jsx("button", {
                            type: "button",
                            onClick: () => p(36e5),
                            children: "延后 1 小时",
                        }),
                    a > 0 &&
                        e.jsx("button", {
                            type: "button",
                            onClick: () => p(864e5),
                            children: "延后 1 天",
                        }),
                    s.opened &&
                        (!a || a > o) &&
                        e.jsx("button", {
                            type: "button",
                            className: "dst",
                            onClick: l,
                            children: "立即截止",
                        }),
                ],
            }),
        ],
    });
}
function Mt({ role: s, me: t, onBack: l }) {
    var k, M;
    const r = R(),
        [n, o] = m.useState(null),
        [c, a] = m.useState(null),
        [h, d] = m.useState(""),
        [p, g] = m.useState("form"),
        [u, i] = m.useState(null),
        [j, x] = m.useState(!1),
        [y, b] = m.useState(!1),
        [S, v] = m.useState(null),
        f = () =>
            Ne()
                .then((_) => {
                    (o(_), a(pe(_)), v(_));
                })
                .catch((_) => r(E(_), "error"));
    (m.useEffect(() => {
        f();
    }, []),
        m.useEffect(() => {
            const _ = setInterval(() => {
                document.hidden ||
                    Ne()
                        .then(v)
                        .catch(() => {});
            }, 15e3);
            return () => clearInterval(_);
        }, []));
    const w = async (_, I) => {
            try {
                const F = await Ee(_),
                    J = pe(F);
                (o(F),
                    v(F),
                    a((ae) => ({
                        ...ae,
                        ...Object.fromEntries(
                            Object.keys(_).map((N) => [N, J[N]]),
                        ),
                    })),
                    r(I));
            } catch (F) {
                r(E(F), "error");
            }
        },
        [L, q] = m.useState(!1),
        D = n && c && JSON.stringify(pe(n)) !== JSON.stringify(c),
        H = async () => {
            x(!0);
            try {
                const _ = await Ee(Re(c));
                (o(_), a(pe(_)), r("已保存"));
            } catch (_) {
                r(E(_), "error");
            }
            x(!1);
        },
        Q = async () => {
            try {
                (await Fs(Re(c)), r("已开始新一轮"), f());
            } catch (_) {
                r(E(_), "error");
            }
        },
        C = c == null ? void 0 : c.handout,
        O = c && (St(C.site_url) || n.default_site),
        U = c && {
            no: 12,
            round: n.round,
            status: "approved",
            created_at: new Date(Date.now() - 864e5).toISOString(),
            reviewed_at: new Date().toISOString(),
            invite_code: "AB12CD34",
            register_url: O ? `${O}/?invite=AB12CD34` : "",
            handout: {
                site_url: O,
                qq_group: C.qq_group.replace(/\D/g, ""),
                note: C.note.trim(),
                site_private: C.site_private,
            },
            reviewer_name: (t == null ? void 0 : t.review_name) || "审核名称",
        },
        z =
            ((k = n == null ? void 0 : n.counts) == null
                ? void 0
                : k.approved) || 0,
        A =
            ((M = n == null ? void 0 : n.counts) == null
                ? void 0
                : M.submitted) || 0,
        K = c && Ct(c, z, A),
        Y = !!(
            c != null &&
            c.opens_at &&
            c != null &&
            c.closes_at &&
            new Date(c.closes_at) <= new Date(c.opens_at)
        ),
        T = c && {
            round: n.round,
            open: K === "open",
            opened: c.open,
            state: K,
            opens_at: je(c.opens_at),
            closes_at: je(c.closes_at),
            quota: c.quota < 0 ? null : c.quota,
            unlimited: c.quota < 0,
            remaining: c.quota < 0 ? null : Math.max(0, c.quota - z),
            notice: c.notice,
            materials: c.materials,
        };
    return h === "preview"
        ? e.jsxs(re, {
              title: "预览",
              back: "编辑",
              onBack: () => d(""),
              children: [
                  e.jsx(te, {
                      value: p,
                      onChange: g,
                      items: [
                          ["form", "申请页"],
                          ["ok", "通过后"],
                      ],
                  }),
                  e.jsxs("div", {
                      className: "mg-preview-bar",
                      children: [
                          e.jsx("b", { children: "PREVIEW" }),
                          e.jsx("span", {
                              children:
                                  p === "form"
                                      ? "申请人看到的样子 · 提交按钮不可用"
                                      : "已通过的样子 · 注册码为示例",
                          }),
                      ],
                  }),
                  e.jsx("div", {
                      className: "mg-preview",
                      children:
                          p === "form"
                              ? e.jsx(gs, { info: T, preview: !0 })
                              : e.jsx(js, { preview: !0, code: "", r: U }),
                  }),
              ],
          })
        : h === "stats"
          ? e.jsx(Tt, { onBack: () => d("") })
          : h === "staff"
            ? e.jsx(At, { onBack: () => d("") })
            : h === "tavern"
              ? e.jsx(Dt, { onBack: () => d("") })
              : h === "keep"
                ? e.jsx(Bt, { onBack: () => d("") })
                : e.jsxs(e.Fragment, {
                      children: [
                          e.jsx(ue, {
                              title: "申请设置",
                              role: s,
                              onBack: l,
                              right: e.jsx("button", {
                                  type: "button",
                                  className: "mg-link",
                                  disabled: !c,
                                  onClick: () => {
                                      (g("form"), d("preview"));
                                  },
                                  children: "预览",
                              }),
                          }),
                          e.jsxs("div", {
                              className: "mg-scroll",
                              children: [
                                  !c &&
                                      e.jsx("div", {
                                          className: "mg-empty",
                                          children: "正在读取…",
                                      }),
                                  c &&
                                      e.jsxs(e.Fragment, {
                                          children: [
                                              S &&
                                                  e.jsx($t, {
                                                      live: S,
                                                      onQuick: w,
                                                      onCloseNow: () => q(!0),
                                                  }),
                                              e.jsxs("div", {
                                                  className: "mg-grp",
                                                  children: [
                                                      e.jsxs("div", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "开放申请",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "关闭后申请网页显示「暂未开放申请」",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx(me, {
                                                                  on: c.open,
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          open: _,
                                                                      }),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx(ge, {
                                                          title: "通过名额",
                                                          sub: `已通过 ${z}`,
                                                          used: z,
                                                          step:
                                                              c.quota >= 50
                                                                  ? 10
                                                                  : 1,
                                                          value: c.quota,
                                                          onChange: (_) =>
                                                              a({
                                                                  ...c,
                                                                  quota: _,
                                                              }),
                                                      }),
                                                      e.jsx(ge, {
                                                          title: "投递上限",
                                                          sub: `已投递 ${A}`,
                                                          used: A,
                                                          value: c.submit_cap,
                                                          onChange: (_) =>
                                                              a({
                                                                  ...c,
                                                                  submit_cap: _,
                                                              }),
                                                      }),
                                                      e.jsxs("label", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "开放时间",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "不设置时，打开开关即开放",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("span", {
                                                                  className:
                                                                      "v",
                                                                  children:
                                                                      c.opens_at
                                                                          ? se(
                                                                                c.opens_at,
                                                                            )
                                                                          : "立即",
                                                              }),
                                                              e.jsx("input", {
                                                                  className:
                                                                      "mg-date",
                                                                  type: "datetime-local",
                                                                  value: c.opens_at,
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          opens_at:
                                                                              _
                                                                                  .target
                                                                                  .value,
                                                                      }),
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      c.opens_at &&
                                                          e.jsx("button", {
                                                              type: "button",
                                                              className:
                                                                  "mg-it btn",
                                                              onClick: () =>
                                                                  a({
                                                                      ...c,
                                                                      opens_at:
                                                                          "",
                                                                  }),
                                                              children: e.jsx(
                                                                  "span",
                                                                  {
                                                                      className:
                                                                          "tt muted",
                                                                      children:
                                                                          "清除开放时间",
                                                                  },
                                                              ),
                                                          }),
                                                      e.jsxs("label", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "截止时间",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "不设置时不限",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("span", {
                                                                  className:
                                                                      "v",
                                                                  children:
                                                                      c.closes_at
                                                                          ? se(
                                                                                c.closes_at,
                                                                            )
                                                                          : "不限",
                                                              }),
                                                              e.jsx("input", {
                                                                  className:
                                                                      "mg-date",
                                                                  type: "datetime-local",
                                                                  value: c.closes_at,
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          closes_at:
                                                                              _
                                                                                  .target
                                                                                  .value,
                                                                      }),
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      c.closes_at &&
                                                          e.jsx("button", {
                                                              type: "button",
                                                              className:
                                                                  "mg-it btn",
                                                              onClick: () =>
                                                                  a({
                                                                      ...c,
                                                                      closes_at:
                                                                          "",
                                                                  }),
                                                              children: e.jsx(
                                                                  "span",
                                                                  {
                                                                      className:
                                                                          "tt muted",
                                                                      children:
                                                                          "清除截止时间",
                                                                  },
                                                              ),
                                                          }),
                                                  ],
                                              }),
                                              e.jsx("p", {
                                                  className: "mg-note",
                                                  children:
                                                      "通过名额是最多通过的份数，投递上限是最多接收的申请份数。设为「不限」时只按开放和截止时间接收，可随时追加。",
                                              }),
                                              e.jsx("p", {
                                                  className: `mg-note${Y ? " err" : ""}`,
                                                  children: Y
                                                      ? "截止时间需晚于开放时间。"
                                                      : `保存后：${Fe[K]}${K === "upcoming" ? ` · ${se(c.opens_at)} 开放` : ""}${c.closes_at && K !== "ended" ? ` · ${se(c.closes_at)} 截止` : ""}${K === "ended" ? ` · 已于 ${se(c.closes_at)} 截止` : ""}。时间按本机时区。`,
                                              }),
                                              e.jsx(B, {
                                                  en: "NOTICE",
                                                  children:
                                                      "本轮要求 · 申请人可见",
                                              }),
                                              e.jsx(_e, {
                                                  className: "mg-notice",
                                                  rows: 6,
                                                  value: c.notice,
                                                  maxLength: 1200,
                                                  placeholder: `每行一条，例如
! 链接和群号必须打码
# 先确认资格
- 已满 18 周岁`,
                                                  onChange: (_) =>
                                                      a({ ...c, notice: _ }),
                                              }),
                                              e.jsx(B, {
                                                  en: "MATERIALS",
                                                  children: "需要提交的材料",
                                              }),
                                              e.jsxs("div", {
                                                  className: "mg-grp",
                                                  children: [
                                                      c.materials.map((_, I) =>
                                                          e.jsxs(
                                                              "button",
                                                              {
                                                                  type: "button",
                                                                  className:
                                                                      "mg-it btn",
                                                                  onClick: () =>
                                                                      i({
                                                                          ..._,
                                                                          idx: I,
                                                                      }),
                                                                  children: [
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "mg-no mono",
                                                                              children:
                                                                                  G(
                                                                                      I +
                                                                                          1,
                                                                                  ),
                                                                          },
                                                                      ),
                                                                      e.jsxs(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "tt",
                                                                              children:
                                                                                  [
                                                                                      _.label,
                                                                                      e.jsx(
                                                                                          "small",
                                                                                          {
                                                                                              children:
                                                                                                  ze(
                                                                                                      _,
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "v",
                                                                              children:
                                                                                  "编辑",
                                                                          },
                                                                      ),
                                                                  ],
                                                              },
                                                              _.id,
                                                          ),
                                                      ),
                                                      c.materials.length < 12 &&
                                                          e.jsxs("button", {
                                                              type: "button",
                                                              className:
                                                                  "mg-it btn",
                                                              onClick: () =>
                                                                  i({
                                                                      id: `m${Date.now().toString(36)}`,
                                                                      type: "line",
                                                                      label: "",
                                                                      hint: "",
                                                                      required:
                                                                          !1,
                                                                      isNew: !0,
                                                                  }),
                                                              children: [
                                                                  e.jsx(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "mg-no add",
                                                                          children:
                                                                              "+",
                                                                      },
                                                                  ),
                                                                  e.jsxs(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "tt",
                                                                          children:
                                                                              [
                                                                                  "添加材料",
                                                                                  e.jsx(
                                                                                      "small",
                                                                                      {
                                                                                          children:
                                                                                              "一行文字 / 段落 / 图片 / 选项 / 手写核对",
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                              ],
                                                          }),
                                                  ],
                                              }),
                                              e.jsx(B, {
                                                  en: "HANDOUT",
                                                  children:
                                                      "通过后发放 · 仅已通过的申请人可见",
                                              }),
                                              e.jsxs("div", {
                                                  className: "mg-grp",
                                                  children: [
                                                      e.jsxs("label", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsx("span", {
                                                                  className:
                                                                      "tt",
                                                                  children:
                                                                      "网站地址",
                                                              }),
                                                              e.jsx("input", {
                                                                  className:
                                                                      "mg-in",
                                                                  value: C.site_url,
                                                                  maxLength: 200,
                                                                  inputMode:
                                                                      "url",
                                                                  autoCapitalize:
                                                                      "off",
                                                                  autoCorrect:
                                                                      "off",
                                                                  spellCheck:
                                                                      !1,
                                                                  placeholder:
                                                                      (
                                                                          n.default_site ||
                                                                          ""
                                                                      ).replace(
                                                                          /^https:\/\//,
                                                                          "",
                                                                      ) ||
                                                                      "例如 example.com",
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          handout:
                                                                              {
                                                                                  ...C,
                                                                                  site_url:
                                                                                      _
                                                                                          .target
                                                                                          .value,
                                                                              },
                                                                      }),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("label", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsx("span", {
                                                                  className:
                                                                      "tt",
                                                                  children:
                                                                      "QQ 群号",
                                                              }),
                                                              e.jsx("input", {
                                                                  className:
                                                                      "mg-in",
                                                                  value: C.qq_group,
                                                                  maxLength: 20,
                                                                  inputMode:
                                                                      "numeric",
                                                                  placeholder:
                                                                      "未填写时不显示",
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          handout:
                                                                              {
                                                                                  ...C,
                                                                                  qq_group:
                                                                                      _.target.value.replace(
                                                                                          /\D/g,
                                                                                          "",
                                                                                      ),
                                                                              },
                                                                      }),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("div", {
                                                          className: "mg-it",
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "标注禁止外传",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "网站地址旁显示「禁止外传」及说明",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx(me, {
                                                                  on: C.site_private,
                                                                  onChange: (
                                                                      _,
                                                                  ) =>
                                                                      a({
                                                                          ...c,
                                                                          handout:
                                                                              {
                                                                                  ...C,
                                                                                  site_private:
                                                                                      _,
                                                                              },
                                                                      }),
                                                              }),
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                              e.jsx("textarea", {
                                                  className:
                                                      "mg-ipt ta mg-notice",
                                                  rows: 3,
                                                  value: C.note,
                                                  maxLength: 600,
                                                  placeholder:
                                                      "说明 · 选填，显示在网站和 QQ 群号下方",
                                                  onChange: (_) =>
                                                      a({
                                                          ...c,
                                                          handout: {
                                                              ...C,
                                                              note: _.target
                                                                  .value,
                                                          },
                                                      }),
                                              }),
                                              e.jsx("p", {
                                                  className: "mg-note",
                                                  children:
                                                      "网站地址留空时使用主站地址。注册码由审核通过时自动发放。",
                                              }),
                                              e.jsxs("div", {
                                                  className: "mg-acts",
                                                  children: [
                                                      e.jsx("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-btn ghost",
                                                          onClick: () => {
                                                              (g("ok"),
                                                                  d("preview"));
                                                          },
                                                          children:
                                                              "预览通过后",
                                                      }),
                                                      e.jsx("button", {
                                                          type: "button",
                                                          className: "mg-btn",
                                                          disabled:
                                                              !D || j || Y,
                                                          onClick: H,
                                                          children: j
                                                              ? "…"
                                                              : D
                                                                ? "保存"
                                                                : "已保存",
                                                      }),
                                                  ],
                                              }),
                                              e.jsx(B, {
                                                  en: "DATA",
                                                  children: "数据与人员",
                                              }),
                                              e.jsxs("div", {
                                                  className: "mg-grp",
                                                  children: [
                                                      e.jsxs("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-it btn",
                                                          onClick: () =>
                                                              d("stats"),
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "申请数据",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "提交、通过、已注册，按管理员统计",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-it btn",
                                                          onClick: () =>
                                                              d("staff"),
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "管理员与名额",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "添加管理员，分配注册码与重置码名额",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-it btn",
                                                          onClick: () =>
                                                              d("tavern"),
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "酒馆许可",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "开放状态、申请要求与需要提交的材料",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-it btn",
                                                          onClick: () =>
                                                              d("keep"),
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "清理白名单",
                                                                      e.jsx(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  "不受「15 天内在线不足 2 小时自动清理」限制的账号",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("button", {
                                                          type: "button",
                                                          className:
                                                              "mg-it btn",
                                                          onClick: () => b(!0),
                                                          children: [
                                                              e.jsxs("span", {
                                                                  className:
                                                                      "tt",
                                                                  children: [
                                                                      "开始新一轮",
                                                                      e.jsxs(
                                                                          "small",
                                                                          {
                                                                              children:
                                                                                  [
                                                                                      "当前为第 ",
                                                                                      n.round,
                                                                                      " 轮。新一轮沿用以上设置，名额重新计算",
                                                                                  ],
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("i", {
                                                                  className:
                                                                      "mg-chev",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx(Lt, {}),
                                                      e.jsx(Et, {}),
                                                  ],
                                              }),
                                          ],
                                      }),
                              ],
                          }),
                          e.jsx(Ve, {
                              m: u,
                              onClose: () => i(null),
                              onSave: (_) => {
                                  const { idx: I, isNew: F, ...J } = _;
                                  (a((ae) => ({
                                      ...ae,
                                      materials: F
                                          ? [...ae.materials, J]
                                          : ae.materials.map((N, $) =>
                                                $ === I ? J : N,
                                            ),
                                  })),
                                      i(null));
                              },
                              onDelete: () => {
                                  (a((_) => ({
                                      ..._,
                                      materials: _.materials.filter(
                                          (I, F) => F !== u.idx,
                                      ),
                                  })),
                                      i(null));
                              },
                          }),
                          e.jsx(ne, {
                              open: L,
                              onClose: () => q(!1),
                              title: "立即截止？",
                              message:
                                  "截止时间改为现在，申请网页立即停止接收新申请；已提交的申请仍可以继续审核。之后可以再修改截止时间重新开放。",
                              confirm: {
                                  label: "立即截止",
                                  destructive: !0,
                                  onClick: () =>
                                      w(
                                          {
                                              closes_at:
                                                  new Date().toISOString(),
                                          },
                                          "已截止",
                                      ),
                              },
                          }),
                          e.jsx(ne, {
                              open: y,
                              onClose: () => b(!1),
                              title: "开始新一轮？",
                              message:
                                  "当前这一轮结束，之后的申请计入新一轮；未处理的申请仍可以继续审核。",
                              confirm: { label: "开始", onClick: Q },
                          }),
                      ],
                  });
}
function Et() {
    const [s, t] = m.useState(Ce),
        [l, r] = m.useState(!1);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("div", {
                className: "mg-it",
                children: [
                    e.jsxs("span", {
                        className: "tt",
                        children: [
                            "开发者模式",
                            e.jsx("small", {
                                children:
                                    "开启后，线上调用详情和线下楼层菜单里可以分模块查看每一轮发给模型的内容",
                            }),
                        ],
                    }),
                    e.jsx(me, {
                        on: s,
                        onChange: (n) => {
                            (vs(n), t(Ce()));
                        },
                    }),
                ],
            }),
            s &&
                e.jsxs("button", {
                    type: "button",
                    className: "mg-it btn",
                    onClick: () => r(!0),
                    children: [
                        e.jsxs("span", {
                            className: "tt",
                            children: [
                                "最近的调用",
                                e.jsx("small", {
                                    children:
                                        "线上、线下回复与月相，按模块查看；保留最近 20 轮，切换版本、关闭 App 后仍在",
                                }),
                            ],
                        }),
                        e.jsx("i", { className: "mg-chev" }),
                    ],
                }),
            e.jsx(bs, { open: l, onClose: () => r(!1) }),
        ],
    });
}
function Lt() {
    const [s, t] = m.useState(void 0);
    if (
        (m.useEffect(() => {
            $e ||
                fetch(`/beta/version.json?t=${Date.now()}`, {
                    cache: "no-store",
                })
                    .then((r) => (r.ok ? r.json() : null))
                    .then((r) => t(r != null && r.version ? r : null))
                    .catch(() => t(null));
        }, []),
        $e)
    )
        return e.jsxs("button", {
            type: "button",
            className: "mg-it btn",
            onClick: fs,
            children: [
                e.jsxs("span", {
                    className: "tt",
                    children: [
                        "返回正式版",
                        e.jsxs("small", {
                            children: [
                                "当前为测试版 ",
                                Qe,
                                "，与正式版共用本机数据",
                            ],
                        }),
                    ],
                }),
                e.jsx("i", { className: "mg-chev" }),
            ],
        });
    const l =
        s === void 0
            ? "正在读取…"
            : s
              ? `${s.version}${s.at ? ` · ${se(s.at)} 更新` : ""} · 仅站主账号可进入，与正式版共用本机数据`
              : "当前没有待确认的测试版";
    return e.jsxs("button", {
        type: "button",
        className: "mg-it btn",
        disabled: !s,
        onClick: () => {
            location.href = "/beta/";
        },
        children: [
            e.jsxs("span", {
                className: "tt",
                children: ["测试版", e.jsx("small", { children: l })],
            }),
            s
                ? e.jsx("i", { className: "mg-chev" })
                : e.jsx("span", { className: "v", children: "未发布" }),
        ],
    });
}
function Dt({ onBack: s }) {
    const t = R(),
        [l, r] = m.useState(null),
        [n, o] = m.useState(null),
        [c, a] = m.useState(null),
        [h, d] = m.useState(!1),
        [p, g] = m.useState(!1),
        u = () =>
            Ps()
                .then((x) => {
                    (r(x),
                        o({
                            open: x.open,
                            notice: x.notice || "",
                            materials: x.materials || [],
                        }));
                })
                .catch((x) => t(E(x), "error"));
    m.useEffect(() => {
        u();
    }, []);
    const i =
            !!(n && l) &&
            JSON.stringify(n) !==
                JSON.stringify({
                    open: l.open,
                    notice: l.notice || "",
                    materials: l.materials || [],
                }),
        j = async () => {
            d(!0);
            try {
                const x = await Ys(n);
                (r(x),
                    o({
                        open: x.open,
                        notice: x.notice || "",
                        materials: x.materials || [],
                    }),
                    t("已保存"));
            } catch (x) {
                t(E(x), "error");
            }
            d(!1);
        };
    return p && n
        ? e.jsxs(re, {
              title: "预览",
              back: "编辑",
              onBack: () => g(!1),
              children: [
                  e.jsxs("div", {
                      className: "mg-preview-bar",
                      children: [
                          e.jsx("b", { children: "PREVIEW" }),
                          e.jsx("span", {
                              children:
                                  "申请人在 App 里看到的样子 · 提交按钮不可用",
                          }),
                      ],
                  }),
                  e.jsx("div", {
                      className: "mg-grp mg-tvpv",
                      children: n.open
                          ? e.jsx(Ns, { info: n, preview: !0 })
                          : e.jsx("div", {
                                className: "tvs",
                                children: e.jsx("p", {
                                    className: "tvs-closed",
                                    children:
                                        "酒馆格式角色卡暂未开放申请，开放后会在这里提交。",
                                }),
                            }),
                  }),
              ],
          })
        : e.jsxs(re, {
              title: "酒馆许可",
              onBack: s,
              right: e.jsx("button", {
                  type: "button",
                  className: "mg-link",
                  disabled: !n,
                  onClick: () => g(!0),
                  children: "预览",
              }),
              children: [
                  !n &&
                      e.jsx("div", {
                          className: "mg-empty",
                          children: "正在读取…",
                      }),
                  n &&
                      e.jsxs(e.Fragment, {
                          children: [
                              e.jsx("div", {
                                  className: "mg-grp",
                                  children: e.jsxs("div", {
                                      className: "mg-it",
                                      children: [
                                          e.jsxs("span", {
                                              className: "tt",
                                              children: [
                                                  "开放酒馆许可",
                                                  e.jsx("small", {
                                                      children:
                                                          "关闭时不接收申请，也不能通过或直接开通；不通过、收回照常可用",
                                                  }),
                                              ],
                                          }),
                                          e.jsx(me, {
                                              on: n.open,
                                              onChange: (x) =>
                                                  o({ ...n, open: x }),
                                          }),
                                      ],
                                  }),
                              }),
                              e.jsx(B, {
                                  en: "NOTICE",
                                  children: "申请要求 · 申请人可见",
                              }),
                              e.jsx(_e, {
                                  className: "mg-notice",
                                  rows: 5,
                                  value: n.notice,
                                  maxLength: 1200,
                                  placeholder: `每行一条，例如
! 必须注明角色卡来源
# 需要提交
1. 角色卡来源截图`,
                                  onChange: (x) => o({ ...n, notice: x }),
                              }),
                              e.jsx(B, {
                                  en: "MATERIALS",
                                  children: "需要提交的材料",
                              }),
                              e.jsxs("div", {
                                  className: "mg-grp",
                                  children: [
                                      n.materials.map((x, y) =>
                                          e.jsxs(
                                              "button",
                                              {
                                                  type: "button",
                                                  className: "mg-it btn",
                                                  onClick: () =>
                                                      a({ ...x, idx: y }),
                                                  children: [
                                                      e.jsx("span", {
                                                          className:
                                                              "mg-no mono",
                                                          children: G(y + 1),
                                                      }),
                                                      e.jsxs("span", {
                                                          className: "tt",
                                                          children: [
                                                              x.label,
                                                              e.jsx("small", {
                                                                  children:
                                                                      ze(x),
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsx("span", {
                                                          className: "v",
                                                          children: "编辑",
                                                      }),
                                                  ],
                                              },
                                              x.id,
                                          ),
                                      ),
                                      n.materials.length < 12 &&
                                          e.jsxs("button", {
                                              type: "button",
                                              className: "mg-it btn",
                                              onClick: () =>
                                                  a({
                                                      id: `t${Date.now().toString(36)}`,
                                                      type: "line",
                                                      label: "",
                                                      hint: "",
                                                      required: !1,
                                                      isNew: !0,
                                                  }),
                                              children: [
                                                  e.jsx("span", {
                                                      className: "mg-no add",
                                                      children: "+",
                                                  }),
                                                  e.jsxs("span", {
                                                      className: "tt",
                                                      children: [
                                                          "添加材料",
                                                          e.jsx("small", {
                                                              children:
                                                                  "一行文字 / 段落 / 图片 / 选项 / 手写核对",
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                  ],
                              }),
                              e.jsx("p", {
                                  className: "mg-note",
                                  children:
                                      "申请人已登录，按账号审核，不需要填写联系方式。材料中的截图在审核结束后删除。",
                              }),
                              e.jsxs("div", {
                                  className: "mg-acts",
                                  children: [
                                      e.jsx("button", {
                                          type: "button",
                                          className: "mg-btn ghost",
                                          onClick: () => g(!0),
                                          children: "预览",
                                      }),
                                      e.jsx("button", {
                                          type: "button",
                                          className: "mg-btn",
                                          disabled: !i || h,
                                          onClick: j,
                                          children: h
                                              ? "…"
                                              : i
                                                ? "保存"
                                                : "已保存",
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  e.jsx(Ve, {
                      m: c,
                      onClose: () => a(null),
                      onSave: (x) => {
                          const { idx: y, isNew: b, ...S } = x;
                          (o((v) => ({
                              ...v,
                              materials: b
                                  ? [...v.materials, S]
                                  : v.materials.map((f, w) =>
                                        w === y ? S : f,
                                    ),
                          })),
                              a(null));
                      },
                      onDelete: () => {
                          (o((x) => ({
                              ...x,
                              materials: x.materials.filter(
                                  (y, b) => b !== c.idx,
                              ),
                          })),
                              a(null));
                      },
                  }),
              ],
          });
}
function Tt({ onBack: s }) {
    const t = R(),
        [l, r] = m.useState("round"),
        [n, o] = m.useState(null);
    m.useEffect(() => {
        (o(null),
            ys(l)
                .then(o)
                .catch((h) => t(E(h), "error")));
    }, [l]);
    const c =
            n && !n.empty
                ? [
                      ["提交", n.submitted],
                      ["待审", n.pending],
                      ["通过", n.approved],
                      ["未通过", n.rejected],
                      ["已注册", n.registered],
                  ]
                : [],
        a = Math.max(1, (n == null ? void 0 : n.submitted) || 0);
    return e.jsxs(re, {
        title: "申请数据",
        onBack: s,
        children: [
            e.jsx(te, {
                value: l,
                onChange: r,
                items: [
                    ["round", "本轮"],
                    ["prev", "上一轮"],
                    ["all", "全部"],
                ],
            }),
            !n &&
                e.jsx("div", { className: "mg-empty", children: "正在读取…" }),
            (n == null ? void 0 : n.empty) &&
                e.jsx("div", {
                    className: "mg-empty",
                    children: "还没有上一轮。",
                }),
            n &&
                !n.empty &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs("div", {
                            className: "mg-tiles",
                            children: [
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", {
                                            children: "SUBMITTED",
                                        }),
                                        e.jsx("em", { children: "提交" }),
                                        e.jsx("b", { children: n.submitted }),
                                        e.jsxs("small", {
                                            children: ["今天 +", n.today],
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "mg-tile",
                                    children: [
                                        e.jsx("span", { children: "APPROVED" }),
                                        e.jsx("em", { children: "通过" }),
                                        e.jsx("b", { children: n.approved }),
                                        e.jsxs("small", {
                                            children: [
                                                "通过率 ",
                                                n.submitted
                                                    ? Math.round(
                                                          (n.approved /
                                                              n.submitted) *
                                                              100,
                                                      )
                                                    : 0,
                                                "%",
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx(B, {
                            en: "PROGRESS",
                            children:
                                l === "round"
                                    ? "本轮进度"
                                    : l === "prev"
                                      ? "上一轮"
                                      : "全部",
                        }),
                        e.jsx("div", {
                            className: "mg-grp mg-prog",
                            children: c.map(([h, d], p) =>
                                e.jsxs(
                                    "div",
                                    {
                                        className: "mg-prog-r",
                                        children: [
                                            e.jsx("span", { children: h }),
                                            e.jsx("i", {
                                                children: e.jsx("em", {
                                                    className:
                                                        p === 1 || p === 3
                                                            ? "g"
                                                            : "",
                                                    style: {
                                                        width: `${(d / a) * 100}%`,
                                                    },
                                                }),
                                            }),
                                            e.jsx("b", { children: d }),
                                        ],
                                    },
                                    h,
                                ),
                            ),
                        }),
                        e.jsx("p", {
                            className: "mg-note",
                            children: "「已注册」是用码真正完成注册的人数。",
                        }),
                        e.jsx(B, { en: "BY ADMIN", children: "按管理员" }),
                        e.jsxs("div", {
                            className: "mg-grp",
                            children: [
                                !n.by_admin.length &&
                                    e.jsx("div", {
                                        className: "mg-it",
                                        children: e.jsx("span", {
                                            className: "tt muted",
                                            children: "暂无记录。",
                                        }),
                                    }),
                                n.by_admin.map((h) =>
                                    e.jsxs(
                                        "div",
                                        {
                                            className: "mg-it",
                                            children: [
                                                e.jsxs("span", {
                                                    className: "tt",
                                                    children: [
                                                        h.handle,
                                                        h.owner
                                                            ? e.jsx("em", {
                                                                  className:
                                                                      "mg-tag",
                                                                  children:
                                                                      "站主",
                                                              })
                                                            : null,
                                                        e.jsxs("small", {
                                                            children: [
                                                                "处理 ",
                                                                h.handled,
                                                                " · 通过 ",
                                                                h.approved,
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                h.quota != null &&
                                                    e.jsxs("span", {
                                                        className: "v",
                                                        children: [
                                                            "发码 ",
                                                            h.issued,
                                                            " / ",
                                                            h.quota < 0
                                                                ? "不限"
                                                                : h.quota,
                                                        ],
                                                    }),
                                            ],
                                        },
                                        h.handle,
                                    ),
                                ),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
function At({ onBack: s }) {
    const t = R(),
        [l, r] = m.useState(null),
        [n, o] = m.useState(!1),
        [c, a] = m.useState(null),
        [h, d] = m.useState(null),
        p = async (i) => {
            try {
                r((await i).staff || []);
            } catch (j) {
                t(E(j), "error");
            }
        };
    m.useEffect(() => {
        p(_s());
    }, []);
    const g = (i, j, x) => {
            (r((y) => y.map((b) => (b.handle === i ? { ...b, [j]: x } : b))),
                p(be(i, { [j]: x })));
        },
        u = (i, j, x) => {
            (r((y) => y.map((b) => (b.handle === i ? { ...b, [j]: x } : b))),
                clearTimeout(u.t),
                (u.t = setTimeout(() => p(be(i, { [j]: x })), 500)));
        };
    return e.jsxs(re, {
        title: "管理员",
        onBack: s,
        children: [
            !l &&
                e.jsx("div", { className: "mg-empty", children: "正在读取…" }),
            l &&
                !l.length &&
                e.jsx("div", {
                    className: "mg-empty",
                    children: "还没有管理员。",
                }),
            l == null
                ? void 0
                : l.map((i) =>
                      e.jsxs(
                          "div",
                          {
                              className: "mg-grp mg-staff",
                              children: [
                                  e.jsxs("div", {
                                      className: "mg-it",
                                      children: [
                                          e.jsxs("span", {
                                              className: "tt",
                                              children: [
                                                  e.jsx("b", {
                                                      children: i.handle,
                                                  }),
                                                  e.jsxs("small", {
                                                      children: [
                                                          "处理 ",
                                                          i.handled,
                                                          " · 通过 ",
                                                          i.approved,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          e.jsx("button", {
                                              type: "button",
                                              className: "mg-link",
                                              onClick: () => a(i.handle),
                                              children: "移除",
                                          }),
                                      ],
                                  }),
                                  e.jsxs("button", {
                                      type: "button",
                                      className: "mg-it btn",
                                      onClick: () => d(i),
                                      children: [
                                          e.jsxs("span", {
                                              className: "tt",
                                              children: [
                                                  "审核名称",
                                                  e.jsx("small", {
                                                      children:
                                                          "申请人在申请进度中看到的名称",
                                                  }),
                                              ],
                                          }),
                                          e.jsx("span", {
                                              className: `v${i.review_name ? "" : " muted"}`,
                                              children:
                                                  i.review_name || "未设置",
                                          }),
                                          e.jsx("span", {
                                              className: "mg-chev",
                                          }),
                                      ],
                                  }),
                                  e.jsxs("div", {
                                      className: "mg-it",
                                      children: [
                                          e.jsxs("span", {
                                              className: "tt",
                                              children: [
                                                  "权限",
                                                  e.jsx("small", {
                                                      children:
                                                          i.can_codes &&
                                                          i.can_tavern
                                                              ? "注册审核与发码、酒馆许可"
                                                              : i.can_codes
                                                                ? "仅注册审核与发码"
                                                                : i.can_tavern
                                                                  ? "仅酒馆许可"
                                                                  : "未分配任何权限",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("span", {
                                              className: "mg-perm",
                                              children: [
                                                  e.jsx("button", {
                                                      type: "button",
                                                      className: i.can_codes
                                                          ? "on"
                                                          : "",
                                                      "aria-pressed":
                                                          !!i.can_codes,
                                                      onClick: () =>
                                                          g(
                                                              i.handle,
                                                              "can_codes",
                                                              !i.can_codes,
                                                          ),
                                                      children: "发码",
                                                  }),
                                                  e.jsx("button", {
                                                      type: "button",
                                                      className: i.can_tavern
                                                          ? "on"
                                                          : "",
                                                      "aria-pressed":
                                                          !!i.can_tavern,
                                                      onClick: () =>
                                                          g(
                                                              i.handle,
                                                              "can_tavern",
                                                              !i.can_tavern,
                                                          ),
                                                      children: "酒馆",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  i.can_codes &&
                                      e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsx(ge, {
                                                  title: "注册码名额",
                                                  used: i.invite_used,
                                                  value: i.invite_quota,
                                                  onChange: (j) =>
                                                      u(
                                                          i.handle,
                                                          "invite_quota",
                                                          j,
                                                      ),
                                              }),
                                              e.jsx(ge, {
                                                  title: "重置码名额",
                                                  used: i.reset_used,
                                                  value: i.reset_quota,
                                                  onChange: (j) =>
                                                      u(
                                                          i.handle,
                                                          "reset_quota",
                                                          j,
                                                      ),
                                              }),
                                          ],
                                      }),
                              ],
                          },
                          i.handle,
                      ),
                  ),
            e.jsx("p", {
                className: "mg-note",
                children:
                    "「发码」包括审核注册申请、发注册码和重置码；「酒馆」包括审核、开通和收回酒馆格式角色卡许可。名额是这名管理员最多能发出的码数，用完后需要你追加；撤回未使用的码会退回名额。选择「不限」后，该管理员在任期间发码不设上限，移除后即不能再发。你自己发码不设上限。",
            }),
            e.jsx("div", {
                className: "mg-grp",
                children: e.jsxs("button", {
                    type: "button",
                    className: "mg-it btn",
                    onClick: () => o(!0),
                    children: [
                        e.jsx("span", {
                            className: "mg-no add",
                            children: "+",
                        }),
                        e.jsx("span", {
                            className: "tt",
                            children: "添加管理员",
                        }),
                    ],
                }),
            }),
            e.jsx(X, {
                open: n,
                onClose: () => o(!1),
                title: "添加管理员",
                label: "用户名",
                placeholder: "已注册的账号",
                confirmLabel: "添加",
                note: "默认只有发码权限，注册码名额 10、重置码名额 5；酒馆许可权限需要另外开启。添加后可以修改。",
                onSave: (i) => p(ks(i.toLowerCase())),
            }),
            e.jsx(X, {
                open: !!h,
                onClose: () => d(null),
                title: "审核名称",
                label: "名称",
                value: (h == null ? void 0 : h.review_name) || "",
                maxLength: 16,
                placeholder: "1–16 个字",
                confirmLabel: "保存",
                note: "名称不能与其他审核人员重复。管理员也可以在「审核」中自行修改。",
                onSave: (i) => {
                    const j = h == null ? void 0 : h.handle;
                    (d(null),
                        p(be(j, { review_name: String(i || "").trim() })));
                },
            }),
            e.jsx(ne, {
                open: !!c,
                onClose: () => a(null),
                title: `移除 ${c || ""}？`,
                message: "移除后他将无法再审核和发码，已发出的码仍然有效。",
                confirm: {
                    label: "移除",
                    destructive: !0,
                    onClick: () => p(ws(c)),
                },
            }),
        ],
    });
}
function Bt({ onBack: s }) {
    const t = R(),
        [l, r] = m.useState(null),
        [n, o] = m.useState(!1),
        [c, a] = m.useState(null),
        h = async (d) => {
            try {
                (await d, r(await Hs()));
            } catch (p) {
                t(E(p), "error");
            }
        };
    return (
        m.useEffect(() => {
            h(Promise.resolve());
        }, []),
        e.jsxs(re, {
            title: "清理白名单",
            onBack: s,
            children: [
                e.jsxs("p", {
                    className: "mg-note",
                    children: [
                        "注册满 15 天、近 15 天累计在线不足 2 小时的账号会被自动清理。以下账号不受此限：社区中有未删除作品的作者（当前 ",
                        l ? l.community_authors : "…",
                        " 人，自动生效，作品全部删除后恢复普通规则），以及在此手动添加的账号。",
                    ],
                }),
                !l &&
                    e.jsx("div", {
                        className: "mg-empty",
                        children: "正在读取…",
                    }),
                l &&
                    !l.keep.length &&
                    e.jsx("div", {
                        className: "mg-empty",
                        children: "还没有手动添加的账号。",
                    }),
                (l == null ? void 0 : l.keep.length) > 0 &&
                    e.jsx("div", {
                        className: "mg-grp",
                        children: l.keep.map((d) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "mg-it",
                                    children: [
                                        e.jsxs("span", {
                                            className: "tt",
                                            children: [
                                                e.jsx("b", {
                                                    children:
                                                        d.display_handle ||
                                                        d.handle,
                                                }),
                                                e.jsx("small", {
                                                    children: d.alive
                                                        ? `添加于 ${String(d.created_at || "").slice(0, 10)}`
                                                        : "该账号已不存在",
                                                }),
                                            ],
                                        }),
                                        e.jsx("button", {
                                            type: "button",
                                            className: "mg-link",
                                            onClick: () => a(d.handle),
                                            children: "移除",
                                        }),
                                    ],
                                },
                                d.handle,
                            ),
                        ),
                    }),
                e.jsx("div", {
                    className: "mg-grp",
                    children: e.jsxs("button", {
                        type: "button",
                        className: "mg-it btn",
                        onClick: () => o(!0),
                        children: [
                            e.jsx("span", {
                                className: "mg-no add",
                                children: "+",
                            }),
                            e.jsx("span", {
                                className: "tt",
                                children: "添加账号",
                            }),
                        ],
                    }),
                }),
                e.jsx(X, {
                    open: n,
                    onClose: () => o(!1),
                    title: "添加到清理白名单",
                    label: "用户名",
                    placeholder: "已注册的账号",
                    confirmLabel: "添加",
                    note: "添加后，该账号不会因在线时长不足被自动清理。",
                    onSave: (d) =>
                        h(
                            Ss(
                                String(d || "")
                                    .trim()
                                    .toLowerCase(),
                            ),
                        ),
                }),
                e.jsx(ne, {
                    open: !!c,
                    onClose: () => a(null),
                    title: `移除 ${c || ""}？`,
                    message:
                        "移除后，该账号恢复普通清理规则；如果在社区中有作品，仍然不会被清理。",
                    confirm: {
                        label: "移除",
                        destructive: !0,
                        onClick: () => {
                            const d = c;
                            (a(null), h(Cs(d)));
                        },
                    },
                }),
            ],
        })
    );
}
function Rt({ role: s, me: t, onBack: l }) {
    const [r, n] = m.useState("list"),
        o = s === "owner",
        c = o || !!(t != null && t.can_tavern);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(ue, {
                title: "账号",
                role: s,
                onBack: l,
                sub:
                    r === "list"
                        ? o
                            ? "搜索账号、退出登录、酒馆许可"
                            : c
                              ? "搜索账号、查看情况、酒馆许可"
                              : "搜索账号、查看情况"
                        : "无法登录时查清是哪一种情况",
            }),
            e.jsx("div", {
                className: "mg-tabs-top",
                children: e.jsx(te, { value: r, onChange: n, items: ct }),
            }),
            e.jsx("div", {
                className: "mg-scroll",
                children: e.jsx(it, { tab: r, owner: o, canTavern: c }),
            }),
        ],
    });
}
function Yt({ onClose: s }) {
    const t = R(),
        [l, r] = m.useState(null),
        [n, o] = m.useState(""),
        c = (l == null ? void 0 : l.role) || cs(),
        a =
            c === "owner"
                ? ["overview", "review", "codes", "accounts", "settings"]
                : [
                      "review",
                      ...((l == null ? void 0 : l.can_codes) !== !1
                          ? ["codes"]
                          : []),
                      "accounts",
                  ],
        [h, d] = m.useState(c === "owner" ? "overview" : "review"),
        p = () =>
            $s()
                .then((u) => {
                    var i;
                    r(u);
                    try {
                        localStorage.setItem(
                            "litot_staff_pending",
                            String(
                                (u.pending || 0) +
                                    (u.tavern_pending || 0) +
                                    (((i = u.guard) == null
                                        ? void 0
                                        : i.open) || 0),
                            ),
                        );
                    } catch {}
                })
                .catch((u) => o(E(u)));
    (m.useEffect(() => {
        p();
    }, []),
        m.useEffect(() => {
            n && t(n, "error");
        }, [n]));
    const g = { role: c, me: l, onBack: s, onChanged: p };
    return e.jsxs("div", {
        className: "mg",
        children: [
            e.jsxs("div", {
                className: "mg-body",
                children: [
                    h === "overview" && e.jsx(ut, { ...g }),
                    h === "review" && e.jsx(yt, { ...g }),
                    h === "codes" && e.jsx(wt, { ...g }),
                    h === "accounts" && e.jsx(Rt, { ...g }),
                    h === "settings" && e.jsx(Mt, { ...g }),
                ],
            }),
            e.jsx("nav", {
                className: "mg-tab",
                style: { gridTemplateColumns: `repeat(${a.length}, 1fr)` },
                children: a.map((u) =>
                    e.jsxs(
                        "button",
                        {
                            type: "button",
                            className: h === u ? "on" : "",
                            onClick: () => d(u),
                            children: [
                                dt[u],
                                e.jsx("span", { children: mt[u] }),
                                u === "review" &&
                                ((l != null && l.pending) ||
                                    (l != null && l.tavern_pending))
                                    ? e.jsx("i", { className: "mg-dot" })
                                    : null,
                            ],
                        },
                        u,
                    ),
                ),
            }),
        ],
    });
}
export { _e as NoticeEditor, he as batchText, Yt as default };
