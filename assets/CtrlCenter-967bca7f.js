import { r as f, j as t } from "./vendor-react-95fb27ea.js";
import {
    u as Y,
    a6 as J,
    a7 as Q,
    a8 as ss,
    a9 as ts,
    aa as ls,
    ab as B,
    ac as z,
    ad as N,
    ae as E,
    af as _,
    l as H,
    ag as G,
    c as ns,
    ah as es,
    ai as as,
} from "./app-8da4ef6d.js";
import {
    b as D,
    d6 as cs,
    a as is,
    c as P,
    d7 as U,
} from "./vendor-icons-9b064e5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const T = (s) => ({
        popup: !0,
        ball: !1,
        ...((s == null ? void 0 : s.ctrl) || {}),
    }),
    h = (s) => s === "running" || s === "queued",
    v = {
        running: "进行中",
        queued: "排队中",
        done: "已完成",
        failed: "失败",
        stopped: "已停止",
    },
    L = (s) => {
        const n = new Date(s || 0);
        return `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
    },
    M = (s) => {
        const n = Math.max(0, Math.round(s / 1e3));
        return n < 60 ? `${n} 秒` : `${Math.floor(n / 60)} 分 ${n % 60} 秒`;
    },
    rs = (s) => {
        const n = new Date(s),
            r = new Date();
        r.setHours(0, 0, 0, 0);
        const a = Math.round(
            (r.getTime() -
                new Date(
                    n.getFullYear(),
                    n.getMonth(),
                    n.getDate(),
                ).getTime()) /
                864e5,
        );
        return a <= 0
            ? "今天"
            : a === 1
              ? "昨天"
              : `${n.getMonth() + 1}月${n.getDate()}日`;
    };
function ds() {
    return f.useSyncExternalStore(ls, B, B);
}
function R(s) {
    const [, n] = f.useState(0);
    f.useEffect(() => {
        if (!s) return;
        const r = setInterval(() => n((a) => a + 1), 1e3);
        return () => clearInterval(r);
    }, [s]);
}
function os(s) {
    const n = new Map(),
        r = [];
    for (const a of s)
        if (a.kind === "image" && a.group) {
            let e = n.get(a.group);
            (e ||
                ((e = {
                    id: a.group,
                    kind: "group",
                    label: a.label,
                    items: [],
                    startedAt: a.startedAt,
                }),
                n.set(a.group, e),
                r.push(e)),
                e.items.push(a),
                (e.startedAt = Math.min(e.startedAt, a.startedAt)));
        } else r.push(a);
    for (const a of n.values()) {
        const e = { queued: 0, running: 0, done: 0, failed: 0, stopped: 0 };
        for (const d of a.items) e[d.status] = (e[d.status] || 0) + 1;
        ((a.count = e),
            (a.status =
                e.running || e.queued
                    ? "running"
                    : e.failed
                      ? "failed"
                      : e.done
                        ? "done"
                        : "stopped"),
            (a.endedAt = Math.max(...a.items.map((d) => d.endedAt || 0))));
    }
    return r.sort((a, e) => e.startedAt - a.startedAt);
}
const I = (s, n) =>
    n === "all"
        ? !0
        : s.kind === "group"
          ? n === "running"
              ? s.count.running + s.count.queued > 0
              : n === "failed"
                ? s.count.failed > 0
                : s.status === "done"
          : n === "running"
            ? h(s.status)
            : n === "failed"
              ? s.status === "failed" || s.status === "stopped"
              : s.status === "done";
function K({ status: s }) {
    return t.jsx("span", {
        className: `ctl-mark is-${s}`,
        "aria-label": v[s] || s,
        children: s === "running" ? t.jsx("i", {}) : null,
    });
}
const C = (s) => (n) => {
    (n.stopPropagation(), s());
};
function us({ e: s, onOpen: n }) {
    const r = h(s.status),
        a = s.endedAt
            ? s.endedAt > s.startedAt
                ? M(s.endedAt - s.startedAt)
                : ""
            : r && s.status === "running"
              ? M(Date.now() - s.startedAt)
              : "";
    return t.jsxs("div", {
        className: `ctl-row is-${s.status}${n ? " is-tap" : ""}`,
        role: n ? "button" : void 0,
        onClick: n,
        children: [
            t.jsx(K, { status: s.status }),
            t.jsxs("div", {
                className: "ctl-row-t",
                children: [
                    t.jsx("b", { children: s.label }),
                    t.jsxs("small", {
                        children: [
                            t.jsx("span", {
                                className: "tn",
                                children: L(s.startedAt),
                            }),
                            s.auto ? " · 自动" : "",
                            " · ",
                            v[s.status],
                            a ? ` · ${a}` : "",
                        ],
                    }),
                    s.status === "failed" && s.error
                        ? t.jsx("em", { children: s.error })
                        : null,
                    s.status === "stopped" && s.error
                        ? t.jsx("em", { children: s.error })
                        : null,
                    s.note ? t.jsx("em", { children: s.note }) : null,
                ],
            }),
            t.jsxs("div", {
                className: "ctl-row-act",
                children: [
                    r &&
                        z(s.id) &&
                        t.jsx("button", {
                            className: "btn-plain ctl-pill",
                            onClick: C(() => E(s.id)),
                            children: "停止",
                        }),
                    !r &&
                        s.status !== "done" &&
                        N(s.id) &&
                        t.jsx("button", {
                            className: "btn-plain ctl-pill dark",
                            onClick: C(() => _(s.id)),
                            children: "重试",
                        }),
                    !r &&
                        !N(s.id) &&
                        t.jsx("button", {
                            className: "btn-plain ctl-x",
                            "aria-label": "删除这条记录",
                            onClick: C(() => as(s.id)),
                            children: t.jsx(is, { size: 13 }),
                        }),
                    n && t.jsx(P, { size: 16, className: "ctl-chev" }),
                ],
            }),
        ],
    });
}
function ms({ g: s, people: n, onOpen: r }) {
    const a = s.count,
        e = s.items.length;
    return t.jsxs("button", {
        className: `ctl-row ctl-group btn-plain is-${s.status}`,
        onClick: r,
        children: [
            t.jsx(K, { status: s.status }),
            t.jsxs("div", {
                className: "ctl-row-t",
                children: [
                    t.jsx("b", { children: s.label }),
                    t.jsxs("small", {
                        children: [
                            t.jsx("span", {
                                className: "tn",
                                children: L(s.startedAt),
                            }),
                            " · ",
                            e,
                            " 张",
                            n ? ` · ${n} 人` : "",
                            a.failed ? ` · ${a.failed} 张失败` : "",
                        ],
                    }),
                    t.jsx("div", {
                        className: "ctl-seg",
                        "aria-hidden": !0,
                        children: s.items
                            .slice()
                            .reverse()
                            .map((d) =>
                                t.jsx(
                                    "i",
                                    { className: `is-${d.status}` },
                                    d.id,
                                ),
                            ),
                    }),
                ],
            }),
            t.jsxs("div", {
                className: "ctl-row-act",
                children: [
                    t.jsxs("span", {
                        className: "ctl-count tn",
                        children: [a.done, "/", e],
                    }),
                    t.jsx(P, { size: 16, className: "ctl-chev" }),
                ],
            }),
        ],
    });
}
function hs({ g: s, nameOf: n, onBack: r, onOpenItem: a }) {
    if ((R(s && s.count.running > 0), !s)) return null;
    const e = s.count,
        d = s.items.filter((c) => h(c.status)),
        u = s.items.filter(
            (c) => (c.status === "failed" || c.status === "stopped") && N(c.id),
        );
    return t.jsxs("div", {
        className: "ctl-page ctl-sub",
        children: [
            t.jsxs("div", {
                className: "ctl-topbar",
                children: [
                    t.jsx("button", {
                        className: "ctl-round btn-plain",
                        onClick: r,
                        "aria-label": "返回",
                        children: t.jsx(D, { size: 22, strokeWidth: 2.4 }),
                    }),
                    t.jsx("span", {
                        className: "ctl-topbar-t",
                        children: s.label,
                    }),
                    t.jsx("span", { className: "ctl-round-sp" }),
                ],
            }),
            t.jsxs("div", {
                className: "ctl-scroll",
                children: [
                    t.jsxs("div", {
                        className: "ctl-hero sm",
                        children: [
                            t.jsxs("div", {
                                className: "ctl-eyebrow",
                                children: ["IMAGE BATCH · ", L(s.startedAt)],
                            }),
                            t.jsxs("div", {
                                className: "ctl-hero-row",
                                children: [
                                    t.jsxs("div", {
                                        className: "ctl-big tn",
                                        children: [
                                            e.done,
                                            t.jsxs("small", {
                                                children: [
                                                    "/ ",
                                                    s.items.length,
                                                ],
                                            }),
                                        ],
                                    }),
                                    t.jsxs("div", {
                                        className: "ctl-hero-meta",
                                        children: [
                                            e.running + e.queued
                                                ? t.jsxs("span", {
                                                      children: [
                                                          e.running + e.queued,
                                                          " 张进行中",
                                                      ],
                                                  })
                                                : null,
                                            e.failed
                                                ? t.jsxs("span", {
                                                      children: [
                                                          e.failed,
                                                          " 张失败",
                                                      ],
                                                  })
                                                : null,
                                            e.stopped
                                                ? t.jsxs("span", {
                                                      children: [
                                                          e.stopped,
                                                          " 张已停止",
                                                      ],
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                            t.jsxs("div", {
                                className: "ctl-acts",
                                children: [
                                    d.length > 0 &&
                                        t.jsx("button", {
                                            className: "btn-plain ctl-pill",
                                            onClick: () =>
                                                d.forEach((c) => E(c.id)),
                                            children: "全部停止",
                                        }),
                                    u.length > 0 &&
                                        t.jsxs("button", {
                                            className:
                                                "btn-plain ctl-pill dark",
                                            onClick: () =>
                                                u.forEach((c) => _(c.id)),
                                            children: [
                                                "重试失败的 ",
                                                u.length,
                                                " 张",
                                            ],
                                        }),
                                ],
                            }),
                        ],
                    }),
                    t.jsx("div", {
                        className: "ctl-grid",
                        children: s.items.map((c) => {
                            var x, p, m;
                            return t.jsxs(
                                "div",
                                {
                                    className: `ctl-img is-${c.status} is-tap`,
                                    role: "button",
                                    onClick: () => a(c.id),
                                    children: [
                                        t.jsx("div", {
                                            className: "ctl-img-pic",
                                            children:
                                                (x = c.meta) != null && x.ref
                                                    ? t.jsx(H, {
                                                          src: c.meta.ref,
                                                          alt: "",
                                                      })
                                                    : t.jsx("span", {
                                                          className:
                                                              "ctl-img-ph",
                                                          children:
                                                              c.status ===
                                                              "running"
                                                                  ? t.jsx("i", {
                                                                        className:
                                                                            "ctl-spin",
                                                                    })
                                                                  : v[c.status],
                                                      }),
                                        }),
                                        t.jsxs("div", {
                                            className: "ctl-img-t",
                                            children: [
                                                t.jsx("b", {
                                                    children: n(
                                                        (p = c.meta) == null
                                                            ? void 0
                                                            : p.charId,
                                                    ),
                                                }),
                                                t.jsx("p", {
                                                    children:
                                                        ((m = c.meta) == null
                                                            ? void 0
                                                            : m.desc) || "—",
                                                }),
                                                c.error
                                                    ? t.jsx("em", {
                                                          children: c.error,
                                                      })
                                                    : null,
                                            ],
                                        }),
                                        t.jsxs("div", {
                                            className: "ctl-img-act",
                                            children: [
                                                t.jsx("span", {
                                                    className: "ctl-tag",
                                                    children: v[c.status],
                                                }),
                                                h(c.status) &&
                                                    z(c.id) &&
                                                    t.jsx("button", {
                                                        className:
                                                            "btn-plain ctl-pill",
                                                        onClick: C(() =>
                                                            E(c.id),
                                                        ),
                                                        children: "停止",
                                                    }),
                                                !h(c.status) &&
                                                    c.status !== "done" &&
                                                    N(c.id) &&
                                                    t.jsxs("button", {
                                                        className:
                                                            "btn-plain ctl-pill dark",
                                                        onClick: C(() =>
                                                            _(c.id),
                                                        ),
                                                        children: [
                                                            t.jsx(U, {
                                                                size: 12,
                                                            }),
                                                            "重试",
                                                        ],
                                                    }),
                                            ],
                                        }),
                                    ],
                                },
                                c.id,
                            );
                        }),
                    }),
                    t.jsx("p", {
                        className: "ctl-foot",
                        children:
                            "每一张单独排队、单独生成；停止只影响这一张。重新生成后会写回原来的帖子。",
                    }),
                ],
            }),
        ],
    });
}
const ps = {
    insta: "insta",
    x: "x",
    tube: "youtube",
    moments: "moments",
    plog: "schedule",
    travel: "travel",
};
function xs(s) {
    var a, e, d;
    if ((a = s.meta) != null && a.nav && (s.meta.nav.app || s.meta.nav.charId))
        return s.meta.nav;
    if (s.kind !== "image") return null;
    const { platform: n } = G((e = s.meta) == null ? void 0 : e.key);
    if (n === "moments")
        return {
            app: "moments",
            postId: String(s.meta.key).split(":")[1] || "",
        };
    if (n === "chat" || n === "offline")
        return (d = s.meta) != null && d.charId
            ? { charId: s.meta.charId }
            : null;
    const r = ps[n];
    return r && r !== "travel" && r !== "schedule" ? { app: r, bg: !0 } : null;
}
const js = {
        stop: "正常结束",
        length: "达到长度上限",
        content_filter: "被内容审核截断",
        tool_calls: "调用工具",
    },
    $ = (s) =>
        Number.isFinite(Number(s)) ? Number(s).toLocaleString("en-US") : "";
function fs(s) {
    return s
        ? [
              s.prompt_tokens != null
                  ? ["输入 tokens", $(s.prompt_tokens)]
                  : null,
              s.cached_tokens ? ["其中缓存命中", $(s.cached_tokens)] : null,
              s.completion_tokens != null
                  ? ["输出 tokens", $(s.completion_tokens)]
                  : null,
              s.total_tokens != null ? ["合计", $(s.total_tokens)] : null,
          ].filter(Boolean)
        : [];
}
function Ns({ e: s, nameOf: n, onBack: r, onGo: a }) {
    var p, m, w, j, A, y, k, S;
    if ((R(s && h(s.status)), !s)) return null;
    const e = h(s.status),
        d = xs(s),
        u =
            s.kind === "image"
                ? G((p = s.meta) == null ? void 0 : p.key).label
                : "",
        c =
            s.endedAt && s.endedAt > s.startedAt
                ? M(s.endedAt - s.startedAt)
                : e && s.status === "running"
                  ? M(Date.now() - s.startedAt)
                  : "",
        x = [
            ["状态", v[s.status] || s.status],
            ["开始", L(s.startedAt)],
            c ? ["用时", c] : null,
            u ? ["来源", u] : null,
            (m = s.meta) != null && m.charId
                ? ["人物", n(s.meta.charId)]
                : null,
            ["触发", s.auto ? "自动" : "手动"],
            (w = s.meta) != null && w.model ? ["模型", s.meta.model] : null,
            ...fs((j = s.meta) == null ? void 0 : j.usage),
            (A = s.meta) != null && A.finish
                ? ["结束原因", js[s.meta.finish] || s.meta.finish]
                : null,
        ].filter(Boolean);
    return t.jsxs("div", {
        className: "ctl-page ctl-sub",
        children: [
            t.jsxs("div", {
                className: "ctl-topbar",
                children: [
                    t.jsx("button", {
                        className: "ctl-round btn-plain",
                        onClick: r,
                        "aria-label": "返回",
                        children: t.jsx(D, { size: 22, strokeWidth: 2.4 }),
                    }),
                    t.jsx("span", {
                        className: "ctl-topbar-t",
                        children: s.label,
                    }),
                    t.jsx("span", { className: "ctl-round-sp" }),
                ],
            }),
            t.jsxs("div", {
                className: "ctl-scroll",
                children: [
                    s.kind === "image" &&
                        t.jsx("div", {
                            className: "ctl-ent-pic",
                            children:
                                (y = s.meta) != null && y.ref
                                    ? t.jsx(H, { src: s.meta.ref, alt: "" })
                                    : t.jsx("span", {
                                          className: "ctl-img-ph",
                                          children:
                                              s.status === "running"
                                                  ? t.jsx("i", {
                                                        className: "ctl-spin",
                                                    })
                                                  : v[s.status],
                                      }),
                        }),
                    t.jsx("div", {
                        className: "ctl-card ctl-ent-list",
                        children: x.map(([b, O]) =>
                            t.jsxs(
                                "div",
                                {
                                    className: "ctl-ent-row",
                                    children: [
                                        t.jsx("span", { children: b }),
                                        t.jsx("b", {
                                            className: "tn",
                                            children: O,
                                        }),
                                    ],
                                },
                                b,
                            ),
                        ),
                    }),
                    (k = s.meta) != null && k.desc
                        ? t.jsxs(t.Fragment, {
                              children: [
                                  t.jsx("div", {
                                      className: "ctl-sec-h",
                                      children: t.jsx("span", {
                                          children: "画面描述",
                                      }),
                                  }),
                                  t.jsx("div", {
                                      className: "ctl-card ctl-ent-text",
                                      children: s.meta.desc,
                                  }),
                              ],
                          })
                        : null,
                    ((S = s.meta) == null ? void 0 : S.out) != null
                        ? t.jsxs(t.Fragment, {
                              children: [
                                  t.jsxs("div", {
                                      className: "ctl-sec-h",
                                      children: [
                                          t.jsx("span", {
                                              children: "输出内容",
                                          }),
                                          s.meta.outLen
                                              ? t.jsxs("span", {
                                                    className: "tn",
                                                    children: [
                                                        "前 1500 字 / 共 ",
                                                        s.meta.outLen,
                                                        " 字",
                                                    ],
                                                })
                                              : null,
                                      ],
                                  }),
                                  t.jsx("div", {
                                      className:
                                          "ctl-card ctl-ent-text ctl-ent-out",
                                      children: s.meta.out || "（空）",
                                  }),
                              ],
                          })
                        : null,
                    s.error
                        ? t.jsxs(t.Fragment, {
                              children: [
                                  t.jsx("div", {
                                      className: "ctl-sec-h",
                                      children: t.jsx("span", {
                                          children:
                                              s.status === "failed"
                                                  ? "失败原因"
                                                  : "说明",
                                      }),
                                  }),
                                  t.jsx("div", {
                                      className: "ctl-card ctl-ent-text is-err",
                                      children: s.error,
                                  }),
                              ],
                          })
                        : null,
                    t.jsxs("div", {
                        className: "ctl-ent-acts",
                        children: [
                            e &&
                                z(s.id) &&
                                t.jsx("button", {
                                    className: "btn-plain ctl-btn",
                                    onClick: () => E(s.id),
                                    children: "停止",
                                }),
                            !e &&
                                s.status !== "done" &&
                                N(s.id) &&
                                t.jsxs("button", {
                                    className: "btn-plain ctl-btn dark",
                                    onClick: () => {
                                        (_(s.id), r());
                                    },
                                    children: [
                                        t.jsx(U, { size: 14 }),
                                        "重新生成",
                                    ],
                                }),
                            s.status === "done" &&
                                d &&
                                t.jsx("button", {
                                    className: "btn-plain ctl-btn dark",
                                    onClick: () => a(d),
                                    children: "前往查看",
                                }),
                            !e &&
                                s.status !== "done" &&
                                !N(s.id) &&
                                d &&
                                t.jsx("button", {
                                    className: "btn-plain ctl-btn",
                                    onClick: () => a(d),
                                    children: "前往原处重新生成",
                                }),
                        ],
                    }),
                    !e &&
                        s.status !== "done" &&
                        !N(s.id) &&
                        t.jsx("p", {
                            className: "ctl-foot",
                            children: "页面重新加载后，这条记录无法在此重试。",
                        }),
                ],
            }),
        ],
    });
}
function As({ onClose: s }) {
    const { state: n, patch: r } = Y(),
        a = ds(),
        e = f.useMemo(() => os(a), [a]),
        [d, u] = f.useState("all"),
        [c, x] = f.useState(null),
        [p, m] = f.useState(null),
        w = (l) =>
            window.dispatchEvent(
                new CustomEvent("litot:ctrl-open", { detail: l }),
            ),
        j = T(n.ui),
        A = e.some((l) =>
            l.kind === "group" ? l.status === "running" : h(l.status),
        );
    R(A);
    const y = n.characters || [],
        k = (l) =>
            l
                ? l === "me"
                    ? "我"
                    : (() => {
                          const i = y.find((o) => o.id === l);
                          return i ? ns(i) : "路人";
                      })()
                : "路人",
        S = (l) =>
            new Set(
                l.items.map((i) => {
                    var o;
                    return ((o = i.meta) == null ? void 0 : o.charId) || "npc";
                }),
            ).size,
        b = {
            running: e.filter((l) => I(l, "running")).length,
            failed: e.filter((l) => I(l, "failed")).length,
            done: e.filter((l) => I(l, "done")).length,
        },
        O = e.filter((l) => I(l, d)),
        g = [];
    for (const l of O) {
        const i = rs(l.startedAt),
            o = g[g.length - 1];
        (o == null ? void 0 : o.h) === i
            ? o.rows.push(l)
            : g.push({ h: i, rows: [l] });
    }
    const W = (l) =>
            r((i) => ({ ui: { ...(i.ui || {}), ctrl: { ...T(i.ui), ...l } } })),
        X = (l) =>
            r((i) => ({
                ui: {
                    ...(i.ui || {}),
                    ctrl: { ...T(i.ui), ball: l },
                    ...(l ? { floatBall: { ...es(i.ui), on: !0 } } : null),
                },
            })),
        F = p ? a.find((l) => l.id === p) : null;
    if (F)
        return t.jsx("div", {
            className: "ctl",
            children: t.jsx(Ns, {
                e: F,
                nameOf: k,
                onBack: () => m(null),
                onGo: w,
            }),
        });
    const q = c ? e.find((l) => l.id === c) : null;
    return q
        ? t.jsx("div", {
              className: "ctl",
              children: t.jsx(hs, {
                  g: q,
                  nameOf: k,
                  onBack: () => x(null),
                  onOpenItem: m,
              }),
          })
        : t.jsx("div", {
              className: "ctl",
              children: t.jsxs("div", {
                  className: "ctl-page",
                  children: [
                      t.jsxs("div", {
                          className: "ctl-topbar",
                          children: [
                              t.jsx("button", {
                                  className: "ctl-round btn-plain",
                                  onClick: s,
                                  "aria-label": "关闭",
                                  children: t.jsx(D, {
                                      size: 22,
                                      strokeWidth: 2.4,
                                  }),
                              }),
                              b.running > 0 &&
                                  t.jsxs("button", {
                                      className: "btn-plain ctl-pill",
                                      onClick: J,
                                      children: [
                                          t.jsx(cs, {
                                              size: 11,
                                              fill: "currentColor",
                                          }),
                                          "全部停止",
                                      ],
                                  }),
                          ],
                      }),
                      t.jsxs("div", {
                          className: "ctl-scroll",
                          children: [
                              t.jsx("div", {
                                  className: "ctl-eyebrow pad",
                                  children: "BACKGROUND",
                              }),
                              t.jsx("h1", {
                                  className: "ctl-title",
                                  children: "控制中心",
                              }),
                              t.jsx("div", {
                                  className: "ctl-tiles",
                                  children: [
                                      ["running", "进行中"],
                                      ["failed", "失败"],
                                      ["done", "近一小时完成"],
                                  ].map(([l, i]) =>
                                      t.jsxs(
                                          "button",
                                          {
                                              className: `ctl-tile btn-plain${d === l ? " on" : ""}`,
                                              onClick: () =>
                                                  u(d === l ? "all" : l),
                                              children: [
                                                  t.jsx("span", {
                                                      className:
                                                          "ctl-tile-n tn",
                                                      children: b[l],
                                                  }),
                                                  t.jsxs("span", {
                                                      className: "ctl-tile-l",
                                                      children: [
                                                          l === "running" &&
                                                          b.running > 0
                                                              ? t.jsx("i", {
                                                                    className:
                                                                        "ctl-dot",
                                                                })
                                                              : null,
                                                          i,
                                                      ],
                                                  }),
                                              ],
                                          },
                                          l,
                                      ),
                                  ),
                              }),
                              t.jsx("div", {
                                  className: "ctl-seg-ctl",
                                  role: "tablist",
                                  children: [
                                      ["all", "全部"],
                                      ["running", "进行中"],
                                      ["failed", "失败"],
                                      ["done", "已完成"],
                                  ].map(([l, i]) =>
                                      t.jsx(
                                          "button",
                                          {
                                              role: "tab",
                                              "aria-selected": d === l,
                                              className: `btn-plain${d === l ? " on" : ""}`,
                                              onClick: () => u(l),
                                              children: i,
                                          },
                                          l,
                                      ),
                                  ),
                              }),
                              g.length
                                  ? g.map((l) =>
                                        t.jsxs(
                                            "section",
                                            {
                                                className: "ctl-sec",
                                                children: [
                                                    t.jsxs("div", {
                                                        className: "ctl-sec-h",
                                                        children: [
                                                            t.jsx("span", {
                                                                children: l.h,
                                                            }),
                                                            l === g[0] &&
                                                                d !==
                                                                    "running" &&
                                                                e.some(
                                                                    (i) =>
                                                                        !h(
                                                                            i.status,
                                                                        ) &&
                                                                        i.kind !==
                                                                            "group",
                                                                ) &&
                                                                t.jsx(
                                                                    "button",
                                                                    {
                                                                        className:
                                                                            "btn-plain ctl-link",
                                                                        onClick:
                                                                            () =>
                                                                                Q(
                                                                                    d ===
                                                                                        "failed"
                                                                                        ? "failed"
                                                                                        : d ===
                                                                                            "done"
                                                                                          ? "done"
                                                                                          : "all",
                                                                                ),
                                                                        children:
                                                                            "清除已结束",
                                                                    },
                                                                ),
                                                        ],
                                                    }),
                                                    t.jsx("div", {
                                                        className: "ctl-card",
                                                        children: l.rows.map(
                                                            (i) =>
                                                                i.kind ===
                                                                "group"
                                                                    ? t.jsx(
                                                                          ms,
                                                                          {
                                                                              g: i,
                                                                              people: S(
                                                                                  i,
                                                                              ),
                                                                              onOpen: () =>
                                                                                  x(
                                                                                      i.id,
                                                                                  ),
                                                                          },
                                                                          i.id,
                                                                      )
                                                                    : t.jsx(
                                                                          us,
                                                                          {
                                                                              e: i,
                                                                              onOpen: () =>
                                                                                  m(
                                                                                      i.id,
                                                                                  ),
                                                                          },
                                                                          i.id,
                                                                      ),
                                                        ),
                                                    }),
                                                ],
                                            },
                                            l.h,
                                        ),
                                    )
                                  : t.jsxs("div", {
                                        className: "ctl-empty",
                                        children: [
                                            t.jsx("b", {
                                                children:
                                                    d === "running"
                                                        ? "没有进行中的调用"
                                                        : d === "failed"
                                                          ? "没有失败的调用"
                                                          : "还没有后台调用记录",
                                            }),
                                            t.jsx("span", {
                                                children:
                                                    "后台调用开始后会按时间出现在这里。",
                                            }),
                                        ],
                                    }),
                              t.jsx("div", {
                                  className: "ctl-sec-h",
                                  style: { marginTop: 28 },
                                  children: t.jsx("span", {
                                      children: "自动调用方式",
                                  }),
                              }),
                              t.jsx("div", {
                                  className: "ctl-card",
                                  children: ss.map(([l, i, o]) =>
                                      t.jsxs(
                                          "label",
                                          {
                                              className: "ctl-set",
                                              children: [
                                                  t.jsxs("div", {
                                                      children: [
                                                          t.jsxs("b", {
                                                              children: [
                                                                  i,
                                                                  " · 跟随聊天",
                                                              ],
                                                          }),
                                                          t.jsxs("small", {
                                                              children: [
                                                                  o,
                                                                  "。开启时与 TA 的下一次回复或主动消息一并生成；2 小时内没有回复时单独调用。",
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                                  t.jsx("input", {
                                                      type: "checkbox",
                                                      className: "ctl-switch",
                                                      checked:
                                                          ts(n, l) === "follow",
                                                      onChange: (Z) =>
                                                          r((V) => ({
                                                              autoCalls: {
                                                                  ...(V.autoCalls ||
                                                                      {}),
                                                                  [l]: Z.target
                                                                      .checked
                                                                      ? "follow"
                                                                      : "alone",
                                                              },
                                                          })),
                                                  }),
                                              ],
                                          },
                                          l,
                                      ),
                                  ),
                              }),
                              t.jsx("p", {
                                  className: "ctl-foot",
                                  children:
                                      "朋友圈、Insta、X、Tube 的自动发帖在每个角色的权限中设置；自动小剧场篇幅较长，始终单独调用。",
                              }),
                              t.jsx("div", {
                                  className: "ctl-sec-h",
                                  style: { marginTop: 28 },
                                  children: t.jsx("span", {
                                      children: "显示方式",
                                  }),
                              }),
                              t.jsxs("div", {
                                  className: "ctl-card",
                                  children: [
                                      t.jsxs("label", {
                                          className: "ctl-set",
                                          children: [
                                              t.jsxs("div", {
                                                  children: [
                                                      t.jsx("b", {
                                                          children:
                                                              "调用开始时顶部提示",
                                                      }),
                                                      t.jsx("small", {
                                                          children:
                                                              "出现约 3 秒后自动收起，点一下进入控制中心。",
                                                      }),
                                                  ],
                                              }),
                                              t.jsx("input", {
                                                  type: "checkbox",
                                                  className: "ctl-switch",
                                                  checked: j.popup && !j.ball,
                                                  disabled: j.ball,
                                                  onChange: (l) =>
                                                      W({
                                                          popup: l.target
                                                              .checked,
                                                      }),
                                              }),
                                          ],
                                      }),
                                      t.jsxs("label", {
                                          className: "ctl-set",
                                          children: [
                                              t.jsxs("div", {
                                                  children: [
                                                      t.jsx("b", {
                                                          children:
                                                              "用悬浮球显示后台调用",
                                                      }),
                                                      t.jsx("small", {
                                                          children:
                                                              "有调用进行时，悬浮球显示进度；点一下进入控制中心。开启后不再弹出顶部提示。",
                                                      }),
                                                  ],
                                              }),
                                              t.jsx("input", {
                                                  type: "checkbox",
                                                  className: "ctl-switch",
                                                  checked: j.ball,
                                                  onChange: (l) =>
                                                      X(l.target.checked),
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                              t.jsx("p", {
                                  className: "ctl-foot",
                                  children:
                                      "已完成的记录保留一小时后自动删除；失败和已停止的保留三天。自动进行的调用标有「自动」。",
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
export { T as ctrlOf, As as default };
