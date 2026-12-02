import { r as b, R as P, j as n, a as B } from "./vendor-react-95fb27ea.js";
import { lQ as T } from "./app-8da4ef6d.js";
const H = 44,
    k = 46,
    f = 8;
function W({
    theme: l = "ig",
    anchor: a,
    page: e,
    mine: o,
    text: s,
    time: t = "",
    items: d,
    react: i = "",
    onReact: u,
    onClose: r,
    rowClass: m,
    bubbleClass: h,
    refs: x = 0,
    onDelete: v,
}) {
    const [g, R] = b.useState("menu"),
        [j, M] = b.useState(null),
        w = P.useRef(Date.now()),
        N = (c) => (p) => {
            Date.now() - w.current < 380 || c(p);
        },
        C = g === "delete" ? (x ? 3 : 2) : d.length;
    if (
        (b.useLayoutEffect(() => {
            if (!a || !e) return;
            const c = e.getBoundingClientRect(),
                p = a.getBoundingClientRect(),
                A = C * H + (g === "delete" ? 52 : t ? 30 : 0),
                $ = k + f + p.height + f + A,
                D = 64,
                E = c.height - $ - 16,
                L = Math.max(D, Math.min(E, p.top - c.top - k - f)),
                S = o
                    ? { right: Math.max(12, c.right - p.right) }
                    : { left: Math.max(12, p.left - c.left) };
            M({ top: L, side: S, width: p.width, height: p.height });
        }, [a, e, o, C, g, t]),
        !j)
    )
        return null;
    const y = (c) => ({ position: "absolute", top: j.top + c, ...j.side });
    return n.jsxs("div", {
        className: `dmp dmp-${l}`,
        role: "dialog",
        "aria-label": "消息操作",
        children: [
            n.jsx("button", {
                className: "dmp-mask btn-plain",
                "aria-label": "关闭",
                onClick: N(r),
            }),
            n.jsx("div", {
                className: "dmp-react",
                style: y(0),
                children: T.map((c) =>
                    n.jsx(
                        "button",
                        {
                            className: `btn-plain${i === c ? " on" : ""}`,
                            onClick: N(() => {
                                (u(i === c ? "" : c), r());
                            }),
                            "aria-label": `回应 ${c}`,
                            children: c,
                        },
                        c,
                    ),
                ),
            }),
            n.jsx("div", {
                className: m,
                style: { ...y(k + f), width: j.width, margin: 0 },
                children: n.jsx("span", {
                    className: `${h} dmp-lift`,
                    style: { maxWidth: "none", width: "100%" },
                    children: s,
                }),
            }),
            n.jsx("div", {
                className: "dmp-menu",
                style: y(k + f + j.height + f),
                children:
                    g === "menu"
                        ? n.jsxs(n.Fragment, {
                              children: [
                                  t &&
                                      n.jsx("div", {
                                          className: "dmp-time",
                                          children: t,
                                      }),
                                  d.map((c) =>
                                      n.jsxs(
                                          "button",
                                          {
                                              className: `btn-plain dmp-item${c.danger ? " danger" : ""}`,
                                              onClick: N(() => {
                                                  if (c.key === "delete") {
                                                      R("delete");
                                                      return;
                                                  }
                                                  (c.onClick(), r());
                                              }),
                                              children: [
                                                  n.jsx("span", {
                                                      children: c.label,
                                                  }),
                                                  c.icon,
                                              ],
                                          },
                                          c.key,
                                      ),
                                  ),
                              ],
                          })
                        : n.jsxs(n.Fragment, {
                              children: [
                                  n.jsxs("div", {
                                      className: "dmp-ask",
                                      children: [
                                          n.jsx("b", {
                                              children: "删除这条消息？",
                                          }),
                                          x
                                              ? n.jsxs("small", {
                                                    children: [
                                                        "这条消息已生成 ",
                                                        x,
                                                        " 条记忆",
                                                    ],
                                                })
                                              : n.jsx("small", {
                                                    children: "删除后无法恢复",
                                                }),
                                      ],
                                  }),
                                  n.jsx("button", {
                                      className: "btn-plain dmp-item danger",
                                      onClick: () => {
                                          (v(!1), r());
                                      },
                                      children: n.jsx("span", {
                                          children: x ? "只删除消息" : "删除",
                                      }),
                                  }),
                                  x > 0 &&
                                      n.jsx("button", {
                                          className:
                                              "btn-plain dmp-item danger",
                                          onClick: () => {
                                              (v(!0), r());
                                          },
                                          children: n.jsx("span", {
                                              children: "删除消息和记忆",
                                          }),
                                      }),
                                  n.jsx("button", {
                                      className: "btn-plain dmp-item",
                                      onClick: r,
                                      children: n.jsx("span", {
                                          children: "取消",
                                      }),
                                  }),
                              ],
                          }),
            }),
        ],
    });
}
function Y({
    theme: l = "ig",
    anchor: a,
    page: e,
    items: o,
    onClose: s,
    up: t = !0,
    align: d = "left",
}) {
    const [i, u] = b.useState(null);
    return (
        b.useLayoutEffect(() => {
            if (!a || !e) return;
            const r = e.getBoundingClientRect(),
                m = a.getBoundingClientRect(),
                h =
                    d === "left"
                        ? { left: Math.max(12, m.left - r.left) }
                        : { right: Math.max(12, r.right - m.right) };
            u(
                t
                    ? { bottom: r.bottom - m.top + 8, ...h }
                    : { top: m.bottom - r.top + 8, ...h },
            );
        }, [a, e, t, d]),
        i
            ? n.jsxs("div", {
                  className: `dmp dmp-${l} dmp-pop`,
                  children: [
                      n.jsx("button", {
                          className: "dmp-mask clear btn-plain",
                          "aria-label": "关闭",
                          onClick: s,
                      }),
                      n.jsx("div", {
                          className: "dmp-menu",
                          style: { position: "absolute", ...i },
                          children: o.map((r) =>
                              n.jsxs(
                                  "button",
                                  {
                                      className: `btn-plain dmp-item${r.danger ? " danger" : ""}`,
                                      onClick: () => {
                                          (r.onClick(), s());
                                      },
                                      children: [
                                          n.jsx("span", { children: r.label }),
                                          r.icon,
                                      ],
                                  },
                                  r.key,
                              ),
                          ),
                      }),
                  ],
              })
            : null
    );
}
function O({
    theme: l = "ig",
    anchor: a,
    items: e,
    onClose: o,
    width: s = 232,
}) {
    const [t, d] = b.useState(null);
    return (
        b.useLayoutEffect(() => {
            if (!a) return;
            const i = a.getBoundingClientRect(),
                u = window.innerWidth,
                r = window.innerHeight,
                m = e.length * 44 + (l === "yt" ? 12 : 0),
                h = Math.min(
                    Math.max(12, i.left + i.width / 2 - s / 2),
                    u - s - 12,
                ),
                x = i.bottom + 6 + m < r - 12;
            d(
                x
                    ? { top: i.bottom + 6, left: h }
                    : { top: Math.max(12, i.top - 6 - m), left: h },
            );
        }, [a, e.length, l, s]),
        !t || typeof document > "u"
            ? null
            : B.createPortal(
                  n.jsxs("div", {
                      className: `dmp dmp-${l} dmp-pop dmp-fixed`,
                      onClick: (i) => i.stopPropagation(),
                      children: [
                          n.jsx("button", {
                              className: "dmp-mask clear btn-plain",
                              "aria-label": "关闭",
                              onClick: o,
                          }),
                          n.jsx("div", {
                              className: "dmp-menu",
                              role: "menu",
                              style: { position: "fixed", width: s, ...t },
                              children: e.map((i) =>
                                  n.jsxs(
                                      "button",
                                      {
                                          role: "menuitem",
                                          className: `btn-plain dmp-item${i.danger ? " danger" : ""}${i.on ? " on" : ""}`,
                                          onClick: () => {
                                              (o(), i.onClick());
                                          },
                                          children: [
                                              n.jsx("span", {
                                                  children: i.label,
                                              }),
                                              i.icon,
                                          ],
                                      },
                                      i.key,
                                  ),
                              ),
                          }),
                      ],
                  }),
                  document.body,
              )
    );
}
function V({ value: l, mine: a }) {
    return l
        ? n.jsx("span", {
              className: `dmr${a ? " mine" : ""}`,
              "aria-label": `回应 ${l}`,
              children: l,
          })
        : null;
}
const _ =
    "M8.5 4.5h7A4.5 4.5 0 0 1 20 9v3a4.5 4.5 0 0 1-4.5 4.5h-4.4l-3.5 3.1c-.43.38-1.1.08-1.1-.5V16.3A4.5 4.5 0 0 1 4 12V9a4.5 4.5 0 0 1 4.5-4.5Z";
function X({ size: l = 26, strokeWidth: a = 1.6, ...e }) {
    return n.jsxs("svg", {
        width: l,
        height: l,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: a,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        style: { display: "block" },
        ...e,
        children: [
            n.jsx("path", { d: _ }),
            n.jsx("circle", {
                cx: "8.6",
                cy: "10.5",
                r: "1.15",
                fill: "currentColor",
                stroke: "none",
            }),
            n.jsx("circle", {
                cx: "12",
                cy: "10.5",
                r: "1.15",
                fill: "currentColor",
                stroke: "none",
            }),
            n.jsx("circle", {
                cx: "15.4",
                cy: "10.5",
                r: "1.15",
                fill: "currentColor",
                stroke: "none",
            }),
        ],
    });
}
function G(l, a = 420) {
    const e = P.useRef(null),
        o = () => {
            e.current && (clearTimeout(e.current.t), (e.current = null));
        };
    return {
        onPointerDown: (s) => {
            const t = s.currentTarget,
                d = s.clientX,
                i = s.clientY;
            (o(),
                (e.current = {
                    x: d,
                    y: i,
                    t: setTimeout(() => {
                        var u;
                        e.current = null;
                        try {
                            (u = navigator.vibrate) == null ||
                                u.call(navigator, 12);
                        } catch {}
                        l(t);
                    }, a),
                }));
        },
        onPointerMove: (s) => {
            const t = e.current;
            t && Math.hypot(s.clientX - t.x, s.clientY - t.y) > 8 && o();
        },
        onPointerUp: o,
        onPointerCancel: o,
        onPointerLeave: o,
        onContextMenu: (s) => s.preventDefault(),
    };
}
function K(l, a) {
    const e = l.findIndex((t) => t.id === a);
    if (e < 0) return { start: -1, ids: [], discarded: [] };
    let o = e;
    for (; o > 0 && l[o - 1].role === "assistant";) o -= 1;
    const s = l.slice(o);
    return {
        start: o,
        ids: s.map((t) => t.id),
        discarded: s
            .filter((t) => t.role === "assistant")
            .map((t) => t.preview || t.content),
    };
}
function Q({ open: l, title: a, message: e, actions: o, onClose: s }) {
    return l
        ? n.jsxs("div", {
              className: "dmc",
              role: "alertdialog",
              "aria-label": a,
              children: [
                  n.jsx("button", {
                      className: "dmc-mask btn-plain",
                      "aria-label": "关闭",
                      onClick: s,
                  }),
                  n.jsxs("div", {
                      className: "dmc-box",
                      children: [
                          n.jsxs("div", {
                              className: "dmc-copy",
                              children: [
                                  n.jsx("b", { children: a }),
                                  e ? n.jsx("p", { children: e }) : null,
                              ],
                          }),
                          o.map((t) =>
                              n.jsx(
                                  "button",
                                  {
                                      className: `btn-plain dmc-act${t.danger ? " danger" : ""}`,
                                      onClick: () => {
                                          (t.onClick(), s());
                                      },
                                      children: t.label,
                                  },
                                  t.label,
                              ),
                          ),
                          n.jsx("button", {
                              className: "btn-plain dmc-act strong",
                              onClick: s,
                              children: "取消",
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
export { O as A, W as D, X as I, Y as a, Q as b, V as c, K as d, G as u };
