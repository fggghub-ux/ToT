import { r as v, j as s, a as tt } from "./vendor-react-95fb27ea.js";
import {
    fN as be,
    l3 as se,
    l as Ds,
    l4 as nt,
    A as Me,
    l5 as bs,
    ce as ps,
    l6 as at,
    l7 as ct,
    l8 as it,
    l9 as lt,
    la as ot,
    lb as rt,
    p as dt,
    lc as ht,
    ld as ut,
    le as xt,
    lf as mt,
    lg as re,
    lh as pt,
    li as ze,
    lj as jt,
    lk as ft,
    ll as kt,
    lm as Os,
    u as bt,
    a as Se,
    ln as vt,
    dQ as De,
    eb as wt,
    lo as rs,
    lp as It,
    lq as gt,
    lr as Nt,
    bi as ve,
    c9 as Hs,
    ls as ee,
    lt as te,
    lu as de,
    aF as Vs,
    dH as As,
    lv as yt,
    lw as At,
    ax as Et,
    ay as Bt,
    lx as Yt,
    fX as we,
    ly as Tt,
    ey as Ie,
    lz as Mt,
    lA as zt,
    lB as St,
} from "./app-8da4ef6d.js";
import { L as hs } from "./vendor-leaflet-2a0c090c.js";
import { m as U, A as W } from "./vendor-motion-cedbdf27.js";
import "./vendor-eedc30bc.js";
import "./vendor-icons-9b064e5e.js";
const Dt =
        "https://wprd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=2&style=7",
    Rt =
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    Ut = "Tiles © Esri",
    Ct = "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    Qt = "© OpenStreetMap";
function Lt(e, t) {
    return !Number.isFinite(e) || !Number.isFinite(t)
        ? !1
        : t < 73.6 ||
              t > 135.1 ||
              e < 3.8 ||
              e > 53.6 ||
              (e > 33 && e < 38.7 && t > 124.6 && t < 131) ||
              (t > 129.5 && e < 41.6) ||
              (t > 139 && e >= 41.6);
}
const Gs = (e) =>
    String(e ?? "").replace(
        /[&<>"']/g,
        (t) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[t],
    );
function Pt(e, t) {
    let n = e,
        c = t;
    for (let i = 0; i < 2; i++) {
        const [a, d] = se(n, c);
        ((n -= a - e), (c -= d - t));
    }
    return [n, c];
}
const Ot = (e, t) =>
    `<div class="cpm-pin${e.live ? " is-live" : ""}">${e.live ? '<i class="cpm-pulse"></i>' : ""}<span class="cpm-face"><span>${t ? `<img src="${Gs(t)}" alt="" />` : `<b>${Gs(String(e.name || "·").slice(0, 1))}</b>`}</span></span><i class="cpm-tip"></i>${e.place ? `<span class="cpm-cap">${Gs(e.place)}</span>` : ""}</div>`;
function Ht({ me: e, ta: t, onPick: n = null }) {
    const c = [e, t].filter(
            (m) => m && Number.isFinite(m.lat) && Number.isFinite(m.lon),
        ),
        i = c.some((m) => Lt(m.lat, m.lon)),
        a = v.useRef(i),
        d = v.useRef(null),
        u = be((e == null ? void 0 : e.avatar) || ""),
        o = be((t == null ? void 0 : t.avatar) || ""),
        f = v.useRef(null),
        l = v.useRef(null),
        r = v.useRef(null),
        p = v.useRef(n);
    return (
        (p.current = n),
        v.useEffect(() => {
            if (!f.current || l.current) return;
            const m = hs.map(f.current, {
                zoomControl: !1,
                attributionControl: a.current,
                tap: !1,
                boxZoom: !1,
                keyboard: !1,
            });
            a.current && m.attributionControl.setPrefix(!1);
            const w = (I) =>
                hs.tileLayer(Dt, {
                    subdomains: "1234",
                    maxZoom: 18,
                    maxNativeZoom: I,
                    tileSize: 256,
                    className: "cpm-tiles",
                    updateWhenZooming: !1,
                    keepBuffer: 1,
                });
            if (a.current) {
                const I = hs.tileLayer(Rt, {
                        maxZoom: 13,
                        maxNativeZoom: 13,
                        tileSize: 256,
                        className: "cpm-tiles",
                        updateWhenZooming: !1,
                        keepBuffer: 1,
                        attribution: Ut,
                    }),
                    M = hs.tileLayer(Ct, {
                        minZoom: 14,
                        maxZoom: 18,
                        maxNativeZoom: 19,
                        tileSize: 256,
                        className: "cpm-tiles cpm-tiles-osm",
                        updateWhenZooming: !1,
                        keepBuffer: 1,
                        attribution: Qt,
                    });
                let g = 0;
                (I.on("tileerror", () => {
                    ((g += 1),
                        g === 4 &&
                            l.current &&
                            (l.current.removeLayer(I),
                            l.current.removeLayer(M),
                            (d.current = w(10).addTo(l.current))));
                }),
                    (d.current = I.addTo(m)),
                    M.addTo(m));
            } else d.current = w(18).addTo(m);
            const x = c[0];
            (x
                ? m.setView(a.current ? [x.lat, x.lon] : se(x.lat, x.lon), 12)
                : m.setView([31.23, 121.47], 4),
                m.on("click", (I) => {
                    if (p.current) {
                        const [M, g] = a.current
                            ? [I.latlng.lat, I.latlng.lng]
                            : Pt(I.latlng.lat, I.latlng.lng);
                        p.current({ lat: M, lon: g });
                    }
                }),
                (r.current = hs.layerGroup().addTo(m)),
                (l.current = m));
            const j = setTimeout(() => m.invalidateSize(), 260);
            return () => {
                (clearTimeout(j), m.remove(), (l.current = null));
            };
        }, []),
        v.useEffect(() => {
            const m = l.current,
                w = r.current;
            if (!m || !w) return;
            w.clearLayers();
            const x = [e, t].filter(
                    (I) =>
                        I && Number.isFinite(I.lat) && Number.isFinite(I.lon),
                ),
                j = x.map((I) =>
                    a.current ? [I.lat, I.lon] : se(I.lat, I.lon),
                );
            (x.forEach((I, M) =>
                hs
                    .marker(j[M], {
                        icon: hs.divIcon({
                            html: Ot(I, I === e ? u : o),
                            className: "cpm-wrap",
                            iconSize: [0, 0],
                        }),
                        interactive: !1,
                    })
                    .addTo(w),
            ),
                j.length === 2
                    ? (hs
                          .polyline(j, {
                              color: "#000",
                              weight: 1.2,
                              opacity: 0.55,
                              dashArray: "1 6",
                              lineCap: "round",
                          })
                          .addTo(w),
                      m.fitBounds(hs.latLngBounds(j), {
                          paddingTopLeft: [56, 64],
                          paddingBottomRight: [56, 76],
                          maxZoom: 15,
                          animate: !0,
                      }))
                    : j.length === 1 && m.setView(j[0], 12, { animate: !1 }));
        }, [
            e == null ? void 0 : e.lat,
            e == null ? void 0 : e.lon,
            t == null ? void 0 : t.lat,
            t == null ? void 0 : t.lon,
            e == null ? void 0 : e.place,
            t == null ? void 0 : t.place,
            u,
            o,
            e == null ? void 0 : e.live,
        ]),
        s.jsx("div", {
            className: `cpm ${n ? "is-picking" : ""}`,
            children: s.jsx("div", { ref: f, className: "cpm-map" }),
        })
    );
}
const $ = ({ d: e, size: t = 18 }) =>
        s.jsx("svg", {
            width: t,
            height: t,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.6,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            children: e,
        }),
    E = {
        back: s.jsx($, { size: 24, d: s.jsx("path", { d: "M15 5l-7 7 7 7" }) }),
        more: s.jsx($, {
            size: 18,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("circle", {
                        cx: "5.5",
                        cy: "12",
                        r: ".8",
                        fill: "currentColor",
                    }),
                    s.jsx("circle", {
                        cx: "12",
                        cy: "12",
                        r: ".8",
                        fill: "currentColor",
                    }),
                    s.jsx("circle", {
                        cx: "18.5",
                        cy: "12",
                        r: ".8",
                        fill: "currentColor",
                    }),
                ],
            }),
        }),
        heart: s.jsx($, {
            size: 16,
            d: s.jsx("path", {
                d: "M12 19.5s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z",
            }),
        }),
        pin: s.jsx($, {
            size: 16,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("path", {
                        d: "M12 21s-6-5.2-6-10.3a6 6 0 0 1 12 0C18 15.8 12 21 12 21z",
                    }),
                    s.jsx("circle", { cx: "12", cy: "10.5", r: "2" }),
                ],
            }),
        }),
        cal: s.jsx($, {
            size: 16,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("rect", {
                        x: "4",
                        y: "5.5",
                        width: "16",
                        height: "14.5",
                        rx: "3",
                    }),
                    s.jsx("path", { d: "M8 3.5v4M16 3.5v4M4 10h16" }),
                ],
            }),
        }),
        down: s.jsx($, { size: 16, d: s.jsx("path", { d: "m7 10 5 5 5-5" }) }),
        chev: s.jsx($, { size: 16, d: s.jsx("path", { d: "m10 7 5 5-5 5" }) }),
        close: s.jsx($, {
            size: 16,
            d: s.jsx("path", { d: "M7 7l10 10M17 7 7 17" }),
        }),
        plus: s.jsx($, {
            size: 20,
            d: s.jsx("path", { d: "M12 6v12M6 12h12" }),
        }),
        edit: s.jsx($, {
            size: 16,
            d: s.jsx("path", { d: "M5 19h4L19 9l-4-4L5 15zM13.5 6.5l4 4" }),
        }),
        ask: s.jsx($, {
            size: 16,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("path", {
                        d: "M12 20.5a8.5 8.5 0 1 0-7.6-4.7L3.5 20.5l4.7-.9a8.5 8.5 0 0 0 3.8.9z",
                    }),
                    s.jsx("path", {
                        d: "M9.8 9.6a2.3 2.3 0 1 1 3.3 2.1c-.7.3-1.1.9-1.1 1.6v.3",
                    }),
                    s.jsx("circle", {
                        cx: "12",
                        cy: "16.4",
                        r: ".6",
                        fill: "currentColor",
                    }),
                ],
            }),
        }),
        send: s.jsx($, {
            size: 18,
            d: s.jsx("path", { d: "M5 12h13M13 6l6 6-6 6" }),
        }),
        check: s.jsx($, {
            size: 16,
            d: s.jsx("path", { d: "m6 12.5 4 4 8-9" }),
        }),
        lock: s.jsx($, {
            size: 14,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("rect", {
                        x: "5.5",
                        y: "10.5",
                        width: "13",
                        height: "9.5",
                        rx: "2.5",
                    }),
                    s.jsx("path", { d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" }),
                ],
            }),
        }),
        refresh: s.jsx($, {
            size: 16,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("path", { d: "M19 12a7 7 0 1 1-2.1-5" }),
                    s.jsx("path", { d: "M19 4.5V9h-4.5" }),
                ],
            }),
        }),
        trash: s.jsx($, {
            size: 18,
            d: s.jsxs(s.Fragment, {
                children: [
                    s.jsx("path", { d: "M5 7h14M10 4h4M7 7l1 12.5h8L17 7" }),
                    s.jsx("path", { d: "M10.5 10.5v6M13.5 10.5v6" }),
                ],
            }),
        }),
    };
function F({ src: e, name: t, size: n = 44, ta: c = !1 }) {
    return s.jsx("span", {
        className: `kc-face ${c ? "is-ta" : ""}`,
        style: { width: n, height: n },
        children: s.jsx("span", {
            children: e
                ? s.jsx(Ds, { src: e, alt: "", draggable: !1 })
                : s.jsx("b", { children: String(t || "·").slice(0, 1) }),
        }),
    });
}
const ns = ({ ta: e }) =>
        s.jsx("i", {
            className: `kc-tag ${e ? "ta" : "me"}`,
            children: e ? "TA" : "ME",
        }),
    _ = ({ t: e, en: t, right: n = null }) =>
        s.jsxs("div", {
            className: "kc-sec",
            children: [
                s.jsx("b", { children: e }),
                s.jsx("i", { children: t }),
                n,
            ],
        }),
    Re = ({ on: e, onChange: t }) =>
        s.jsx("button", {
            className: `btn-plain kc-switch ${e ? "on" : ""}`,
            role: "switch",
            "aria-checked": e,
            onClick: () => t(!e),
            children: s.jsx(U.i, {
                layout: !0,
                transition: { type: "spring", stiffness: 700, damping: 36 },
            }),
        });
function Ss({
    value: e,
    max: t,
    onPick: n,
    className: c = "",
    children: i,
    label: a = "设定在一起的日子",
    title: d = "在一起的日子",
}) {
    const [u, o] = v.useState(!1);
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx("button", {
                type: "button",
                className: `btn-plain kc-datepick ${c}`,
                "aria-label": a,
                onClick: () => o(!0),
                children: i,
            }),
            s.jsx(nt, {
                open: u,
                value: e,
                max: t,
                title: d,
                onClose: () => o(!1),
                onPick: (f) => {
                    f && f !== e && n(f);
                },
            }),
        ],
    });
}
const qt = () =>
        `bx_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    ge = [
        ["#E9E9E9", "#BDBDBD"],
        ["#D9D9D9", "#8F8F8F"],
        ["#F2F2F2", "#CFCFCF"],
        ["#CACACA", "#6F6F6F"],
        ["#EDEDED", "#A9A9A9"],
    ],
    Ft = (e) => {
        let t = 0;
        for (const i of String(e)) t = (t * 31 + i.charCodeAt(0)) >>> 0;
        const [n, c] = ge[t % ge.length];
        return `linear-gradient(160deg, ${n}, ${c})`;
    };
function Ue({
    item: e,
    size: t = "sm",
    taName: n = "",
    avatar: c = "",
    label: i = "ask me anything",
    qSlot: a = null,
}) {
    var d, u;
    return s.jsxs("div", {
        className: `kb-face ${t}`,
        children: [
            s.jsx("div", {
                className: "kb-bg",
                style:
                    (d = e.bg) != null && d.src
                        ? null
                        : { background: Ft(e.id) },
                children:
                    ((u = e.bg) == null ? void 0 : u.src) &&
                    s.jsx(Ds, { src: e.bg.src, alt: "", draggable: !1 }),
            }),
            s.jsx("div", {
                className: "kb-stack",
                children: s.jsxs("div", {
                    className: "kb-card",
                    children: [
                        s.jsx("div", { className: "kb-card-h", children: i }),
                        s.jsxs("div", {
                            className: "kb-card-b",
                            children: [
                                a || s.jsx("p", { children: e.q }),
                                e.a
                                    ? s.jsxs("div", {
                                          className: "kb-ans",
                                          children: [
                                              s.jsx(F, {
                                                  src: c,
                                                  name: n,
                                                  size: t === "lg" ? 30 : 22,
                                              }),
                                              s.jsx("span", { children: e.a }),
                                          ],
                                      })
                                    : s.jsx("div", {
                                          className: "kb-ans wait",
                                          children: s.jsx("span", {
                                              children: `等待 ${n} 回答`,
                                          }),
                                      }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function Jt({ item: e, taName: t = "", avatar: n = "" }) {
    var i;
    const c = (i = e.bg) == null ? void 0 : i.src;
    return s.jsxs("div", {
        className: `kb-row ${c ? "has-bg" : ""}`,
        children: [
            c &&
                s.jsx("div", {
                    className: "kb-row-bg",
                    children: s.jsx(Ds, { src: c, alt: "", draggable: !1 }),
                }),
            s.jsxs("div", {
                className: "kb-row-box",
                children: [
                    s.jsxs("div", {
                        className: "kb-row-h",
                        children: [
                            s.jsx("b", { children: "ask me anything" }),
                            e.from === "me" &&
                                s.jsx("span", { children: "ME" }),
                            s.jsx("em", { children: bs(e.aAt || e.at) }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "kb-row-b",
                        children: [
                            s.jsx("p", {
                                className: "kb-row-q",
                                children: e.q,
                            }),
                            e.a
                                ? s.jsxs("div", {
                                      className: "kb-row-a",
                                      children: [
                                          s.jsx(F, {
                                              src: n,
                                              name: t,
                                              size: 26,
                                          }),
                                          s.jsx("span", {
                                              className: "kb-row-at",
                                              children: e.a,
                                          }),
                                      ],
                                  })
                                : s.jsx("div", {
                                      className: "kb-row-a wait",
                                      children: s.jsxs("span", {
                                          className: "kb-row-at",
                                          children: ["等待 ", t, " 回答"],
                                      }),
                                  }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Xt({
    value: e,
    onChange: t,
    state: n,
    char: c,
    q: i,
    answer: a,
    callJson: d,
    dossier: u,
    toast: o,
}) {
    const [f, l] = v.useState((e == null ? void 0 : e.desc) || ""),
        [r, p] = v.useState(""),
        m = async () => {
            p("think");
            try {
                const j = lt(
                    await d(
                        ot({
                            charName: u.name,
                            dossier: u.text,
                            q: i,
                            answer: a,
                        }),
                        300,
                    ),
                );
                if (!j) throw new Error("未获取到画面描述，请重试。");
                return (l(j), j);
            } catch (j) {
                return (o(j.message || "请求失败", "error"), "");
            } finally {
                p("");
            }
        };
    return {
        desc: f,
        setDesc: l,
        busy: r,
        think: m,
        draw: async () => {
            const j = f.trim() || (await m());
            if (j) {
                p("draw");
                try {
                    t({
                        src: await rt(n, {
                            desc: j,
                            charId: c.id,
                            orient: "portrait",
                        }),
                        desc: j,
                    });
                } catch (I) {
                    o(I.message || "生图失败", "error");
                } finally {
                    p("");
                }
            }
        },
        pick: async (j) => {
            if (j)
                try {
                    t({
                        src: await dt(j, { kind: "image", note: "提问箱背景" }),
                        desc: "",
                    });
                } catch {
                    o("图片读取失败", "error");
                }
        },
    };
}
const Ws = {
    none: s.jsxs("svg", {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        "aria-hidden": !0,
        children: [
            s.jsx("circle", { cx: "12", cy: "12", r: "8" }),
            s.jsx("path", { d: "M6.5 17.5 17.5 6.5" }),
        ],
    }),
    photo: s.jsxs("svg", {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: [
            s.jsx("rect", {
                x: "4",
                y: "5",
                width: "16",
                height: "14",
                rx: "3",
            }),
            s.jsx("circle", { cx: "9.5", cy: "10", r: "1.6" }),
            s.jsx("path", { d: "m5 17 4.5-4.5 3.5 3.5 2.5-2.5L20 17" }),
        ],
    }),
    draw: s.jsxs("svg", {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: [
            s.jsx("path", { d: "M5 19c2.5 0 3.5-1 3.5-3a2.5 2.5 0 1 1 5 0" }),
            s.jsx("path", { d: "m12.5 14.5 7-7a1.8 1.8 0 0 0-2.5-2.5l-7 7" }),
        ],
    }),
};
function Ce({
    open: e,
    init: t = null,
    canEditText: n = !0,
    title: c = "匿名提问",
    doneLabel: i = "放进提问箱",
    note: a = "",
    answer: d = "",
    onDone: u,
    onClose: o,
    taName: f,
    avatar: l,
    autoFocus: r = !0,
    ...p
}) {
    const [m, w] = v.useState(""),
        [x, j] = v.useState(null),
        [I, M] = v.useState(""),
        g = v.useRef(null),
        y = v.useRef(null);
    (v.useEffect(() => {
        var k;
        e &&
            (w((t == null ? void 0 : t.q) || ""),
            j((t == null ? void 0 : t.bg) || null),
            M((k = t == null ? void 0 : t.bg) != null && k.desc ? "gen" : ""));
    }, [e]),
        ps(e, I ? () => M("") : o));
    const b = Xt({ value: x, onChange: j, q: m, answer: d, ...p });
    v.useEffect(() => {
        var k;
        e &&
            b.setDesc(
                ((k = t == null ? void 0 : t.bg) == null ? void 0 : k.desc) ||
                    "",
            );
    }, [e]);
    const A = () => {
        const k = g.current;
        k &&
            ((k.style.height = "auto"),
            (k.style.height = `${k.scrollHeight}px`));
    };
    v.useEffect(() => {
        e && setTimeout(A, 0);
    }, [e, m]);
    const T =
            x != null && x.desc ? "gen" : x != null && x.src ? "photo" : "none",
        L = n ? !!m.trim() : !0,
        B = n
            ? s.jsx("textarea", {
                  ref: g,
                  className: "kb-ed-q",
                  rows: 1,
                  value: m,
                  maxLength: 200,
                  autoFocus: r,
                  placeholder: `向 ${f} 提一个问题`,
                  onChange: (k) => w(k.target.value),
                  onInput: A,
              })
            : null;
    return s.jsx(W, {
        children:
            e &&
            s.jsxs(U.div, {
                className: "kb-ed",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                transition: { duration: 0.18 },
                children: [
                    s.jsxs(U.div, {
                        className: "kb-ed-stage",
                        initial: { scale: 0.96 },
                        animate: { scale: 1 },
                        exit: { scale: 0.97 },
                        transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 30,
                        },
                        children: [
                            s.jsx(Ue, {
                                item: { id: "draft", q: m, bg: x, a: d },
                                size: "lg",
                                taName: f,
                                avatar: l,
                                qSlot: B,
                            }),
                            b.busy === "draw" &&
                                s.jsxs("div", {
                                    className: "kb-ed-busy",
                                    children: [
                                        s.jsx("span", { className: "kb-spin" }),
                                        "正在生成背景",
                                    ],
                                }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "kb-ed-top",
                        children: [
                            s.jsx("button", {
                                className: "btn-plain kb-ed-x",
                                onClick: o,
                                "aria-label": "关闭",
                                children: E.close,
                            }),
                            s.jsx("span", {
                                className: "kb-ed-t",
                                children: c,
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "kb-ed-bottom",
                        children: [
                            s.jsx(W, {
                                initial: !1,
                                children:
                                    I === "gen" &&
                                    s.jsxs(
                                        U.div,
                                        {
                                            className: "kb-ed-panel",
                                            initial: { opacity: 0, y: 12 },
                                            animate: { opacity: 1, y: 0 },
                                            exit: { opacity: 0, y: 12 },
                                            transition: { duration: 0.2 },
                                            children: [
                                                s.jsxs("div", {
                                                    className: "kb-ed-panel-h",
                                                    children: [
                                                        s.jsx("b", {
                                                            children: "画面",
                                                        }),
                                                        s.jsx("button", {
                                                            className:
                                                                "btn-plain",
                                                            disabled: !!b.busy,
                                                            onClick: b.think,
                                                            children:
                                                                b.busy ===
                                                                "think"
                                                                    ? "正在想…"
                                                                    : b.desc
                                                                      ? "让 TA 重想"
                                                                      : "让 TA 想一个",
                                                        }),
                                                    ],
                                                }),
                                                s.jsx("textarea", {
                                                    rows: 3,
                                                    value: b.desc,
                                                    maxLength: 200,
                                                    placeholder:
                                                        "描述背景画面，或让 TA 来想",
                                                    onChange: (k) =>
                                                        b.setDesc(
                                                            k.target.value,
                                                        ),
                                                }),
                                                s.jsx("button", {
                                                    className:
                                                        "btn-plain kb-ed-gen",
                                                    disabled: !!b.busy,
                                                    onClick: b.draw,
                                                    children:
                                                        b.busy === "draw"
                                                            ? "正在生成…"
                                                            : x != null &&
                                                                x.desc
                                                              ? "重新生成"
                                                              : "生成背景",
                                                }),
                                            ],
                                        },
                                        "gen",
                                    ),
                            }),
                            a
                                ? s.jsx("p", {
                                      className: "kb-ed-note",
                                      children: a,
                                  })
                                : null,
                            s.jsxs("div", {
                                className: "kb-ed-bar",
                                children: [
                                    s.jsx("div", {
                                        className: "kb-ed-tools",
                                        children: [
                                            ["none", "无背景", Ws.none],
                                            ["photo", "相册", Ws.photo],
                                            ["gen", "TA 生图", Ws.draw],
                                        ].map(([k, S, C]) =>
                                            s.jsxs(
                                                "button",
                                                {
                                                    className: `btn-plain kb-ed-tool ${(I === "gen" ? k === "gen" : T === k) ? "on" : ""}`,
                                                    "aria-label": S,
                                                    onClick: () => {
                                                        var H;
                                                        k === "none"
                                                            ? (j(null), M(""))
                                                            : k === "photo"
                                                              ? (M(""),
                                                                (H =
                                                                    y.current) ==
                                                                    null ||
                                                                    H.click())
                                                              : M(
                                                                    I === "gen"
                                                                        ? ""
                                                                        : "gen",
                                                                );
                                                    },
                                                    children: [
                                                        s.jsx("span", {
                                                            children: C,
                                                        }),
                                                        s.jsx("em", {
                                                            children: S,
                                                        }),
                                                    ],
                                                },
                                                k,
                                            ),
                                        ),
                                    }),
                                    s.jsx(U.button, {
                                        className: "btn-plain kb-ed-done",
                                        disabled: !L,
                                        whileTap: { scale: 0.96 },
                                        onClick: () =>
                                            u({
                                                q: m.trim().slice(0, 200),
                                                bg: x,
                                            }),
                                        children: i,
                                    }),
                                ],
                            }),
                        ],
                    }),
                    s.jsx("input", {
                        ref: y,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: (k) => {
                            var C;
                            const S =
                                (C = k.target.files) == null ? void 0 : C[0];
                            ((k.target.value = ""), b.pick(S));
                        },
                    }),
                ],
            }),
    });
}
const Ne = 6500;
function Qe(e, t, n) {
    return {
        onTouchStart: (c) => {
            const i = c.touches[0];
            ((e.x = i.clientX), (e.y = i.clientY), (e.moved = !1));
        },
        onTouchEnd: (c) => {
            const i = c.changedTouches[0],
                a = i.clientX - e.x,
                d = i.clientY - e.y;
            Math.abs(a) > 40 &&
                Math.abs(a) > Math.abs(d) * 1.2 &&
                ((e.moved = !0), a < 0 ? n() : t());
        },
    };
}
function Zt({
    list: e,
    start: t,
    onClose: n,
    char: c,
    taName: i,
    onBg: a,
    onQ: d,
    onForward: u,
    onDelete: o,
    ...f
}) {
    const [l] = v.useState(() => ({ x: 0, y: 0, moved: !1 })),
        [r, p] = v.useState(t),
        [m, w] = v.useState(!1),
        [x, j] = v.useState(!1),
        I = e[r];
    if (
        (ps(!0, x ? () => j(!1) : n),
        v.useEffect(() => {
            if (m || x || !I || r >= e.length - 1) return;
            const g = setTimeout(() => p(r + 1), Ne);
            return () => clearTimeout(g);
        }, [r, m, x]),
        !I)
    )
        return null;
    const M = (g) => {
        if (l.moved) {
            l.moved = !1;
            return;
        }
        g.clientX - g.currentTarget.getBoundingClientRect().left <
        g.currentTarget.clientWidth / 3
            ? p(Math.max(0, r - 1))
            : r < e.length - 1 && p(r + 1);
    };
    return s.jsxs(U.div, {
        className: "kb-story",
        initial: { opacity: 0, scale: 0.94 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.94 },
        transition: { type: "spring", stiffness: 300, damping: 30 },
        ...Qe(
            l,
            () => p(Math.max(0, r - 1)),
            () => {
                r < e.length - 1 && p(r + 1);
            },
        ),
        children: [
            s.jsx(W, {
                initial: !1,
                children: s.jsx(
                    U.div,
                    {
                        className: "kb-story-page",
                        initial: { opacity: 0, x: 40 },
                        animate: { opacity: 1, x: 0 },
                        exit: { opacity: 0, x: -40 },
                        transition: { duration: 0.28 },
                        onPointerDown: () => w(!0),
                        onPointerUp: () => w(!1),
                        onPointerLeave: () => w(!1),
                        onClick: M,
                        children: s.jsx(Ue, {
                            item: I,
                            size: "lg",
                            taName: i,
                            avatar: c.avatar,
                        }),
                    },
                    I.id,
                ),
            }),
            s.jsxs("div", {
                className: "kb-story-top",
                children: [
                    s.jsx("div", {
                        className: "kb-bars",
                        children: e.map((g, y) =>
                            s.jsx(
                                "span",
                                {
                                    children:
                                        y < r
                                            ? s.jsx("i", {
                                                  style: { width: "100%" },
                                              })
                                            : y === r
                                              ? s.jsx(
                                                    U.i,
                                                    {
                                                        initial: {
                                                            width: "0%",
                                                        },
                                                        animate: {
                                                            width:
                                                                m || x
                                                                    ? void 0
                                                                    : "100%",
                                                        },
                                                        transition: {
                                                            duration: Ne / 1e3,
                                                            ease: "linear",
                                                        },
                                                    },
                                                    `${r}-${x}`,
                                                )
                                              : null,
                                },
                                g.id,
                            ),
                        ),
                    }),
                    s.jsxs("div", {
                        className: "kb-story-who",
                        children: [
                            s.jsx(F, { src: c.avatar, name: i, size: 32 }),
                            s.jsx("b", { children: i }),
                            s.jsx("em", { children: bs(I.aAt || I.at) }),
                            I.from === "me" &&
                                s.jsx("span", {
                                    className: "kb-mine",
                                    children: "ME",
                                }),
                            u &&
                                s.jsx("button", {
                                    className: "btn-plain kb-x kb-edit",
                                    onClick: () => u(I),
                                    "aria-label": "发给 TA",
                                    children: E.send,
                                }),
                            s.jsx("button", {
                                className: `btn-plain kb-x ${u ? "" : "kb-edit"}`,
                                onClick: () => j(!0),
                                "aria-label": "编辑",
                                children: E.edit,
                            }),
                            o &&
                                s.jsx("button", {
                                    className: "btn-plain kb-x",
                                    onClick: () => o(I),
                                    "aria-label": "删除",
                                    children: E.trash,
                                }),
                            s.jsx("button", {
                                className: "btn-plain kb-x",
                                onClick: n,
                                "aria-label": "关闭",
                                children: E.close,
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx(Ce, {
                open: x,
                init: { q: I.q, bg: I.bg },
                canEditText: I.from === "me" && !I.a,
                title: "编辑",
                doneLabel: "完成",
                answer: I.a || "",
                autoFocus: !1,
                onDone: ({ q: g, bg: y }) => {
                    (I.from === "me" && !I.a && g && d(I.id, g),
                        a(I.id, y),
                        j(!1));
                },
                onClose: () => j(!1),
                taName: i,
                avatar: c.avatar,
                char: c,
                ...f,
            }),
        ],
    });
}
function Kt({
    c: e,
    char: t,
    taName: n,
    onPatch: c,
    callJson: i,
    dossier: a,
    toast: d,
    state: u,
    pushShare: o,
}) {
    const f = e.box || [],
        [l, r] = v.useState(!1),
        [p, m] = v.useState(!1),
        [w, x] = v.useState(-1),
        j = f.filter((Y) => !Y.a),
        I = v.useRef(null),
        [M, g] = v.useState(null);
    v.useEffect(() => {
        var Y;
        g(((Y = I.current) == null ? void 0 : Y.closest(".kc")) || null);
    }, []);
    const y = (Y) => (M ? tt.createPortal(Y, M) : Y),
        b = [...f].sort((Y, Q) => (Q.aAt || Q.at) - (Y.aAt || Y.at)),
        A = { state: u, char: t, callJson: i, dossier: a, toast: d },
        T = ({ q: Y, bg: Q }) => {
            (c({
                box: [
                    ...f,
                    {
                        id: qt(),
                        q: Y,
                        from: "me",
                        at: Date.now(),
                        ...(Q ? { bg: Q } : null),
                    },
                ].slice(-80),
            }),
                m(!1));
        },
        L = (Y, Q) =>
            c({
                box: f.map((J) => (J.id === Y ? { ...J, bg: Q || void 0 } : J)),
            }),
        B = (Y, Q) =>
            c({
                box: f.map((J) =>
                    J.id === Y ? { ...J, q: Q.slice(0, 200) } : J,
                ),
            }),
        [k, S] = v.useState(null),
        C = (Y) => c((Q) => ({ box: (Q.box || []).filter((J) => J.id !== Y) })),
        H = async () => {
            r(!0);
            try {
                const { order: Y, msgs: Q } = at(f, {
                        charName: a.name,
                        dossierText: a.text,
                        npcs: t.npcs,
                        seed: Date.now(),
                        meName: a.meName,
                    }),
                    J = ct(await i(Q, 1400), Y.length);
                if (!J.answers.size && !J.extra.length && !J.next.length)
                    throw new Error("未获取到内容，请重试。");
                c((js) => ({ box: it(js.box || [], Y, J, Date.now()) }));
            } catch (Y) {
                d(Y.message || "请求失败", "error");
            } finally {
                r(!1);
            }
        };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx(_, {
                t: "提问箱",
                en: "ASK BOX",
                right: s.jsx("em", {
                    children: f.length ? `${f.length} 条` : "",
                }),
            }),
            s.jsxs("div", {
                className: "kb-list",
                children: [
                    s.jsxs(U.button, {
                        className: "btn-plain kb-row kb-row-new",
                        onClick: () => m(!0),
                        whileTap: { scale: 0.98 },
                        children: [
                            s.jsxs("span", {
                                className: "kb-row-new-t",
                                children: [
                                    s.jsx("b", { children: "匿名提问" }),
                                    s.jsx("i", { children: "ask me anything" }),
                                ],
                            }),
                            s.jsx("span", {
                                className: "kb-row-new-p",
                                children: E.plus,
                            }),
                        ],
                    }),
                    b.map((Y, Q) =>
                        s.jsx(
                            U.button,
                            {
                                className: "btn-plain",
                                onClick: () => x(Q),
                                layout: !0,
                                initial: { opacity: 0, y: 12 },
                                animate: { opacity: 1, y: 0 },
                                transition: { delay: Math.min(Q, 8) * 0.04 },
                                whileTap: { scale: 0.98 },
                                children: s.jsx(Jt, {
                                    item: Y,
                                    taName: n,
                                    avatar: t.avatar,
                                }),
                            },
                            Y.id,
                        ),
                    ),
                ],
            }),
            s.jsx("div", {
                className: "kb-act",
                children: s.jsx("button", {
                    className: "btn-plain kc-btn-o",
                    disabled: l,
                    onClick: H,
                    children: l
                        ? `${n} 正在看提问箱…`
                        : s.jsxs(s.Fragment, {
                              children: [
                                  E.ask,
                                  j.length
                                      ? `请 TA 回答（${j.length} 条待回答）`
                                      : "打开提问箱",
                              ],
                          }),
                }),
            }),
            s.jsx("div", {
                className: "kc-card kb-auto",
                children: s.jsxs("div", {
                    className: "kc-line",
                    children: [
                        s.jsx("span", { children: "跟随线上聊天更新" }),
                        s.jsx(Re, {
                            on: e.boxAuto === !0,
                            onChange: (Y) => c({ boxAuto: Y }),
                        }),
                    ],
                }),
            }),
            s.jsx("p", {
                className: "kc-foot",
                children:
                    "开启后，线上聊天时 TA 偶尔会打开提问箱：回答待回答的提问，并出现新的匿名提问。每次会额外调用一次模型，两次之间至少间隔 4 小时。",
            }),
            s.jsx("span", { ref: I, hidden: !0 }),
            y(
                s.jsxs(s.Fragment, {
                    children: [
                        s.jsx(Ce, {
                            open: p,
                            onClose: () => m(!1),
                            onDone: T,
                            taName: n,
                            avatar: t.avatar,
                            note: "提问以匿名显示，TA 身边的人也会提问，TA 不知道哪一条来自你。",
                            ...A,
                        }),
                        s.jsx(W, {
                            children:
                                w >= 0 &&
                                b.length > 0 &&
                                s.jsx(
                                    Zt,
                                    {
                                        list: b,
                                        start: Math.min(w, b.length - 1),
                                        onClose: () => x(-1),
                                        taName: n,
                                        onBg: L,
                                        onQ: B,
                                        onForward: o
                                            ? (Y) => {
                                                  (o({
                                                      platform: "couple",
                                                      kind: "ask",
                                                      title: "匿名提问",
                                                      text: `${Y.q}${
                                                          Y.a
                                                              ? `

${n}：${Y.a}`
                                                              : ""
                                                      }`,
                                                      ask: {
                                                          q: Y.q,
                                                          a: Y.a || "",
                                                      },
                                                  }),
                                                      d(`已发给 ${n}`));
                                              }
                                            : null,
                                        onDelete: (Y) => {
                                            (x(-1), S(Y));
                                        },
                                        ...A,
                                    },
                                    "sv",
                                ),
                        }),
                        s.jsx(Me, {
                            open: !!k,
                            onClose: () => S(null),
                            title: "删除这条提问？",
                            message:
                                k != null && k.a
                                    ? "提问和 TA 的回答会一起删除，无法恢复。"
                                    : "删除后无法恢复。",
                            actions: k
                                ? [
                                      {
                                          label: "删除",
                                          destructive: !0,
                                          onClick: () => C(k.id),
                                      },
                                  ]
                                : [],
                        }),
                    ],
                }),
            ),
        ],
    });
}
const Fs = (e, t) =>
        String(e ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, t),
    ne = [
        {
            d: 0,
            q: "周末两个人都空着，你更想",
            opts: [
                ["约上朋友一起热闹一下", "E"],
                ["就两个人待在家里", "I"],
            ],
        },
        {
            d: 1,
            q: "计划一次旅行，你先想到的是",
            opts: [
                ["具体去哪、怎么走、住在哪里", "S"],
                ["那里会是什么感觉、会遇到什么", "N"],
            ],
        },
        {
            d: 2,
            q: "对方难过的时候，你的第一反应是",
            opts: [
                ["帮着分析怎么解决", "T"],
                ["先陪着，先体会对方的心情", "F"],
            ],
        },
        {
            d: 3,
            q: "约会之前，你更喜欢",
            opts: [
                ["提前定好时间、地点和安排", "J"],
                ["到时候看心情再说", "P"],
            ],
        },
        {
            d: 0,
            q: "吵完架以后，你更需要",
            opts: [
                ["马上把话说开", "E"],
                ["先自己静一会儿", "I"],
            ],
        },
        {
            d: 1,
            q: "对方讲一件事，你更在意",
            opts: [
                ["发生了什么、细节是什么", "S"],
                ["这件事背后意味着什么", "N"],
            ],
        },
        {
            d: 2,
            q: "两个人意见不合时，你更看重",
            opts: [
                ["谁说得更有道理", "T"],
                ["彼此的感受有没有被照顾到", "F"],
            ],
        },
        {
            d: 3,
            q: "房间和日程，你通常",
            opts: [
                ["井井有条，心里有数", "J"],
                ["乱中有序，随性一点", "P"],
            ],
        },
        {
            d: 0,
            q: "一整天的社交下来，你会",
            opts: [
                ["越聊越有精神", "E"],
                ["回家只想安静充电", "I"],
            ],
        },
        {
            d: 1,
            q: "收到礼物，你更喜欢",
            opts: [
                ["实用、每天都用得上", "S"],
                ["有特别的意义和心思", "N"],
            ],
        },
        {
            d: 2,
            q: "做重要的决定时，你更依赖",
            opts: [
                ["把利弊列清楚", "T"],
                ["心里的感觉", "F"],
            ],
        },
        {
            d: 3,
            q: "原定的计划突然被打乱，你会",
            opts: [
                ["有点烦，想尽快重新安排", "J"],
                ["无所谓，换个玩法也行", "P"],
            ],
        },
    ],
    Vt = [
        ["together", "相处"],
        ["talk", "沟通"],
        ["conflict", "冲突"],
        ["close", "亲密"],
        ["pace", "生活节奏"],
    ],
    ae = [
        {
            a: "together",
            m: "same",
            q: "两个人在一起的时间，你希望",
            opts: [
                ["几乎天天待在一起"],
                ["常见面，也各有各的时间"],
                ["各忙各的，想见了再见"],
            ],
        },
        {
            a: "together",
            m: "comp",
            q: "吃什么、去哪儿这类小事",
            opts: [["我来定就好"], ["两个人商量着来"], ["交给对方定"]],
        },
        {
            a: "talk",
            m: "same",
            q: "心里有事的时候，你会",
            opts: [
                ["当天就说出来"],
                ["想清楚了再说"],
                ["不太说，希望对方察觉"],
            ],
        },
        {
            a: "talk",
            m: "same",
            q: "平时聊天，你习惯",
            opts: [
                ["想到什么就分享什么"],
                ["每天固定聊一会儿"],
                ["有事的时候再聊"],
            ],
        },
        {
            a: "conflict",
            m: "comp",
            q: "闹别扭的时候，你通常是",
            opts: [["先开口和好的那个"], ["等气消了一起谈"], ["等对方先来找"]],
        },
        {
            a: "conflict",
            m: "same",
            q: "吵完之后，你需要",
            opts: [
                ["马上把话说开"],
                ["先各自冷静一会儿"],
                ["过去就算了，不想再提"],
            ],
        },
        {
            a: "close",
            m: "same",
            q: "表达喜欢，你更习惯",
            opts: [["直接说出口"], ["用行动和陪伴"], ["放在心里，偶尔流露"]],
        },
        {
            a: "close",
            m: "same",
            q: "牵手、拥抱这样的亲近，你觉得",
            opts: [["越多越好"], ["顺其自然就好"], ["需要慢慢来"]],
        },
        {
            a: "pace",
            m: "same",
            q: "你的作息更接近",
            opts: [["早睡早起"], ["看情况，不太固定"], ["晚睡晚起"]],
        },
        {
            a: "pace",
            m: "same",
            q: "空闲的周末，你更想",
            opts: [["出门找点事做"], ["一半出门一半在家"], ["在家待着"]],
        },
    ],
    Le = 2,
    Rs = (e) => (e === "mbti" ? ne : ae);
function ce(e, t) {
    var c;
    const n =
        ((c = e == null ? void 0 : e.tests) == null ? void 0 : c[t]) || {};
    return t === "zodiac" && n.v !== Le ? {} : n;
}
const Gt = [
    ["E", "I"],
    ["S", "N"],
    ["T", "F"],
    ["J", "P"],
];
function Bs(e) {
    if (
        !Array.isArray(e) ||
        e.filter((c) => Number.isInteger(c)).length < ne.length
    )
        return "";
    const t = {};
    ne.forEach((c, i) => {
        var d;
        const a = (d = c.opts[e[i]]) == null ? void 0 : d[1];
        a && (t[a] = (t[a] || 0) + 1);
    });
    const n = Gt.map(([c, i]) => ((t[c] || 0) >= (t[i] || 0) ? c : i)).join("");
    return ht.includes(n) ? n : "";
}
const Wt = [100, 75, 40],
    $t = [100, 75, 45];
function _t(e, t, n) {
    return !Number.isInteger(t) || !Number.isInteger(n)
        ? null
        : e.m === "comp"
          ? $t[Math.min(2, Math.abs(t + n - (e.opts.length - 1)))]
          : Wt[Math.min(2, Math.abs(t - n))];
}
const sn = {
    together: [
        "想要的距离差不多，在一起和各自的时间都容易安排好。",
        "对黏在一起的程度有些不同，说清楚各自需要多少空间就好。",
        "一个想多在一起、一个更需要自己的时间，要找一个两边都舒服的节奏。",
    ],
    talk: [
        "说心事和日常分享的方式很接近，不容易漏掉对方的话。",
        "表达的快慢有些不同，多问一句「你现在想聊吗」会更顺。",
        "一个想马上说、一个习惯慢慢来或等对方察觉，容易错过彼此的信号。",
    ],
    conflict: [
        "闹别扭时的反应能接得上，矛盾不容易拖久。",
        "处理矛盾的步调有些不同，约好由谁先开口会更省力。",
        "要么都等对方先来，要么都想马上解决，需要事先说好怎么和好。",
    ],
    close: [
        "表达喜欢和亲近的方式很合拍，彼此都容易感受到。",
        "亲近的方式不完全一样，留意对方习惯的那一种就好。",
        "一个更直接、一个更慢热，需要互相适应对方的节奏。",
    ],
    pace: [
        "作息和周末的安排很一致，日常很容易过到一起。",
        "生活节奏有些不同，有共同的时间段就够了。",
        "作息和周末想做的事差别较大，要专门留出两个人的时间。",
    ],
};
function en(e, t) {
    if (!Array.isArray(e) || !Array.isArray(t)) return null;
    const n = ae.map((i, a) => _t(i, e[a], t[a]));
    if (n.some((i) => i == null)) return null;
    const c = Vt.map(([i, a]) => {
        const d = n.filter((f, l) => ae[l].a === i),
            u = Math.round(d.reduce((f, l) => f + l, 0) / d.length),
            o = u >= 88 ? 0 : u >= 65 ? 1 : 2;
        return {
            k: i,
            label: a,
            score: u,
            band: o,
            word: ["很合拍", "大体合得来", "需要磨合"][o],
            text: sn[i][o],
        };
    });
    return {
        score: Math.min(
            99,
            Math.round(n.reduce((i, a) => i + a, 0) / n.length),
        ),
        aspects: c,
        per: n,
    };
}
function Es(e) {
    const t = ut(e == null ? void 0 : e.birthday);
    return t ? xt(t.m, t.d) : "";
}
function he({
    meSign: e = "",
    charSign: t = "",
    mine: n = null,
    his: c = null,
}) {
    const i = e && t ? mt(e, t) : null,
        a = en(n, c);
    return a
        ? {
              score: i
                  ? Math.min(99, Math.round(i.score * 0.4 + a.score * 0.6))
                  : a.score,
              sign: i,
              fit: a,
          }
        : null;
}
const Pe = (e, t, n) =>
    [
        `You are ${e}.`,
        t,
        `=== WHO YOU ARE ===
${Fs(n, 6e3)}`,
    ].join(`

`);
function tn({ kind: e, charName: t, meName: n = "her", dossier: c = "" }) {
    const i = Rs(e),
        a = i.map(
            (d, u) => `${u + 1}. ${d.q}
${d.opts.map(([o], f) => `   ${f}) ${o}`).join(`
`)}`,
        ).join(`
`);
    return [
        {
            role: "system",
            content: [
                Pe(
                    t,
                    e === "mbti"
                        ? `${n} is doing a personality quiz with you in your couple space. You answer the same questions for yourself.`
                        : `${n} is doing a quiz in your couple space about how well the two of you fit: how you spend time together, talk, fight and make up, show closeness, and live day to day. You answer the same questions for yourself, as you are with ${n}.`,
                    c,
                ),
                `=== THE QUESTIONS ===
${a}`,
                [
                    "=== RULES ===",
                    "1. Each answer is the option that is actually true of you; your persona and your memories decide, never what would look good.",
                    "2. Where your persona is silent, choose what fits the rest of who you are.",
                    `3. "why" is one short line in your own voice, said to ${n}, about why that one is you.`,
                    "4. Reject generic lines that would fit anyone, and reject turning a reason into a compliment or a promise.",
                    '5. "why" is in Chinese.',
                ].join(`
`),
                `Output only JSON: {"answers":[{"pick":<option index>,"why":"<one line>"}]} with exactly ${i.length} items, in question order.`,
            ].join(`

`),
        },
        { role: "user", content: "(Answer now. JSON only.)" },
    ];
}
function nn(e, t) {
    const n = Rs(t),
        c = (Array.isArray(e == null ? void 0 : e.answers) ? e.answers : [])
            .slice(0, n.length)
            .map((i, a) => {
                const d = Number(i == null ? void 0 : i.pick);
                return Number.isInteger(d) && d >= 0 && d < n[a].opts.length
                    ? { pick: d, why: Fs(i == null ? void 0 : i.why, 60) }
                    : null;
            });
    return c.length === n.length && c.every(Boolean) ? c : null;
}
function an({
    kind: e,
    charName: t,
    meName: n = "her",
    dossier: c = "",
    index: i = 0,
    herPick: a = null,
    his: d = null,
    chat: u = [],
}) {
    const o = Rs(e)[i],
        f = (p) => (p == null || !o.opts[p] ? "" : o.opts[p][0]),
        l = [
            `Question ${i + 1}: ${o.q}`,
            `Options: ${o.opts.map(([p]) => p).join(" / ")}`,
            a != null ? `${n} picked: ${f(a)}` : `${n} has not picked yet.`,
            d ? `You picked: ${f(d.pick)}${d.why ? ` (${d.why})` : ""}` : "",
        ].filter(Boolean).join(`
`),
        r = u
            .slice(-12)
            .map((p) => `${p.who === "me" ? n : t}: ${Fs(p.text, 160)}`).join(`
`);
    return [
        {
            role: "system",
            content: [
                Pe(
                    t,
                    `${n} is doing a quiz with you in your couple space and is chatting with you about it as you go. You are texting each other.`,
                    c,
                ),
                `=== THE QUESTION ON SCREEN ===
${l}`,
                r
                    ? `=== THIS CHAT SO FAR (oldest first) ===
${r}`
                    : "",
                [
                    "=== RULES ===",
                    `1. You answer ${n}'s last message, in the way you text ${n}.`,
                    "2. Everything that holds when the two of you text holds here.",
                    "3. Usually one or two short messages; one message is one line.",
                    "4. Messages are in Chinese.",
                ].join(`
`),
                'Output only JSON: {"lines":["<message>"]}',
            ].filter(Boolean).join(`

`),
        },
        { role: "user", content: "(Reply now. JSON only.)" },
    ];
}
const cn = (e) =>
    (Array.isArray(e == null ? void 0 : e.lines) ? e.lines : [])
        .map((t) => Fs(t, 200))
        .filter(Boolean)
        .slice(0, 4);
function ln(e, t, { meName: n = "她", meSign: c = "", charSign: i = "" } = {}) {
    if (e === "mbti") {
        const u = Bs(t == null ? void 0 : t.me),
            o = Bs(
                ((t == null ? void 0 : t.char) || []).map((l) =>
                    l == null ? void 0 : l.pick,
                ),
            ),
            f = re(u, o);
        return u && o
            ? `情侣空间 MBTI 测试：我们的彼此契合度${f ? ` ${f.score}%` : ""}（${n} 测出 ${u}，我测出 ${o}）。`
            : "";
    }
    const a = he({
            meSign: c,
            charSign: i,
            mine: t == null ? void 0 : t.me,
            his: ((t == null ? void 0 : t.char) || []).map((u) =>
                u == null ? void 0 : u.pick,
            ),
        }),
        d = c && i ? `${n}是${c}座，我是${i}座；` : "";
    return a
        ? `情侣空间彼此契合度测试：${d}我们的彼此契合度 ${a.score}%（${a.fit.aspects.map((u) => `${u.label}${u.word}`).join("，")}）。`
        : "";
}
function on(e, t, n) {
    const c = Rs(e),
        i = [];
    c.forEach((a, d) => {
        var f, l, r;
        const u =
                (l =
                    a.opts[
                        (f = t == null ? void 0 : t.me) == null ? void 0 : f[d]
                    ]) == null
                    ? void 0
                    : l[0],
            o = (r = t == null ? void 0 : t.char) == null ? void 0 : r[d];
        u &&
            (i.push({
                who: "me",
                text: `${d + 1}. ${a.q}：${u}`,
                at: t.at || 0,
            }),
            o &&
                a.opts[o.pick] &&
                i.push({
                    who: n,
                    text: `${a.opts[o.pick][0]}${o.why ? `（${o.why}）` : ""}`,
                    at: t.at || 0,
                }));
    });
    for (const a of (t == null ? void 0 : t.chat) || [])
        i.push({ who: a.who === "me" ? "me" : n, text: a.text, at: a.at || 0 });
    return i;
}
const rn = (e) =>
    `${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
function dn({
    c: e,
    today: t,
    char: n,
    me: c,
    myName: i,
    taName: a,
    onPatch: d,
    onAsk: u,
    asking: o,
    onDel: f,
}) {
    var x;
    const l = ze(e, t),
        r = ((x = e.qa) == null ? void 0 : x[t]) || {},
        [p, m] = v.useState("");
    v.useEffect(() => {
        r.q || d({ qa: { ...(e.qa || {}), [t]: { ...r, q: l } } });
    }, [t]);
    const w = () => {
        const j = Os(e, { answer: p }, { now: Date.now(), by: "me" });
        j && (d({ qa: j.qa }), m(""));
    };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx(_, { t: "今日一问", en: "QUESTION" }),
            s.jsxs("div", {
                className: "kc-card kc-qa",
                children: [
                    s.jsx("p", { className: "kc-qa-q", children: l }),
                    s.jsxs("div", {
                        className: "kc-qa-row",
                        children: [
                            s.jsx(F, {
                                src: n.avatar,
                                name: a,
                                size: 36,
                                ta: !0,
                            }),
                            s.jsxs("span", {
                                className: "kc-qa-t",
                                children: [
                                    s.jsxs("span", {
                                        className: "kc-row-h",
                                        children: [
                                            s.jsx(ns, { ta: !0 }),
                                            s.jsx("b", { children: a }),
                                            r.char &&
                                                s.jsx("em", {
                                                    children: bs(r.char.at),
                                                }),
                                        ],
                                    }),
                                    r.char
                                        ? r.me
                                            ? s.jsx("span", {
                                                  className: "kc-qa-a",
                                                  children: r.char.text,
                                              })
                                            : s.jsxs("span", {
                                                  className: "kc-qa-lock",
                                                  children: [
                                                      E.lock,
                                                      "已回答，你回答后可见",
                                                  ],
                                              })
                                        : s.jsx("span", {
                                              className: "kc-qa-a dim",
                                              children:
                                                  "尚未回答，下次聊天时 TA 会作答",
                                          }),
                                ],
                            }),
                            !r.char &&
                                s.jsx("button", {
                                    className: "btn-plain kc-btn-o",
                                    disabled: o,
                                    onClick: u,
                                    children: o ? "正在问" : "问问 TA",
                                }),
                            r.char &&
                                f &&
                                s.jsx("button", {
                                    className: "btn-plain kc-x sm",
                                    onClick: () => f("char"),
                                    "aria-label": "删除 TA 的回答",
                                    children: E.close,
                                }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "kc-qa-row",
                        children: [
                            s.jsx(F, {
                                src: c == null ? void 0 : c.avatar,
                                name: i,
                                size: 36,
                            }),
                            s.jsxs("span", {
                                className: "kc-qa-t",
                                children: [
                                    s.jsxs("span", {
                                        className: "kc-row-h",
                                        children: [
                                            s.jsx(ns, {}),
                                            s.jsx("b", { children: i }),
                                            r.me &&
                                                s.jsx("em", {
                                                    children: bs(r.me.at),
                                                }),
                                        ],
                                    }),
                                    r.me
                                        ? s.jsx("span", {
                                              className: "kc-qa-a",
                                              children: r.me.text,
                                          })
                                        : s.jsxs("span", {
                                              className: "kc-qa-in",
                                              children: [
                                                  s.jsx("textarea", {
                                                      rows: 1,
                                                      value: p,
                                                      maxLength: 200,
                                                      placeholder:
                                                          "写下你的回答",
                                                      onChange: (j) =>
                                                          m(j.target.value),
                                                  }),
                                                  s.jsx("button", {
                                                      className:
                                                          "btn-plain kc-send",
                                                      disabled: !p.trim(),
                                                      onClick: w,
                                                      "aria-label": "发送",
                                                      children: E.send,
                                                  }),
                                              ],
                                          }),
                                ],
                            }),
                            r.me &&
                                f &&
                                s.jsx("button", {
                                    className: "btn-plain kc-x sm",
                                    onClick: () => f("me"),
                                    "aria-label": "删除我的回答",
                                    children: E.close,
                                }),
                        ],
                    }),
                ],
            }),
            s.jsx("p", {
                className: "kc-foot",
                children: "[ 两人都回答后互相可见 ]",
            }),
        ],
    });
}
function hn({ qa: e, past: t = !1, onDel: n }) {
    return !(e != null && e.q) || (!e.me && !e.char)
        ? null
        : s.jsxs("div", {
              className: "kc-qa-day",
              children: [
                  s.jsx("span", {
                      className: "kc-latin",
                      children: "QUESTION",
                  }),
                  s.jsx("p", { className: "kc-qa-q sm", children: e.q }),
                  e.char &&
                      s.jsxs("p", {
                          className: "kc-qa-line",
                          children: [
                              s.jsx(ns, { ta: !0 }),
                              s.jsx("span", {
                                  children: e.me || t ? e.char.text : "已回答",
                              }),
                              n &&
                                  s.jsx("button", {
                                      className: "btn-plain kc-x sm kc-qa-del",
                                      onClick: () => n("char"),
                                      "aria-label": "删除 TA 的回答",
                                      children: E.close,
                                  }),
                          ],
                      }),
                  e.me &&
                      s.jsxs("p", {
                          className: "kc-qa-line",
                          children: [
                              s.jsx(ns, {}),
                              s.jsx("span", { children: e.me.text }),
                              n &&
                                  s.jsx("button", {
                                      className: "btn-plain kc-x sm kc-qa-del",
                                      onClick: () => n("me"),
                                      "aria-label": "删除我的回答",
                                      children: E.close,
                                  }),
                          ],
                      }),
              ],
          });
}
function un({
    c: e,
    char: t,
    me: n,
    myName: c,
    taName: i,
    onPatch: a,
    onOpenQuiz: d,
    onOpenTypes: u,
    callJson: o,
    dossier: f,
    toast: l,
    state: r,
    pushChat: p,
    pushShare: m,
}) {
    const w = (g) =>
            (e.quiz || []).filter((y) => y.mode === g && y.done).slice(-1)[0],
        x = (g) => {
            var B, k, S, C;
            const y = ce(e, g),
                b = Array.isArray(y == null ? void 0 : y.char)
                    ? y.char.map((H) => (H == null ? void 0 : H.pick))
                    : [];
            if (g === "mbti") {
                const H = Bs(y == null ? void 0 : y.me),
                    Y = Bs(b),
                    Q = re(H, Y);
                return Q ? `彼此契合度 ${Q.score}% · ${H} × ${Y}` : "";
            }
            const A =
                    Es(n) ||
                    ((k = (B = e.types) == null ? void 0 : B.me) == null
                        ? void 0
                        : k.zodiac) ||
                    "",
                T =
                    Es(t) ||
                    ((C = (S = e.types) == null ? void 0 : S.char) == null
                        ? void 0
                        : C.zodiac) ||
                    "",
                L = he({
                    meSign: A,
                    charSign: T,
                    mine: y == null ? void 0 : y.me,
                    his: b,
                });
            return L
                ? `彼此契合度 ${L.score}%${A && T ? ` · ${A}座 × ${T}座` : ""}`
                : "";
        },
        j = x("mbti"),
        I = x("zodiac"),
        M = [
            {
                k: "ta",
                glyph: "TA",
                title: "默契测试 · 你猜 TA",
                sub: w("ta")
                    ? `上次猜中 ${w("ta").score} / ${w("ta").items.length}`
                    : "10 道题，猜 TA 会怎么回答",
                on: () => d("ta"),
            },
            {
                k: "me",
                glyph: "ME",
                title: "默契测试 · TA 猜你",
                sub: w("me")
                    ? `上次 TA 猜中 ${w("me").score} / ${w("me").items.length}`
                    : "10 道题，看 TA 有多了解你",
                on: () => d("me"),
            },
            {
                k: "mbti",
                glyph: "MBTI",
                title: "MBTI 契合度",
                sub: j || "12 道题，你和 TA 各答一遍，看彼此合不合",
                on: () => u("mbti"),
            },
            {
                k: "zod",
                glyph: "SIGN",
                title: "星座契合度",
                sub: I || "星座按生日算，再一起做 10 道题，看彼此合不合",
                on: () => u("zodiac"),
            },
        ];
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx(_, { t: "测试", en: "TESTS" }),
            s.jsx("div", {
                className: "kc-card",
                children: M.map((g) =>
                    s.jsxs(
                        "button",
                        {
                            className: "btn-plain kc-row",
                            onClick: g.on,
                            children: [
                                s.jsx("span", {
                                    className: "kc-glyph",
                                    children: g.glyph,
                                }),
                                s.jsxs("span", {
                                    className: "kc-row-t",
                                    children: [
                                        s.jsx("span", {
                                            className: "kc-row-h",
                                            children: s.jsx("b", {
                                                children: g.title,
                                            }),
                                        }),
                                        s.jsx("span", {
                                            className: "kc-row-s",
                                            children: g.sub,
                                        }),
                                    ],
                                }),
                                s.jsx("span", {
                                    className: "kc-chev",
                                    children: E.chev,
                                }),
                            ],
                        },
                        g.k,
                    ),
                ),
            }),
            s.jsx(Kt, {
                c: e,
                char: { ...t, avatar: t.profileAvatar ?? t.avatar },
                taName: i,
                onPatch: a,
                callJson: o,
                dossier: f,
                toast: l,
                state: r,
                pushShare: m,
            }),
        ],
    });
}
function Oe({ title: e, onClose: t, children: n }) {
    return (
        ps(!0, t),
        s.jsxs(U.div, {
            className: "kc-page",
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 16 },
            transition: { type: "spring", stiffness: 360, damping: 34 },
            children: [
                s.jsxs("div", {
                    className: "kc-nav",
                    children: [
                        s.jsx("span", { className: "kc-nav-b" }),
                        s.jsx("span", { className: "kc-nav-t", children: e }),
                        s.jsx("button", {
                            className: "btn-plain kc-x",
                            onClick: t,
                            "aria-label": "关闭",
                            children: E.close,
                        }),
                    ],
                }),
                s.jsx("div", { className: "kc-page-scroll", children: n }),
            ],
        })
    );
}
function xn({
    mode: e,
    c: t,
    char: n,
    me: c,
    myName: i,
    taName: a,
    onPatch: d,
    callJson: u,
    dossier: o,
    recent: f,
    onClose: l,
    pushChat: r,
    toast: p,
}) {
    const [m, w] = v.useState(""),
        [x, j] = v.useState(!1),
        I = (t.quiz || []).filter((B) => B.mode === e).slice(-1)[0],
        [M, g] = v.useState(() => (I == null ? void 0 : I.id) || null),
        y = (t.quiz || []).find((B) => B.id === M) || null,
        b = async () => {
            (w(""), j(!0));
            try {
                const B = (t.quiz || []).flatMap((C) =>
                        (C.items || []).map((H) => H.q),
                    ),
                    k = jt(
                        await u(
                            ft({
                                mode: e,
                                charName: o.name,
                                meName: o.meName,
                                dossier: o.text,
                                recent: f,
                                earlier: B,
                            }),
                            2200,
                        ),
                    );
                if (!k) throw new Error("题目生成失败，请重试。");
                const S = {
                    id: rn("qz"),
                    mode: e,
                    at: Date.now(),
                    items: k,
                    done: !1,
                    score: 0,
                };
                (d({ quiz: [...(t.quiz || []), S].slice(-20) }), g(S.id));
            } catch (B) {
                w(B.message || "请求失败");
            } finally {
                j(!1);
            }
        };
    v.useEffect(() => {
        M || b();
    }, []);
    const A = (B) => {
            const k = y.items.map((C, H) => (H === T ? { ...C, pick: B } : C)),
                S = k.every((C) => Number.isInteger(C.pick));
            d({
                quiz: (t.quiz || []).map((C) =>
                    C.id === y.id
                        ? {
                              ...C,
                              items: k,
                              done: S,
                              ...(S ? { score: kt(k), at: Date.now() } : null),
                          }
                        : C,
                ),
            });
        },
        T = y ? y.items.findIndex((B) => !Number.isInteger(B.pick)) : -1,
        L = e === "ta" ? "GUESS TA" : "TA GUESSES";
    return s.jsx(Oe, {
        title: L,
        onClose: l,
        children: y
            ? T >= 0
                ? s.jsxs("div", {
                      className: "kc-quiz",
                      children: [
                          s.jsx("div", {
                              className: "kc-quiz-bar",
                              children: s.jsx("i", {
                                  style: {
                                      width: `${(T / y.items.length) * 100}%`,
                                  },
                              }),
                          }),
                          s.jsxs("span", {
                              className: "kc-latin",
                              children: ["Q", T + 1, " / ", y.items.length],
                          }),
                          s.jsx(W, {
                              mode: "wait",
                              children: s.jsxs(
                                  U.div,
                                  {
                                      initial: { opacity: 0, x: 16 },
                                      animate: { opacity: 1, x: 0 },
                                      exit: { opacity: 0, x: -16 },
                                      transition: { duration: 0.18 },
                                      children: [
                                          s.jsxs("div", {
                                              className: "kc-tt-head",
                                              children: [
                                                  s.jsx("p", {
                                                      className: "kc-quiz-hint",
                                                      children:
                                                          e === "ta"
                                                              ? `猜一猜 ${a} 会怎么选`
                                                              : "选出你的真实答案",
                                                  }),
                                                  s.jsxs("button", {
                                                      className:
                                                          "btn-plain kc-mini",
                                                      onClick: () => {
                                                          const B = y.items[T];
                                                          (r == null ||
                                                              r({
                                                                  title: "情侣空间 · 默契测试",
                                                                  items: [
                                                                      {
                                                                          who: "me",
                                                                          text: `${B.q}：${B.opts.join(" / ")}`,
                                                                          at: Date.now(),
                                                                      },
                                                                  ],
                                                              }),
                                                              p == null ||
                                                                  p(
                                                                      `已发给 ${a}`,
                                                                  ));
                                                      },
                                                      children: [
                                                          E.send,
                                                          "发给 TA",
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          s.jsx("p", {
                                              className: "kc-quiz-q",
                                              children: y.items[T].q,
                                          }),
                                          s.jsx("div", {
                                              className: "kc-quiz-opts",
                                              children: y.items[T].opts.map(
                                                  (B, k) =>
                                                      s.jsxs(
                                                          "button",
                                                          {
                                                              className:
                                                                  "btn-plain kc-opt",
                                                              onClick: () =>
                                                                  A(k),
                                                              children: [
                                                                  s.jsx("i", {
                                                                      children:
                                                                          "ABCD"[
                                                                              k
                                                                          ],
                                                                  }),
                                                                  s.jsx(
                                                                      "span",
                                                                      {
                                                                          children:
                                                                              B,
                                                                      },
                                                                  ),
                                                              ],
                                                          },
                                                          k,
                                                      ),
                                              ),
                                          }),
                                      ],
                                  },
                                  T,
                              ),
                          }),
                      ],
                  })
                : s.jsxs("div", {
                      className: "kc-result",
                      children: [
                          s.jsxs("div", {
                              className: "kc-card kc-result-top",
                              children: [
                                  s.jsxs("span", {
                                      className: "kc-duo",
                                      children: [
                                          s.jsx(F, {
                                              src:
                                                  c == null ? void 0 : c.avatar,
                                              name: i,
                                              size: 52,
                                          }),
                                          s.jsx(F, {
                                              src: n.avatar,
                                              name: a,
                                              size: 52,
                                              ta: !0,
                                          }),
                                      ],
                                  }),
                                  s.jsxs("b", {
                                      className: "kc-result-n",
                                      children: [
                                          y.score,
                                          s.jsxs("em", {
                                              children: ["/ ", y.items.length],
                                          }),
                                      ],
                                  }),
                                  s.jsx("p", {
                                      children:
                                          e === "ta"
                                              ? `你猜中了 ${a} 的 ${y.score} 个答案`
                                              : `${a} 猜中了你的 ${y.score} 个答案`,
                                  }),
                                  s.jsx("span", {
                                      className: "kc-hero-sub",
                                      children: "[ 结果会在下次聊天时告诉 TA ]",
                                  }),
                              ],
                          }),
                          s.jsx(_, { t: "逐题对照", en: "ANSWERS" }),
                          s.jsx("div", {
                              className: "kc-card",
                              children: y.items.map((B, k) => {
                                  const S = B.pick === B.ans;
                                  return s.jsxs(
                                      "div",
                                      {
                                          className: "kc-ans",
                                          children: [
                                              s.jsxs("p", {
                                                  className: "kc-ans-q",
                                                  children: [
                                                      s.jsx("span", {
                                                          className: `kc-ans-mark ${S ? "hit" : ""}`,
                                                          children: S
                                                              ? E.check
                                                              : E.close,
                                                      }),
                                                      B.q,
                                                  ],
                                              }),
                                              s.jsxs("p", {
                                                  className: "kc-ans-line",
                                                  children: [
                                                      s.jsx(ns, { ta: !0 }),
                                                      e === "ta"
                                                          ? "TA 的答案"
                                                          : "TA 的猜测",
                                                      "：",
                                                      B.opts[B.ans],
                                                  ],
                                              }),
                                              !S &&
                                                  s.jsxs("p", {
                                                      className: "kc-ans-line",
                                                      children: [
                                                          s.jsx(ns, {}),
                                                          e === "ta"
                                                              ? "你的猜测"
                                                              : "你的答案",
                                                          "：",
                                                          B.opts[B.pick],
                                                      ],
                                                  }),
                                          ],
                                      },
                                      k,
                                  );
                              }),
                          }),
                          s.jsx("div", {
                              className: "kc-result-act",
                              children: s.jsx("button", {
                                  className: "btn-plain kc-btn-o",
                                  disabled: x,
                                  onClick: b,
                                  children: x
                                      ? "正在出题…"
                                      : s.jsxs(s.Fragment, {
                                            children: [E.refresh, "再来一套"],
                                        }),
                              }),
                          }),
                      ],
                  })
            : s.jsxs("div", {
                  className: "kc-wait",
                  children: [
                      s.jsxs("span", {
                          className: "kc-duo",
                          children: [
                              s.jsx(F, {
                                  src: c == null ? void 0 : c.avatar,
                                  name: i,
                                  size: 52,
                              }),
                              s.jsx(F, {
                                  src: n.avatar,
                                  name: a,
                                  size: 52,
                                  ta: !0,
                              }),
                          ],
                      }),
                      s.jsx("p", { children: m || (x ? "TA 正在出题…" : "") }),
                      m &&
                          s.jsxs("button", {
                              className: "btn-plain kc-btn-o",
                              onClick: b,
                              children: [E.refresh, "重试"],
                          }),
                  ],
              }),
    });
}
function mn({
    kind: e,
    c: t,
    char: n,
    me: c,
    myName: i,
    taName: a,
    onPatch: d,
    callJson: u,
    dossier: o,
    onClose: f,
    pushChat: l,
    toast: r,
}) {
    var Is, Ms, cs, es, Qs;
    const p = Rs(e),
        m = ce(t, e),
        w = (N) =>
            d((D) => {
                const O = ce(D, e);
                return {
                    tests: {
                        ...(D.tests || {}),
                        [e]: {
                            ...O,
                            ...(e === "zodiac" ? { v: Le } : null),
                            ...N(O),
                        },
                    },
                };
            }),
        x = Array.isArray(m.me) ? m.me : [],
        j = Array.isArray(m.char) && m.char.length === p.length ? m.char : null,
        I = x.filter((N) => Number.isInteger(N)).length,
        M = I === p.length,
        [g, y] = v.useState(() => Math.min(I, p.length - 1)),
        [b, A] = v.useState(!1),
        [T, L] = v.useState(""),
        [B, k] = v.useState(""),
        [S, C] = v.useState(!1),
        [H, Y] = v.useState(!1),
        Q = v.useRef(null),
        J = async () => {
            (L(""), A(!0));
            try {
                const N = nn(
                    await u(
                        tn({
                            kind: e,
                            charName: o.name,
                            meName: o.meName,
                            dossier: o.text,
                        }),
                        1200,
                    ),
                    e,
                );
                if (!N) throw new Error(`${a} 的答案没有取到，请重试。`);
                w(() => ({ char: N }));
            } catch (N) {
                L(N.message || "请求失败");
            } finally {
                A(!1);
            }
        };
    (v.useEffect(() => {
        !j && !b && J();
    }, []),
        v.useEffect(() => {
            var N, D;
            (D = (N = Q.current) == null ? void 0 : N.scrollTo) == null ||
                D.call(N, { top: 1e6, behavior: "smooth" });
        }, [(Is = m.chat) == null ? void 0 : Is.length, H]));
    const js = (N) => {
            w((D) => {
                const O = [...(D.me || [])];
                O[g] = N;
                const Z = O.filter((is) => Number.isInteger(is)).length;
                return {
                    me: O,
                    at: D.at || Date.now(),
                    ...(Z === p.length ? { doneAt: Date.now() } : null),
                };
            });
        },
        Ys = async () => {
            const N = B.trim();
            if (!N || S) return;
            (k(""), C(!0));
            const D = [
                ...(m.chat || []),
                { who: "me", text: N, at: Date.now() },
            ];
            w((O) => ({
                chat: [
                    ...(O.chat || []),
                    { who: "me", text: N, at: Date.now() },
                ],
            }));
            try {
                const O = cn(
                    await u(
                        an({
                            kind: e,
                            charName: o.name,
                            meName: o.meName,
                            dossier: o.text,
                            index: g,
                            herPick: Number.isInteger(x[g]) ? x[g] : null,
                            his: Number.isInteger(x[g])
                                ? j == null
                                    ? void 0
                                    : j[g]
                                : null,
                            chat: D,
                        }),
                        300,
                    ),
                );
                if (!O.length) throw new Error("没有收到回复，请重试。");
                const Z = Date.now();
                w((is) => ({
                    chat: [
                        ...(is.chat || []),
                        ...O.map((ts, Xs) => ({
                            who: "char",
                            text: ts,
                            at: Z + Xs,
                        })),
                    ],
                }));
            } catch (O) {
                r == null || r(O.message || "请求失败", "error");
            } finally {
                C(!1);
            }
        },
        as = () => {
            const N = p[g];
            (l({
                title: `情侣空间 · ${e === "mbti" ? "MBTI" : "星座"}测试`,
                items: [
                    {
                        who: "me",
                        text: `${g + 1}. ${N.q}：${N.opts.map(([D]) => D).join(" / ")}`,
                        at: Date.now(),
                    },
                ],
            }),
                r == null || r(`已发给 ${a}`));
        },
        X =
            Es(c) ||
            ((cs = (Ms = t.types) == null ? void 0 : Ms.me) == null
                ? void 0
                : cs.zodiac) ||
            "",
        K =
            Es(n) ||
            ((Qs = (es = t.types) == null ? void 0 : es.char) == null
                ? void 0
                : Qs.zodiac) ||
            "",
        Us = j ? j.map((N) => N.pick) : [],
        Cs = e === "mbti" ? Bs(x) : X ? `${X}座` : "",
        fs = e === "mbti" ? Bs(Us) : K ? `${K}座` : "",
        ks = e === "mbti" ? re(Cs, fs) : null,
        V =
            e === "zodiac"
                ? he({ meSign: X, charSign: K, mine: x, his: Us })
                : null,
        ms =
            (ks == null ? void 0 : ks.score) ??
            (V == null ? void 0 : V.score) ??
            null,
        vs = (N) => {
            if (N) {
                const D = ln(
                        e,
                        { ...m, char: j },
                        { meName: o.meName, meSign: X, charSign: K },
                    ),
                    O = Date.now();
                (l({
                    title: `情侣空间 · ${e === "mbti" ? "MBTI" : "星座"}测试`,
                    note: D,
                    items: on(e, { ...m, char: j }, n.id),
                    entry: {
                        id: `diary_${O.toString(36)}${Math.random().toString(36).slice(2, 6)}`,
                        at: O,
                        kind: "diary",
                        title: e === "mbti" ? "MBTI 测试" : "星座测试",
                        text: D,
                        note: "",
                        weight: 3,
                        keywords: [e === "mbti" ? "MBTI" : "星座"],
                        sourceEventIds: [`couple_test:${e}:${m.at || O}`],
                        origin: "couple_test",
                        reviewStatus: "verified",
                        versions: [],
                        createdAt: O,
                    },
                }),
                    r == null || r("已接入线上聊天"));
            }
            w(() => ({ linked: !!N }));
        },
        Ts = () => {
            window.confirm("重新测试？这次的答案和聊天会清掉。") &&
                (w(() => ({
                    me: [],
                    char: null,
                    chat: [],
                    at: 0,
                    doneAt: 0,
                    linked: null,
                })),
                y(0),
                setTimeout(J, 0));
        },
        ds = (N, D) =>
            d((O) => {
                var Z;
                return {
                    types: {
                        ...(O.types || {}),
                        [N]: {
                            ...(((Z = O.types) == null ? void 0 : Z[N]) || {}),
                            zodiac: D,
                        },
                    },
                };
            }),
        ss = p[g],
        G = x[g],
        ws = Number.isInteger(G);
    return s.jsxs(Oe, {
        title: e === "mbti" ? "MBTI" : "ZODIAC",
        onClose: f,
        children: [
            e === "zodiac" &&
                s.jsx("div", {
                    className: "kc-card kc-signs",
                    children: [
                        ["me", i, c == null ? void 0 : c.avatar, X, !!Es(c)],
                        ["char", a, n.avatar, K, !!Es(n)],
                    ].map(([N, D, O, Z, is]) =>
                        s.jsxs(
                            "div",
                            {
                                className: "kc-sign",
                                children: [
                                    s.jsx(F, {
                                        src: O,
                                        name: D,
                                        size: 40,
                                        ta: N === "char",
                                    }),
                                    s.jsxs("span", {
                                        children: [
                                            s.jsx("b", {
                                                children: Z ? `${Z}座` : "未知",
                                            }),
                                            s.jsx("small", {
                                                children: is
                                                    ? "按资料里的生日"
                                                    : Z
                                                      ? "手动选择"
                                                      : "资料里没有生日",
                                            }),
                                        ],
                                    }),
                                    !is &&
                                        s.jsxs("select", {
                                            className: "kc-sign-pick",
                                            value: Z,
                                            onChange: (ts) =>
                                                ds(N, ts.target.value),
                                            "aria-label": "选择星座",
                                            children: [
                                                s.jsx("option", {
                                                    value: "",
                                                    children: "选择星座",
                                                }),
                                                pt.map((ts) =>
                                                    s.jsxs(
                                                        "option",
                                                        {
                                                            value: ts.id,
                                                            children: [
                                                                ts.id,
                                                                "座",
                                                            ],
                                                        },
                                                        ts.id,
                                                    ),
                                                ),
                                            ],
                                        }),
                                ],
                            },
                            N,
                        ),
                    ),
                }),
            !M || !j
                ? s.jsxs("div", {
                      className: "kc-quiz",
                      children: [
                          s.jsx("div", {
                              className: "kc-quiz-bar",
                              children: s.jsx("i", {
                                  style: { width: `${(I / p.length) * 100}%` },
                              }),
                          }),
                          s.jsxs("div", {
                              className: "kc-tt-head",
                              children: [
                                  s.jsxs("span", {
                                      className: "kc-latin",
                                      children: ["Q", g + 1, " / ", p.length],
                                  }),
                                  s.jsxs("button", {
                                      className: "btn-plain kc-mini",
                                      onClick: as,
                                      children: [E.send, "发给 TA"],
                                  }),
                              ],
                          }),
                          s.jsx(W, {
                              mode: "wait",
                              children: s.jsxs(
                                  U.div,
                                  {
                                      initial: { opacity: 0, x: 16 },
                                      animate: { opacity: 1, x: 0 },
                                      exit: { opacity: 0, x: -16 },
                                      transition: { duration: 0.18 },
                                      children: [
                                          s.jsx("p", {
                                              className: "kc-quiz-q",
                                              children: ss.q,
                                          }),
                                          s.jsx("div", {
                                              className: "kc-quiz-opts",
                                              children: ss.opts.map(
                                                  ([N], D) => {
                                                      var Z;
                                                      const O = ws
                                                          ? (Z =
                                                                j == null
                                                                    ? void 0
                                                                    : j[g]) ==
                                                            null
                                                              ? void 0
                                                              : Z.pick
                                                          : null;
                                                      return s.jsxs(
                                                          "button",
                                                          {
                                                              className: `btn-plain kc-opt ${G === D ? "on" : ""}`,
                                                              onClick: () =>
                                                                  js(D),
                                                              children: [
                                                                  s.jsx("i", {
                                                                      children:
                                                                          "ABCD"[
                                                                              D
                                                                          ],
                                                                  }),
                                                                  s.jsx(
                                                                      "span",
                                                                      {
                                                                          children:
                                                                              N,
                                                                      },
                                                                  ),
                                                                  O === D &&
                                                                      s.jsx(
                                                                          "em",
                                                                          {
                                                                              className:
                                                                                  "kc-opt-ta",
                                                                              children:
                                                                                  s.jsx(
                                                                                      F,
                                                                                      {
                                                                                          src: n.avatar,
                                                                                          name: a,
                                                                                          size: 22,
                                                                                          ta: !0,
                                                                                      },
                                                                                  ),
                                                                          },
                                                                      ),
                                                              ],
                                                          },
                                                          D,
                                                      );
                                                  },
                                              ),
                                          }),
                                          ws &&
                                              (j != null && j[g]
                                                  ? s.jsxs(U.div, {
                                                        className: "kc-tt-why",
                                                        initial: {
                                                            opacity: 0,
                                                            y: 6,
                                                        },
                                                        animate: {
                                                            opacity: 1,
                                                            y: 0,
                                                        },
                                                        children: [
                                                            s.jsx(F, {
                                                                src: n.avatar,
                                                                name: a,
                                                                size: 28,
                                                                ta: !0,
                                                            }),
                                                            s.jsx("p", {
                                                                children:
                                                                    j[g].why ||
                                                                    `${a} 选了「${ss.opts[j[g].pick][0]}」`,
                                                            }),
                                                        ],
                                                    })
                                                  : s.jsxs("p", {
                                                        className: "kc-tt-wait",
                                                        children: [
                                                            b
                                                                ? `${a} 正在作答…`
                                                                : T || "",
                                                            !b && T
                                                                ? s.jsxs(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "btn-plain kc-mini",
                                                                          onClick:
                                                                              J,
                                                                          children:
                                                                              [
                                                                                  E.refresh,
                                                                                  "重试",
                                                                              ],
                                                                      },
                                                                  )
                                                                : null,
                                                        ],
                                                    })),
                                      ],
                                  },
                                  g,
                              ),
                          }),
                          s.jsxs("div", {
                              className: "kc-tt-nav",
                              children: [
                                  s.jsx("button", {
                                      className: "btn-plain kc-btn-o",
                                      disabled: g === 0,
                                      onClick: () => y(g - 1),
                                      children: "上一题",
                                  }),
                                  s.jsx("button", {
                                      className: "btn-plain kc-btn-o",
                                      disabled: !ws || g >= p.length - 1,
                                      onClick: () => y(g + 1),
                                      children: "下一题",
                                  }),
                              ],
                          }),
                          M &&
                              !j &&
                              s.jsxs("p", {
                                  className: "kc-foot",
                                  children: ["[ 等 ", a, " 答完就出结果 ]"],
                              }),
                      ],
                  })
                : s.jsxs("div", {
                      className: "kc-result",
                      children: [
                          s.jsxs("div", {
                              className: "kc-card kc-result-top",
                              children: [
                                  s.jsxs("div", {
                                      className: "kc-vs",
                                      children: [
                                          s.jsxs("span", {
                                              children: [
                                                  s.jsx(F, {
                                                      src:
                                                          c == null
                                                              ? void 0
                                                              : c.avatar,
                                                      name: i,
                                                      size: 52,
                                                  }),
                                                  s.jsx("b", {
                                                      children: Cs || "—",
                                                  }),
                                              ],
                                          }),
                                          s.jsx("i", { children: "×" }),
                                          s.jsxs("span", {
                                              children: [
                                                  s.jsx(F, {
                                                      src: n.avatar,
                                                      name: a,
                                                      size: 52,
                                                      ta: !0,
                                                  }),
                                                  s.jsx("b", {
                                                      children: fs || "—",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  ms != null &&
                                      s.jsxs(s.Fragment, {
                                          children: [
                                              s.jsxs("b", {
                                                  className: "kc-result-n",
                                                  children: [
                                                      ms,
                                                      s.jsx("em", {
                                                          children: "%",
                                                      }),
                                                  ],
                                              }),
                                              s.jsx("p", {
                                                  children: "彼此契合度",
                                              }),
                                              (V == null ? void 0 : V.sign) &&
                                                  s.jsx("small", {
                                                      className:
                                                          "kc-result-note",
                                                      children:
                                                          "按两人的答案算，生日星座按四成计入",
                                                  }),
                                          ],
                                      }),
                              ],
                          }),
                          s.jsx(_, { t: "分析", en: "DETAILS" }),
                          s.jsx("div", {
                              className: "kc-card",
                              children: ks
                                  ? ks.dims.map((N) =>
                                        s.jsxs(
                                            "div",
                                            {
                                                className: "kc-ans",
                                                children: [
                                                    s.jsxs("p", {
                                                        className: "kc-ans-q",
                                                        children: [
                                                            s.jsxs("span", {
                                                                className:
                                                                    "kc-dimtag",
                                                                children: [
                                                                    N.a,
                                                                    " · ",
                                                                    N.b,
                                                                ],
                                                            }),
                                                            N.label,
                                                        ],
                                                    }),
                                                    s.jsx("p", {
                                                        className:
                                                            "kc-ans-line",
                                                        children: N.text,
                                                    }),
                                                ],
                                            },
                                            N.k,
                                        ),
                                    )
                                  : V
                                    ? s.jsxs(s.Fragment, {
                                          children: [
                                              V.fit.aspects.map((N) =>
                                                  s.jsxs(
                                                      "div",
                                                      {
                                                          className: "kc-ans",
                                                          children: [
                                                              s.jsxs("p", {
                                                                  className:
                                                                      "kc-ans-q",
                                                                  children: [
                                                                      s.jsxs(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "kc-dimtag",
                                                                              children:
                                                                                  [
                                                                                      N.score,
                                                                                      "%",
                                                                                  ],
                                                                          },
                                                                      ),
                                                                      N.label,
                                                                      " · ",
                                                                      N.word,
                                                                  ],
                                                              }),
                                                              s.jsx("p", {
                                                                  className:
                                                                      "kc-ans-line",
                                                                  children:
                                                                      N.text,
                                                              }),
                                                          ],
                                                      },
                                                      N.k,
                                                  ),
                                              ),
                                              V.sign &&
                                                  s.jsxs("div", {
                                                      className: "kc-ans",
                                                      children: [
                                                          s.jsxs("p", {
                                                              className:
                                                                  "kc-ans-q",
                                                              children: [
                                                                  s.jsxs(
                                                                      "span",
                                                                      {
                                                                          className:
                                                                              "kc-dimtag",
                                                                          children:
                                                                              [
                                                                                  X,
                                                                                  " · ",
                                                                                  K,
                                                                              ],
                                                                      },
                                                                  ),
                                                                  "生日星座 · ",
                                                                  V.sign.score,
                                                                  "%",
                                                              ],
                                                          }),
                                                          s.jsx("p", {
                                                              className:
                                                                  "kc-ans-line",
                                                              children:
                                                                  V.sign.text,
                                                          }),
                                                          V.sign.extra &&
                                                              s.jsx("p", {
                                                                  className:
                                                                      "kc-ans-line",
                                                                  children:
                                                                      V.sign
                                                                          .extra,
                                                              }),
                                                      ],
                                                  }),
                                          ],
                                      })
                                    : null,
                          }),
                          s.jsx(_, { t: "逐题对照", en: "ANSWERS" }),
                          s.jsx("div", {
                              className: "kc-card",
                              children: p.map((N, D) => {
                                  var O, Z, is, ts;
                                  return s.jsxs(
                                      "div",
                                      {
                                          className: "kc-ans",
                                          children: [
                                              s.jsxs("p", {
                                                  className: "kc-ans-q",
                                                  children: [D + 1, ". ", N.q],
                                              }),
                                              s.jsxs("p", {
                                                  className: "kc-ans-line",
                                                  children: [
                                                      s.jsx(ns, {}),
                                                      (O = N.opts[x[D]]) == null
                                                          ? void 0
                                                          : O[0],
                                                  ],
                                              }),
                                              s.jsxs("p", {
                                                  className: "kc-ans-line",
                                                  children: [
                                                      s.jsx(ns, { ta: !0 }),
                                                      (is =
                                                          N.opts[
                                                              (Z = j[D]) == null
                                                                  ? void 0
                                                                  : Z.pick
                                                          ]) == null
                                                          ? void 0
                                                          : is[0],
                                                      (ts = j[D]) != null &&
                                                      ts.why
                                                          ? `　${j[D].why}`
                                                          : "",
                                                  ],
                                              }),
                                          ],
                                      },
                                      D,
                                  );
                              }),
                          }),
                          m.linked == null
                              ? s.jsxs("div", {
                                    className: "kc-card kc-link",
                                    children: [
                                        s.jsx("b", {
                                            children: "接入线上聊天？",
                                        }),
                                        s.jsxs("p", {
                                            children: [
                                                "接入后，这次测试的结果、每题的选择和中途的聊天，会作为一张聊天记录发进你们的线上聊天，并记进 ",
                                                a,
                                                " 的记忆。",
                                            ],
                                        }),
                                        s.jsxs("div", {
                                            className: "kc-link-btns",
                                            children: [
                                                s.jsx("button", {
                                                    className:
                                                        "btn-plain kc-btn wide",
                                                    onClick: () => vs(!0),
                                                    children: "接入线上",
                                                }),
                                                s.jsx("button", {
                                                    className:
                                                        "btn-plain kc-btn-o wide",
                                                    onClick: () => vs(!1),
                                                    children: "只留在这里",
                                                }),
                                            ],
                                        }),
                                    ],
                                })
                              : s.jsxs("p", {
                                    className: "kc-foot",
                                    children: [
                                        "[ ",
                                        m.linked
                                            ? "已接入线上聊天"
                                            : "未接入线上聊天",
                                        " ]",
                                    ],
                                }),
                          s.jsx("div", {
                              className: "kc-result-act",
                              children: s.jsxs("button", {
                                  className: "btn-plain kc-btn-o",
                                  onClick: Ts,
                                  children: [E.refresh, "重新测试"],
                              }),
                          }),
                      ],
                  }),
            s.jsxs("div", {
                className: `kc-tt-chat ${H ? "open" : ""}`,
                children: [
                    s.jsxs("button", {
                        className: "btn-plain kc-tt-chat-h",
                        onClick: () => Y((N) => !N),
                        children: [
                            s.jsx(F, {
                                src: n.avatar,
                                name: a,
                                size: 24,
                                ta: !0,
                            }),
                            s.jsxs("b", {
                                children: ["和 ", a, " 聊聊这一题"],
                            }),
                            s.jsx("em", {
                                children: (m.chat || []).length
                                    ? `${(m.chat || []).length} 条`
                                    : "",
                            }),
                            E.down,
                        ],
                    }),
                    s.jsx(W, {
                        initial: !1,
                        children:
                            H &&
                            s.jsxs(U.div, {
                                className: "kc-tt-chat-b",
                                initial: { height: 0, opacity: 0 },
                                animate: { height: "auto", opacity: 1 },
                                exit: { height: 0, opacity: 0 },
                                children: [
                                    s.jsxs("div", {
                                        className: "kc-tt-msgs",
                                        ref: Q,
                                        children: [
                                            (m.chat || []).map((N, D) =>
                                                s.jsx(
                                                    "p",
                                                    {
                                                        className: `kc-tt-msg ${N.who === "me" ? "me" : ""}`,
                                                        children: N.text,
                                                    },
                                                    D,
                                                ),
                                            ),
                                            S &&
                                                s.jsxs("p", {
                                                    className:
                                                        "kc-tt-msg typing",
                                                    children: [
                                                        s.jsx("i", {}),
                                                        s.jsx("i", {}),
                                                        s.jsx("i", {}),
                                                    ],
                                                }),
                                            !(m.chat || []).length &&
                                                !S &&
                                                s.jsx("p", {
                                                    className: "kc-tt-empty",
                                                    children:
                                                        "这里聊的内容只在测试里，测完选择接入线上才会进聊天。",
                                                }),
                                        ],
                                    }),
                                    s.jsxs("div", {
                                        className: "kc-tt-input",
                                        children: [
                                            s.jsx("input", {
                                                value: B,
                                                onChange: (N) =>
                                                    k(N.target.value),
                                                onKeyDown: (N) => {
                                                    N.key === "Enter" && Ys();
                                                },
                                                placeholder: "说点什么",
                                                maxLength: 200,
                                            }),
                                            s.jsx("button", {
                                                className: "btn-plain",
                                                disabled: !B.trim() || S,
                                                onClick: Ys,
                                                "aria-label": "发送",
                                                children: E.send,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                    }),
                ],
            }),
        ],
    });
}
const pn =
        "CYhJAILx7YlDE4Tv84lGEoTs84lHEYTt8YhKEIPz7oszHYQD7Is5IYb6A4xB/ITlIog/54fjHIs+7objIIhB64Xn+otEB4Po+4tDBYTl+YhNBIH4/opH/oLt/opH/oLt/YlK/4Lz4Ic6EYIB4oc5GIMAD4w9/oTmEYw9/oPoFIw9+4TnFopB/ILyGIpB+YLvKIk644ngIYo86Ibl+IhNBoH49IlID4Pv7YpBGITv6YhDFIPz7opBGITu6YlAG4T254dAGYT4CIlG+4XjCopE/YPrA4pF+4TkGIlF/IH6E4s//oPsE4pD/oLz24YxDIIE2IUtCoEAzYUnAIH90IYYBoEBzYUjAYH+0IYeBYEAy4Uj/4H+zYUiAYH+xYUk+YH9zoYaBIEBxIUc+IEEw4YY94IIzYYTA4EDyoYX/4EDyoYZAIEB14UqCIH92IYnBoH82oYqDIL/24cZA4EC2YcaBYH/3YceBoH714cVAoEG0oYcBoEA3IYhBoH70YYVBoEB0oYeBoH/1IYiBoH+0oYgBoH/0IYVBoEC24YjBoH7yoUuAIEEzIUqAIH/yoUp/oH/NIYH/IH/MocH+oH+M4ck+4EHN4YfBYECMoYg/4EEJIgP8YL9MIco8oILO4cdB4EDOIcdBoECJ4cT84L+IocV7oICJocU8oL/IYcV7YMDOYcXA4EBOocUA4EBQIcSAoEBPYcaB4EEPYYWA4EBMYYM+4H/KYcZ9IIBKIcZ9IIAM4YL/IEAKIgR9IL8NYYL/4EAMYYP+4EAM4YTAIEAMoYWAIEAKoYc94ECNYcTAoEAN4cMAIEANYYSAYEA6ocaG4T/7okbG4QB64gSGIT27YgWGIP664kRGIT15IcKIYfr5ocLHobw2of6Jof624j6J4f75IgGIIfr5okFHYbs5YgHH4bs44kCHobr34YGIofq4In+Jojy4or9JYfy6okOGYT27IoNGIT0jPoZgQj9i/keggoPiwMRjNneiwMSi9fk8BIy5GNLvZkys2LorVHxMmsvr035PW8Ojfslhfcfj/4pi+Am9YvsAYIR+IvsAIMU/B8Z43sN+h8T6n0A+R4b5nsSCSId43sNHiQJ+3zmGCQM8X3tECEo6HclECIk6HkdDiIk53kdHyUTAH/4sWO6Z0Udr2e3YEwjESII7XrjFiMI8HzotGOpfwYHtGWpfg4N3p3oxFe66RwHE3vn6BwHF3rmHCUQ+n7yFiQO8H3wEyMO7n3wESMO7HzvMB8sI280MB8sJG40DRs062ZJFCQd7n0LFiQf730Ol0se1Hf9mUsh2nkFFiMn8Hki6YcjIIUJ6IgpIYYK6YciH4UICB8o4nUnDB8t5XIxsVvPakQSs1fSdi8IMCIiJncWJSQODH3wkTsJmya9jzoLmiS++FX0Ycc6r2qvZUArrm2uWlApskzKccrsskvIb8bqFxw0+GhIiCsRjCTchy0ViR/hi+YOhPTmiukQg/3opE0r8HwWn0wq5nsVChsz5mlC/hgx2mk+JiUdEH4JJCUcCX4Hi98XheL6zbE+ueNlza49svBjliZTyB1umzVN6kxjoDhLAkxmmTdL4E5fZOcBeB7iYuwEdSjhJCUZCX8CnSZW8id4/x8J5Xrr/h8K5nvt/B8R6X3++R8Q6n37slDkeRsclMoYlbwDlscblbwLHyUOAn7zlxhUyulxmhpW2PV4ZuEefRAR9x4b63wU+h4e5HkZ9h4b7HwUiC48hx0Zhi8fgxP5gyQjhiICDCEI63rmDiIN63zsDiED7XjbsvzozieS9Fnq/a6foEBE91tYoUNB+GJRZdwEfAnnZ9kMfgzx4UsDQ7RNGiMo+XgpWo4iL5AknB5X4AJ7nSJW8RJ9nSxU/Tpxe7Alcfc4Y+4JdybrZOgIeh7sZOYGehvqskfWabvu6RMvAWROhSISiBTchyINjBPREyEr6XUrm/33rB+mJb1dFfd9Jb1dFvd9ieodgQALiu8ZgQv/YfUQdTD5YvIMdi3wtVDXf/kEl8UYm7QG4tvZtAea4t7ZvwuToRFW89F12GT0rz2z2WTzsDivoDlK/05kojhLCkpnn1TqjTMTZtUDewXgZtkFfAfnZtcFfAbkyysnZz0qDSMY6X0BDiMU6n34FSQW8H77EiQV7X35FSMn7XkiESMk6HkdrPlD5wp8qPxD6tp372flyfqOaZv/RLiwGSQh9H0R5Vzq2+aJ5Vzr3uKJ7FbtBayh7Frq8sKS5YtQws1i4YpNysZjohdX/O1+oRlY9fl+Hg9BB0VqHw1CCj5vcqcAWN6rcaQBVdCvZeYLexvwZuMQfRT5ZuEJfBTwdLQCSh+edbUCSiOfslSya8LkO+5OKS1v7xQu7GlFGCQf8X0OGyUY93/+IR4xAmxEHyEsAXM1qedGzgx0qfBF0RpzJp1THMZtIJ9WDcRvyPPf7B2G0fXf9h2FiegbgfkEieUYgvH5qPdD1QN4sVipVLfDHhBABkdpHxBACEdpq0FCJU1epUFDC1tYqj9DJUxftF2rfOjwslatbcbkgRkjgf0FZ5UFQaHLKuvWIlKl+Bkr3nAy+h0g4ngd9Rko5nIxj9MPitXxICQkAXwdJCMoBngosOpI3hh4rOdH1Q93MupTJTJvBiEg4XkVxZ48vlk+x51A0lVSFqla9tZ4sT1CRy5fsT5BQjVfZMj9cgLJZcwAdgPRr/FG4yF3suxI5Bx5sfBH6CF4rPJF2x92I8ReFfl9J8JdGfh8Hq5cB9p5wNHh8duHwNDi8diIY5IHOpbYZN7+eAjYY9r8dwPU9Bsj7Xco+R0g5Hgd8Boj9Hcs/yAT5HwAASAZ4XsJ6BcqBW1B6hUsAGlHmcQOoq7rl8cNm7Tu+4zt/4MU+Yvl+4cm/Yvr/4MYrtVH0t5ysM9F1M9ssNdI2uZ2s9pK5u97NvNOHjxsJhc6C1dcKO9SEUtlJvNQBFJhK99bKSF07Gr1UBJh8m7wSxRl9lfsD5+vtfZG9CV5ufdG+il4Jc9eHwB7JZxTGMNtKKBUI81vJKBWGsxxKKZXI9Ny3Uj9JorjsF2k9caQBCEO53z0BCAN53zy/x0m23Mm/Rwo23IpAh4m3HQmAx4m3XQl7/Ha5TSP7/Ha5TWQ6+3Z4i6OGp5VAMVwKOtVGENpd6MLZ8XUhg8RjdratdFI5Nh1tONK6AZ9seRJ3Ad6uPlF/Sd5t/5DAil4ZtADeQfaZcwCdwbTZsoDdgvT9h0H7Hrl9x0G7Hrj04Y6AIIT0odD/JI/04dA/Ykt62Ho1emL6WToy/yMudRJ8OB6t9hK7+x8tu1I7iB6tfNH8SZ4FRQ9+lZeGhFAAUpnJA1CETtvJapZHdZ0EQRH+jR0EgZG/DV0GPZMAU5kYuX7chvP2oY7BIEJ14Y7AYIOuNBI59V1uPBI9SR5HqNYC850HKNYBs51Pd9SNR5wOt9UMiFwXfT8bTDUX+37binPXe/5bCrNq03/IHsImSj7vRKWkyb+tBedlij8uRSZuNJI69p3utJJ7915veFL/AN/v+JLAAl/uelK+Bh8uQJBDCB6uwNBDSF6OPdLIEJoOfdLIkFoCiMa5nwF6hokBnM2vdhK+fB+u91L9vl+udtL8/R+ueZL+xF+vulKARl8uvJH+Sd5vP9CBC52vAZAFhN8M/xIEkpm32z3vWwA6RkoBW896xkn/3E65REyBVtY7ffc7TCM6ffd6iyLmB75wguRlyT7vRGVlyP7vRCVt8lE48JrvMpG68hwvNRJ9+J7vwk/HA97J7ldI/N5Lw8+HkFpe6gPb8/bJ+hYGz5rsS/1Gf+DsjT1LfOKyED/INiMzEP+Cb2VwdJJ9996Mw0+H0JoMAw/HT9qMgw/HkFpomXK4HIvrL72xKe76ZHS+iKG7JDSAxKCxe9IAyJ6wvFIAiR6vvVGACp4wPxDAjF1F8xgAvt/Fs1gAv1/GwBIBTJ1IABHBjdyHQFHBjR0OeNSMCZvQOJRNh9vZ7M0JCB2Y7gyRh9lZrkxPS5mw5BKDBh825jivFvHIstfF/x9HLheA/N+HLdeAvN+bZgITajOukwlNnAZvEsjPWwZuksmNXAax8pH99F1xepJBBp8vutJAR58yPNHAyl4xPJHAyd5xvNHAil4xQBBBTVz2EYDSJgHNQNDGUJqhz0lhBkIQhA1OU9RxdRKAe19wttLAPl/ydxLCPx/wfpEATF1xvtDAjN0Gqxb/9l5xE8QDGZLw1IN7m48wlEP+nE6xY7wyBqRxdhLA/N+xdhLBPR+xOJLBAp/yuFKCgl+xehKBBV9yfJHAyd5yvFHBCV5zfNHAyd5ywJADDVzxwBBBjZzFrNd9el8E65b8dt5HKdaB9J2HKRZB9B1f7YZfgoLfroZex8HypZH/Tdzy5tD6kllo3GvoU/ko3GwpFTpnUow43cfnUss4nkZnkoy5XcjyM1I/9h4zuhJChN9yetJBhp8N+5QJC5xOf5GH0VmOQVBIEBpOgFDIENnMfBQGTtuMPJPEkBsIZhREMJuzKI+vi9irmW+VVgisWK8ZUcczdhKDPd+zPtDAzR0yflEAzF1ygg9GDlv0Ag8EEdoQOhPNCNuQOVPNSBvHZZQDs90brkuMD5kb7cvNjRmLPBREUZoLfJQD0ZpMfFPFTxuzFAOF0xjxVQL5GpAJCQhCX0Wze5IBR97x+1JBB970PlEAzB2zvhFAy52ywU/DzpwzwU+C0Zq0Qs5GEdm1Qw5D01k1g81DlJg1w43DFFhPgY+KkJkzlwEz2U7z1oG5V1SySsDWja4yiwEYC26zpdF+DB1EyQZ7n4DEiQe63wPIiIEB3jYJSMGDHndHiQm/3oizt5KCwB/z+FKCAd+z+VJCA1+HOhaD0VqIedaFD9sGQhFBzN0GglFCDR0jUIToUHLzc1IBeN80dJJCe990dRJC/B+LABFCz1vKgREFTJzHQRGBzVzIAFHBzdyJANGCzdyHgNGBjZzzp9B3jdt0qNB1R503h8IInns1iIINW7c3yALJHnvIyUUCH/5JSUVC377p1vk+HA7pV7c63E2oV3ZwGA0sEnFXq7msUvFaLvn08lH/el91gc8Ckpn1QU+CkdpzEARb+07Yq01IQt6I7FcGd54AHreGXz+HP1JBTN0IfxJBTpxG/hLAkJs0ZRH/xl9HyUg/n4ToFzatlo0o1nlt10v1MlH/el91cdH/Op90tlJCvh+0vhFBDB10/dFBS920AJAB0NsrEDjHYrcq0DdGojg2aJC7B951K9C0vN207pD2d901L5F6uJ52N5J//5/1N9JBQJ/1+hI/xF+1eZJAw1+1u9H/x571exIAhh91/tDBzhy1ppF7C901JpE6zVy05pE6zZx2qFD8iZ4265D9PJ+2cRG/e1+1dJIBe9+3+dK8Q192ehI+xJ+2P5BCD1v2REzBlddvJk+u2Mpt5U8olIYFtFhAQV/GdVgBwt+GtRgCAt+Fbpe8u59PRwIP2zr16lC3/972M1HA+x93MtHAu5+1s1HA+x92ddJ//N+2tVJ/u9+1PJHASN62fFH/CV61PNHAyh5TokHHYrcI/hLA0dpI/ZNAU1lJfZMAkxmGsBfA/N+Fr9e9+9+E8Jf9Ol8E71e8O18vJMlnU7xwJYgpVYW3bNE/ex917ZD5et63eRK9Ah+2+RJ+Ah+3fdF/DR02wY8Bkhoks0WksADk8wUlL3926VD8BB93LtF+ep927xF9Ol837tFA+t93MFGAO9+3ddJ+/F+2f1CCDtwb5gNUKTebJURTJvyNgZBG0BrLwlBGDxt3KBD8yJ63ptG4zZv3ppG4jhu4sRGAu5+2wM+BEVr2QI/BkRr2hA1B1Ve22QB6U5iOR4INXHp3qRD+BZ93KhD9gN/3KxD+PZ+4KtDA/h/28VHAfB+4spHAe1+29NI/+1+3flD/jhy4PtC+jtw3gk6AU9j4ws4/lNg3Aw4BVJh3Q03BlRg5Q81Alhb3g81B1Zd3BA0CldcFNpfBRV9HdpfDRd8Kw4/GD9sJRE/EkZo22YB21NY4tlJ8e593wc8AkhoY+0LeCXuZuYTfBr/BSER5Hz4BCEU43z84KBE7Sp23qND+Bp84b9FCO194dNIAex94OZK8Al+3+tJ8hZ85e1K7hx75O9J8SJ54O5I9B574fdF9jVz4PtC+TtwJLhdGfR8K+ZXJDdtMORXLS9trVD1MHAjq1HzInItpU/77Hkg4axDBfd/4q1DBfV+4rdECex95wI/9Eho5QBA9EVqZ640Igp6Lf9GCkFt5Gj8RBpokj8KoDXAkT8MnzPAuZAomkPduJApmkHZ5cJFAet94uJK8AF+4/NH8i124/dF8zZyarAzKQ53DSMR6XzzCiIT5nz5BSEV4nv9oV7XvmA0p1/bBHUy6atD4v97565C+/d/485H9et94s1H+ux96OFL3Ql66d1LzgB15d1L2vt55dhJ4ex55OhK7w59LvZNCEVqBRwv3W42Axsv22s5ivAUgw3viuwSgwjr5adC+gx+5aZC+xR958JF9+l9589I0eRy6/hG7DpvFMVg+ex9E8hg+fJ+KPpKBkFtLfdNCEVqGJRQEdp4FY9QGOd6KOvVIlSnBR8n3XQmrWLIWlMi5rRDB+9+5rhE/Op96rpE6+h75/FI7Sl36/RI7DJzYPYfdDESe7sMaC/II9FeHv975275IFFc6mz3OzVjiDYYiBDa75pR01BYqWDXIHItqmDULm4rqV/YHXMuwZkonk3rwZkonU3rHx8x/2xDGiEs/HE57LtE2+Z37MFGxt1sHRg6AFxYHRw1/WZL6OZL5A975wU99Exl7QJA6Udn6gQ/8Epm7bVD1e52iSUIlR3DMSMcI3oG7wNA50dm7gBC6URp7gc96E9h6wY+7k1kLMxcIwF6HdBgFf99EONeADB275RV0iRx8LhGtuZkIRs2AmNQqWPPNGsuqmLNQWUr6+lL3xp47+tL2iF17e5K4yV27/BK4ip08/xG6zlv7/hH6zdwEvLXBVShEvHWBVun8ptS21Bc8Z5O0VVSWe3wYSa3WenvYCO03r/mycOfzUL+D7aazEX9Ab6TJB8wBm5AIx0zBWlIoEBE+FtY8Ak75lNd7gs66FZa8hA24F5Q8A445FpVJyIqDXUwm8UGn7LmlssFmbzjlsgNmrftlcoLmLrqii0OkCXQiy4NkiXM5Vjs5tGN41rs3d+K+e5O2EJl9+5N2Txp9QJD50Fq9AFD6EBr9QJC50Fq8wVA5Udm9Qc/4Ulj9Ao84VBe9w073VJa+BA43FpS9hI1219M9hA43FpSYub8ch3RrTD0/fGCrTH0AuqD8nbvMktaFutYBlBiEutZ/09jk8wQk8Dwkc8Lksfmrl7TU1wcsF3NZEsYHcFfC/Z+G8dgC/J+Zag1Jet3MfdMDkhoFptUAs91GZpTBMx09J1Q209d9JxR4E9e9aBOz0ddKiQSFX30LCMOGHvtvU0ZIXYgvkwdOG8bLiIlIXcd9fRK7Dlw+PJL5j5s+u5P2UZi9fpH7Dlw9vlI7Tlw8/ZI7DdxhzgmgQgHhzgpggYN81X4Y+9OYrM0MxFzYLM1QwhrHLReA+h9HbZeBPB+XPP4bC/QLyMZH3v/LCQaGnwCvKUOhe0YvaMPiP0oGhY8/lhcHBc6/ltYNhc0LFtNNhowL2JCJBo3B2FSasohaD4naMglbSkyHOJdEC91G+NcDzVzOAs+JEVlFBI/+VBiGRBA/0pn+plU+jF1+ZhV+zV0LSQaG3wBKiQWFn37MSIMInnvLyIMHnruMiILJnjxKCEsD3I2JyIrDHQz/f5G6zVx+wFE6Tpu9ws93lBdZOEBehHiFuFeDSd4LtFcKQZ4Ks1dIgJ6sGHEYE4bsWG+ZkcbsWK+Yksdk0oj0HUImEsn13cOk0kn0XUScrwENkKicbcBOzKb//xH7DJz+PxG7DhwjP0VgvnvNuhSKS1wN+hSKitw+9lc0Rlz/Nxb0CNw/XjjRE1K/nnhMW4qW/4gbj0RWgEgbEASf7AUfvH8fq0WfegD/Aw94E5f/As+4Uth+g083lBc/BQ12mFJ+xE53FhUDudb+EJsFulaBkloGNJgBAZ/EeNeAzF1FORdBzR0ghYlg+wO/5xS8x57AJlUCSR5KCQiEHwWHR4y/WpGHB00/WhJ+9Bbye5xARA831JbABA831FdO/5EI0RlPP1FJURlP/xFKkJk/aBQ1xd2BKNU2uV2AqZUzupzAqpVx+hvLR8uHG46LB8uGG47JLJcG994JuFbHyh0Kd9bJSN1KuFaJiZzItxeGB15ApZUExV8A5RUFwp9AcZc0uNz/8ZbzuJxAgJF6jdw/gJE6DpuAANF6TlvHZxUBcJuGppSBctzGK5c+d16ZO0ReSX8YLA2NgVzAdZe4Qh7/91c1CVyAtpe3hV5AvRL60hmBfdK7UNq/vVK8D1uCP1J8S91BPtJ7jZx/whC5UJpZ5MKQZncZNT+dwHTZNf+eALXb7EyOBVwB6FU5eJ4CqNV4tV0/FfuU6EMAL9ayN9tBMFb0t9yBMJb1OBzBsJc2+J2A9Je4/18BNRf5gB8CtZf8AN+AdJe3/57Actd2up3/+VZ0T5kAuRb2DlqBwFH7jF0BQJG7DVyBhM841dYY778Zgm1Y8D9aAq4JwJFEDRzJwFGDjZyRwA/OjxgRv1BODthRPpENT1iJsZeGvt8b7YwNjBoBdZf6QZ9BNpe4xZ6BQ8/5kxiZsIBYR60B6VV2tt0BqRV2ttzCKtXz99wB6lW0OBxC6lY191zKyMkGHobC95f9Bl8BuVb4z1sB+Jd5DByBQlC6T9sBgdE6jtuCBQ75lpWDRo162NNac4UeiP/IBY8BVVfCJJUGPN8CZJTGvJ8CJFUHfR7DeRe9jRzCvtK8TdyCQNG7zRzDBQ861daDRM97VdbZOD9dwzUJZlRGMRtDrlc4+x6DLhc3ux5CMpf6O57DMlf7PF9Ddlg9wx+erQIZQy0fLAKbu7ECwpD70BtCQxB7ENqCQ9A6kplBxA/505hF89hAwF/Ou9PJy9vCptT+u19DJxT+uV8Er1e7u18CcFc4OR4D71d6Ot7Dctg7vR9Dctg7vR9Cctf6vJ8E9Jg/QR/EtRg/Ad/kisAqxymkywArBqkDBE/7FBhERQ99lZdfLkOcCjTfLsNazDQDppTAOV8D5hSBul9FJpTBNh4FqRZ+s91FZ9W98lyDK1a3tdzEN1f/hd9DPRO81FhEfJR/FZdEP1J/C52FaVZ99F2Erdd7O18ErVd6+18DsFe6uZ6EsJg8uh8DcNe6OZ6D8dg7u99EM5g9Pt+DNZg8wR+qUi8zp7BXfD6bCvOEANH+DR0Df5J9yx3EwpE/DlxDwxD8z9tFA1C+UFtFA1C+UJtEqxb7dp4D7Fc6OV6ELBc6+J6A4jj/oYlA4jiAoQcJtNeIgR6KdtdJRd3K9ZcKg13KtZcKQx3pz3o05LUZtEDeQbbZtEGegrfL5dNK9ZwLphNKtRv/XTlUiZZc6MqVchMdKMpWMhJNNNZMA51M9RZMBB1XY4LNpDlYI8KOJLidbAtVAFfcqwvT+9idLMuThdhd7ErWAhbebUoXxhRdbUsUB9dMqdTN9drMaVTNdNqT7BDS+RiTrJFS+lkULFDTOZiMaxVN99tM65UOuNtYJwyI7xlZqEzL8tpY5sxKrpioVXrtFowRJ3jVL+6QpnlVry/Q5fpVbTH4NraufuX4dbas/ibUJk2Pr9aUZo3PcFbLJ5SK8prL6JTMtBrCgPg+EGTBP/e+zuQJQpDEzNzKwlCGDZwoShUGC50V7vrYfCvV8DqYPiuHPFSBFtYCrBa2eB1oh9XCxJ9bZUUS5r+bpYXTpwDBWbeK6ivINdfEw59qxtVShZlqSRTRSxhqCZSQy1iVqc6Q9tmT81HUvVgpzRMLTxnpzBONzVlqhdWQvpsZbwvSS5dZboxQC1kZsEuVi5RZsYrZCJH5FEEQfltdqkqW99SdagrWdtSqRFVLdBtqRJWLNVvqx1UTSFfqCtQQi5jqStPSStfWv4oajsmWv4paTsoYdgycQg6YNE0bgI/rxtQXgxVrhtRWw5YqjlIOThjpTZMHUNoXPMuayw0WvEzZyo+W/A0Zyg/Yt4tdQ8wqQdMMaNHsAxLUsNLrg1OSMBTrClNUydYridNWCVTxZNI+DB1xJJJByV5Sgc4Q0VTSgU4Q0VTXMU5ZgBMW8E7Yf1SryVMWiVSrTVHSi1crThGRDJfrTlGQzNfB2jhcQY5rEXJK4zir0fJSZzlVuFAXhJUVuJAXhRTVeVBWxdV5k8CR89dsQ5LVs1OsxNLXOZTsBlPXwJUtR5JWB1Xry5HWSJUrzpESClgJ5JNGdR1frQRfA7nAnTgWCpRBnLdYCpI1kr59qqj1Er686+fsQdEP7lUtRlJWwdYshdNXvtVsClJWiRSsDVEUx5bsTZDVhZbtCFHWCBVsSFLWSJUxzYEYPqtxjYCXPyoxT7/Lu2LO8ZWQO5ssQ1KVMlOtRFJWN9VskfVZrftskjTar3tO9dWNRZy61v7Ozhi61f+NDVn7mL1SSRi8GTzSSBjYPgSczX/yzMOehrmyzcQfwYDuhdFVvlduhdFVv1dtyVDVCdXtiFGViFXsipFWiRTsi5EWiFTsjFEWhxVtDlAVhNbvYvz0fqK6mL5Sx5i6mX4TRhiXrc2UwhgVew9WylPMRM7IUhj/GrpRihiRqxJRt9lQahLRdpjtAFCERR8tQRBGQN8tQtEScZWuhREUu5fuBFFUuBctjA+WB1X8ohMDIL5PPRLKjxoQPJKMTdn6VHxDp2x7VHyHpbBtTc/WQ1aaaEyNM1oZaIzLM5sXLg5V/9dWrg8WvRYXL05WgVaXb04WgZaXsE3YAdTONlWMxlyNd5WMiNwUatATNpfBWPlcPE5tgtDRctdth5HVx1YuyFCUyRZtyJEVCNYt0A7UylX2/vg+SyJcqEDWMa5bKD/Sciobp0EUri/VfI6XC5LVfU5WzFJb5oJUavPcJ8EVr3A9m/tRyhh+XHpURxe+mHvSx1i+WPuSh5jvBtCVA5evRxCUxRetT0+UiNbuD87VyNWxIpIFbln81bsB6Sp83HvRiNk9G3uSR5jPc1VPvxv3Y7Vthqc3I3VsxCdhR43ggwPhR03ggoO91vyUA5h9lf0XPFWZO4UeSYEZO0XeiQHvQk/IAZ7uC4+ViFXtEQ7PkRXtUY5Ok5S3gLj+zmP2APk/DeO3wPj/DqP641UzNltQclSR/FovRJBTO5kuxBCTONiOZdJPeNsOJlKOt9swA4+OAFyvSk7VC1UviU+UipYvio6VS9Svyk6VS5Tuys8VSpVvTE4WyFSujU6XRNVuzc4XRlTuzg4XRtSyI1IGtR0y5FJE/x+VshBWfdaVcdBWPdbVcZBWPhc4F/sx/6O4GXuuyWcP8FSR+lnP79SRulowhg+VAdfwBRASwBmvx8/Uh9csfxDARV9sv5DCRR9hykRiyLchykRiyPc/FrvYthGYfQMdS/xYPUJczDpPKdOQNdmLBQ7GUtjqBRXKt9zRdZQRwtpNqZQO9hpOpVIQN9oPrNPQ+hpP7BPQudpMpZLLttxxQs9Kxl1ww49NwxywyQ5VipUwCM8UylXwCE9UidZvD82Xx9OwD0xaRlDKZZPHs9xPNJWOgpxPNFWOgdxQ9dRQw9rPthUOhVvxB07VhtZwyo1WTFNxyM2Wi5Mb5gRUqDw4KvsyvSO/GjqRCti92vsSx1i/nDmUSFcxh45VyBX/obf+oUehy4ZhhroiDMYhhHgHZJPD9B1UL5FTvRkUL1ETvRkU75DUfZi+WftSyBi/2DsUB1eAZVVGBZ7AJFWHQZ8yA07LyhvyA86NyVtxhU6Tg9jwTEzYSdIvzM0YiBLwTUxZyBCvzczZhpHKBY7EFJfpA9VBsdxqBBVI8ptL9/QNSiUfKkQcM/fpSxRMDVpozJOG0FqoDBQDEFtVbxBU/hgSthLSwlmTNNLT/1jyxA4NzVlyRE5PCRqyRo3WRlXa5UeQJUWa5UeQZUXxS0wYTNBwyw0WjFLcK4xQQFtWcs9YvtRW8Y7Y/5QWsk8YvxRxaAlhBsAT9xIUQthUtpFVQpdAHHjUidZwUEtbiYzwT4ubhs6yxE4OjRkzBA4MzllySI0XStLSbVJSO9nTdpKTQtkZMstcAs7Y8wvbwk9tWamfhEG7V73RSth8F71QStkY9gtdQoxY9ktdQowzBgzUStYyxk1VCRYyjcUfQsSzDAccTQXyzMZeCQWMo9KJNBwMotIKrBZKsFcIPd7WfQzZS0+V/oyYjQ+Tu5ETSxbS/BFRy9eR8RMTe5jRcVOTexjXvsXcToIXP8WbUEEMLNXOeVuMa9WOeRuNLRWPOZtTQE4UD5NS/w+STdYS6RBR9BeS6JASM9dW+M5aBVHW+I5aBRGWOU9YhdNWOc8YhxLpSdUMCpuoyZVJCdzrjrvHaOvrTbzDciPcZgXVaIDcpoTWaX6RokDG4vW6FEBStpg61QAQA5t2UcHTrI/pEBEDFlabaMvRc5eb6EtScRVSMZMTe5jSsdKT+9iTMNITvFjX9s0bwo+W9o7aAlJWc49YvtQXNA6Z/5LyjgWfA8XyDgddh8jPYj/HYjjR71LS/BmScFJTO9kNp1MOddq9WDyPShoWOk8YR9MV+s8XyRMfbkSeCHofrYTfRPxRZ1CTNRcQJxGSNphyS4naDorSvlAQzZdWb09XPtXRqBDStRdQqFGRtNgWOI+YhNOWOA+YRFQSAI8O0FcRAI+M0FgzSIuYzA/ObpUQOhrPr5SReloeKspYeVOeKspYeVNLAdCFjhwPctVQPhtPMxWPvlvTwUzVUFEUAM0Vz9EVf4xXzk+d7gpUylXebcnXCFRTf87TDxSVLhBUvNgVbJAUOdfQ7hNRu9oSrVISe9mS79IS/FlaJMPQZXtaNQYfhEH7HD0GF1Tdr0oQ0RTeLwmVDhNR69JR+RlSK9ISOVlOb5VQOlrN8ZYOfFwOMJXPe1ub6gxSN5jaqMyOdNoXP4ebj0PXvsbcTkNdp4XZLIBDCAC7HfXByEK6Hvrs0fdeNj8s0Xfe+D++o5XEN15U81EWPZbVs1BXPhXZ8smdBktXeM1bBZAXuQ0bBg+KadXJtRxK6JUKc9uU/s2XDZFUPs6VzVM5IcxIIUC5og0JocCSctMT/JiTcpJUfJhRspPTvBjli9Pzj1kmi9Q5kJpfbsedyEdLLxbK+928Fj6SzpVZtEmeREkZs4odhAtZdEodw4pSOhKQCBpVOhBWSFVU+hCViFX71v4UCJd8Fr3VBRdeq4oaPBHdaUFYM+9eaUNbMvXdqUHZc/EBW7fWitOTN9JTBFk8Vjr/66f8Fvp8r2VfbwWdyz2f7YWfgwA6l75Rydi6135RC1hyU0SKU1c9pRX+yB7skXidMz2RuxKPStnSe9HQy5iTepGTSNfRZZAVdBRR5g+T8hS82jvSh1jBGblWhxV4VPv5MCW6Gn5UQ5haNANexbqaNIRfg73LBE+GERpfKwNcNvQfKsNb9nRyUEVcBE5yEMWax0+zEIRZ/JJzUYQWgJa9Vn0VQNe81n1VwZdzTAXdDQJyzYSfRIIZp0xMb9hZpksMqpPEfZM/kpnQ9lRQhNrQd1ROxhuT588SMhY5GT9TBFlZuALfRPzZ94MfRHz4eDZyQqO4ePa1BGK+5RWDx96/JZWDSh49RUx3mdD8Rcp7HA51FYIGjpuTqhBSdVeUtZGVwNcTrZFS+9lTbhGS+9lIfTbE0OWJ/jeEjCMYr8yXhRTZ78sST1UX6c3KOZ2X6U3JthyX+IzbxQ7YN4ycQ45PpdGSuBiRJxCTNZdzkACRKfEMOFYLiVwMOBYLiRxXLA4SfVnV6o6RuNmLKpXLtpwKODNKiONPpVFS9hePpZFS9xfr0nCVabh9wrn9FKgA2nkVCRYBWvhVitTWLM9VetcV7A9T+dgPBE3LlBYQA84NEtYd6AQZ7rpOaJOO89lN7tWPuhsMJJLI9lzT9VIUQFitQdBLeJzMZ5QM85pLJxRKsxs/Y9XHfZ7MslaMPp1a5wrQLNOap0uO7hWT5c1QbxVL9NbLAx2MdNaLQ520E8NKjFtyk4RJEtgsGKixeGUTuFIUBJh0UUNV+FX0EYOVuxcBI5UIed4l80tncAvl84uncExWpABL56+Pgw6MEdeOw86LUpddZ4LX7bXN8JXO+5vNsNXOu5vQQk7MkVePgk9LURij9cgi9EPjdsgidcRjtccitIGOo9GQcJaOpFGQ8pdWsw9Y/tQW8o7ZP1ORetLOihpRuRNPxprSeRLQxhpSOFMQxZqWtM9ZP9OWc8+YvtRWtY8ZAJOV9RAYQBT/2jnSCdh0E0ONSZtM8NZNPJzNuJVMCdvOt9UMiJw1lMILCxv2FsGGThv2FkGIDNw8FX8WAJbULRETOxkU7JBTuhiTtJJUP1iR6dGR9dhRKVHRtZhWds+ZAtOWNk/YAhTX/oRcTr8NLpXO+huMbVYOeZvMLNYOOZv0kcMUeRe1EgLT+VgB4xSI75nDpFSF9p3pjzsxZzMX9M1bQNBXtY2bARDR9xNRBJqRtpORBFqZuMWfRQDxZr0viOaM+hTKS5vNeVTLCtvNZhLNN5ve7UJahC7Y9H9dQDPZNP/dwHU7prW0yySSAQ6PkRYSAM7PERZQwg7NEVdT+RGUhdeUt5FVg5cJtxdIRt42EoITs9Y10gJT8hSqxvz8QeCw5z2tB2fwJn3uiygXrA2QP5uX801bABDY8ovbgo/Xcg4aABJS/JERjJdTfNBSjJaTNdKTQdlPZpHRtxkPptHRttjfaoTeNjzDo1RF7popxxXKBt2pCJWJSN0PaNLQNFjQKNIRdRhPvRKLTxnQPZIMD1lZMksbg49XsU2ZwRKYb80XQ9VXsQ3ZQRN304GRPFq3U4HQ/Vr21IHNRxw52X6UA5ipWPRC3QzomPO5XEzOqFMPNJmOZ1LPNZoQqxLReBmPaxPQeJpS58/SMxbG/BTBVtYzxQzPT1dMr5ZN+1xzDoPfOwRyzoRe/se3EoGTL5N06lBxgJxRNZQRgxqtQTq2DCStAnt2DOTQsJQSupls0Dub9zPsUDnWq7eS/FERzJdUPFATzBXVKs+Sd1iVKk9SdthXO0yaiQ8XOw0aCM/5VgANS5q2VkGJDBw4FgCLi5t32QAKytw3mMBJC9wjtcWidMAj9UYitEDU6c9SdZfSJc7TL5NSJs/TctW4lQDNyBu4FIFNxdw318AMSlu4lwANCts417+Qh9odKQEXc27dKoBXumuAF/qa+1BoWjD1G0vT506RMRZUp44OsRgRvRGOzdi/2TpSCtf4ZHT0i+T9XbsQTpcRrlLSfJnObhUQOdrPLlSQulqOrBSQOVrigMXidT0Ja5aH9t1Jq9bIdx1QflGMEBjO/dKJ0Bm/xQ3211OzCsIYUPPzCwJZjvRyy8LcCfUK8BcIvZ6R/ZFPThgQ9FSRwFpQ8lRS+9lVgH+Y0LUWf3+Zz3XRvFHPDRjUvc7VzNOBSEc4XoM/R8d4XoUBSEe4XoQLchcJ/553Kfu4wOEbq4yNwFzHY5OE8dwHY1OFMZvN8xYNf1zNM5aLQZ2U8NDU/ZgTsJGTvJjj9Ujjc4UkNYnjtEgiu8egw0SivAbgg8HiwEaheECjt0pjuEuj9oqj9oqt5U0olPtupg2sGL1gRchgff9jP0ghPAVi/wdgvwL5G3vsES5iwQhjM8TiuUTg/PtiuUfg/ARiuMghOsRs1fNeCkItFTPfBsAskbkdM31s0vnfwQGjPYlhg0ijPgjhQkejfgmhgEj9BPw+me2tFXTeSYFs1bVdTEMghYohOoTgyAohBIShSkohiAMjUMUo0jQT8PhV/mkS77eVPWhhislhB0Fh0AkiCkHiUInlUEXU9vkUAme/xPw82SzDurNBVuniDEyhBITiDE2hRoVuJQuo1Ddu5YtqVXcTcTgVfmiS8TeUvufTI7+J6C251/p1u2K51zq3eSJAV/kLKO2AV/kKqO1k84HlcLilc0Cl8Dfw5wqmEfw9RsB8HjZ9RoA8XfY+hv/63bWxqYyhgQjxKcph+IWxaMrggkL84sHDoL39IsGDoL48YsHEYL364sAFIPz7Yv+EYP26YsBF4Tx7YsAEYL2GYlMBI01OIzmTqrMN43kTLDCjvsKiAnXjfgNhgzfs1DFe+Pysk/Dd9jvs1nIdyoLs1bHfRQDghIfhd/9ghIght3/XNftaAC3ycNE6slwZ90XfhADZ+IRfRP7Z9wRfg/6u5k4tmcEtEzgfvQKtEzdfegEtFHcfBYPtE7efgAMVMTmXPmpR6veWOKqRajdVtqrlM8pl8MjktUqks8nXuHyaha9Xt3ybQq/s0rtfBoBwVMIyHAU74kfHoUG8IkbG4QB7IggH4UHSLDeV+umRrLbUfaeizFClC0yizBEli01Uq7pXtm0TqrnXta211Dz3MSWVq/uXdqyWK/wXN+vi+8Ohgzfi/AQhQzkhBIXhuTqhBUUhvPgUaPwWMS7UKXsWsu4s1rDexwNs1rDexwNSJjxTrLAhSQSiBjdOfnhHjqTWMHrYfmuWr7uY/axW/4HbD3kWv8Haz7kWLvsYvCwVrPrYOCzVbXqX+WwI+/XGlGiJO/XG1GiQJLrU7LJPY/pVa7RPY7rVK3Sz0EKZ8MqzkANa9Q0sVOwX7Tar1CyMJzCtWelfRP3hz4dhRjrUbPmXOWtVbjpXuytsk7peSASslDmdyIcs0nsfgz6s0jrfwL1s0jpfvb2U8nmW/ioVMzmW/ioU8nlW/ioNojuM43sOYnvPpTnhyBFixcshCQchR3whCUbhR3u7YhR7Y82tUDycPXFZN/9dgrTZeQDehfoikUdqFjoYuT7chjOYd/3cBDHSaPkWcm4TKXmXc66izMRjhzPiTMUixnUizoSkRfHjDMNkyHHiTETjBvVW8bvZ/y2EYjhBYLyD4raE6eoghkog/gVgxsqg/oXgh0ngwcTXMHxaPm4QpJBVcpOj/8Jiv7QjgAKivjRq0TQDIXirkbPPJTk2UcESp0e10X/K5bKVdPmWfimVtPmWfimigYlkcYUTKLqXsXCvpkZqks4TpzzSL6wxaIehAkaxaEehAsYtFm9fwQGiuIcg+oIi98bhOMGV8zpX/WsWdHqYPKu+OvU31ep2bvo7c2NLbVaM+dyKrRbLeR0QpLwTazJQZTrVLPIRJbtUq/KpkjDn7ThiwQTjNPmhwsQj9XZ3kkDRaQ2VKXxVcyyqQxRLrJZpwpQJalVtFq6fwYBtF26fBwIR5I5TbNBQ448UKszhg42j8UGhg42j8UGhg47j8YFtGahaBK5No/gSLmzW+fxZSK7XOz1aSXDWujvYiO3iwoJmtfBiQoOkNbUTK7iW+KtS6rjXduyfrMPegXdhRgPivzRXszzbfq/X8z1bvvBYdL3cfzGXc7xbPm+Xs7zbvrAYNP2cfzFXtPybvzARKzbU+2iXpIBM6O6WsrtZfmzSajiWtaxSqriW9ywS6bkXNG2V/r3YDvGVvnzXTi+Xr7zavS7XsDza/i9tZgOrFogs5cLqlsVBIhOC4QZs1S8fOb4skvxbzwPsmK4cDgYW9XsZPeyV8TqYfyuWcbsY/2wOJLfTcCyIIfh/IbdHovcCqil34dG7ogl4YdDBoIK3oY+BYEJOoj1OZDsO4vuTKDcW7vvZe+0tFa4fen4tJAxlj7es48wlDrdXM7vafa6UcHjWfemVMLnXfmqfq8RfOjywJosp1bj4r/hqdGw4cLgrtKrXLP0Xe2rXLL0W+yqXN3uaA+4W+HtZRi2ijM9jCYiAIwoBIEEAYwmA4EEAowsA4EELYfx8YIELofy8oIDI4rw5IUPJYnw5oQO84swEYIEhz4fhRzzT7viV/SkTrvhVvSjtFu2fwP+T7TkWuqpTrXiWO2n1hUwGVdZ0xYwLU1ac5sOWqvjs2CzexwOW9PtZPCzXNTtZvO14r7iqM+yi+smhwIni+omhgElPIn6LY3kPYr4M5DhYMH2bPy+Y8P9cAPEXuwwbSI3YOkucCAyXucybRw7Ydn3cgLIYdn3cgLIVrLsYN60WLbtYuW0tEXyehzptE7Rfez3tFPTfRQC/Iw7A4H2+ow7BIH3Oo3mVLHLOI/hUby6O43pVazUYeQuchkyYeMvchY1RJPyS6vH5ZDS7CmJjgYIl+O/jQcImN/AjkAQnjbEtE7Pfer1tE/NfvL1jd8niuQnjOIoiu4s5Ev9O5ANYuMsdRctXfEvayo1yTQIcvrJyzgHc93YzDkOfesBSJ3nV7zBdp4YZLEEdJsUXar8J4fhDI/HPpfjU726PZngTcKxQpzhUsG2wj4schkxU6rtXNC3UKrpX9O5igUWjczvigQVjNDrZOAneBUkZd4neREkXvAsbygvX+0scSUtX/Qlcy4dX/QocS0jZuQXfRYGIYwx6oMEs1W0d9fvxDUsbSU2vJcZr1A4hSochh/yhisghR/6VLrnXPGqVbvpXvGsSp3rWrvHhisbhh7wYusndiIhY+Ymdx4faNYRfhD6xUIhcS4jXPgAbjXcXfYBbzPeX/UFcjDkYLz3Zf20X7n3YvyvyykqZDwxcZ8pUrtE84sJEIL38osKEoP1+IsICYL6Wv8naz0hFIw4/oLzEYw6/4Pqer4hXUQ1tGGpfvb6tF+pfe3ys2OuehkWZeIiexcXZOgjeCAZYu8edycSZecgeh8VYvAddygQZOsZeiILxUIfcislyEAZciAtyDAnazUsxzUkcSkqxjclcyIpxjkldB8oY8b9cgLIYcb5cP7EeKYmZ9I6eKUmZs45e7claRxCfbIhevghOZHhUb64OZLgT7+1V9znWRGmYPQgdS4UX/QjdC4acZogVqcccZshVqgfd6AeaLkTfKsiduAjfa8ieeohZtghfBAXZ9cffBAUZtckexEdZtsifA4Ye6YWdc4AeKEXarv8ZeYfeh0Ubr4qPERZbLstLkZfyzEecTMcyjEfcDMexUAjcygkeqQccccPeqQZccYHfrIafvYMf7MXf/4FYvMZdywLYvIddyoQZNQqdwsrZNUsdgkvxz8cdCImxUIfciokdp4aZLIHc5weW6oTe6ccddMSfKkgdtgZf7QYfwIHfrUffAQbaNEffBMVZ9QefRESZ90dfQ4NUwQvXUE5UwIwXj47UQYuXEQ33eHb1/6IZ9gRfg35vJcur1rbYPMEci/iYu0BcSzaYPEDci7fo07/23gToUz+yXIKn0oDu2r1nkkFt2XroEsHx3HynUsLynHqm0oLvmfemkwZ2Xn4mkwb23n7qE4Z+X/6qk4a/H/7sE0K/3/1sU4R/H/3sE0L/n/1rG6yTlYzlkY1y2kxk0M5wl85iC8wgxERiC8wgxIRqUU+EV1VqEJBFFhaqTbz68CUer4jWEc6er8gVlEvsWiwbDcmsWevbjQkgw8hi88IgxIliNoPyaQ6oiZMx6I5oThAsVbhazwie8AZY1AFsFbkYEcqe8AWYFP1e8AVYFHvdMIiLWo1c8QdLXQYdsIeNG8hecEeUVsjDe5V8ltYCu5V61tWdsQaN3IIpE0E7n4HpE795nkcd8EQSmLgeMISTGPn3ejb5xOF3urb6BaFdsMXOXH+bsMjQV43a8EmQ1JFb8IjPGA6DCIg5nsUhwkekcIIoUfekMfx3oY1EYIDbsUZRWkNb8UVQmz6acYjYz8x89vHviuc8t7KvjSh79vMsSmmdMQZLHcIcsUVOHL3wEQuZjczvj8zZh5Gv0ExZis/p04g+X8CqE0p+H0UqU0s+HwYhBswggAShB8vgwoTrUwBI3oCqk0ECn8Da8kWa0T/bcYaTmMQZscqaSBA0FULDUVqz1ULDEdowuDf6/6DhCIUhhXiasscbzkVaM4eeSMUa8gcYk0Zok0R633zpE0R8n71s2erdSgd7xwK/33ssU4U/H/43R4CIXbg4B8LInnxpyL06QyEpyL06gyDhA8gi88Hr2e3XU4ltk4fFn0LrFnlL2o0qljoG245uUwjLnQWyqo5l/tIyKg3jwE6oWy72W00rHOpOXENuIb43Jy74h8KIXnu1CUYUWEM0icWV1wL4x0BH3bdrUg7FmRM1iUUTWUD1iQVSmcEskwFBHvhsUwDFXvprm+tU1kkrW+uUFsmoE0g6n0Gn00f6H0FsEy9WK3Z0CciWlApFBg5915VFBY7+FxXxbI2qsVIxrI4qstNybQ7ts5akkYQsljQlUcPtl3UlUcQuF/W4R8ZJHgS5B4YHXsO3CEYL3UPk0YRt17Uk0gWwGrjmEoTx27ksUs0E3Qxk0odynP3jUceumnz73Xv63Qw2RoqJWFK2B4mNGBB2hsoJWVD6R0UEX4D6x0PCn734h8MIHrzsUg5I2FKr0c7Hl5Psko0GHIy0hotQkdT1hktLlVS1RsqM1ZO3RkqG2ZH3BkrG2NL4BooGmpAziMrYTc80B4sT0FLziAtWzdF0CoSZE751CYQVlzwq00HA3/5qk0FCH8As0j5V1fisEv8QG75r3CnT2T/4RcsEWZK7JVTxDBlwkIpcCkqxEIkcSsl1yIiQmEx1CMjSVo11CMiSFs0o0c782xBo0g69G4/+hkr3G8y+Rgt3G02Ahsv2mw3ABot2m00sFvXX1EZs1XbcTcV3SEXLXYK5B8WHnsJ5R4UGnwEoUk27XQwp0k4+XI4pksy9Hkkq2bDPmglpGbI/nUwpmjDFnMxoE0a6n3+ok4Z8H770CIANWTG0yMHPmbV8x0M+H7w8x0K933r0yUeU1wbkc8UkcP/v1EM23UhwVIM5XMvtE4hDn4Iskv0ZUwKskv0ZUwMuU0cHXsMw00TIGVGxksUOlBQtUsxH3Qoo0wJ4Hv5pEwJ5Xz4rk4dAX8Bplfq7W49qlTuFm86qFPv+3A7gyUihSH/5W36CmFShCUqhRsR5h4LF3zv5h0JGnvq2BUwElpY5xwCGXjeac0aeCgMaNAZfBoLplHz7nMzqlHyE3I0qFLxBXI4s0sxFnclsUwuEHoenUwp43oTm0wl33oOuUwE6nHKrUwwA3shlkI8yGA+mUc21m0yu0gyS1M8hzMoggkKVgAtYzw0kkkoz3MWlEgszHAej0cpx24bnkoz4nUnnEow33YgqUk5/24/o2u/AnI4pm24HHEz5xsBGHfcnUwV23nynEwY23n4X/kPcjj34x0hHHMu5xwhEnYtpmXMCHoiWwALa0LuWgIMakTvWQMgakMTsU3wZkgYtk4XCH8B6nLy6XYp3hUvEF1Vq2i/QWUpqWjCL20ssU4aBH/+WAQOaEf0WAURaEn7WgIXakUEVwcTZ0r+WwITakb/UggrX0gt2CMSRWr13CEWMHUIuU4WDH0SuE4YDX4JxLXxx8afVQkWZksBVgcWZ0oCVgYkZ0YbVwYfZ0gOwkkbTVY0w0gcU1Mxuk8L0nb9yDgEW+2qzDoFas7PzT4EX7TaUAwpW08oUAwnXU8jWv0CazzfW/sBbDrdWAIFaELiu04SB3sdt0wF9HXQVgceZ0kMShAuTVM5TgovVUo71iMaSGgN2CIcP2wXnEg23nEvmUg11W4wrU0QAX/4rk4W/3/5qk4S/H/3Sgk1SkZMShAuTVI7Rg01QUpQ1yIKOW3h3yAMKXfwqk4d/X//qE4g+n8CUg0TYFP9UwwRYlH7Ug0YX1QDVAsXZE8CUg0dYVEJrk4nB34QsE0qC30WVgQBY0XaVgYHZUjmVQkOZUz2ThEcWVoHTw4nWVMjTBAqU1Usl0gw0G8mlUcvyW0kq1zgLGwxsE4jCH4KsU4nDn0QtUwqH3kZUQoDXFHeUggBXU7bTxAjWlcVRRAyQ1FIxkYZWj1BxUUcZDo1UQ0NXVXxTw8MWFrv8B0a/H0V7R0ZBX4SThAJVVzpUA0GWVXjRxYhS2UQr1HrXEwrsk3qeSQQsJMPrFQsspYOr1skjPkTgwnrjfYMhxHfUA8OWlj0UA8SW1j6ThIbV1wF4xslGHA43h4gJnAtu0sqOG4dvUonQ2cejtoKiODnjdoTh9v3j9gHid/ij9kKiN/m2vrg+SqI3vXe9CSHTBMZU2ACTBMVU2D8SxQTUWH5QRcsP2QuSRQoTV8jRBQuQ1s5SREuS1U5pG+2EHM0iBIKkenHiRMIk+zCRRcmR2UfSBUmTGEeQBYwOF8/iA0MlNfMig4Imd2+ThAJVVzoTBAGU1zkTREJU17qSRURT2P2ShUSUGP4acsVdTL+ac4Tex77zC0iaEEizioiYEomIPVNAU9kHfRPAlNgTA8BUlnZTw0BVlbaRhgUS2f6SBYbTmQFRxcgS2UPSRUeTmMLPBwmOG0hPhsmPGshKq1ZK91zJ69bJd106R0dD3sd6h0YD30N6x0bC3wYGfBTA1tYGO1WB1Rf7x0QAH/57h0TBH8A/1rqSZ3gRxcQTGX0TBILUl/tRxYPTGXzQBshQWwSQRsfRGsMOhouNGQ6hRE/h9wMhhA+idQIxysvYTg8xygzXDRGF/pKAjpxE/lL/z1vkNIMjNHqOx0mN20kORssNGc1OBkxLmBFOhQ2KlVUpERAAGJRoUU97mhGw54umUn0s1zCeSMSQBwYQW3/RBkRSGj2QhsXRWv99B0N9H7x9x4O7X31FBo29GNOEBo28GNNPh0XPm//zCcrZTg1FfROBV1WE/FSAV9UrlTqSloxR48zRKI0Q404SKErQ4w2RZ4pQBkEQmffPxoEQGjfRRYFSmPlQhgHR2boRBgKSGfsBXXcYz8xuUc1RVBGu0YzVENDlUYMsFXPlkMIpkbHkUINpkTFqEXL1I3fqUPP8YbihhgNjP3MPR0MP23xPxwLQmvvOSAXM3T+PxweQG0OQRscRGsGMRg2J1tQMhk0KF5LzS4Sbj71ziwZa0MN5Ez3IY7TslPhdSgdql7bGnMurF3ZNmwoORwqNGouNR8oMG8nNx8kMnEdKhs1EmNOKRg5E1haBvFR5FpWn2XGmkkW53D13nUjG+1WCVNfIupXFEdnPB4bO3AMOCAcMnQJNhsvL2U9MB0xImdC0icZWVoN0CoZZE0PBOtW3lJaCuxX7FVcpXCz9nkkmMMXn64BiCMMjRbONiEXK3f80CkfX00i0iYeV1kbnmy3lkUJiSoMkiXNiCILjhPLhh4NjAvOPB4RPHD2NyAMMnTyNyAOMHX0NSEOK3f0OSARM3T2NCIeLXYNA+tW3VJb/u1R2Exdpm63IHAzqmy2RGAx9MZSpNdN9MVRothMtY1ClABDuY5IqgZd9bpNouBP97VNo+ZS4aLrvS2e6pJTvxJs6Q81+lpZ6ww48ldb00EEUZ/0pPRBxA9vpPVBxgZxvZJJ1Ddq88RPodlL8sZQoNlJ0L1D39l0UooIJY3bsWuhMzuc7KJFy0dbs5A6iCMXs408h/glupJHuDtW8o9X5ud68YxW6b9q4LTqz9CVo/buvyWZ+Nhbvg5soFXjjTEXn1TehRwQn1fajC0b3V3uxfyPn1TjhiANoFTihR4NqN9GyPlyqd9Gy/lzp+JGyABy8tdVnghQ9N1WqyVX35FLwxps4I9Mwwdv4k7zA6GsrNlHz+lzp9pFxOtu0rJBzu1zv5dF3FxQv5hE2F9Ky6g6nwpSzKo8qP5c6phQwERWn1PrlD0c/LhTr+Fd+rdSquNZu6wJmLn0uq0InrHw8bJGtfVm769EwPxtAPBO4FFcnAtQ4qtamgtQ3a1a3Vnvy+uO3VvuyfSOn0vsgQkEn0ztgxIJ+//f+TuQ+//f+TuQ6U72KI/Wq93mzf2Mq9nmyvCO2V8DC0Bt2GQB0VdQ8MJKrtpZ8MFJrtta7U/4PpH97VD6RZcU44YVD4IB1eXd7gCC72XlzvGM9clVpthQ9ctVpNpPAl3oWqjs3mr81mk69NRYpvpZ6p1Ky1VO6p5JzFZOB4jaFJa934cXAYEI4IcfB4H7xp85rlctrMxBy8hlq0+yzKW5899TrSdY9ONStzRa9bBKpvdZ+a5OpvJY6JlNwUtQ55lMxEhW79RQnfhP7tVPovZVrUPWMo/kq0LYIInizas9sPtjok75yW8coVHzvWMtz5JIBAt+0pBI9v9/8dJTnPBM+clYt91i+MpYtdxgDPFS8ltXCfJQ6ldaofY/vvlsqfJE0BxypOxDwBRs6ZlPv0lR869Irftg8q5Hsv1kLoci9YIHKoYd9oECLIYe+IEDlSFVxwpxlSdSxCJqkyhRuyZkmxBU3M9vnRBU4cxwzbY/ydRqn2m+o1IdwJw6tmQbvpo9wGgj6cpHxeJt68ZHx95slTZJyUpXmTtH2VNYmDdK2U1d+rxTrt1b+r1UsNxbx7Y7vcNZxrU4tcFRtRLx6iyLtBHx5yyLzVH5w+ySzEz619yNkyBTvAlrlx9WzgJ1lhL7uuuYrs9Fz85qq9RFy9tt+cFVsNlb+sJXtthfr1OtH5234K3szOuOlkE+yl1Dlz9BzVpJkzhGvUxNljpGy1BTrdblzuqNsNTk2OiKp9NCwdNlo9A+ts1a6qRD3CR07qhDyhVxljBPz0BikzBNwDxcixxNpf9YihpMpfdZodhAteFiptVDv9pn6fvf8TWO4JRKxi1o4pZKxThiq95Hz/d1rNlH0et0seJJ2wB5sNtJ2/F5qI4IjjgG24hE7o429sxXq91YqY8Hk0H4m/b0qyGo69FMsOtg69ZMt/Fn85VW6ix1ki5NuDZakCxMrjBUi0Ito0wor/XozCKR2Kvu7vKD167t6+aF7cdJsdpc7chJstxeq5ALm0Yh2rDs6dqJ/rhWueJlArhYxeZtAbRXwOZrBLpZzOZxAb1ZxuFt5KfppQ+o8eJQtShflgz9seyelgv9se2ekw3/rOSlkChOriZZjyhNqiNXoeBCt/lood1Ct/Bn55BStwhnquRH0Ah1seRJ2wZ57OjXzjia6evZ2i6QjhlPsu9jjRpOrfVgjxlPsu9jnxNW59t3mBVUz99w79ZQnP9P79RRm/hNxLIzqL9Aw7Avp7g4w6AYkiQ13rro082VpOdEwAttBe9S4VpU6dRKxetu9tRasvhkkQtMw75akhdRvuZpjBZNr+Zej+gukf8+juwsjwU59L9NpdxR2snizdeT1s/h49qKtJA+jR4ssYw0gvz1v45L6gF9+t1ayClr9t5XtC1brpINo0sqrJAPmjA6+OtPz0Bi+OxO1T9lmuQ8p/1bmeI7pflYs5E4jDMEro4UnCFI/qpSu/hr+alOr/5i+6lPsvxk7d1OsAtimUM90mNCmkM+2GREju8rjgs2kO4wlghFj/sri+8ujvQrjRA0vZlAx2Yy87NIpvNYzo5GBtB10IpF/qhc/rJTsuZh/rRUteNi78tOpeBT8MpPod1NqM9Bw8xjqM1Awshgtvbk1x2LwEglW1EjwEcpX0opN+jZMDOWnOo9rQtgiyZJmSBDiiJJlBc/iTwwjCcjiD8rji8h+aJNyCZr9aRKuC5e5Wjrux2a52XpxAuR/uxS10lf/edW0UFjkfUvlBBB6KJD4kBqoe9AuBFom+w8rAxe8M9RnOlLupwQnUEtuZwMnUwX89ZXoAFT9+VTwjlf9eFVtzJbrMfsx7umk94yl+pEk9kxl94/kt0wleY/kd0vk+U77qFIxk1T7qFIxUtT3cvfvt6Z3MrhxtmWmjRO5ktjoTNOCkVqjT05pUgzrowWmfFI9udQwz5d++dVzT5i9uZRwjte+atOqvld+rFQp+pXnV/QlTolrObmzw2LqubmzQ2MwLAswZ81vq8ov5wrj+Uukvg+j+UvkvhAkesxmARJk/gymPRIkvcxl/9H889WoedQxa0vmMkxxaswkdcuxasvk9Iux6k2jfc1s03Ledzvt5QYrU05t5QXrlA3uZgUrlE2upkUqkw3r4oWpcdD8KdFwR5q3PTe9SGG1Pbf+CGG2frg+SmIr9Dm0d2P5vfd6yuKrhnz9Q6CrRnz8wyCkOcwlf5ElO40nwhRlfQ1nwRSlPQ0ngVQk/MznAdOnPk7q+hbsI8WpzhItI0an/NR4o7S3QqG6ejY0DCV6OPXwimZqu/oyxePrfLozB2QldcymtxDldg0m+BGldg0m+BGn+FAsfpjn95AsvNjkEM0uV0yjkMztVsvupcXsE88t5YUslU25vzg8zaOtALq1C6SsALrzy2UhhRFjvE24ffe8imJ4/Pd7SeJvZwUoj46wKAUmy8+v6ISjwo5waIVlxpDwNbg7OeFvNTh6OOH7srKqPKllOU0nPlOluI3n/ZRmfg4ovFUmfk4oupS7FPvDaKsiDYvhBIW+bNOpOpUuS/3PQuRuTX4Qv2UvC/5QRGVmNg3oOBNmtM3pdZNhxZGkfk+iRhKn/VRiBtIlARCiSlEjSEqiSpBih8kjj07qUo4jjo+pEI5kz1AvVVDkjtCvFFFv4pL67tp7+pM1yF0+8tbxORs/sVayOBtto4cmhFKtokfoLMfJI9OFNp441Tu6MSTmuU7pv9aluc3of9Vlu43pAlXmOs5pghZxwzp7kGUxgro7D2S8ahGvRdp9qdLrRNewp4YmDUzshfy9RyErxfz8xSDmtk5pORTndY8qd1Wiw5JqNFPixRLq+NaiBJIoOZPiyxGlSk25JNOtTJZ5YxRvOhp02P8t2El12X+vl80yVgH1mc9z1kI81VdyVkGzGkxw6UXjt8tsSb0CAyCoNpAs+hindo9qudam+08rAxenO88rQ1fnvQ9sQtjjSxKpCxMjjREojlAkTlEtktGs2egPxOTq0e/B4zMGYoI7YTtFYoM6IT2Dgbh+USVEArl906cxaIwiCcRxaEwjTULCAvm+U+dCg7p+FWi9Hfo1HcFJu7XHFGiBK9XxulvBLNYx+lvq2qmqQKkrVymrNynrFuomeO7rWelo/Crp2+pnASxrVipwcCmrFGu2KOzq2OomOu6LxXvG1qrMRTvIFeqpWutoN+0pm6rlwG5qV2ukePJqWGskujFqmWpmOu6o2uwneG3qlSvq769qVmvj+TNqlqukeTKp2Gwk+HHqGGuk+TGqmapmeu4pWiunNy7rU+1Gpe9rU23FZW+qFO0jt/Sp1i1jePTp1uzjuPPqFWzjeTTpGWzmdTDommzm9i+oVLwtVoxpVq5jt3UpWOyltnGn2q1ivjSn2a7h+/chiBBhxcehiA/hhYahh9BhxYfp1C6j9rUpl+0ktzMo2C6ltDNp1W4jOLXomC6ltDNp0+9lNHSpFbAi97apFq8jtvVo1q+j9jVo1u+kdXTolrBkNXXv5s+w2crw542qlwQhRU3g+gChRI2h9oBpU3CjdjcplC/i+Dbn17DlMvYoGG+iuTaRAPsNkKiSQDtPECkw5ZH7U5i45rdxF3BCxTv9GCuEBTu912qhzQegwvwhzgggg74pUvFjdbdo1TGjNreolPIjNjgLwnmHUGWKwznGEiaMQzpIkidpE/GjNjeolfFjtbcolbHjdfe+uPK20yi+ePK2kqgJBLqBlilJBTtBl2q7c3Kpfqo6dDPnAOy6NHRmAO3o0nLkczenWDJgvb2nlrMitfms5A0lD/rtJEyl0PmqUTP7Ybhp0XP0o7eo0vOhufmok7Ohuzln1rJj9Hgn1nKjdPinVvPgvL6JR35CW/CIB35Am7BHyD+AnPK7bTVnd258bDSpd6u8LTTo9uy8rTPq9mq87LQrNqp8b3Mrdun77/Op9qu7sbLpeKs7MDRn9m379/OszOp7uHPszquldAsmMgtk9QtlNAwiCdAiB0fiCZDix4n58rTlO+/6cvQmPK4olLLid7ioFHVi9fl9abRwOGX9anRvtya9KXTuOia6cTSmOC+6dTQnAyz5tXUnwiuoVXMi9jkoFbMi9nkw5sjkD0BxJ8ghyEQ7rfTn9u37rjSodq16d3TryCk6N7VtR6e6eLWuiqf7OXVwjyjoUzTitfnxaUlhOoRxaUphO4S8KfWpO2q5djWpwyn59nUpxGn5dfWpAqp7+fUxkmqijU9jSglijU8jCcikv0vk+Y87rLWnOG57rLVnt+25s3Tl/W55NHWnvmw5NLYoPutn1PUitfnnlbUheL25eTZyh2R5Ora3x2J3ZPYtUe22o/ZpzG02ZTfr0zC35bbvVW97qjZmPa37arZlfC967nWmNvB67jYl9zC5cjXmOO9KxnzE2S1Jxz3C2u8nVnRhOf0qP5E89B1qAFDBchy14fbw5Tm04nisKjT1Inhq7TJ39PdweqU4dLbr/CguEL7SDWmoUjYjM/uoE7cg+35oUjXjM/toUzUi9TqoU3Vidjrn1PXhuHz1Y7dlBbB67PZleHD6bfbk97J58DZm9e/58TXldnI5Mbbm9q9pb79tqbOpMD7uKbL6K/ikefI4cncqOCq3cjgvdec6J7dtEm4557gtlC/6qfglge766bdlwm57KrbkfXC5bzgndO+5rzemtbChzArgxEOhy8qgxMN04njpbfN0o7jlRjAZL39XBWr56TlnR6266Ddpiyy5rfhmdnA6bTek9/HBWTgQ6fCBGPgJ6SxokXfmLntoEzfheP3nlbZggQN6anhk/++6KnjlAC+56nllAG9n0zkg+72ikUfqlzz4L3mwcmghyg7hhwU0Yfmv57R05Lmoy2105Hloiu31ZbmskO21Zbms0W2okXgm7bqoEbjjszrnk/ngQUDnk7mgf4CAXXZ0B6O/Iz5BYEA/Iz4BIEB/IzzAoEJ5rPjlt/D5bPloNm34rTpvtGe93birTSv2ZvpzVWx15jnu06346DmsEu/5KLnpji6/+bK6lKhAeTJ8EmavZUep1MkwZggoVEW5a/ooeevHwbiCziOHAnkBESVNBr5JmjBORj5L2TBjUcduGfvj0cZuGXlkUgawWzsAojYEaOroUHsmr7cn0zmgu/68HPnrEO8qjtHLj9kzYrqpuaqzY3rqhSl1J7tzCGR15zrzEWj4qHosj+z5qnnmQO2G+bMHEWZGenOF1KijPsUgwXsi/UYgg/6i/UWgg70hzwehBLuiDYZhw7chigthRkRoEPskM3hnkrsgfz7n0jqheXxhiQ1gxIOhic0hBYO8Hbrr1/p7nPtvGrw8nfpuWjw6v7h8zyR6v/h9D6Soz3wsLXAoj/spbHXIxXuA1+rGRbv+16rQd/ZOh6TFOrNDVWiEOnLClKfn9zssvWcnd3uqvajnuXtsQedm+jwqgqjrY/+qDm4ghodggTugx8YhA/niugjhPobiukgg/8WkNIfjsoOkdEfj8gPks4fksMRj0Utv2ck7BEy92FS6w819lxX6hIw/GJRO/niIjmU+Xvk9H4K+nrh3XbhmejypgqnnO3wsBegj9ITjMsAghkcgwHsgxoWhALktUwI+XvhtkwH+HjYMh7/IHDMLx//GXPPMBz6HGvCMhv5IGnAMRv6HmvCLRz5FW3CMhn2IWW7H+bNIEabIurRH0+hc7QAQiWantntr+6gm9/wpvqmn+PtsQSdi+ESheXvi+ETheXugxYYhPfngxMaheju5e7b5SKJ3/Hd8B6GoT3zp8W8n0bxg/ntMhj1IWS4MhXxIluujPQlhw8ji/MihQ8bjeUpi/YxjOYpi/gwiwMljc8XjQImjNUd4mzxsVPJ5GzusTiu3WjzsVLIwJouqFfjH/LZFk2dIu7WHFeo4wzpBE+dl9/1nfOyl+L0n/mulvP4nxuymfX2pR6tOBDuL02nOBDvME6o7Rb2AW/C6hj6DHPL9wbk80ybBuzQ82W0nkPzhfbhnkfzggnznmLMm0Qj2Gf2rlrchA4ZidbwhQ0Xi9PstEn9N2rUtkkAGm3EGe3RElyqHO3SFlurm8/2otW3mtnyoeivl9r2m+m3mNf2nOS3k+L5lfi8l+31oRKume7zpheqlvb6nRu1lPX8mRi6mPr5pCCugh8igxQF/Qjk+k2bLSIHGXniLyEFHHffIRjxA2OwIBjxAmOwjDo5mDssxqf1tvGZxKP3qwOhoMX5tazFleb3mwOzl+f0oQesle34mxG1k+f5mAi49w/r91yp9RXz+Gy9+RLv92SzDefKB06cC+XJBUWVTerkRiednjz4nuyxnzj4rfigoTz0rsO0nz/1k+PGrXCj0CuThBQ7gu0AhBVAg/IRwJr4tCqjD/3dADSMDPfaAj2RnsT8sKjU45PU2UScsVC8bcXm0mH3pUXJ1WT4qlrmvpr7sjSqwaT7mQC2v6T+jwPGwKb9kvnBn8EBq6nbn8IBq6ncl8z/mcHamMz9mcXSk9X+ktrNkuX7lAO+Ge/VD12rnUX5iR3enkX3hQ3iiTU5iB8aiTU3hxwZhBgxg/MPhBYwhOsPhRkzgvcM94xADYTm+Yw9BILzz1/6m0LYsJQAtVrOldP9ldTMmM/7mc7Jl9D7mc7Jkej9kQjCk/D7lxS7j+oDigrRk/3/mg62lfz9nhi0mgP6qxOjlgL+owuq8Azp+VKg35vjwF7IDgvm90+dDhDq+Fej653ZuTWm6Z3atkKxoNbts+WfuZr/rEjCvqH+mRy7vav+ldzHvaz9mdXDk9r9kuPJkdcCjd7Xj9sEieXckdz+j+fMj+EAjPXNkeX9kALEkiH+sxGdkCD/rhCgnEj+lD7nnEP9kCXQnUX7jCjfnkr6kT34nkr5jDL3hBU5gvEAhBo7ggQQzV79m078rY/+qEC+sJUGrWD6qbgDvZzXqrr+vaLLnMX9p67al8wBmb3emcj+nrfdk9MDkNLck9T/kdfRj+ICivfSkvb+lRfAFOjMEE2cE+TJEkCUmDb+ohOsljYApBqtzFz9lT/l2o3XqR+ptZgDsV3cvJ3/oTW+vKICihnYt5sJolYDp7gHuZvho74Br6jVo70DrqjWj/IDjBDPj+wDiwzQkv0ClAu/kP8GjgPHjRgCo/qqjiABqRGlwp4zqVz6y1oArmECy1oArF/9x1cDtGYByVkCtmYMrpQFq130rpMDqlrmixgEmPm3ixwEmwWzlTQBpRyslTYCox+vkjcGniK3mT//lx/Am0UBmUDZlj4Dmia/wlMFumr5xFQBq1LTu6wDk8ffvKkGitnokPMCjRHMj/UGixPUkPcEjhPMjg8Eot+xjiQDoxetkCgCqh6oiygHmiK8jCkHmyO7jS8Imia/mUQEnkPTlj8FmzLFuZ8HkDz6up4JkT0JjuIEiPTXjeYHh/zajfAKiA7aju8HiQ7XjPALhw7bjQQLkOLMj/8IjP/MkQoCpOasjwkEn+Wyix4FmAq4hCAxgw0RhCAwgw8Ss5gIq14EvaQFgwvrvKoLjsn7vKcMhOUH2O/d9BODlM8DlcTfjt4HiOjfjt4EienajOsKhwfbjOoKhwTbjekGiATWiRoIkv/AQhX9Ql/N/PXa9zqP/fTa9jyRII1NE8lxBe7U8WKxzED/HrOgAOvP6mCwAevQ62KyQRP5PlrARhD6RVjEQxH4QVi/SA76SVbFGg/o/lKfHBDp/lajHBHq/lejPOLZMiiSOObYMjGWOOfYMjGWDB7/7XTQBh4A6XXVMubVMT2cNCAEJnTeMiEIJXfpSBD8SljL7hDu/16r7w/s/Fqn51js8MqOzFz8kDDdSgLvQ0OrSgPwQ0SsaMgHch/RORDvMU+pOhHwMlCrOwrsL0WhRO/gMS+VQ/PiMjKWCBz87HHKDB7+7XPODRv272u95ZfXz1SuJOTNJT+YZrb9OySW/Q/r9l2q+A/r916rOxn9NWbKPxX6PF/EPhb7OmHH/QDf+j2RBB8E6HjeBSAG6HniORwAMmrOUuPlTSGgUuPlTSCgTuDhRhaYS+DfQxeXRwjxQUiuPPHeJjSTQe3fLS+TaLL8Ii+PGBr0+mm5O+rbJjGRTAn3Tku+Swz6TlLFUPTqSi6jT+/oSyihPxL2Ole4PhL0OVW1YY8aNo4SWo0dL4wYSeXgPyKXRuTeOyGU4ZzjvVvGRwr0RE22RgvzQkyzuZn/r07ES/fpPzWfQfvmLTqZPfvkKDmWcb4HNVGtMuLTNjCXM9/SOSqWX+f2bB/FXuP0axrAXur2ayLF6BHuA12pUvLrTyilU+rpUiioCgfj90eXBgTh+UOUV+PpWCGrVuTqWCOr5IcjFoME44YmFoME2YpH3MVr2YlG4rNhd6IkZcEseKQkaMsxS/boQTKfBhj17mq8BBj27mu+Ahj27my/TfvsRDunT/rtSzqrPwDnLTuZPQDnKzqX7RPwAmSy44czIIUA4ocvGoQCVursWCSsA/Ta+EGTNx0BLW3SVfz1Wz7BVQD7YELOs1S4d9bwsVG5bcTmbbwDMEKfasAFSjysdq8DXfyq0Y9I+/F+04xH8c90arwCOTmed8AMQ1rEtpb9vlO7J/fdEjONDerNBFqmRePcOiGULePQLzeYMOTTMjeZ9QHg80GU4mntti2j5GrstSujr0y7T6bUrku8OJvLJR34CW3AJRr0CGe2GCMG83vhGCIF9Xrf+BHt92GuNRXyKVux1CEEMm3VOQXnLDmXSPHkPC2ZR/HjOC6YQArvNkinQwrwO0qr6JPT7zSOFQfiAkSVEOzPBl+rE+zPCluoGx76/nDEHRz3/22+RRUCSmHb1AHj+zOM1gHj/DOMBuTI+0SVAuHH9D6S+Rj48nDG/Br77HLN9xb19m7B7xoAAHrc8xsB83naGwbiBj+SGQXhCDyQ/4wxBIEBdcAKN1y7lRz7uQiXkxz9tQaaccURP2vovEwC1VuyFArk+U6csEDlUqTirDzpC4/G55bU40eaOxX2NFy6OhX1Mlu3RsLaTPmaR8XaTPyaSOrhOymX/vzd+zeO+/rc+zSMuDr5TgWcuTj5SgKZAw7p9VmmAAzn9lSiEBr08mm6Fxnz+ma1+fLZ8j+S+PLZ8j+SYrP6RBGWY7P6RRSXascKZTnMbMgOYE7iEQzm+U+dTM/eTgGcStDdSwSaS9LeTASaVuXqVySruj77TROdxD//LvKLwjz+OPaOwT79O/iQCRj072i6Bhn37WzAAQfj/EqZAgDf+zyQAQrm+FGf7gHi80KU7AHi80GTbMEHQkqxIQPhDzWNJQfjEDmQIwTiEDaOJAnkDTyREwTgBjyQthDw6DGOvAzs4z2UvAzr4j2Vugvs4DqUB3LXMReNuhPw7DuRA4jk/Igo+Yrl+4cnccMNN2bM8wPi8kaX9Qbj8Uua6k77QpUU7E/8SKApLBHrGlGiLg/qHk2gNYxGMahONYtGL6ZMvBPw7UCUuhfz/C+KvQ3s5D+V6ozSCumDFB359XDFEx349G/EOQHmKDeV4pfZwVa635bZvlO6MwbmIzmUNQXmJjaUMQPkIDOQ6hLvBGGuQvjkLziYRvrnNDqbMPbeFzaPNPLdHDaRMvXeGTWP8A7r+lekvRPw7kKVSq/gWeepdLUCRyifCYrYFLScKhXvE1yqKRfxEGCv84sTFoP59osQEYL6+YsSDoL8+osNCoL6+YsSD4L8wCv7RR+axSv+TSmkwif6OzKbwCT4LyiRTfDmRiufDRLs9luo9/bb9jWN8/bb8jSNRwTvPkSoRgbwP0Wq9YwyDIICwh/3HTWQvhnzBTWNxBjy+0iY7JDSAxCC6wnn+kyb7Ann+k2bbsIJN1q6RPjlMziaQvXjMTOX5RTxDmKx6BXzCmi4xB/4HkCXwRDt60SXwg3r60KWwxHt7UaYyxDs9kmYyhDr9UiYyg/r9UiY2ZrmxVq99+fP1liu9OLLyEOkRv3pNT2eGe7TEF6sJh/9DHLKJCD/CXTNJSD/CnTOxyr/TzKqySoDWDm4yRnzAlajzhjyBVqmzBnzBVuoygjn9jqPAhXx8ma1AxLt82CuHSQI+XzkHCMG+nvfHw7nA0ybaLj/NC+Wb7T/NS2WORX1MV24zB73Glmq+O3W5U6g9+7X5Umc0A7q/kSU0Q3p/kOUywjn+TqPzAzp90GTygTl9TKM5BwAHXbbzyMAOWDDzyIANWPEzyD9K2S+zSH9LV+44/3h9jSNEBLr+VmlFRTt+luoFxDp/FShWt7sZRS1WtvqZA+z0h/8I2rE0Rz3EGe31Bz4Emu+Ehfx9mOxEhjy9WWzR9XbRgqXRszZRwWX8hX0+22/qTX068eRpDnzxMOi0BbvAlWi1RnzDWGvzwbl/DeO1Afm/zqP0P/i9y6KzgTl+jSMBerN9F6rCwjj9kiYT+7nSyihVfXvWC+xU/fvVDSw7Rn8B3bS6XDtvWHPQQTrMz+e1xXvEFWjRrbcT/WdSLfdUfSf6gLj9UGU0SYJUVfTcLcBOTKaaLj/NS+XAYjYD6uiGSEA+nXQHCD+/nPLEh//8XXR1h79HXHO0yD+Jm3LJwHhES2LWvT2Zy/Gaq36IROHM//jIy+P1BPtBE6c0RPtAE+c0RLs/kua1g7qAkeX1groAkCS2QzpBUWVAhr47G7D/hn47m/FzZnwviebzpXsty6j8ubRyFOx8ubRyFOy3hPvElim2hHtDk+eLPPcFz6ULfTdFzuSBOjM8limBefL91KfVfHuVyetScjcTQCbSMrbSwGaTsXgVfuiScncTACa9+nS2F2z+unQ31qtUvbtUDKr2Br0Ema33Bn1HGm+2hbxEV2r5xf4EW/E6Bb1DGy+D/DVAV2qEO/UA2CtHuTLITyVUAL1VEW+TgPzTkW3UAL1VES+tpT7wUywTgv+VVPTTQ3+UVbRMh8AIXHQOfLeHzeSQAbrM0GfPAjrMESg5gfm/kiX5gfl/UeX6w3q/VKf6AvpAFCdu5H2yTabu5X5wkCm1WH0rS2ruov0zv2LzSoJXkfRzS4PbD7p0SgNXFLga8kTakX2acsNdSnnRurfNiqVUQP2VkXAUwT7XEXLUv/0VkG9IxDpB1Gf3hz8H3LR3Rz8HnHPUuDkTRmenV3SkTQhAuzQ7WOzLevXJEmfMOfVLkKeUQf9WkvOUgb7W0fKIeXNIkKZIufPIkac4Rj2Gmq/3xj1HGe8a7L9IDOQAxv86nHLBR4A6XXUAB0A6XbYAR4E53jgJQ3nDkWWKwnlFj+U8Aro91Ce7wXk9EmZROrfMiyUQujdMSuTQOTaMCmS71D4RJUF/XnezFe03xDtDFOh4AvoBUmY3wvoBEeX+xwB6nfa+x0E6XngQ+XcNCeTCObJ/0iXCuLHBT2RwIny19KRA/DW8lWjAvTZ90KUDvTYAkqZC/HW+1ai4xv9G3PS5Br8GnPQKSIGEnnfKiEDEnfXpxz06AWD9LDOstqjnQD2sR+hngH2sh+g0F4Cy2U40F4ByGU1018B2l9Lyt3e+fOCr+3m0BOMsO3l0BSMy+Te9wCBoAT2thycogT1uh2audvh3vaG2l/wuxCX3F7uwAeSqQryzhyPqQryzR2Pmxn4yf+OyEv81uqKw0v+0ROL7YfXDInVqOjoyRCPpe3qxRaSb6r8QvaUvN/g4P2FvuPf3waFut3h3vuGbqb8RN+aaqb7M+qOaqr6Kv2I1EX9GaCx1EP/Kp291Uj8BqanpyX06AuEptjowO+TpNjqu+yXaKf6LvOKY6r5LwGK+YnZB5e5pdbqvOaYodjrtuybr7v4yKS9oQf2uxGXnQr4u/2VpiP05gyEpCj13gyGY5cAOKm2ZqD6M9WUZKL6Mt6QY6X5MeuNosfzuLmz2MHl6cyOqrz6v6XDsIr5tNWktMnn3cGXtMnn3cOW2fLe9BuE1fLe9RmEYpYANqm1qsH0xai5YeT5cRnLwLrw07eivbb2wbavpAz0yAuPpA30yQqOvfzk4CaLugDn3CuOXJT+LK+oYJ75J9SPp777uafI8IrUFK+g9YjaC4rR+IzUEMGT9IjZDIvPwf7k5SeKvgHm4SyNwQPm5C+OYq75OgmPnR33zgiMmR35xQqQjRQCpO+ruI/2yDOatLX9y5zGrrn7xqHDWpv4Jc6RWZn5I8mTWaD3K9mPmxT4yPSOmxH4xfSQrMTvx7Ktqcfuwbistxv0BSCFtBzzBBmErIr9n9627uLQtD2vX6r3PfSSX6v3PvSSYar3N/iOtvDj1xaKq//tyCmWWqj0ROOZXKn1QumWXKX3L+iNqf/uximXpwDvwyeYpT3qvpvZrN/l0P+KvPjj3yKKuvPj3ByKv/Hh4RmHv+3g4RSGwejf4g6F2h79HHTTmy77uA+YmDD9sBagmzL7tAubV5H/KKWxWJL+J6yq0Fv2rRukw671stikwLb0w7qpvcPp6rabwcPp7LmYq/bqySSTqvnryCaUt9ni3PGHtdji2/GHsNfk1vCJs9vj2PeIxb7r5r2Xvb/s5LKgw8Dq6buXxcXn8sGTyNve+O6DUpT6KLahWZf6IcOVVZj5J8SXV5v4J8yTuujh3A6HvOjg3Q2HsWqh9iCFlzL+qxelmzn7oQmtoDX4u/yW8osmGoQI74ooIIUKxq7zt92eybHwy9mUxP7j6SeJxP7j6iiJwsvk98aPqOboyAyPUY7/Ip+1VJH9I6uoUZP7KLGkU5v3LsmXUZ31PcSiwUD+MwqM1tne5+iG1tff6eWGUtnjTgWcUdbjUAKevMXo6bqZu8Hr5bKfqPfrxyWVpvjsxieW2Ez37q2hze3e9A+Dyure9gmCwE8Ctki2zdDh+9WJyMzj+s+Lt7P8x6LBsWCi+NGKTJL5MK+rSpD5M6qySpP3OrGvSpT2PbOvoczyscus0sPm6s6NQt3ZPRqUQ9vaPxWUP9nXPRaTovLtvR6Yn+/utRudSdjdRg2XRdnaQBGUTdbfSwiaTNffSQqZ6mrovBiY6GrquCGdpc7tus6jotDutdKlt8bo4LuaucLq4baewbrv1bmgwLzu3Lefxube8gOCwOXf4wiFTdvgRw6YZpYCP6XBzubd9gOBpsruusSox7ju18aXSb3dUvSf3pNKyydt3ZNJziJwFgPgCDiOFf/eBDOMzbTu2tWP07Ps59mKp8fvvrutRYv9LJbJRov/I5TI/FbuSpkD1q3t7eiF1KHv2RSJkxf8uPmXlRr7vQGUlRb7uvaWzdTg/NqHQ6PdT8yrRbjaS/WaRL3ZS/Wa1Ojd8geCs4n3wb2ovRz1EyyL1PDe9RSD1e/e9RKD0evd9QqCukX9KDmWQanYR+KbQ6raUuejQLzWRPeVQL/WQvmUQcLWQ/yUP9DWPwmSQM7WQAiTvkj+7iuKukb9IT6WPejbKS+RP+ncKy+SpBj13f6G8ovyBoED+ozyAoEKz6Hxyg+OzqHxyA2P0azv3OmJ1Kju3/qFot3qufiXoN/stPubx8bm88SRx8zj+82MWvb5aDLLoRn11gCInhz20AaLPJ/bP8ihO53bQcejPqLaPMqeQcXXQwCUQMPWQf2TQcrXQgWU0Kfw0fqK0KXw0ACKnCT4xg2QnCb4xQ6QnSP4yQ2OQKzXQ+6WQLPXQ/aUQLDYRveXqyr09gWBqCT07QuDrin0AAiB09Lg79yIrgnw0SeRPabXONeWPK3VN++PPbXVPPeRPLzTO/mQubn01KmuuLf30Ka1+Yz7BoH++Iz6BoH//Iz+BoH+O8bTOwOQPMrTPAaQPc7UPQmR0dbf+OCFoy321AaJnir4xwqPNpvaOsmdOJncQMeiNJ7XL8yWOZ/ZOMqcOqPYNc6YO6PYNs6ZObjTNvWNNrbSMfGMPdrWOhmSP9bWPRGSP9TWPg6Sy8Dp6caRyb7q5sSTOq/UNPKNNLHSLO+KNbbRLu+LNL3QMPaLM77PL/eKO8fTOwSQNdDQNgqON9DSOAuPN9jTORKQOdjUORWRNtnSOROQ1MPl586O08fk5NGOz1P3uvWX1FL0yt2Sz83i9tSJ0M7i9dWJpyz15wiEM8HPMPuLN8DRNvuNNMnQNASMNs/RNwqO1svi4dWN0cnk7NKLM+3aITyVMOvYJUKarPnqyiWTM9vRORqSNZLdOMWfM6TUJdqNze/e8xODzvHe9BeEz5vvviib0pfqtDKnyJjyviGYy7zr48WTybjt3MiUz7bs4NGOwpX1wSuaw5TzwSmalgf+qvijlQcApvenmwj6tAKbNanTJ+GLLqrRIuGJM67SJ+uJKtnMLwyLL93PNSCR6YlP3ZY8w93f8PWCwdnf7O2ELIjiG5e+MIrgKKeuNKHVKtORM7XRLO6KLrbPKO6JNLfRLvCLNcbQNAKMMMPOL/yKLtfOMguMMdjQNgyOL9bOMwqM2FbxxuyR0lb1uf+X1ljyvvmU+t/H3DmU9dvHxCyZMI/dJL6aMZDcJsCZMZjZKMuUMMDOLfiJLsPNLfmJqo4DkTDZMPzhGi+N/lznIaCz/FroDKOq1/vg+SmIMvvhHDKOMfzhHDCOvQjp4jiSvQfp4TeSvAnq4TqTmRT5xPGRLZvWH8yQL57VJdCQLKXSH9yKMKbTItyLLq3RI+eILLrOJ/GILN7OMh+Pz77p6MyP1cHm6c2O1L3o6s2O9PDZ6TqS8vXb7zWOLP3gFC+LKfrfEi2LLI7cHsCXLY/cHsCWLsDNKvWJK8bMKvWIKcfLKfiI0+Pd7/uCxVH+sCWlmRn5xf+QKozdGrGgzeje9wWBzOje9wWB2oY2CIEF24Y5B4EFofbvuSWdJZLZE8aQJbTMIeuHKbPOI+qIK7bOJe2IKdzMLRSLrADtySqVqwXvySaUqwPuySeUwDD8ShabvSv5PhqUwC78SBuby0/6xfSQykv73tuLtbn206W0trr11KayIYzbD7OcIorcEKujKJfXFseRKp3UGtCNJsvKKv+IJsrKKf2II/veDSyJpkLax5Lipz/i2ozdJ5zUGsiRK6nRH+CJKKLSHdiLI63NHuCJIqzOHt6JJLDNIOWIKcbLKPaIJsfKKPiIIc7IKQKIJNbKKwqJINbJKA6IKNLLLgiKI9TJKwiJH9HIKgeIJtDKLQeKJt/MJiCLJt3LKBqKyp7yvhiWIZjVE8eQJqrPH9+JI6nPHt6KJLfLIe2HIL7KIO+GJcHLJPGHJMLKJPCHJKPRHNeLI6LRG9SMIMXJIfSGIODLJSuOId7KJSCLIJ/RF82O1LLs6dyI07br5tOMIP7fDC+LJP3fDiyKza/v1eCNzLLv19iOkhH/sOShkhH+suWfJJHZEsaRIP3fDC+LIPndDjWNjzEHniW5kzICpB2u+QDf9z2RuSL1GxyHuCP1GxiGsiT0DQ6CIZPYD8WQH5HZD8CTIbLMH+aIHq7MG+CIHrjKHeyGG7nJG+uGH8jIHfSFHsbIHvOFHs7IJQGGHNTHKA6IH9nJJxOJGuHJHTKPGuDJHi6NLQLiGjCNHpzSFMmPHJfVEsiQG6PPFdSLHaLPFtGMHqXOGNWLx5/1uBGYxqr0teedHYvbDK2gGIneAo7JGY/ZD7iYG4zaDa6gGqzMFt6IGbHKF+OHGcrHIPmFHdDHJwSHGNfGJBCHGNrGJBeItcHt2q+mtsHt3LCktcLs27GjztXg/dyG19Tf5OOI8NXIshif79XJrxihshrz/BaDsRrz/hSDocnztb6y4Lvnxc2b4brmvM6hG5vSE8eQFJjTDsGSFJ7QD8uOGp3REsmPF8PHHfCFF/ncCz2RFfrcCjqQGPrdDDuQGv3eDDeOyNLg+tiIyNTg+dyGFabNEdeJFavLEtyIHL7JHu6GFr3HGu2F0JPqsCqmypLuuSOczpTstSykEKjLDdiIFrHKFOKGGbDKFuGHFbzHGeyFE7vHGOqFEM/EF/uDFdHFH/yFEtnFGheGFOHHFjSOEt7GFSqKEeDGEjKN8ejUyk6rGwDfCzOME/3dBTaNEv7dAjOMz+Dd9feCnQ34wPeTnA35wPWTE4raDqOqD4vZFK6hFI/YEbWbFrPJFeaGDbHIC9yHEq/KEN+GFcPGHPCFEMXFGfKEEsrFGfaEFcfGG/OFDsnEF/aEV6X0QtebV6jzS9qgysbm8ciPzsTm7c2NwUT/DgOC5ohL74cj5IhL64knD5XVDsiPDpbTDMePEqHODc+MCrbHCN6GDLjGEOSFDsTFGPKEtbX8zZ3Dm8z3n8++EpLXEcKTEpHXEr+UDJDWEbuXENXEFwqEtuvi2RKJtu7j2BWJphX03gWGqBf05gaEqQ/z2ROJpg30zA+NYY8POY/zY5EMO5PmCYzXFL2WC43XFLeaDZjSCcWQD53QB8ePDaDOBc2MCaPN+M+LDqfLCNaIDqbMCNSJDarKBdiHCanL+9WJDbDJC9yHDb7FF+yFCcHEFe2ED9zFESWI28Hl2ceWuL7v3Kyotr7w2quqphD00giKaKz6JQqHvM3j7NKLCczDE/mDDczEFvmDCtHDEgCCviT4LSSPuPLj2RmKM/TeGjOPMvffGDKOC7jGD+OFCdvECSWHwgDk5iqL2uLc4f2F2eHc4viFtePi2AaIA/jb+T6RB/3d/DiOBfvd+zqP1Nre7uiF2wroBEOU2gXl/zyQ3AjmAUCSB67J/diIwoxKDt15C4jfDIPtCojdD4XkApnS+tWJBJzQ99KKCZ/P+sqNB8jDDvWCBsrDDfaCFvHXCVilG/PZD0ycGfTZDkubuCb2JRaIs4f50JvEsob70pPRBGzZ4sqRBG7Z5diKA4vXEb+UBpHVDtSKBpTUCNKK/6PO4NWNAZ/Q8NaJAqHO7tSKCKvK/NaICKrK+9WIBrvFCeKFBsLDEe6EBMbDCvGC3aDszjub2pzqz1OtuSv3MBOMtTL2NvqNofrxuSeenPfzryOlt9Lj4uGIt9Pi4eWIttXi3emIUp71PsehAnHY0vOKwJH0ySeUvpX2wzKcANPC+QiCBdjDCR2FBtzEAyuJr8br07eirMbtx7ioI/reDS6KAZLUBtOJAZbT/9eIAcLD/eiDBMDDCuiEAdLC+gSBuszk58+OudDj59yJb6X+SdigrM3ox9KY/GPi4cSUAWbe6bqY/2Tg6byXBHnaK2rJ86HVuviXA8rCBvaCqNDqv9ebqM/qv9abv6j9kPPFv6f/jfjLwa34ptyt/3Pavf6UrmijqvWj+5fT9uuD+5bT+emD/KfO2NSQ+6XP19WQ/6vM3tOO+qvN09SS/qnN3NOPArDI69WK/rXI3tSO/bTI3NSO/bjH29WOArnF8tqIygHj8yyKs+Dj2AKIAGzbzdWU/mvdzNiT/3Dbv+2U/pzS6dqJ+6LQ19qO/a/K19SQ/a3L2dSQ/sbD9u2D/MPE5+aG/czC6/uD/szC8vuC/dbD7ReFTZv0RryvT5/yUcC2w+3f5xWF/IwIBYH727bq6tGM17Hs692IswDp0iySswDp0yyS9p/Tz+yN/JnS8+aE/LXI1tSR/LHK1NSR/LzF4dqL/77E7t2H+tHD3QKGyvfg7ySHw/ri5ySJw/jh5yKIx+re9QeCsvTl0RmN+3TdsxSd+XXfsB6i2IrXpfqn+cPE3eWJ+8/D4v6F+cvD2vmH29zc1vCJ3dXdzOqO3N/b1veIw/ji5iGIvPDi3hiIv/fi4iCJso4yjzDhA4ro/oUhAIzvAYISBIzvAYITtowpjhbM9ZLTBPiB+JLTAO6Cw5pC2mFIypxC4U1gsQft0i+T7IdKB4EE6odHEIL6yOje9QWCtYoqj+TNuY0hg/wY+1vo/aqj92Lk3dGP+GDk5sOT92Tj2dWP+2Xh19CS+mfh0NmR92/guAKX+HThsByhsOjk0w6Krunl0BCM9ZjU6AyE8pjU5BaG9ZvU3QGG+aPRzt6Q+aTQ0NyQ9LXNs9ik+bjIytSW9cLGw9+V9MLHvN+a98bEzeyN9sTFyeWR98fEze6N9MjGwu2T/NrE5yaK+djE2B+MtY33wR6Wsov4uw+WuIkim7ID813n7MGU8l3n7MKT9nXiryam8Y7TD9iI7orTFbWc8JDTC++D9bzJu9id873Ktdmh+bnHztSU99PE0QqKaZMTQZP8AIz1A4EFBYz0A4IL8l7m6MWSsTzvT8KzrjvtIp248qDVvASV85zV0hSLoersuhCXoensuQ+YtTn2SveZtjv3UP+e26Ht1imQ6XDsulnH8svHufWX8sXIs+Sf8/7f8T2S9f3e9DqQxEL/E/eDwkf+6Q6E82jjx/KP82bjzOyO9Gnjw/eR75bU8h6F89HFvwSTN4g7G4YZOIg4GIUSM4c0/oEHMofrIIbyGIlKAIQdVpozLbpfVpozL7tfGoog5YYVGYof5oUSEopMCY86D4tOEZpKZpMiOZQjZ5MfOpMdSooDHo/OSYoDHo7QK4c77IXoN4cqBIEGPIcmC4IHOIczDoIMO4gxGoUPAow8AILwBYw9/oPrM4hDIJAzbL8qPklUa78qP0hTQYn+JI7WQIz5NZXUP4v6M5PWKYpKF6tbLotJIrBcQogDGIje64chIIUJ6ochIIUJ84lT8ZE8rEbFMI7iqUTL74bipUbTq6bkpUTWt5zjZJUnNJw6ZpYpNaBAQoccCoIGRYgeEIMLQIcmFIMOCYw0AoH/CYwvAoEBqELX44jhktAkkcYXk80gk8IUDYwvAYECEIwvAIECEowo/oEHEows/4EEE4wo/oEHBYhMA4EDH4ge5YUTIocd6oQO/YsSCIH++osUDYL+/YsRCIH9+IsXEYL+Hoom5YYZIIom5YcbF4wq9oIMJYbm8oIFJobm8YIIWJgxK7NbWpYvKq5XXZUuJ6tWIYfn7YQUQocOBYH8QocJCoL1GIw4+ILxFYw5+4PsIYkj5IcZIogi5oYWFYwn9oIMF4wn8YMQS4gHF4fhRIcMCoL4RocMDYL2SYgeFYQPSIgaEIIJR4gbD4IKwzP/VwqkwzIAWA6lxDEAVxWmaJMOQZXqOYg6I4kZmsUln7QfnMEgo60ZiAonksQUiAklk8EThg4sjc4Rhw0pjssUK4c+8YTsWpwzKL5lX5syJLpkXZoyJrhiLIg554bmIYwv6YQQDowe+IEHEIsb84IHUYkJIorhTYgQFoP6SocSDoIARIcVBoEDRYcVB4EDM4cu+oEGPYk0J4kVQIkxL40cG4gY6YMHFYoY7YMGI4hIA4UgIolKCZA8KodCAIEIntLwrdaqGogW6IMEGIkV6IMCCowJ+YH4BYwJAIH6CowG+4H4FYoQ5oT7FIoN6YP5BYw7/4LwXJMrK6NKXpMqLaBHXpQrLKJJEo1QFbxpFItPDKJUaJcpN6A/Z5YpNp8+iQs3mLgLiAs+mrYJhw42ksEHwrIyt65AN4roR6DU4YcgCoH75oYZFIP5Gowy+IEFQoglFYQQR4glHYcYH4lKCI85H4tMEbBhG4z77IP2HIz86IT0QYgrIIgY8IsrF4MIiQswlL4NjAgznbIRiQovlb0PHIzy7IMNQYcLB4H4OIlBKpArB23ebRs8jgMxmbwdjAQsk8Ubj/8sjtcmHow57YXoG4w39ILyIIoo5oYaGowq8YMPD4vpAYUgGIzz9IIKGIzz9IIKEoz4+oH/Eoz1/IEFkQAyl8ovjwQ1oq8ciwg7o6sRjQdAs54YColOGI4zGIzu84UbGYjl84MQDYwB/YH4D4z/+4H4VJAsLKBGVI8pK5o+XZEnL5k594tXALVnjwZAw5UgjQdBtpwc+IwrCoIF+YwmCoEF4ZdI0Tho3pVJ0DBsDIwnAIEFDowo/4EGlQ5Qy8lmGozv8IQWHIzv7IUWBYwdAYEEBowcAIEEY5IjNJQqXo8fM48caJIaPJIRVY0mKZQ1VI0lKJIxC4jiBIINCojjBIIQHYcT7IP+8os9F4Ty3Ev4Ap2x3U31/aKq5Gr9JkBnWIsQLor184s4EIL+7Ys8IYb2jglHvKY6jwZBw5clF4ndBI3JGIjfAIfaHYoj44cZHIok5YYY+IsfDoIFkwE2ob40lf81ocxBlQA2o8E7kgRAxZcojwU5rqMbmAE+vaE0lQRE15Q1lAZH0KFFpQ1TELpppApREaZYBYwwA4EBAowuA4EDU5EuMaZLUpMwNq1Ql/85rLpAmP86r7Y/9IspD4IH84soE4MIB4sQ+oH/BIsN/oH8BIwM/oH6DIwL94L4Y5AWOY4GZJASOo/664krJ4gM64oyIYUEmcIcn68PnL8Vpqf5yicvYjU9yiYvYjQ9lQpNz7BWlgdK1aJKlQ1QzcNjlAtOyrtcsULjaLrsIIjp5oonJYjq6oUWobwJqqbmnr4Zp6YHlMsglb8Vlssnmrwil8spm70mQow3Rp0nQ4syO5YlP4o2NpEePoo7PZYhpbkIsqDjmc4yo8M8mQVH35hBoARI7KdZnQZL5aJScZskVasqGooF7oTrFYsG8YPxP4w/Sac2OI1FOa5OO41DP69LnPo8rt5bprgLtpvsqLYQu5b2pbcQtJv5nMIlpK4gnsAkqKshnscwqbU2nMYspbMtn8UwqrI0Boz0A4IMAoz3BIEECIz0AoEKCIz6AYH/BYz8AoH9n/0/xsJenf0/vcBXoAFE7KVWmgFAxqA7prcStpn6pbgSs5v6oLwcqqQOoLwfqqUVI4r24oUGKIn16YMDJIr144QHX44XNY0KXI0aMYwRXo4ZM40OAIwLA4H8BYwDAYH6/tVd1wR4KYgA64P7KogE74L8KYgI8oL7rQlKRLFILIlJG6ZVqrcEvprbq7cCwJvWq7QQwJP2qbYKvZfoqLUQvZX1oL0gqqYYnr8gpqkYncQqp7AqnMUqpbIqoM05r8ZPocw7s8VSowBD6rJipfpC1eFzK4o02of3LIkx6IQPMYcy9IIGLIku6YQPLohGGZQ+nQxS5rFgGYtODapdrbQIwpXlHIgN54TzurL8tK7DvLP5t7W4wlICrk/HoQdO+6JVnghP86BSpgVKHZ9NpAdODZ9R3kn8IIvZWY4FL5TRosU0sbM/nsgyq7Y6n8o2rbxECoz1AYEJBoxSIrlkPIcCFITtOocAFoTuUokLJInnVYsJKYzhqocIrp8DndA5qtBQp7YbtZoJpLkesJ8Qo7kbr54InMASpqjym8ERpKruncAOpanw7IlT36NQ6olQ4pQ7qwNEH8FqpQNHCqNWcJsmUq0yrIcAtKPWSokjHocaSYkmIYkfsbIIxZPmq7MSwZL7rbIQwpH3qrYhw5Qcp7klupwjo7wmsaMlob8pr6cqp70uv6E0pr0uvKEzCowi/4EFCowh/4EFRIkqIokdqYsMiPcoW4wVMosCCtvECyGGs7EIxZLmpMU3trRGo8c3s7lIncEJpKzrn74Np6fxr0LeT6DlsEPbU6PoE4wj9oIKDowh+4EHq4cIvJUHs7IEx5Xbp7sqvZ4vJofj/oTlIon/44XzMYc7A4EKMYc8BoIMHYwy8oIDHIwx9IIHsIX/24rl9owuDIIE9YwuDIIFJ4bo8IMS/IwABoH8+owEBoH7rwdFPKtJxInxzteTsYb80ZLVs4b714/Xlskfl7sUuLABs6XVt7ACuZ/XtLALw5Lvr7MgypAbsbEcyI8RrrIbxpAPrbMYw5EHqrkqxZktp8I3vKxDpsk9vsBYsbb+x53IZpEWPJAGEIwI84L2EowD94L0r4UG4oX/rIgPsbE8rIwRlvtGr7ETxJABsrAayI8Or7IVxJADpcEzuKk6pMEytqo5T4gSGIP+TYsnKZEtuYb33aSwr4YP1I4jtK8Qw5H/LIboCoLxKobo/oH/HohG9oL6JodFAIMVsoUL6IQMsIUI5IQDsoYO5oUUuawVwZIMsrMlzZEkr7Miy5EfrbYnypQpsrQpzpQrq7otx5oxrsM90bFXq8M7xLBOt4UD9YL6rL00yqA/qrwwxp03rcY/0rxgu6sQoqsJvakSorEfrrgtypgxtLUtz5UwwctH8cxzwspH8cxzyMhG9c50vof036mpuK8iyJIguq8jxpQitbAdy44Wrbsxypw4sb0406FHI4r84YX5IIv55oT/u4QB+IL4uoX/9YLxs4YR5Ycct4UK9IIMuYUO8YMTuLIq05Mwsrkyzpo5tbgy0Zk5r8U/1bhftMVB3rtlrMhA0MNlVYocJ4kUUYkbH4YRTogaF4QNUIohI4ogVYsfKIsbzInss86owoX374jawIX694PtwIT++oL2v4X794PuR4suNpUqRosvN5Yqt7Qs0pQxtLw41aFJsMI91q5XDYzxAYIQDYzvAYMXm9D1o9a0yobuyKa5zYbuy57DyIX184bfxIT6+oLwwoQB/YH8vYQG/IEDuoQI+oEHt4YT6oUXuoUT8IMSt4YU6oUWtogZwKM7tYYU5IcczbpAz9Fr+Yw2BoH/GYsD74TtU4//I6G0uYgcvpkiuogdvZUNnCpV8DJzmCpT2jRuhRJDiOIdhzwrhx0buLUv05Y1m/DyqB2pxoT+AIH6woQGAIEDsoo1i84Dv7Iux545t7Yx0pc2tsNA4bdjtcI/3rNftIgvq6XotIg0s5sCurk42KBIz4bt0ZXPzobw3o3VyYT7AYH5xYQHAoEGuIglp6b2uIcszY7rtYg8rqMds4o9lM0q8lTyV6QC81T0YrcjvLY015k+vLs73KlVG4nn7Yci+4wlCIEF/YwlB4EF+IsbDoIB+YsZDoIA24bX2JXJ0IXx+ILu04buAILvyYQCBIEBwLQ0w6dDucE/4LRh3YbX9Ybe24bi/oEI1obe0YzuzYX3AIH1z4X9C4H/zIUFCIEFwYUg8IIEuoghrKEGvIcdyY4JaJgqOKVFAowcA4EDAIwiBIEE/IwvBYED3YbgC4IGyIUNBYEKxoYV+4EIwYUQ/IILxoYS/oEIw4US+4EKwIUS+IIMuYgmt5j9uYgnv5P7wYYm6oP8uYYu4YX1vYY184IDvoY09YIDuYY55oQKwbg6zq9VwsRE7MJtwcNC6b5qwsND68BsNoctAIEGNYcw/4EHb5kjTqIj1YX4HIT8t4g/x5Qkb5kkTaQpwsBB6Lpnwb4/47RiwcBA5rhlWIsOLovuVYoQKIj034fV85S+34bZA4Lv5YjV/qCt54jUBKOp5ojUAKCt4IbgDYIH44beDIID14fsA4H21obuD4L11oX3HYT70oXzDoL00IUBCoECuIc+24kYUokYHoUMiAtBnbMS2Ifr/IH324fpD4IH1obzHIT5yoULCIILyYQMCIIMy4UKCIIJwIUs84L8w4Un94H9voY8+IIPvoY7+YILS5AxPaQ/TIwrL5c2tYtCluE/uIxGpO1Wx7xA1sRnwr5A47dkpDP20OyMqzP09daJ4obhD4MP54jjE4kn2Yb/IIbz2YYBHYXzu7AoypUryb5B3MltyrtA0cppGYrp7Ywx64jVEpW/4IfnE4QR4onqFYQO3YfrFoMK3YfrFoMK3ofpFIMO3oj1HYQD24f3H4UA2Ib4IIX/3Ij4I4b+3Yj4JIb+w4Uq+IH/xYUo+YH/wYY5/IEKwIY1+oEGuohFxp45XqQ2JtdyWaQ4NdVrEIw5AILw34bkEYQU1oULA4ED1YULA4EDz4UHCIED2YUGEoP314UGDoL7wodBAocnxIhFEJI+wodBA4covYhG2pY79YsdFoMDKIs22YnsNIfsKInwM4ftHIXzM4fsI4fxEYz9+oH6EYz7+oH7NIf9BYL2OIf9E4TvM4f8A4H4N4f8D4PxOof/GIXsN4cADYLzKoj/64P8LIf87oL/Koj/64P8xYY4AIELxIUz/IEGAIwBA4H8BIz/AoH8zMZG89F1EInmAYMXKogp6oQTJoos4ocYOYf6IIbuOIf7EoPw7IfcB4IN7YffB4Yi7YjgCIcl4Ir7LIn444v3I4YB2oUPAoIP1oUNA4EFwolIAKFUsc1F1sprpUnHoLbZC4zuAoMYC4vrAYUeUI0qLJg6UIwoKpQ06YvpFYQU4IYJIIfs2YULBYECyIdACYcm+4pVDZ5P+YhQBYEJMY9KIc5wUZIwNqxOTZI0Qq5H74bcBoEE6YnjEokp6Yv8C4H924cUAIIM1YcTAoEH/ohOAIH7CYw6/4LvCIw3AYH2Dow6/4Ps7ovtDIIM64vsEYMM7YvuDoIJ0IUuBIEBzIUyAIEI04UtBYH/yIY2AIELx4U1AIEKyIY2AIEKzIY7AoIQH4kF6oXrIokG7ITxHokH7IXp7ov5DIIB54v2FYMFz4hE/5VFz4dC/5A8JogL84L3IYgM9ILyA4sQAIH+A4wVAIEBCIsT+oEB8YniA4Yj8ofeB4EH9IrlAIcl8oz3B4EB7ovyDIIF8Yv5CYEA34cVAoELLobqDoL1L4jkJpXGM4joL5DcFozu+IQZFYzw+YMU/Ybe+oIO+onk+oco+YffAIIS9IvqAYMY4oYMH4bx2IYzCIEF1YY2BYEJ0YdC/ZE+DYwb+YEEC4wb+4EEDYsX9oEDKIgk7YMOK4gn7YMQJ4gi7oMNuK8fyJEZvK0gv5cdvKwcvZYWvasau5gUvaoVq6giu6sXu5cSwakbp6sgwqgbmr0iw6cdlMMcxKYhiNsQxKUgh9wQv6whuZwew6olmroe",
    jn = {
        cols: 20,
        rows: 26,
        d: "////LS3//////////////////////y1ka3Etd/////////9Y//////////8y//9kiLdkcY53Xv///////////////8img8jZjojk+vr6ty3///////93iI7e9ZR3+sKaiIj/////////fYiOZP//joOO2f///////////46OoFL///9Ma/+Imv////////+UppRF//////9M//+9////////RdOx/////////////4j////////1+pT///////////9ed///////LfrZ/////////////z93//////93+nH//////////////3f//////73q////////////////Mv//////ztn////////////////////////CyP///////////////////////6ar////////////////////////iJr///////////////////////93ji3//////////////////////3eOLf//////////////////////g45F//////////////////////+Dg2T///////////9Y/////////3d3P///////////////////////cXFM//////////////////////93d4j//////////17///////////////////////9May3//////////////////////y1S/////////w==",
    },
    fn = {
        cols: 30,
        rows: 40,
        d: "////////////////////////////////////d4f///////////////////////////////////+ArbQm/////////////////////////////////yabqLIm////////////////////b/9DRf9j/////4CQnqgm////////////////////m/9WY/+l////JllgbHom/////2yyuI8m////////miZceP/P////JiYmJiYm//9J+Pr6+vr6vv////8+ljFYh//Y//////8mJiYm/zX6+vr6+vr6+uP///93j1RPlv/bJv///////////+76+vr6+vr6+vjK//9mcWtMm//CJv//////////R/n6+vr6+vr6+vfzO/91NSYmJv9pLv//JiYmJib/ivH41JtuXHi229/fm//Sw8Ot0prfcv8mfZmlrbAmbtLLh527yMOyv7/Q0P+Hg4mUlo1+Kv90r7/GysgmR9LK0+Dr6uPSv8PPwP/Gv7y8u7u6Y/+bw9DU1tYm/8Czu8TIy8bAuMLQev973OXm5ePQJv+yz9jc3d3//yY1JiYmLDEmMamT////Js7o5or///+72N/f4eH/////Jluzw8ClJib//////ybdl/////+s3OHh4eH///////9YyMcm//////////9rJv////972+Dh5ND/////////xq////////////9jJv////8q2eDj5av/////////Ny/////////////fKv//////2+Hk5on/////////emz////////////qPP//////kcrMz1P/////////jaf//////////ybpUf//////Jra2tij/////////hsj//////////y7pZv///////+/28ib/////////g+H//////////1Pqgf///////+727///////////g+b//////////33rpP////////P38f//////////iutH/////////6XmyP////////P37///////////meqK/////////8/k4////////+737///////////sOTA/////////+nj5v///////+308f//////////w9y8/////////+Hc5Cb//////+7z8ib/////////2MqHJv//////U9vQ32T/////Ju/y8Sr/////////5GEmTP//////nubj6aT/////Su/y8Vv/////////7YQ+gf//////3O3r7uD/////ifLy8Y//////////9OrQ1v//////8e7u8fL/////v/Ly8r////////8m9/Tx7j7///8s8/Ly8/Im////7fLx8ur///////9F9vb08p3///9y8vPz8/I7////8vHx8vT///////909Pb08+P///+h8vT29vZU//8s8e7v8fQx//////+Z9Pb29O////+p8/b39/ZP//917+3v7/R1//////+s8fP08+8v//8o6fLz8dz///+o6+rr7fKl//////+Z4+Pf3eAm/////yYm//////+y3N3h5e+0////////oMjKsk////////////////85JiYxPEpb////////////////////////////////eqyimmT/",
    },
    ye = { ribbon: jn, cutlery: fn },
    Js = "ui-monospace,Menlo,monospace",
    He = " .:-=+*#",
    qe = (e) => Uint8Array.from(atob(String(e).trim()), (t) => t.charCodeAt(0));
let us = null,
    Fe = 0;
const $s = (() => {
    const e = [-0.45, 0.55, 0.7],
        t = Math.hypot(...e);
    return e.map((n) => n / t);
})();
function kn() {
    if (us) return;
    const e = qe(pn);
    ((Fe = e.length / 6), (us = new Float32Array(e.length)));
    for (let t = 0; t < e.length; t++) {
        const n = e[t];
        us[t] = (n > 127 ? n - 256 : n) / 127;
    }
}
function bn(e, t, n, c, i, a, d, u) {
    const o = new Float32Array(t * n).fill(-9),
        f = new Float32Array(t * n).fill(-1),
        l = Math.cos(e),
        r = Math.sin(e),
        p = Math.cos(0.18),
        m = Math.sin(0.18);
    for (let w = 0; w < Fe; w++) {
        const x = w * 6,
            j = us[x],
            I = us[x + 1],
            M = us[x + 2],
            g = j * l + M * r;
        let y = -j * r + M * l;
        const b = I * p - y * m;
        y = I * m + y * p;
        const A = us[x + 3],
            T = us[x + 4],
            L = us[x + 5],
            B = A * l + L * r;
        let k = -A * r + L * l;
        const S = T * p - k * m;
        k = T * m + k * p;
        const C = Math.floor((a + g * u) / c),
            H = Math.floor((d - b * u) / i);
        if (C < 0 || H < 0 || C >= t || H >= n) continue;
        const Y = H * t + C;
        y > o[Y] &&
            ((o[Y] = y),
            (f[Y] = Math.max(0, B * $s[0] + S * $s[1] + k * $s[2])));
    }
    return f;
}
function Je(e, t) {
    t && (e.style.height = `${t}px`);
    const n = window.devicePixelRatio || 1,
        c = e.clientWidth,
        i = e.clientHeight;
    ((e.width = Math.round(c * n)), (e.height = Math.round(i * n)));
    const a = e.getContext("2d");
    return (a.setTransform(n, 0, 0, n, 0, 0), { ctx: a, w: c, h: i });
}
const Xe = (e, t, n, c) => {
    ((e.font = `7px ${Js}`),
        (e.fillStyle = "#d9d3d6"),
        (e.textAlign = "center"),
        (e.textBaseline = "alphabetic"),
        e.fillText(t, n, c));
};
function Ae(e, { fs: t, fig: n, phase: c }) {
    kn();
    const { ctx: i, w: a, h: d } = Je(e),
        u = t * 0.62,
        o = t * 1.08,
        f = n ? d - 12 : d,
        l = Math.floor(a / u),
        r = Math.floor(f / o);
    return (p) => {
        if ((i.clearRect(0, 0, a, d), n)) {
            i.fillStyle = "#eee9ec";
            for (let w = 0; w < 6.283; w += Math.PI / 30)
                i.fillRect(
                    a / 2 + Math.cos(w) * a * 0.47 - 0.5,
                    f / 2 + Math.sin(w) * a * 0.47 - 0.5,
                    1,
                    1,
                );
            Xe(i, "fig. 01", a / 2, d - 2);
        }
        const m = bn(
            0.3 + 0.32 * Math.sin(p / 2600 + c),
            l,
            r,
            u,
            o,
            a / 2,
            f * 0.5,
            Math.min(a, f) * 0.46,
        );
        ((i.font = `${t}px ${Js}`),
            (i.textBaseline = "top"),
            (i.textAlign = "left"),
            (i.fillStyle = "#d3ccd0"));
        for (let w = 0; w < m.length; w++)
            m[w] < 0 ||
                i.fillText(
                    He[7 - Math.min(6, Math.floor(m[w] * 7))],
                    (w % l) * u,
                    Math.floor(w / l) * o,
                );
    };
}
function Ee(
    e,
    {
        data: t,
        fs: n,
        rgb: c,
        hi: i,
        fx: a,
        top: d = 2,
        autoH: u = !1,
        after: o,
    },
) {
    const f = qe(t.d),
        { cols: l, rows: r } = t,
        p = n * 0.62,
        m = n * 1.08,
        w = l * p,
        x = r * m,
        { ctx: j, w: I, h: M } = Je(e, u ? Math.ceil(x + d + 2) : 0),
        g = (I - w) / 2;
    return (y) => {
        (j.clearRect(0, 0, I, M),
            (j.font = `${n}px ${Js}`),
            (j.textBaseline = "top"),
            (j.textAlign = "left"));
        for (let b = 0; b < r; b++)
            for (let A = 0; A < l; A++) {
                const T = f[b * l + A];
                if (T === 255) continue;
                const L = Math.max(1, Math.min(7, Math.round((T / 250) * 7))),
                    B = a(A, b, y, l, r);
                ((j.fillStyle = `rgb(${c.map((k, S) => Math.round(k + (i[S] - k) * B)).join(",")})`),
                    j.fillText(He[L], g + A * p, d + b * m));
            }
        o && o(j, I, M, y, d, x);
    };
}
const Be = {
    heroBunny: (e) => Ae(e, { fs: 5.4, fig: !0, phase: 0 }),
    finBunny: (e) => Ae(e, { fs: 6.2, fig: !1, phase: 1.3 }),
    ribbon: (e) =>
        Ee(e, {
            data: ye.ribbon,
            fs: 5.6,
            rgb: [236, 214, 221],
            hi: [214, 160, 178],
            fx: (t, n, c, i, a) =>
                Math.max(
                    0,
                    1 - Math.abs(n - ((c % 7e3) / 7e3) * a * 1.15) / 2.2,
                ),
            after: (t, n, c, i, a, d) => {
                const u = (i % 7e3) / 7e3,
                    o = a + u * d * 1.15;
                (o < a + d &&
                    ((t.font = `6px ${Js}`),
                    (t.textBaseline = "alphabetic"),
                    (t.textAlign = "left"),
                    (t.fillStyle = "rgba(205,198,202,.75)"),
                    t.fillText("- - - - - - - - - - - - -", 0, o + 2),
                    (t.textAlign = "right"),
                    (t.fillStyle = "#cfc8cc"),
                    t.fillText(`y=${u.toFixed(2)}`, n, o - 2)),
                    Xe(t, "fig. 02", n / 2, c - 2));
            },
        }),
    cutlery: (e) =>
        Ee(e, {
            data: ye.cutlery,
            fs: 4.6,
            rgb: [208, 205, 208],
            hi: [150, 146, 150],
            autoH: !0,
            fx: (t, n, c, i, a) =>
                Math.max(
                    0,
                    1 -
                        Math.abs(
                            t +
                                n * 0.6 -
                                (((c % 5200) / 5200) * (i + a) * 1.3 - a * 0.3),
                        ) /
                            3,
                ),
        }),
};
function vn(e, t) {
    var l;
    if (!e || !Be[t]) return () => {};
    const n =
        (l = window.matchMedia) == null
            ? void 0
            : l.call(window, "(prefers-reduced-motion: reduce)").matches;
    let c = null,
        i = !0,
        a = 0,
        d = 0,
        u = !1;
    const o = (r) => {
            if (!u) {
                if (i && !document.hidden && r - d > 40 && e.clientWidth) {
                    d = r;
                    try {
                        (c || (c = Be[t](e)), c(r));
                    } catch {
                        u = !0;
                        return;
                    }
                }
                n || (a = requestAnimationFrame(o));
            }
        },
        f =
            "IntersectionObserver" in window
                ? new IntersectionObserver((r) => {
                      i = r.some((p) => p.isIntersecting);
                  })
                : null;
    return (
        f == null || f.observe(e),
        (a = requestAnimationFrame(o)),
        n &&
            setTimeout(() => {
                ((d = -1e9), o(1200));
            }, 60),
        () => {
            ((u = !0), cancelAnimationFrame(a), f == null || f.disconnect());
        }
    );
}
const wn = [
    ["classic", "经典", "白色卡片与描边胶囊"],
    ["justus", "just us", "花体标题、复古小窗与 ASCII 装饰"],
];
function ie({ kind: e, className: t, style: n }) {
    const c = v.useRef(null);
    return (
        v.useEffect(() => vn(c.current, e), [e]),
        s.jsx("canvas", { ref: c, className: t, style: n, "aria-hidden": !0 })
    );
}
function Ye({ src: e, name: t, me: n }) {
    return s.jsx("span", {
        className: `ju-ava ${n ? "me" : ""}`,
        children: s.jsx("span", {
            children: e
                ? s.jsx(Ds, { src: e, alt: "", draggable: !1 })
                : s.jsx("b", { children: String(t || "·").slice(0, 1) }),
        }),
    });
}
function In({
    myName: e,
    taName: t,
    meAva: n,
    taAva: c,
    days: i,
    since: a,
    next: d,
    km: u,
    today: o,
    onPickChar: f,
    onSince: l,
    onTab: r,
}) {
    return s.jsxs("header", {
        className: "ju-hero",
        children: [
            s.jsx(ie, { kind: "ribbon", className: "ju-deco ju-deco-rib" }),
            s.jsx(ie, { kind: "heroBunny", className: "ju-deco ju-deco-bun" }),
            s.jsx("h1", { className: "ju-script", children: "just us" }),
            s.jsxs("div", {
                className: "ju-duo",
                children: [
                    s.jsxs("svg", {
                        viewBox: "0 0 300 156",
                        "aria-hidden": !0,
                        children: [
                            s.jsx("defs", {
                                children: s.jsx("marker", {
                                    id: "ju-ah",
                                    viewBox: "0 0 8 8",
                                    refX: "7",
                                    refY: "4",
                                    markerWidth: "7",
                                    markerHeight: "7",
                                    orient: "auto",
                                    children: s.jsx("path", {
                                        d: "M1 1.2 7 4 1 6.8",
                                        fill: "none",
                                        stroke: "#8a8487",
                                        strokeWidth: "1",
                                    }),
                                }),
                            }),
                            s.jsx("circle", {
                                cx: "122",
                                cy: "80",
                                r: "60",
                                fill: "none",
                                stroke: "#cdc8cb",
                                strokeWidth: "1",
                                strokeDasharray: "0.1 4",
                                strokeLinecap: "round",
                            }),
                            s.jsx("circle", {
                                cx: "178",
                                cy: "80",
                                r: "60",
                                fill: "none",
                                stroke: "#cdc8cb",
                                strokeWidth: "1",
                                strokeDasharray: "0.1 4",
                                strokeLinecap: "round",
                            }),
                            s.jsx("path", {
                                d: "M44 31 L86 57",
                                stroke: "#8a8487",
                                strokeWidth: ".8",
                                fill: "none",
                                markerEnd: "url(#ju-ah)",
                            }),
                            s.jsx("path", {
                                d: "M252 127 L214 102",
                                stroke: "#8a8487",
                                strokeWidth: ".8",
                                fill: "none",
                                markerEnd: "url(#ju-ah)",
                            }),
                        ],
                    }),
                    s.jsx("span", {
                        className: "ju-duo-a",
                        style: { left: 122, top: 80 },
                        children: s.jsx(Ye, { src: n, name: e, me: !0 }),
                    }),
                    s.jsx("span", {
                        className: "ju-duo-a",
                        style: { left: 178, top: 80 },
                        children: s.jsx(Ye, { src: c, name: t }),
                    }),
                    s.jsx("button", {
                        className: "btn-plain ju-box",
                        style: { left: 0, top: 6 },
                        onClick: f,
                        children: e,
                    }),
                    s.jsx("button", {
                        className: "btn-plain ju-box",
                        style: { right: 0, top: 127 },
                        onClick: f,
                        children: t,
                    }),
                ],
            }),
            s.jsxs(Ss, {
                className: "ju-count",
                value: a,
                max: o,
                onPick: l,
                children: [
                    s.jsx("span", { className: "ju-num", children: i }),
                    s.jsx("span", {
                        className: "ju-cap ju-it",
                        children: a
                            ? `days together, since ${a.replace(/-/g, ".")}`
                            : "点此设定在一起的日子",
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "ju-stats",
                children: [
                    s.jsxs("button", {
                        className: "btn-plain",
                        onClick: () => r("dates"),
                        children: [
                            s.jsx("span", {
                                className: "ju-cap ju-it",
                                children: "next",
                            }),
                            s.jsx("b", { children: d ? `D-${d.in}` : "—" }),
                        ],
                    }),
                    s.jsxs("button", {
                        className: "btn-plain",
                        onClick: () => r("mood"),
                        children: [
                            s.jsx("span", {
                                className: "ju-cap ju-it",
                                children: "today",
                            }),
                            s.jsx("b", {
                                children: o.slice(5).replace("-", "."),
                            }),
                        ],
                    }),
                    s.jsxs("button", {
                        className: "btn-plain",
                        onClick: () => r("where"),
                        children: [
                            s.jsx("span", {
                                className: "ju-cap ju-it",
                                children: "apart",
                            }),
                            s.jsx("b", { children: u }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function gn({ value: e, onChange: t }) {
    return s.jsx("nav", {
        className: "ju-tabs",
        children: [
            ["mood", "Mood"],
            ["where", "Place"],
            ["dates", "Dates"],
            ["play", "Play"],
        ].map(([n, c]) =>
            s.jsx(
                "button",
                {
                    className: `btn-plain ${e === n ? "on" : ""}`,
                    onClick: () => t(n),
                    children: c,
                },
                n,
            ),
        ),
    });
}
function Nn({ tab: e }) {
    return s.jsxs("div", {
        className: "ju-fin",
        children: [
            s.jsx(ie, {
                kind: e === "dates" ? "cutlery" : "finBunny",
                className: e === "dates" ? "ju-fin-cut" : "ju-fin-bun",
            }),
            s.jsx("span", { children: "FIN" }),
        ],
    });
}
const Ps = Et(Bt, "情侣空间"),
    le = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
    yn = ["日", "一", "二", "三", "四", "五", "六"],
    An = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP",
        "OCT",
        "NOV",
        "DEC",
    ],
    oe = [
        ["pink", "粉"],
        ["purple", "紫"],
        ["blue", "蓝"],
        ["green", "绿"],
        ["mono", "灰"],
    ],
    Ze = () =>
        `ms_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    xs = (e) => String(e || "").replace(/-/g, "."),
    En = (e, t) =>
        Math.round(
            (new Date(`${t}T00:00:00`) - new Date(`${e}T00:00:00`)) / 864e5,
        ),
    Ke = (e) => {
        const t = new Date(e);
        return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
    },
    qs = (e) => new Date(`${e}T12:00:00`).getDay();
function Te({ value: e, ms: t = 900 }) {
    const [n, c] = v.useState(0);
    return (
        v.useEffect(() => {
            const i = Date.now(),
                a = setInterval(() => {
                    const d = Math.min(1, (Date.now() - i) / t);
                    (c(Math.round(e * (1 - (1 - d) ** 3))),
                        d >= 1 && clearInterval(a));
                }, 24);
            return () => clearInterval(a);
        }, [e, t]),
        s.jsx(s.Fragment, { children: n.toLocaleString("en-US") })
    );
}
function Ve({ id: e, value: t, options: n, onChange: c, cls: i = "" }) {
    return s.jsx("div", {
        className: `kc-pills ${i}`,
        children: n.map(([a, d, u]) =>
            s.jsxs(
                "button",
                {
                    className: `btn-plain kc-pill-o ${t === a ? "on" : ""}`,
                    onClick: () => c(a),
                    children: [
                        t === a &&
                            s.jsx(U.i, {
                                layoutId: `kc-pills-${e}`,
                                className: "kc-pill-bg",
                                transition: {
                                    type: "spring",
                                    stiffness: 520,
                                    damping: 40,
                                },
                            }),
                        s.jsxs("span", { children: [u, d] }),
                    ],
                },
                a,
            ),
        ),
    });
}
function Bn({ open: e, onClose: t, children: n, title: c }) {
    return s.jsx(W, {
        children:
            e &&
            s.jsx(U.div, {
                className: "kc-sheet-bg",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                onClick: t,
                children: s.jsxs(U.div, {
                    className: "kc-sheet",
                    onClick: (i) => i.stopPropagation(),
                    initial: { y: "100%" },
                    animate: { y: 0 },
                    exit: { y: "100%" },
                    transition: { type: "spring", stiffness: 380, damping: 38 },
                    drag: "y",
                    dragConstraints: { top: 0, bottom: 0 },
                    dragElastic: { top: 0, bottom: 0.6 },
                    onDragEnd: (i, a) => {
                        a.offset.y > 90 && t();
                    },
                    children: [
                        s.jsx("i", { className: "kc-grab" }),
                        c &&
                            s.jsxs("div", {
                                className: "kc-sheet-h",
                                children: [
                                    s.jsx("b", { children: c }),
                                    s.jsx("button", {
                                        className: "btn-plain kc-x",
                                        onClick: t,
                                        "aria-label": "关闭",
                                        children: E.close,
                                    }),
                                ],
                            }),
                        n,
                    ],
                }),
            }),
    });
}
function _s({
    ta: e,
    name: t,
    avatar: n,
    e: c,
    onClick: i,
    right: a = null,
    empty: d = "",
}) {
    const u = c ? de(c.g) : null;
    return s.jsxs("div", {
        className: "kc-row",
        role: "button",
        tabIndex: 0,
        onClick: i,
        children: [
            s.jsx(F, { src: n, name: t, ta: e }),
            s.jsxs("span", {
                className: "kc-row-t",
                children: [
                    s.jsxs("span", {
                        className: "kc-row-h",
                        children: [
                            s.jsx(ns, { ta: e }),
                            s.jsx("b", { children: t }),
                            c && s.jsx("em", { children: Ke(c.at) }),
                        ],
                    }),
                    c
                        ? s.jsxs("span", {
                              className: "kc-row-s",
                              children: [
                                  s.jsx("code", {
                                      children: u == null ? void 0 : u.face,
                                  }),
                                  c.note || (u == null ? void 0 : u.label),
                              ],
                          })
                        : s.jsx("span", {
                              className: "kc-row-s dim",
                              children: d,
                          }),
                ],
            }),
            a,
        ],
    });
}
function Yn({ items: e, onClose: t, onAsk: n, asking: c, onDelete: i }) {
    var r;
    const [a, d] = v.useState(0),
        [u] = v.useState(() => ({ x: 0, y: 0, moved: !1 })),
        o = e[a];
    if (
        (v.useEffect(() => {
            if (!o || o.empty || a >= e.length - 1) return;
            const p = setTimeout(() => d(a + 1), 5200);
            return () => clearTimeout(p);
        }, [a, o]),
        !o)
    )
        return null;
    const f = de((r = o.e) == null ? void 0 : r.g),
        l = (p) => {
            if (u.moved) {
                u.moved = !1;
                return;
            }
            p.clientX - p.currentTarget.getBoundingClientRect().left <
            p.currentTarget.clientWidth / 3
                ? d(Math.max(0, a - 1))
                : a < e.length - 1 && d(a + 1);
        };
    return s.jsxs(U.div, {
        className: "kc-story",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        ...Qe(
            u,
            () => d(Math.max(0, a - 1)),
            () => {
                a < e.length - 1 && d(a + 1);
            },
        ),
        children: [
            s.jsx("div", {
                className: "kc-story-bars",
                children: e.map((p, m) =>
                    s.jsx(
                        "span",
                        {
                            children:
                                m < a
                                    ? s.jsx("i", { style: { width: "100%" } })
                                    : m === a && !p.empty
                                      ? s.jsx(
                                            U.i,
                                            {
                                                initial: { width: "0%" },
                                                animate: { width: "100%" },
                                                transition: {
                                                    duration: 5.2,
                                                    ease: "linear",
                                                },
                                            },
                                            `${a}`,
                                        )
                                      : null,
                        },
                        m,
                    ),
                ),
            }),
            s.jsxs("div", {
                className: "kc-story-head",
                children: [
                    s.jsx(F, {
                        src: o.avatar,
                        name: o.name,
                        size: 36,
                        ta: !o.self,
                    }),
                    s.jsx(ns, { ta: !o.self }),
                    s.jsx("b", { children: o.name }),
                    s.jsx("span", { children: o.e ? Ke(o.e.at) : "" }),
                    !o.empty &&
                        i &&
                        s.jsx("button", {
                            className: "btn-plain kc-x kc-story-del",
                            onClick: () => i(o),
                            "aria-label": "删除",
                            children: E.trash,
                        }),
                    s.jsx("button", {
                        className: "btn-plain kc-x",
                        onClick: t,
                        "aria-label": "关闭",
                        children: E.close,
                    }),
                ],
            }),
            s.jsx("div", {
                className: "kc-story-body",
                onClick: l,
                children: s.jsxs(
                    U.div,
                    {
                        className: "kc-story-card",
                        initial: { opacity: 0, y: 12 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                            type: "spring",
                            stiffness: 260,
                            damping: 26,
                        },
                        children: [
                            s.jsxs("span", {
                                className: "kc-latin",
                                children: [le[qs(o.day)], " · ", xs(o.day)],
                            }),
                            o.empty
                                ? s.jsxs(s.Fragment, {
                                      children: [
                                          s.jsx("p", {
                                              className: "kc-story-face dim",
                                              children: "( · · )",
                                          }),
                                          s.jsx("p", {
                                              className: "kc-story-note",
                                              children: o.self
                                                  ? "今天还没写"
                                                  : "TA 今天还没写",
                                          }),
                                          !o.self &&
                                              s.jsx("p", {
                                                  className: "kc-story-sub",
                                                  children:
                                                      "[ 下次聊天时，TA 会顺手写上 ]",
                                              }),
                                          !o.self &&
                                              n &&
                                              s.jsx("button", {
                                                  className:
                                                      "btn-plain kc-pill-o solo",
                                                  disabled: c,
                                                  onClick: (p) => {
                                                      (p.stopPropagation(),
                                                          n());
                                                  },
                                                  children: s.jsx("span", {
                                                      children: c
                                                          ? "正在问…"
                                                          : "现在问问 TA",
                                                  }),
                                              }),
                                      ],
                                  })
                                : s.jsxs(s.Fragment, {
                                      children: [
                                          s.jsx("p", {
                                              className: "kc-story-face",
                                              children:
                                                  f == null ? void 0 : f.face,
                                          }),
                                          s.jsx("i", {
                                              className: "kc-tag ta lg",
                                              children:
                                                  f == null ? void 0 : f.label,
                                          }),
                                          o.e.note &&
                                              s.jsx("p", {
                                                  className: "kc-story-note",
                                                  children: o.e.note,
                                              }),
                                      ],
                                  }),
                            o.now &&
                                s.jsxs("p", {
                                    className: "kc-story-now",
                                    children: [
                                        s.jsx("i", {
                                            className: "kc-latin",
                                            children: "NOW",
                                        }),
                                        o.now,
                                    ],
                                }),
                        ],
                    },
                    a,
                ),
            }),
        ],
    });
}
function Tn({
    c: e,
    now: t,
    me: n,
    char: c,
    myName: i,
    taName: a,
    taNow: d,
    onOpen: u,
    onCompose: o,
    onAsk: f,
    onAskQa: l,
    onPatch: r,
    asking: p,
    onDelQa: m,
}) {
    var y;
    const w = rs(t),
        x = ((y = e.moods) == null ? void 0 : y[w]) || {},
        [j, I] = v.useState({}),
        M = Array.from({ length: 30 }, (b, A) => rs(t - (A + 1) * 864e5))
            .map((b) => {
                var L, B;
                const A = ((L = e.moods) == null ? void 0 : L[b]) || {},
                    T = (B = e.qa) == null ? void 0 : B[b];
                return {
                    k: b,
                    qa: T,
                    rows: [
                        A.char && { who: "ta", e: A.char },
                        A.me && { who: "me", e: A.me },
                    ].filter(Boolean),
                };
            })
            .filter((b) => {
                var A, T;
                return (
                    b.rows.length ||
                    ((A = b.qa) == null ? void 0 : A.me) ||
                    ((T = b.qa) == null ? void 0 : T.char)
                );
            }),
        g = Array.from({ length: 7 }, (b, A) => rs(t - (6 - A) * 864e5));
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx(_, {
                t: "今天",
                en: "TODAY",
                right: s.jsx("em", { children: xs(w).slice(5) }),
            }),
            s.jsxs("div", {
                className: "kc-card",
                children: [
                    s.jsx(_s, {
                        ta: !0,
                        name: a,
                        avatar: c.avatar,
                        e: x.char,
                        empty: d ? `此刻：${d}` : "还没写",
                        onClick: () => u(w, "ta"),
                        right: x.char
                            ? null
                            : s.jsx("button", {
                                  className: "btn-plain kc-btn-o",
                                  disabled: p,
                                  onClick: (b) => {
                                      (b.stopPropagation(), f());
                                  },
                                  children: p ? "正在问" : "问问 TA",
                              }),
                    }),
                    s.jsx(_s, {
                        name: i,
                        avatar: n == null ? void 0 : n.avatar,
                        e: x.me,
                        empty: "还没写",
                        onClick: () => (x.me ? u(w, "me") : o()),
                        right: x.me
                            ? null
                            : s.jsx("button", {
                                  className: "btn-plain kc-btn-o",
                                  onClick: (b) => {
                                      (b.stopPropagation(), o());
                                  },
                                  children: "写一条",
                              }),
                    }),
                ],
            }),
            s.jsx(dn, {
                c: e,
                today: w,
                char: c,
                me: n,
                myName: i,
                taName: a,
                onPatch: r,
                onAsk: l,
                asking: p,
                onDel: (b) => m(w, b),
            }),
            s.jsx(_, { t: "最近 7 天", en: "WEEK" }),
            s.jsx("div", {
                className: "kc-card kc-week",
                children: g.map((b) => {
                    var B;
                    const A = ((B = e.moods) == null ? void 0 : B[b]) || {},
                        T =
                            A.me && A.char
                                ? "both"
                                : A.char
                                  ? "ta"
                                  : A.me
                                    ? "me"
                                    : "none",
                        L =
                            T === "ta"
                                ? c.avatar
                                : T === "me"
                                  ? n == null
                                      ? void 0
                                      : n.avatar
                                  : "";
                    return s.jsxs(
                        "button",
                        {
                            className: `btn-plain kc-d7 ${T} ${b === w ? "is-today" : ""}`,
                            onClick: () =>
                                T !== "none"
                                    ? u(b, A.char ? "ta" : "me")
                                    : null,
                            children: [
                                s.jsxs("span", {
                                    className: "kc-d7-ring",
                                    children: [
                                        s.jsx("span", {
                                            className: "kc-d7-in",
                                            children: s.jsx("b", {
                                                children: +b.slice(8),
                                            }),
                                        }),
                                        T === "both" &&
                                            s.jsx("i", {
                                                className: "kc-d7-badge heart",
                                                children: "♥",
                                            }),
                                        (T === "ta" || T === "me") &&
                                            s.jsx("i", {
                                                className: "kc-d7-badge av",
                                                children: L
                                                    ? s.jsx(Ds, {
                                                          src: L,
                                                          alt: "",
                                                          draggable: !1,
                                                      })
                                                    : s.jsx("b", {
                                                          children: (T === "ta"
                                                              ? a
                                                              : i
                                                          ).slice(0, 1),
                                                      }),
                                            }),
                                    ],
                                }),
                                s.jsx("small", {
                                    children: b === w ? "TODAY" : le[qs(b)],
                                }),
                            ],
                        },
                        b,
                    );
                }),
            }),
            M.length > 0 &&
                s.jsx(_, {
                    t: "以前",
                    en: "ARCHIVE",
                    right: s.jsxs("em", { children: [M.length, " 天"] }),
                }),
            M.map((b) =>
                s.jsxs(
                    "div",
                    {
                        className: "kc-card kc-group",
                        children: [
                            s.jsxs("button", {
                                className: "btn-plain kc-day",
                                onClick: () =>
                                    I((A) => ({ ...A, [b.k]: !A[b.k] })),
                                children: [
                                    s.jsx("i", {
                                        className: "kc-tag date",
                                        children: xs(b.k).slice(5),
                                    }),
                                    s.jsx("span", {
                                        className: "kc-latin",
                                        children: le[qs(b.k)],
                                    }),
                                    s.jsx(U.em, {
                                        animate: { rotate: j[b.k] ? -90 : 0 },
                                        transition: { duration: 0.2 },
                                        children: E.down,
                                    }),
                                ],
                            }),
                            s.jsx(W, {
                                initial: !1,
                                children:
                                    !j[b.k] &&
                                    s.jsxs(U.div, {
                                        className: "kc-clip",
                                        initial: { opacity: 0, height: 0 },
                                        animate: { opacity: 1, height: "auto" },
                                        exit: { opacity: 0, height: 0 },
                                        transition: { duration: 0.22 },
                                        children: [
                                            b.rows.map((A) =>
                                                s.jsx(
                                                    _s,
                                                    {
                                                        ta: A.who === "ta",
                                                        name:
                                                            A.who === "ta"
                                                                ? a
                                                                : i,
                                                        avatar:
                                                            A.who === "ta"
                                                                ? c.avatar
                                                                : n == null
                                                                  ? void 0
                                                                  : n.avatar,
                                                        e: A.e,
                                                        onClick: () =>
                                                            u(b.k, A.who),
                                                    },
                                                    A.who,
                                                ),
                                            ),
                                            s.jsx(hn, {
                                                qa: b.qa,
                                                past: b.k !== w,
                                                onDel: (A) => m(b.k, A),
                                            }),
                                        ],
                                    }),
                            }),
                        ],
                    },
                    b.k,
                ),
            ),
        ],
    });
}
function Mn({
    c: e,
    char: t,
    me: n,
    myName: c,
    taName: i,
    onPatch: a,
    now: d,
    ask: u,
    asking: o,
}) {
    var L, B;
    const f = Se(),
        l = ((L = e.loc) == null ? void 0 : L.me) || null,
        r = ((B = e.loc) == null ? void 0 : B.char) || null,
        p = (l == null ? void 0 : l.mode) || e.locMode || "virtual",
        [m, w] = v.useState(!1),
        [x, j] = v.useState((l == null ? void 0 : l.place) || ""),
        [I, M] = v.useState(!1),
        g = v.useRef(null),
        y = v.useRef(0),
        b = ee(l, r),
        A = (k) => {
            const S = Os(
                e,
                { ...k, mode: k.mode || p },
                { now: Date.now(), by: "me" },
            );
            S && a({ loc: S.loc });
        };
    v.useEffect(() => {
        if (!(p !== "real" || !navigator.geolocation))
            return (
                M(!0),
                (g.current = navigator.geolocation.watchPosition(
                    (k) => {
                        M(!1);
                        const S = {
                                lat: k.coords.latitude,
                                lon: k.coords.longitude,
                            },
                            C = l ? (ee(l, S) || 0) * 1e3 : 1e9;
                        (Date.now() - y.current > 12e4 || C > 200) &&
                            ((y.current = Date.now()),
                            A({
                                ...S,
                                place:
                                    x || (l == null ? void 0 : l.place) || "",
                                mode: "real",
                            }));
                    },
                    (k) => {
                        (M(!1),
                            f(
                                (k == null ? void 0 : k.code) === 1
                                    ? "没有定位权限，可改用手动选点。"
                                    : "定位失败，请稍后再试。",
                                "error",
                            ));
                    },
                    { enableHighAccuracy: !0, maximumAge: 3e4, timeout: 15e3 },
                )),
                () => {
                    g.current != null &&
                        navigator.geolocation.clearWatch(g.current);
                }
            );
    }, [p]);
    const T = {
        me:
            l && Number.isFinite(l.lat)
                ? {
                      ...l,
                      me: !0,
                      avatar: n == null ? void 0 : n.avatar,
                      name: c,
                      live: p === "real",
                  }
                : null,
        ta:
            r && Number.isFinite(r.lat)
                ? { ...r, avatar: t.avatar, name: i }
                : null,
    };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx(_, { t: "两个人在哪", en: "LOCATION" }),
            s.jsxs("div", {
                className: "kc-card kc-mapcard",
                children: [
                    s.jsx(Ht, {
                        me: T.me,
                        ta: T.ta,
                        onPick: m
                            ? (k) => {
                                  (A({ ...k, place: x, mode: "virtual" }),
                                      w(!1));
                              }
                            : null,
                    }),
                    s.jsxs("span", {
                        className: "kc-map-km",
                        children: [
                            E.pin,
                            s.jsx("b", { children: b == null ? "—" : te(b) }),
                        ],
                    }),
                    s.jsx(W, {
                        children:
                            m &&
                            s.jsx(U.span, {
                                className: "kc-map-tip",
                                initial: { opacity: 0, y: -4 },
                                animate: { opacity: 1, y: 0 },
                                exit: { opacity: 0 },
                                children: "点地图放下你的位置",
                            }),
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "kc-card kc-gap",
                children: [
                    s.jsxs("div", {
                        className: "kc-row",
                        children: [
                            s.jsx(F, { src: t.avatar, name: i, ta: !0 }),
                            s.jsxs("span", {
                                className: "kc-row-t",
                                children: [
                                    s.jsxs("span", {
                                        className: "kc-row-h",
                                        children: [
                                            s.jsx(ns, { ta: !0 }),
                                            s.jsx("b", {
                                                children:
                                                    (r == null
                                                        ? void 0
                                                        : r.place) ||
                                                    "还没有位置",
                                            }),
                                        ],
                                    }),
                                    s.jsx("span", {
                                        className: "kc-row-s",
                                        children:
                                            r != null && r.at
                                                ? `${bs(r.at, d)}更新`
                                                : "下次聊天时会写上",
                                    }),
                                ],
                            }),
                            s.jsx("button", {
                                className: "btn-plain kc-btn-o",
                                disabled: o,
                                onClick: () => u({ mood: !1, loc: !0 }),
                                children: o ? "正在问" : "问问 TA",
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "kc-row",
                        children: [
                            s.jsx(F, {
                                src: n == null ? void 0 : n.avatar,
                                name: c,
                            }),
                            s.jsxs("span", {
                                className: "kc-row-t",
                                children: [
                                    s.jsxs("span", {
                                        className: "kc-row-h",
                                        children: [
                                            s.jsx(ns, {}),
                                            s.jsx("b", {
                                                children:
                                                    (l == null
                                                        ? void 0
                                                        : l.place) ||
                                                    "还没有位置",
                                            }),
                                        ],
                                    }),
                                    s.jsx("span", {
                                        className: "kc-row-s",
                                        children:
                                            p === "real"
                                                ? I
                                                    ? "定位中"
                                                    : `实时${l != null && l.at ? ` · ${bs(l.at, d)}` : ""}`
                                                : `手动${l != null && l.at ? ` · ${bs(l.at, d)}` : ""}`,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx(_, { t: "我的位置", en: "MINE" }),
            s.jsxs("div", {
                className: "kc-card",
                children: [
                    s.jsx("div", {
                        className: "kc-line kc-line-pills",
                        children: s.jsx(Ve, {
                            id: "loc",
                            cls: "sm",
                            value: p,
                            options: [
                                ["real", "实时定位"],
                                ["virtual", "手动选点"],
                            ],
                            onChange: (k) => {
                                (a({
                                    locMode: k,
                                    loc: {
                                        ...(e.loc || {}),
                                        me: { ...(l || {}), mode: k },
                                    },
                                }),
                                    w(!1));
                            },
                        }),
                    }),
                    s.jsxs("label", {
                        className: "kc-line",
                        children: [
                            s.jsx("span", { children: "地名" }),
                            s.jsx("input", {
                                value: x,
                                maxLength: 30,
                                placeholder: "家、学校、城市",
                                onChange: (k) => j(k.target.value),
                                onBlur: () => {
                                    l &&
                                        x !== l.place &&
                                        A({ place: x, lat: l.lat, lon: l.lon });
                                },
                            }),
                        ],
                    }),
                    p === "virtual" &&
                        s.jsxs("button", {
                            className: "btn-plain kc-line",
                            onClick: () => w((k) => !k),
                            children: [
                                s.jsx("span", {
                                    children: m ? "取消选点" : "在地图上选点",
                                }),
                                E.chev,
                            ],
                        }),
                    s.jsxs("div", {
                        className: "kc-line",
                        children: [
                            s.jsx("span", { children: "让 TA 知道我在哪" }),
                            s.jsx(Re, {
                                on: e.shareMine !== !1,
                                onChange: (k) => a({ shareMine: k }),
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx("p", {
                className: "kc-foot",
                children:
                    "TA 的位置超过 3 小时未更新、且你近期打开过此页时，TA 会在下一次回复中顺带更新，不额外调用模型。",
            }),
        ],
    });
}
function zn({
    list: e,
    since: t,
    upcoming: n = [],
    now: c,
    onAdd: i,
    onRemove: a,
    onSince: d,
}) {
    const [u, o] = v.useState(!1),
        [f, l] = v.useState(""),
        [r, p] = v.useState(rs(c)),
        m = rs(c),
        w = ({ k: x }) =>
            s.jsxs("span", {
                className: "kc-leaf",
                children: [
                    s.jsx("small", { children: An[+x.slice(5, 7) - 1] }),
                    s.jsx("b", { children: +x.slice(8) }),
                ],
            });
    return s.jsxs(s.Fragment, {
        children: [
            n.length > 0 &&
                s.jsxs(s.Fragment, {
                    children: [
                        s.jsx(_, { t: "快到了", en: "UPCOMING" }),
                        s.jsx("div", {
                            className: "kc-card",
                            children: n.map((x, j) =>
                                s.jsxs(
                                    "div",
                                    {
                                        className: "kc-row",
                                        children: [
                                            s.jsx(w, { k: x.date }),
                                            s.jsxs("span", {
                                                className: "kc-row-t",
                                                children: [
                                                    s.jsx("span", {
                                                        className: "kc-row-h",
                                                        children: s.jsx("b", {
                                                            children: x.title,
                                                        }),
                                                    }),
                                                    s.jsxs("span", {
                                                        className: "kc-row-s",
                                                        children: [
                                                            xs(x.date),
                                                            " · 星期",
                                                            yn[qs(x.date)],
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            s.jsxs("i", {
                                                className: `kc-dd ${j === 0 ? "first" : ""}`,
                                                children: ["D-", x.in],
                                            }),
                                        ],
                                    },
                                    x.id,
                                ),
                            ),
                        }),
                    ],
                }),
            s.jsx(_, {
                t: "我们的日子",
                en: "MEMORIES",
                right: s.jsx("em", { children: e.length }),
            }),
            s.jsxs("div", {
                className: "kc-card",
                children: [
                    e.map((x) => {
                        const j = En(x.date, m);
                        return s.jsxs(
                            "div",
                            {
                                className: "kc-row",
                                children: [
                                    s.jsx(w, { k: x.date }),
                                    s.jsxs("span", {
                                        className: "kc-row-t",
                                        children: [
                                            s.jsxs("span", {
                                                className: "kc-row-h",
                                                children: [
                                                    s.jsx("b", {
                                                        children: x.title,
                                                    }),
                                                    s.jsx("em", {
                                                        children:
                                                            j > 0
                                                                ? `${j} 天前`
                                                                : j === 0
                                                                  ? "今天"
                                                                  : `还有 ${-j} 天`,
                                                    }),
                                                ],
                                            }),
                                            s.jsx("span", {
                                                className: "kc-row-s",
                                                children: xs(x.date),
                                            }),
                                        ],
                                    }),
                                    !x.auto &&
                                        s.jsx("button", {
                                            className: "btn-plain kc-x sm",
                                            onClick: () => a(x.id),
                                            "aria-label": "删除",
                                            children: E.close,
                                        }),
                                ],
                            },
                            x.id,
                        );
                    }),
                    s.jsx(W, {
                        initial: !1,
                        children:
                            u &&
                            s.jsxs(U.div, {
                                className: "kc-clip",
                                initial: { height: 0, opacity: 0 },
                                animate: { height: "auto", opacity: 1 },
                                exit: { height: 0, opacity: 0 },
                                children: [
                                    s.jsxs(Ss, {
                                        className: "kc-line",
                                        value: r,
                                        label: "纪念日的日期",
                                        title: "纪念日",
                                        onPick: p,
                                        children: [
                                            s.jsx("span", { children: "日期" }),
                                            s.jsx("em", { children: xs(r) }),
                                            E.chev,
                                        ],
                                    }),
                                    s.jsxs("label", {
                                        className: "kc-line",
                                        children: [
                                            s.jsx("span", { children: "名称" }),
                                            s.jsx("input", {
                                                value: f,
                                                maxLength: 20,
                                                placeholder: "例如：第一次见面",
                                                onChange: (x) =>
                                                    l(x.target.value),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                    }),
                    s.jsx("div", {
                        className: "kc-line kc-line-act",
                        children: s.jsx("button", {
                            className: "btn-plain kc-btn-o",
                            onClick: () => {
                                u && f.trim()
                                    ? (i({
                                          id: Ze(),
                                          date: r,
                                          title: f.trim(),
                                      }),
                                      l(""),
                                      o(!1))
                                    : o((x) => !x);
                            },
                            children: u
                                ? f.trim()
                                    ? "保存"
                                    : "取消"
                                : s.jsxs(s.Fragment, {
                                      children: [E.plus, "添加纪念日"],
                                  }),
                        }),
                    }),
                ],
            }),
            s.jsx("div", {
                className: "kc-card kc-gap",
                children: s.jsxs(Ss, {
                    className: "kc-line",
                    value: t,
                    max: m,
                    onPick: d,
                    children: [
                        s.jsx("span", { children: "在一起的日子" }),
                        s.jsx("em", { children: t ? xs(t) : "未设定" }),
                        E.chev,
                    ],
                }),
            }),
        ],
    });
}
function Sn({ open: e, chars: t, cur: n, onPick: c, onClose: i }) {
    return (
        ps(e, i),
        s.jsx(W, {
            children:
                e &&
                s.jsx(U.div, {
                    className: "kc-modal-bg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    onClick: i,
                    children: s.jsxs(U.div, {
                        className: "kc-modal",
                        onClick: (a) => a.stopPropagation(),
                        initial: { opacity: 0, scale: 0.96 },
                        animate: { opacity: 1, scale: 1 },
                        exit: { opacity: 0, scale: 0.96 },
                        transition: {
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                        },
                        children: [
                            s.jsxs("div", {
                                className: "kc-modal-h",
                                children: [
                                    s.jsx("b", { children: "选择角色" }),
                                    s.jsx("button", {
                                        className: "btn-plain kc-x",
                                        onClick: i,
                                        "aria-label": "关闭",
                                        children: E.close,
                                    }),
                                ],
                            }),
                            s.jsx("div", {
                                className: "kc-pick",
                                children: t.map((a) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            className: `btn-plain kc-pick-row ${a.id === n ? "on" : ""}`,
                                            onClick: () => c(a.id),
                                            children: [
                                                s.jsx(F, {
                                                    src: De(a),
                                                    name: Hs(a),
                                                    size: 40,
                                                }),
                                                s.jsx("b", { children: Hs(a) }),
                                                a.id === n &&
                                                    s.jsx("i", {
                                                        className: "kc-pick-ok",
                                                        children: E.check,
                                                    }),
                                            ],
                                        },
                                        a.id,
                                    ),
                                ),
                            }),
                        ],
                    }),
                }),
        })
    );
}
function Dn({ open: e, value: t, onPick: n, onClose: c }) {
    return (
        ps(e, c),
        s.jsx(W, {
            children:
                e &&
                s.jsx(U.div, {
                    className: "kc-modal-bg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    onClick: c,
                    children: s.jsxs(U.div, {
                        className: "kc-modal",
                        onClick: (i) => i.stopPropagation(),
                        initial: { opacity: 0, scale: 0.96 },
                        animate: { opacity: 1, scale: 1 },
                        exit: { opacity: 0, scale: 0.96 },
                        transition: {
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                        },
                        children: [
                            s.jsxs("div", {
                                className: "kc-modal-h",
                                children: [
                                    s.jsx("b", { children: "主题颜色" }),
                                    s.jsx("button", {
                                        className: "btn-plain kc-x",
                                        onClick: c,
                                        "aria-label": "关闭",
                                        children: E.close,
                                    }),
                                ],
                            }),
                            s.jsx("p", {
                                className: "kc-modal-sub",
                                children: "[ 用于标签、头像环、日历与纪念日 ]",
                            }),
                            s.jsx("div", {
                                className: "kc-swatches",
                                children: oe.map(([i, a]) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            className: `btn-plain kc-swatch ${t === i ? "on" : ""}`,
                                            "data-theme": i,
                                            onClick: () => n(i),
                                            children: [
                                                s.jsx("span", {
                                                    children: s.jsx("i", {}),
                                                }),
                                                s.jsx("em", { children: a }),
                                            ],
                                        },
                                        i,
                                    ),
                                ),
                            }),
                        ],
                    }),
                }),
        })
    );
}
function Rn({
    open: e,
    skin: t,
    onSkin: n,
    since: c,
    today: i,
    onSince: a,
    theme: d,
    onTheme: u,
    onChar: o,
    onClose: f,
}) {
    return (
        ps(e, f),
        s.jsx(W, {
            children:
                e &&
                s.jsx(U.div, {
                    className: "kc-modal-bg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    onClick: f,
                    children: s.jsxs(U.div, {
                        className: "kc-modal",
                        onClick: (l) => l.stopPropagation(),
                        initial: { opacity: 0, scale: 0.96 },
                        animate: { opacity: 1, scale: 1 },
                        exit: { opacity: 0, scale: 0.96 },
                        transition: {
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                        },
                        children: [
                            s.jsxs("div", {
                                className: "kc-modal-h",
                                children: [
                                    s.jsx("b", { children: "情侣空间设置" }),
                                    s.jsx("button", {
                                        className: "btn-plain kc-x",
                                        onClick: f,
                                        "aria-label": "关闭",
                                        children: E.close,
                                    }),
                                ],
                            }),
                            s.jsx("p", {
                                className: "kc-modal-cap",
                                children: "界面风格",
                            }),
                            s.jsx("div", {
                                className: "kc-skins",
                                children: wn.map(([l, r, p]) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            className: `btn-plain kc-skin ${t === l ? "on" : ""}`,
                                            onClick: () => n(l),
                                            children: [
                                                s.jsxs("span", {
                                                    children: [
                                                        s.jsx("b", {
                                                            className:
                                                                l === "justus"
                                                                    ? "script"
                                                                    : "",
                                                            children: r,
                                                        }),
                                                        s.jsx("small", {
                                                            children: p,
                                                        }),
                                                    ],
                                                }),
                                                t === l &&
                                                    s.jsx("i", {
                                                        children: E.check,
                                                    }),
                                            ],
                                        },
                                        l,
                                    ),
                                ),
                            }),
                            s.jsxs("div", {
                                className: "kc-modal-list",
                                children: [
                                    s.jsxs(Ss, {
                                        className: "kc-modal-row",
                                        value: c,
                                        max: i,
                                        onPick: a,
                                        children: [
                                            s.jsx("span", {
                                                children: "在一起的日子",
                                            }),
                                            s.jsx("em", {
                                                children: c ? xs(c) : "未设定",
                                            }),
                                            E.chev,
                                        ],
                                    }),
                                    d &&
                                        s.jsxs("button", {
                                            className: "btn-plain kc-modal-row",
                                            onClick: u,
                                            children: [
                                                s.jsx("span", {
                                                    children: "主题颜色",
                                                }),
                                                s.jsx("em", { children: d }),
                                                E.chev,
                                            ],
                                        }),
                                    s.jsxs("button", {
                                        className: "btn-plain kc-modal-row",
                                        onClick: o,
                                        children: [
                                            s.jsx("span", {
                                                children:
                                                    "切换到其他角色的空间",
                                            }),
                                            E.chev,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
        })
    );
}
function Hn({ onBack: e }) {
    var xe, me, pe, je, fe, ke;
    const { state: t, patch: n, patchChar: c } = bt(),
        i = Se(),
        a = t.characters || [],
        d = t.coupleSkin === "justus" ? "justus" : "classic",
        u = d === "justus",
        [o, f] = v.useState(() => {
            var h;
            return (
                t.activeCharId || ((h = a[0]) == null ? void 0 : h.id) || null
            );
        }),
        l = a.find((h) => h.id === o) || a[0] || null,
        [r, p] = v.useState("mood"),
        [m, w] = v.useState(!1),
        [x, j] = v.useState(null),
        [I, M] = v.useState(""),
        [g, y] = v.useState(null),
        [b, A] = v.useState(!1),
        [T, L] = v.useState(!1),
        [B, k] = v.useState(!1),
        [S, C] = v.useState(!1),
        [H, Y] = v.useState(null),
        [Q, J] = v.useState(null),
        [js, Ys] = v.useState(null),
        as = v.useMemo(() => Date.now(), []),
        X = vt(l);
    v.useEffect(() => {
        l &&
            c(l.id, (h) => ({
                couple: { ...(h.couple || {}), on: !0, openedAt: Date.now() },
            }));
    }, [l == null ? void 0 : l.id]);
    const K = (h) =>
            c(l.id, (z) => {
                const R = z.couple || {},
                    P = typeof h == "function" ? h(R) : h,
                    q = { ...R, ...P };
                return {
                    couple: q,
                    ...(P.qa ? Yt(z, q, { meName: As(t.me) }) : null),
                };
            }),
        Us = ({ title: h, items: z, note: R = "", entry: P = null }) =>
            c(l.id, (q) => {
                const ls = {
                    title: h,
                    items: z,
                    source: { kind: "char", id: l.id },
                    people: [
                        { id: "me", show: ve(t.me) || As(t.me), ai: As(t.me) },
                        { id: l.id, show: Hs(l), ai: Vs(l) },
                    ],
                };
                return {
                    messages: [
                        ...(q.messages || []),
                        Mt(t, ls, l.id, { note: R }),
                    ],
                    ...(P ? zt(q, P) : null),
                };
            }),
        Cs = (h) =>
            c(l.id, (z) => ({
                messages: [
                    ...(z.messages || []),
                    {
                        ...St(h),
                        ...(h.ask ? { ask: h.ask } : null),
                        id: `m_${Ze()}`,
                        altId: t.activeChatAltId || null,
                        createdAt: Date.now(),
                    },
                ],
            }));
    (ps(m, () => w(!1)), ps(!!g, () => y(null)));
    const fs = async (h) => {
            var R, P, q;
            const z = Ps.usableLane(we(t, "chat"));
            if (!(z != null && z.baseUrl)) {
                i("请先在「设置 → 模型与 API」中配置模型通道。", "error");
                return;
            }
            k(!0);
            try {
                const ls = (l.messages || [])
                        .filter(
                            (ys) =>
                                (ys.role === "user" ||
                                    ys.role === "assistant") &&
                                typeof ys.content == "string",
                        )
                        .slice(-10)
                        .map((ys) => ({ role: ys.role, text: ys.content })),
                    gs = Tt({
                        charName: Vs(l),
                        persona: l.persona || "",
                        meName: As(t.me),
                        recent: ls,
                        state:
                            ((R = l.state) == null ? void 0 : R.text) ||
                            ((P = l.state) == null ? void 0 : P.now) ||
                            "",
                        mood: ((q = l.mood) == null ? void 0 : q.now) || "",
                        need: h,
                        question: h.qa ? ze(X, rs(Date.now())) : "",
                    }),
                    os = await Ps.chat(z, gs, {
                        temperature: 0.7,
                        max_tokens: 200,
                    }),
                    Ns = Os(
                        X,
                        Ie(String((os == null ? void 0 : os.content) || "")),
                        { now: Date.now(), by: "char" },
                    );
                if (!Ns) throw new Error("未获取到内容，请稍后再试。");
                (K({ moods: Ns.moods, loc: Ns.loc, qa: Ns.qa }),
                    h.mood && y(null),
                    i(
                        h.loc
                            ? "TA 的位置已更新"
                            : h.qa
                              ? "TA 已回答今日一问"
                              : "TA 已写好今天的心情",
                    ));
            } catch (ls) {
                i(ls.message || "请求失败", "error");
            } finally {
                k(!1);
            }
        },
        ks = async (h, z) => {
            const R = Ps.usableLane(we(t, "chat"));
            if (!(R != null && R.baseUrl))
                throw new Error("请先在「设置 → 模型与 API」中配置模型通道。");
            const P = await Ps.chat(R, h, { temperature: 0.85, max_tokens: z }),
                q = Ie(String((P == null ? void 0 : P.content) || ""));
            if (!q || typeof q != "object")
                throw new Error("返回内容无法解析，请重试。");
            return q;
        };
    if (!l)
        return s.jsxs("div", {
            className: "kc",
            children: [
                s.jsx("div", {
                    className: "kc-nav",
                    children: s.jsx("button", {
                        className: "btn-plain kc-nav-b",
                        onClick: e,
                        "aria-label": "返回",
                        children: E.back,
                    }),
                }),
                s.jsx("p", {
                    className: "kc-foot kc-empty",
                    children: "在联系人中添加角色后即可使用。",
                }),
            ],
        });
    const V = De(l),
        ms = wt(t, l),
        vs = { ...l, avatar: V, profileAvatar: l.avatar || "" },
        Ts = { ...(t.me || {}), avatar: ms },
        ds = rs(as),
        ss = ((xe = X.moods) == null ? void 0 : xe[ds]) || {},
        G = It(l),
        ws = gt(G, as),
        Is = Nt(G, as),
        Ms =
            (me = (l.messages || []).find((h) =>
                h == null ? void 0 : h.createdAt,
            )) == null
                ? void 0
                : me.createdAt,
        cs = ve(t.me),
        es = Hs(l),
        Qs = String(
            ((pe = l.mood) == null ? void 0 : pe.now) ||
                ((je = l.state) == null ? void 0 : je.now) ||
                "",
        ).trim(),
        N = ee(
            (fe = X.loc) == null ? void 0 : fe.me,
            (ke = X.loc) == null ? void 0 : ke.char,
        ),
        D = N == null ? ["—", ""] : te(N).split(" "),
        O = G
            ? [100, 200, 300, 400, 500, 600, 700, 800, 900, 1e3, 1500, 2e3]
                  .map((h) => ({
                      n: h,
                      t: new Date(`${G}T00:00:00`).getTime() + (h - 1) * 864e5,
                      title: `第 ${h} 天`,
                  }))
                  .concat(
                      Array.from({ length: 10 }, (h, z) => {
                          const R = new Date(`${G}T00:00:00`);
                          return (
                              R.setFullYear(R.getFullYear() + z + 1),
                              {
                                  n: `y${z}`,
                                  t: R.getTime(),
                                  title: `${z + 1} 周年`,
                              }
                          );
                      }),
                  )
                  .filter((h) => h.t > as)
                  .sort((h, z) => h.t - z.t)
                  .slice(0, 3)
                  .map((h) => ({
                      id: `u${h.n}`,
                      title: h.title,
                      date: rs(h.t),
                      in: Math.ceil((h.t - as) / 864e5),
                  }))
            : [],
        Z = (() => {
            const h = [];
            if (
                (Ms &&
                    h.push({
                        id: "first",
                        date: rs(Ms),
                        title: "第一次说话",
                        auto: !0,
                    }),
                G &&
                    h.push({ id: "since", date: G, title: "在一起", auto: !0 }),
                G)
            )
                for (const R of [100, 365, 520, 1e3]) {
                    const P =
                        new Date(`${G}T00:00:00`).getTime() + (R - 1) * 864e5;
                    P <= as &&
                        h.push({
                            id: `d${R}`,
                            date: rs(P),
                            title: R === 365 ? "一周年" : `第 ${R} 天`,
                            auto: !0,
                        });
                }
            const z = new Set();
            return [...h, ...(X.milestones || [])]
                .filter((R) => {
                    const P = `${R.date}${R.title}`;
                    return z.has(P) ? !1 : (z.add(P), !0);
                })
                .sort((R, P) => String(P.date).localeCompare(String(R.date)));
        })(),
        is = (h, z = "me") => {
            var gs, os;
            const R = ((gs = X.moods) == null ? void 0 : gs[h]) || {},
                P = {
                    day: h,
                    e: R.me,
                    name: cs,
                    avatar: ms,
                    self: !0,
                    empty: !R.me,
                },
                q = {
                    day: h,
                    e: R.char,
                    name: es,
                    avatar: V,
                    empty: !R.char,
                    now:
                        h === ds
                            ? String(
                                  ((os = l.mood) == null ? void 0 : os.now) ||
                                      "",
                              ).trim()
                            : "",
                },
                ls = z === "me" ? [P, q] : [q, P];
            return h === ds ? ls : ls.filter((Ns) => !Ns.empty);
        },
        ts = (h, z) =>
            K((R) => {
                const P = { ...(R.moods || {}) },
                    q = { ...(P[h] || {}) };
                return (
                    delete q[z],
                    q.me || q.char ? (P[h] = q) : delete P[h],
                    { moods: P }
                );
            }),
        Xs = (h, z) =>
            c(l.id, (R) => {
                const P = R.couple || {},
                    q = { ...(P.qa || {}) },
                    ls = { ...(q[h] || {}) };
                (delete ls[z], (q[h] = ls));
                const gs = `couple_qa:${h}`;
                return {
                    couple: { ...P, qa: q },
                    ...(Array.isArray(R.diary)
                        ? {
                              diary: R.diary.filter(
                                  (os) =>
                                      !(
                                          (os == null
                                              ? void 0
                                              : os.sourceEventIds) || []
                                      ).includes(gs),
                              ),
                          }
                        : null),
                };
            }),
        Ge = (h) => {
            (y(null),
                J({
                    title: h.self
                        ? "删除我的这条心情？"
                        : `删除 ${es} 的这条心情？`,
                    message: "删除后无法恢复。",
                    run: () => ts(h.day, h.self ? "me" : "char"),
                }));
        },
        We = (h, z) =>
            J({
                title: z === "char" ? `删除 ${es} 的回答？` : "删除我的回答？",
                message:
                    z === "char"
                        ? "删除后可以再请 TA 回答。"
                        : "删除后可以重新回答。",
                run: () => Xs(h, z),
            }),
        $e = (h, z) => {
            (y({ day: h, first: z }),
                h === ds && z === "ta" && ss.char && K({ seenTa: Date.now() }));
        },
        ue = () => {
            (ss.me && (j(ss.me.g), M(ss.me.note || "")), w(!0));
        },
        _e = () => {
            var z;
            const h = Os(
                X,
                { mood: x, note: I },
                { now: Date.now(), by: "me" },
            );
            if (h) {
                (K({ moods: h.moods }), w(!1), j(null), M(""), p("mood"));
                try {
                    (z = navigator.vibrate) == null || z.call(navigator, 12);
                } catch {}
            }
        },
        Ls = (h) => K({ since: h }),
        zs = ss.me ? de(ss.me.g) : null,
        st = {
            name: Vs(l),
            meName: As(t.me),
            get text() {
                return yt(t, l, {
                    meName: As(t.me),
                    personaMax: 3e3,
                    memN: 10,
                    mentionN: 8,
                    wbN: 4,
                    wbMax: 400,
                });
            },
        },
        et = (l.messages || [])
            .filter(
                (h) =>
                    (h.role === "user" || h.role === "assistant") &&
                    typeof h.content == "string",
            )
            .slice(-14)
            .map((h) => ({ role: h.role, text: h.content })),
        Zs = {
            pushChat: Us,
            pushShare: Cs,
            c: X,
            char: vs,
            me: Ts,
            myName: cs,
            taName: es,
            onPatch: K,
            callJson: ks,
            dossier: st,
            recent: et,
            toast: i,
            state: t,
        },
        Ks = oe.some(([h]) => h === X.theme) ? X.theme : "pink";
    return s.jsxs("div", {
        className: `kc ${u ? "kc-ju" : ""}`,
        "data-theme": Ks,
        children: [
            s.jsxs("div", {
                className: "kc-nav",
                children: [
                    s.jsx("button", {
                        className: "btn-plain kc-nav-b",
                        onClick: e,
                        "aria-label": "返回",
                        children: E.back,
                    }),
                    s.jsx("span", {
                        className: "kc-nav-t",
                        children: "COUPLE",
                    }),
                    s.jsx("button", {
                        className: "btn-plain kc-sq",
                        onClick: () => A(!0),
                        "aria-label": "更多",
                        children: E.more,
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "kc-scroll",
                children: [
                    u &&
                        s.jsx(In, {
                            myName: cs,
                            taName: es,
                            meAva: ms,
                            taAva: V,
                            days: s.jsx(Te, { value: ws }),
                            since: G,
                            next: Is,
                            km: N == null ? "—" : te(N),
                            today: ds,
                            onPickChar: () => L(!0),
                            onSince: Ls,
                            onTab: p,
                        }),
                    !u &&
                        s.jsxs("div", {
                            className: "kc-card kc-hero",
                            children: [
                                s.jsxs("div", {
                                    className: "kc-hero-top",
                                    children: [
                                        s.jsxs("span", {
                                            className: "kc-duo",
                                            children: [
                                                s.jsx(F, {
                                                    src: ms,
                                                    name: cs,
                                                    size: 52,
                                                }),
                                                s.jsx(F, {
                                                    src: V,
                                                    name: es,
                                                    size: 52,
                                                    ta: !0,
                                                }),
                                            ],
                                        }),
                                        s.jsxs("span", {
                                            className: "kc-hero-who",
                                            children: [
                                                s.jsxs("button", {
                                                    className:
                                                        "btn-plain kc-hero-name",
                                                    onClick: () => L(!0),
                                                    children: [
                                                        s.jsx("b", {
                                                            children: cs,
                                                        }),
                                                        s.jsx("i", {
                                                            children: "&",
                                                        }),
                                                        s.jsx("b", {
                                                            children: es,
                                                        }),
                                                        E.down,
                                                    ],
                                                }),
                                                s.jsxs("span", {
                                                    className: "kc-hero-sub",
                                                    children: [
                                                        "[ ",
                                                        G
                                                            ? `together since ${xs(G)}`
                                                            : "尚未设定在一起的日子",
                                                        " ]",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsx(Ss, {
                                            className: "kc-sq",
                                            value: G,
                                            max: ds,
                                            onPick: Ls,
                                            children: E.edit,
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "kc-stats",
                                    children: [
                                        s.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: () => p("dates"),
                                            children: [
                                                s.jsx("small", {
                                                    children: "DAYS",
                                                }),
                                                s.jsxs("b", {
                                                    children: [
                                                        s.jsx(Te, {
                                                            value: ws,
                                                        }),
                                                        s.jsx("em", {
                                                            children: "天",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: () => p("where"),
                                            children: [
                                                s.jsx("small", {
                                                    children: "APART",
                                                }),
                                                s.jsxs("b", {
                                                    children: [
                                                        D[0],
                                                        s.jsx("em", {
                                                            children: D[1],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsxs("button", {
                                            className: "btn-plain",
                                            onClick: () => p("dates"),
                                            children: [
                                                s.jsx("small", {
                                                    children: "NEXT",
                                                }),
                                                s.jsx("b", {
                                                    children: Is
                                                        ? `D-${Is.in}`
                                                        : "—",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    u
                        ? s.jsx(gn, { value: r, onChange: p })
                        : s.jsx("div", {
                              className: "kc-tabs",
                              children: s.jsx(Ve, {
                                  id: "tab",
                                  value: r,
                                  onChange: p,
                                  options: [
                                      ["mood", "MOOD", E.heart],
                                      ["where", "PLACE", E.pin],
                                      ["dates", "DATES", E.cal],
                                      ["play", "PLAY", E.ask],
                                  ],
                              }),
                          }),
                    s.jsx(W, {
                        mode: "wait",
                        initial: !1,
                        children: s.jsxs(
                            U.div,
                            {
                                initial: { opacity: 0, y: 6 },
                                animate: { opacity: 1, y: 0 },
                                exit: { opacity: 0 },
                                transition: { duration: 0.16 },
                                children: [
                                    r === "mood" &&
                                        s.jsx(Tn, {
                                            c: X,
                                            now: as,
                                            me: Ts,
                                            char: vs,
                                            myName: cs,
                                            taName: es,
                                            taNow: Qs,
                                            onOpen: $e,
                                            onCompose: ue,
                                            onAsk: () =>
                                                fs({ mood: !0, loc: !1 }),
                                            onAskQa: () =>
                                                fs({
                                                    mood: !1,
                                                    loc: !1,
                                                    qa: !0,
                                                }),
                                            onPatch: K,
                                            asking: B,
                                            onDelQa: We,
                                        }),
                                    r === "where" &&
                                        s.jsx(Mn, {
                                            c: X,
                                            char: vs,
                                            me: Ts,
                                            myName: cs,
                                            taName: es,
                                            onPatch: K,
                                            now: as,
                                            ask: fs,
                                            asking: B,
                                        }),
                                    r === "play" &&
                                        s.jsx(un, {
                                            ...Zs,
                                            onOpenQuiz: Y,
                                            onOpenTypes: Ys,
                                        }),
                                    r === "dates" &&
                                        s.jsx(zn, {
                                            list: Z,
                                            since: G,
                                            upcoming: O,
                                            now: as,
                                            onSince: Ls,
                                            onAdd: (h) =>
                                                K({
                                                    milestones: [
                                                        ...(X.milestones || []),
                                                        h,
                                                    ],
                                                }),
                                            onRemove: (h) =>
                                                K({
                                                    milestones: (
                                                        X.milestones || []
                                                    ).filter((z) => z.id !== h),
                                                }),
                                        }),
                                ],
                            },
                            r,
                        ),
                    }),
                    u && s.jsx(Nn, { tab: r }),
                ],
            }),
            r === "mood" &&
                s.jsx("div", {
                    className: "kc-bottom",
                    children: s.jsxs("button", {
                        className: "btn-plain kc-compose",
                        onClick: ue,
                        children: [
                            s.jsx(F, { src: ms, name: cs, size: 36 }),
                            s.jsx("span", {
                                className: `kc-compose-t ${zs ? "has" : ""}`,
                                children: zs
                                    ? s.jsxs(s.Fragment, {
                                          children: [
                                              s.jsx("code", {
                                                  children: zs.face,
                                              }),
                                              ss.me.note || zs.label,
                                          ],
                                      })
                                    : "今天的心情",
                            }),
                            s.jsx("i", {
                                className: "kc-compose-b",
                                children: zs ? E.edit : E.plus,
                            }),
                        ],
                    }),
                }),
            s.jsxs(Bn, {
                open: m,
                onClose: () => w(!1),
                title: "今天的心情",
                children: [
                    s.jsx("div", {
                        className: "kc-moods",
                        children: At.map((h) =>
                            s.jsxs(
                                U.button,
                                {
                                    className: `btn-plain kc-mood ${x === h.id ? "on" : ""}`,
                                    onClick: () => j(h.id),
                                    whileTap: { scale: 0.96 },
                                    children: [
                                        s.jsx("code", { children: h.face }),
                                        s.jsx("span", { children: h.label }),
                                    ],
                                },
                                h.id,
                            ),
                        ),
                    }),
                    s.jsxs("div", {
                        className: "kc-note",
                        children: [
                            s.jsx("textarea", {
                                rows: 2,
                                value: I,
                                maxLength: 60,
                                placeholder: "写一句话（选填）",
                                onChange: (h) => M(h.target.value),
                            }),
                            s.jsxs("span", { children: [I.length, "/60"] }),
                        ],
                    }),
                    s.jsx("button", {
                        className: "btn-plain kc-btn wide",
                        disabled: !x,
                        onClick: _e,
                        children: ss.me ? "更新" : "发布",
                    }),
                ],
            }),
            s.jsxs(W, {
                children: [
                    H &&
                        s.jsx(
                            xn,
                            { mode: H, ...Zs, onClose: () => Y(null) },
                            H,
                        ),
                    js &&
                        s.jsx(
                            mn,
                            { kind: js, ...Zs, onClose: () => Ys(null) },
                            js,
                        ),
                ],
            }),
            s.jsx(W, {
                children:
                    g &&
                    s.jsx(
                        Yn,
                        {
                            items: is(g.day, g.first),
                            onClose: () => y(null),
                            onAsk: () => fs({ mood: !0, loc: !1 }),
                            asking: B,
                            onDelete: Ge,
                        },
                        `${g.day}-${g.first}`,
                    ),
            }),
            s.jsx(Me, {
                open: !!Q,
                onClose: () => J(null),
                title: Q == null ? void 0 : Q.title,
                message: Q == null ? void 0 : Q.message,
                actions: Q
                    ? [{ label: "删除", destructive: !0, onClick: Q.run }]
                    : [],
            }),
            s.jsx(Rn, {
                open: b,
                skin: d,
                onSkin: (h) => n({ coupleSkin: h }),
                since: G,
                today: ds,
                onSince: Ls,
                theme: u ? "" : `${oe.find(([h]) => h === Ks)[1]}色`,
                onTheme: () => {
                    (A(!1), setTimeout(() => C(!0), 200));
                },
                onChar: () => {
                    (A(!1), setTimeout(() => L(!0), 200));
                },
                onClose: () => A(!1),
            }),
            s.jsx(Dn, {
                open: S,
                value: Ks,
                onPick: (h) => K({ theme: h }),
                onClose: () => C(!1),
            }),
            s.jsx(Sn, {
                open: T,
                chars: a,
                cur: l.id,
                onPick: (h) => {
                    (f(h), L(!1));
                },
                onClose: () => L(!1),
            }),
        ],
    });
}
export { oe as COUPLE_THEMES, Hn as default };
