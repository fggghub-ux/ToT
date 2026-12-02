import { j as e, r as h, R as zt } from "./vendor-react-95fb27ea.js";
import {
    u as Vt,
    a as Qt,
    ce as kt,
    lC as $t,
    lD as At,
    aK as Zt,
    aF as ut,
    dH as xt,
    c9 as Tt,
    ax as en,
    ay as tn,
    dj as nn,
    lE as sn,
    lF as ft,
    lG as an,
    lH as jt,
    fX as pe,
    ey as yt,
    lI as gt,
    lA as on,
    lJ as ln,
    lK as rn,
    lL as cn,
    q as dn,
    lM as Ge,
    lN as mn,
    lO as hn,
    lP as pn,
    o as un,
} from "./app-8da4ef6d.js";
import { u as Ct } from "./DmPress-b2bf40f3.js";
import { w as xn } from "./Live-eec69f5e.js";
import { b as fn, c as jn, A as re, m as x } from "./vendor-motion-cedbdf27.js";
import "./vendor-eedc30bc.js";
import "./vendor-icons-9b064e5e.js";
import "./vendor-leaflet-2a0c090c.js";
const yn = 29.530588853;
function Et(t = Date.now()) {
    const a = ((t / 864e5 + 24405875e-1 - 24515501e-1) / yn) % 1;
    return a < 0 ? a + 1 : a;
}
const gn = [
        "新月",
        "蛾眉月",
        "上弦月",
        "盈凸月",
        "满月",
        "亏凸月",
        "下弦月",
        "残月",
    ],
    Nn = [
        "NEW MOON",
        "WAXING CRESCENT",
        "FIRST QUARTER",
        "WAXING GIBBOUS",
        "FULL MOON",
        "WANING GIBBOUS",
        "LAST QUARTER",
        "WANING CRESCENT",
    ];
function Xe(t) {
    const i = Math.round(t * 8) % 8;
    return { cn: gn[i], en: Nn[i] };
}
const Ye = (t) => (1 - Math.cos(2 * Math.PI * t)) / 2,
    wn = [
        [-0.35, -0.3, 0.22],
        [0.25, 0.15, 0.3],
        [-0.1, 0.45, 0.16],
        [0.45, -0.4, 0.14],
        [-0.5, 0.2, 0.12],
        [0.05, -0.05, 0.1],
    ],
    Ke = " .·:-=+*#%@";
function fe(t, i = 15, { earthshine: a = !0 } = {}) {
    const l = i * 2,
        m = Math.cos(2 * Math.PI * t),
        c = [];
    for (let d = 0; d < i; d++) {
        let u = "";
        const y = ((d + 0.5) / i) * 2 - 1;
        for (let s = 0; s < l; s++) {
            const p = ((s + 0.5) / l) * 2 - 1,
                T = p * p + y * y;
            if (T > 1) {
                u += " ";
                continue;
            }
            const f = Math.sqrt(Math.max(0, 1 - y * y));
            if (!(t < 0.5 ? p > m * f : p < -m * f)) {
                u +=
                    a && T > 0.86
                        ? "·"
                        : a && T > 0.6 && (d + s) % 7 === 0
                          ? "."
                          : " ";
                continue;
            }
            let $ = 0.5 + 0.5 * Math.sqrt(1 - T);
            for (const [Y, H, M] of wn) {
                const A = Math.hypot(p - Y, y - H);
                A < M && ($ -= 0.22 * (1 - A / M));
            }
            const E = t < 0.5 ? p - m * f : -m * f - p;
            (E < 0.12 && ($ *= 0.55 + E * 3.5),
                (u +=
                    Ke[
                        Math.max(
                            1,
                            Math.min(
                                Ke.length - 1,
                                Math.round($ * (Ke.length - 1)),
                            ),
                        )
                    ]));
        }
        c.push(u.replace(/\s+$/, ""));
    }
    return c.join(`
`);
}
function bn(t, i = Date.now()) {
    const a = new Date(i);
    return new Date(
        a.getFullYear() - t,
        a.getMonth(),
        Math.min(
            a.getDate(),
            new Date(a.getFullYear() - t, a.getMonth() + 1, 0).getDate(),
        ),
        21,
        0,
        0,
    );
}
const ue = (t) =>
    `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
function ke(t) {
    var l;
    const i = parseInt(
        ((l = String((t == null ? void 0 : t.age) ?? "").match(/\d{1,3}/)) ==
        null
            ? void 0
            : l[0]) || "",
        10,
    );
    if (i > 0 && i < 200) return i;
    const a = String((t == null ? void 0 : t.persona) || "").match(
        /(\d{1,2})\s*岁/,
    );
    return a ? parseInt(a[1], 10) : null;
}
function vn(t) {
    var a;
    const i =
        String((t == null ? void 0 : t.persona) || "") +
        String(
            ((a = t == null ? void 0 : t.relationStage) == null
                ? void 0
                : a.label) || "",
        );
    return /青梅竹马|竹马|发小|从小(一起|认识|就认识)|小时候(就)?认识|一起长大|邻居家/.test(
        i,
    )
        ? "together"
        : "solo";
}
const q = (t, i) =>
    String(t ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, i);
function Ue(t) {
    var L, X;
    const {
            yearsBack: i,
            date: a,
            charAge: l,
            meAge: m = null,
            format: c = "prose",
            floors: d = [],
            herLine: u = "",
            charName: y = "him",
            meName: s = "her",
            title: p = "",
            joinNow: T = !1,
            whose: f = "",
            writing: b = null,
            photo: $ = "off",
        } = t,
        E =
            (L = b == null ? void 0 : b.words) != null &&
            L.min &&
            (X = b == null ? void 0 : b.words) != null &&
            X.max
                ? `${b.words.min}–${b.words.max}`
                : c === "html"
                  ? "600–1000"
                  : "700–1100",
        Y = String((b == null ? void 0 : b.style) ?? "")
            .trim()
            .slice(0, 1200),
        H = String((b == null ? void 0 : b.perspectiveText) ?? "")
            .trim()
            .slice(0, 400),
        M =
            t.joined ||
            (t.kind === "visit" ? { age: m, look: t.meLook || "" } : null),
        A = !d.length,
        R = [
            f === "together"
                ? `This is a day you and ${s} shared that year.`
                : f === "solo"
                  ? `This is a day from your own life that year, or a part of your history with ${s} that she never saw.`
                  : `Whose day it is follows from your persona and memories: if you and ${s} already knew each other that year, it is a day the two of you shared; if you did not, it is a day from your own life, or a part of your history with her that she never saw.`,
            "- Everyone is who they were that day, knowing, wanting and fearing what they did then; no one knows what comes later. The passage is lived from inside that day as it happens, not looked back on from now.",
            "- What happens fits what is already true about your past; it adds a day to it and does not rewrite it.",
        ],
        _ = f === "together",
        K = _
            ? [
                  "- Her lines and actions come from her messages; Do not write her choices for her, and stop at a point where she can act.",
              ]
            : M
              ? [
                    `${s} ${T ? "steps into the story now" : "is in the story"}, as she was at ${M.age ?? "the age she chose"}${M.look ? ` (${q(M.look, 120)})` : ""}.${T ? " Bring her in at this point of the scene." : ""}`,
                    "- If the two of you did not know each other that year, she does not belong in it and nobody can explain her being there; you meet her with only what you knew that day. If you did know each other, she is simply herself as she was then.",
                    "- Her lines and actions come from her messages; write only the world and yourself, and stop at a point where she can act.",
                ]
              : f === "solo"
                ? [`- ${s} is reading, not in the story; she is not addressed.`]
                : [
                      `- If the day is shared, ${s} is in it as she was then; Do not write her choices for her, and stop at a point where she can act.`,
                      `- If the day is your own, ${s} is reading, not in the story; she is not addressed.`,
                  ],
        J =
            c === "html"
                ? "Format: one self-contained HTML fragment (inline <style>, no scripts, no external resources) laid out as a small scene: a time-and-place header, the passage, and visual details that suit that year. Black, white and grey only. Readable on a phone (max width 100%)."
                : `Format: prose in Chinese${H ? "" : ", written from inside that day"}; paragraphs separated by blank lines.`,
        v = [
            `=== TASK · MOON PHASE · THIS DAY IN ${String(a).slice(0, 4)} ===`,
            `Date: ${a}.${l != null || m != null ? ` For your bearings (what fits that day, not something the passage states):${l != null ? ` that year ${y} was ${l}` : ""}${l != null && m != null ? "," : ""}${m != null ? ` ${s} was ${m}` : ""}.` : ""}`,
            ...R,
            ...K,
            "- Ground the year in concrete things of that time and place (season on that date, what people used, what was ordinary then) without listing them.",
            "- Your persona, your memories and what is already settled about your past override anything you might invent; where they are silent, choose what fits who you became.",
            A
                ? "- This is the opening passage: set the day and the place, and bring the scene to its first turn."
                : "- Continue from where the story stands.",
            `- Length: ${E} Chinese characters of story text.`,
            J,
            Y
                ? `Writing style (chosen by ${s}; it shapes how the passage is written, never what is true about your past):
${Y}`
                : "",
            H
                ? `Point of view (chosen by ${s}):
${H}`
                : "",
            A && !f
                ? '- Mark whose: "together" when you and her already knew each other that year, "solo" otherwise.'
                : "",
            ...kn($),
            `Return JSON only: {${A && !f ? '"whose":"together|solo",' : ""}"title":"<4–10 characters${p ? `, keep \\"${p}\\"` : ""}>","scene":"<time and place in one short line>","${c === "html" ? "html" : "text"}":"…"${$ === "sometimes" || $ === "often" ? ',"photo":"<optional>"' : ""}}`,
        ].filter(Boolean).join(`
`),
        W = d
            .filter((P) => P.role === "char" || P.role === "user")
            .slice(-6)
            .map((P) => ({
                role: P.role === "user" ? "user" : "assistant",
                content:
                    P.role === "user"
                        ? `${s}: ${q(P.text, 400)}`
                        : q(P.text || Te(P.html), 1400),
            }));
    return [
        { role: "system", content: v },
        ...W,
        ...(u
            ? [
                  {
                      role: "user",
                      content: `${s}${M || _ ? "" : " (reading, wants to see)"}: ${q(u, 400)}`,
                  },
              ]
            : []),
    ];
}
const Sn = (t) =>
    ["off", "manual", "sometimes", "often"].includes(t) ? t : "sometimes";
function kn(t) {
    return t !== "sometimes" && t !== "often"
        ? []
        : [
              "[Photo of that day]",
              '- "photo" is optional: one plain line describing a photo from that day as the camera sees it (place, light, who is in the frame and what they are doing, the look of that year), not words to her.',
              t === "often"
                  ? "- Add it whenever the scene is vivid enough to be worth seeing."
                  : "- Add it only at a moment worth keeping, or when the frame itself is worth seeing. A change of place alone is not a reason.",
              "- A photo taken in the passage always gets one; the image is that photo.",
              '- Otherwise leave "photo" out.',
          ];
}
const qe = (t) =>
        !!(
            (t != null &&
                t.joined &&
                (t == null ? void 0 : t.whose) !== "together") ||
            (t == null ? void 0 : t.kind) === "visit"
        ),
    $n = (t, i) =>
        (t == null ? void 0 : t.whose) === "together" ||
        (t == null ? void 0 : t.whose) === "solo"
            ? t.whose
            : vn(i) === "together"
              ? "together"
              : "solo";
function Te(t) {
    return String(t || "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}
function Je(t, i) {
    if (!t || typeof t != "object") return null;
    const a =
            i === "html"
                ? String(t.html || "")
                      .replace(/<script[\s\S]*?<\/script>/gi, "")
                      .replace(/\son\w+="[^"]*"/gi, "")
                : "",
        l = String(t.text || (a ? Te(a) : "")).trim();
    if (!l && !a) return null;
    const m = q(t.photo, 300);
    return {
        role: "char",
        title: q(t.title, 16),
        scene: q(t.scene, 40),
        text: l,
        ...(a ? { html: a } : null),
        ...(m ? { photo: { desc: m } } : null),
        at: Date.now(),
    };
}
function An(t, { charName: i = "him", meName: a = "her" } = {}) {
    const l = qe(t),
        m = (t.floors || [])
            .filter((d) => d.role === "char" || d.role === "user")
            .slice(-10)
            .map(
                (d) =>
                    `${d.role === "user" ? a : i}: ${q(d.text || Te(d.html), 900)}`,
            ),
        c = l
            ? [
                  `${i} dreamed this. What the dream showed of his own past that year is true: it happened. ${a} appearing there, at that age, is the dream.`,
                  "- Write it the way a person holds a vivid dream after waking: what stayed sharp, what it felt like to meet her there, what in it could not be real; some of it already blurred.",
                  "- The real past in it stays real; the dream does not change what is true between them now.",
              ]
            : [
                  `This becomes part of ${i}'s real past (${t.date}, age ${t.charAge ?? "then"}). From now on he remembers it as something that happened.`,
                  "- Keep the specific events, places and words that matter; do not add events the story does not contain.",
              ];
    return [
        {
            role: "system",
            content: [
                `=== TASK · ${l ? "TURN THIS INTO A DREAM HE HAD" : "TURN THIS INTO A REAL PAST MEMORY"} ===`,
                ...c,
                "- Third person for text; note is his own first-person line looking back at it. Chinese.",
                'Return JSON only: {"title":"4–10 characters","text":"200–450 characters","note":"one sentence, first person","keywords":["2–5 short keywords"]}',
            ].join(`
`),
        },
        {
            role: "user",
            content: `=== 「${t.title || "那年今日"}」 · ${t.date} ===
${m.join(`
`)}`,
        },
    ];
}
function Tn(t, i, a = Date.now()) {
    const l = i && typeof i == "object" ? i : {},
        m = String(l.text || "").trim();
    if (!m) return null;
    const c = qe(t),
        d = q(l.title || t.title, 16),
        u = c ? a : new Date(`${t.date}T20:00:00`).getTime() || a - 1;
    return {
        id: `diary_${a.toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        at: u,
        kind: "diary",
        title: c ? `梦 · ${d || "那年"}` : d,
        text: c
            ? `（这是他做过的一个梦：梦里那一年他自己的事是真的，她出现在那里是梦）${m}`
            : `（${t.date}，${t.charAge != null ? `${t.charAge} 岁` : "那年"}）${m}`,
        note: q(l.note, 120),
        weight: 4,
        keywords: (Array.isArray(l.keywords) ? l.keywords : [])
            .map((y) => q(y, 12))
            .filter(Boolean)
            .slice(0, 6),
        sourceEventIds: [`moon:${t.id}`],
        origin: c ? "moon_dream" : "moon_past",
        ...(c ? { dream: !0 } : { pastTime: !0 }),
        reviewStatus: "verified",
        versions: [],
        createdAt: a,
    };
}
const Cn = ({ n: t = 3 }) =>
    e.jsx("div", {
        className: "pk-holes",
        "aria-hidden": !0,
        children: Array.from({ length: t }, (i, a) => e.jsx("i", {}, a)),
    });
const xe = Tt,
    Z = en(tn, "月相"),
    En = () =>
        `mn_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    Nt = ".·:-=+*#%@",
    le = (t) => String(t || "").replace(/-/g, "."),
    In = (t) => {
        const [i, a, l] = String(t).split("-");
        return `${i} 年 ${+a} 月 ${+l} 日`;
    },
    It = (t) => Et(new Date(`${t}T21:00:00`).getTime()),
    Ae = (t) =>
        `№ ${String(t || "")
            .replace(/-/g, "")
            .slice(2)}`,
    wt = { together: "共同的过去", solo: "TA 一个人的过去" },
    bt = { past: "已收进记忆", dream: "已收进记忆 · 梦", none: "未收进记忆" },
    ae = (t) => String(t + 1).padStart(2, "0");
function Mn({ phase: t, rows: i = 15, className: a = "" }) {
    const l = h.useMemo(() => fe(t, i), [t, i]),
        [m, c] = h.useState(l),
        d = h.useRef(l);
    return (
        h.useEffect(() => {
            if (d.current === l) return;
            d.current = l;
            let u = 0;
            const y = 8,
                s = setInterval(() => {
                    if (((u += 1), u >= y)) {
                        (c(l), clearInterval(s));
                        return;
                    }
                    c(
                        l
                            .split("")
                            .map((p) =>
                                p ===
                                    `
` || p === " "
                                    ? p
                                    : Math.random() < ((y - u) / y) * 0.7
                                      ? Nt[(Math.random() * Nt.length) | 0]
                                      : p,
                            )
                            .join(""),
                    );
                }, 34);
            return () => clearInterval(s);
        }, [l]),
        e.jsx("pre", {
            className: `mn-moon ${a}`,
            "aria-label": Xe(t).cn,
            children: m,
        })
    );
}
function ee({ value: t, className: i = "" }) {
    const a = String(t);
    return e.jsx("span", {
        className: `mn-roll ${i}`,
        "aria-label": a,
        children: a
            .split("")
            .map((l, m) =>
                /\d/.test(l)
                    ? e.jsx(
                          "span",
                          {
                              className: "mn-roll-col",
                              children: e.jsx(x.span, {
                                  className: "mn-roll-strip",
                                  animate: { y: `${-Number(l) * 10}%` },
                                  transition: {
                                      type: "spring",
                                      stiffness: 260,
                                      damping: 26,
                                  },
                                  children: "0123456789"
                                      .split("")
                                      .map((c) =>
                                          e.jsx("span", { children: c }, c),
                                      ),
                              }),
                          },
                          `${a.length - m}`,
                      )
                    : e.jsx("span", { children: l }, `c${m}`),
            ),
    });
}
const On = Math.PI * 2;
function Dn(t, { ms: i = 900 } = {}) {
    const [a, l] = h.useState(0),
        m = h.useRef(0);
    return (
        h.useEffect(() => {
            var f;
            const c =
                typeof window < "u" &&
                ((f = window.matchMedia) == null
                    ? void 0
                    : f.call(window, "(prefers-reduced-motion: reduce)")
                          .matches);
            let d = t - (((m.current % 360) + 360) % 360);
            d > 180 ? (d -= 360) : d < -180 && (d += 360);
            const u = m.current,
                y = u + d;
            if (c || !d) {
                ((m.current = y), l(y));
                return;
            }
            let s = 0;
            const p = performance.now(),
                T = (b) => {
                    const $ = Math.min(1, (b - p) / i),
                        E = 1 - Math.pow(1 - $, 3);
                    ((m.current = u + d * E),
                        l(m.current),
                        $ < 1 && (s = requestAnimationFrame(T)));
                };
            return (
                (s = requestAnimationFrame(T)),
                () => cancelAnimationFrame(s)
            );
        }, [t, i]),
        a
    );
}
function Ln({ phase: t, coverRef: i }) {
    const [a, l] = h.useState(null);
    h.useEffect(() => {
        const v = i.current;
        if (!v) return;
        const W = () => {
            const X = v.getBoundingClientRect();
            X.width && l({ W: X.width, H: X.height });
        };
        W();
        const L = typeof ResizeObserver < "u" ? new ResizeObserver(W) : null;
        return (
            L == null || L.observe(v),
            () => (L == null ? void 0 : L.disconnect())
        );
    }, [i]);
    const m = Dn((((t % 1) + 1) % 1) * 360, { ms: 1100 });
    if (!a) return null;
    const { W: c, H: d } = a,
        u = ((m % 360) + 360) % 360,
        y = (m * Math.PI) / 180,
        s = c * 0.64,
        p = d * 0.58,
        T = c * 0.6,
        f = d * 0.5,
        b = c * 0.46,
        $ = d * 0.4,
        E = (v) => (W) => [
            T + b * Math.sin(3 * W + v),
            f - $ * Math.sin(2 * W),
        ],
        Y = E(y),
        H = (v) => {
            let W = "";
            for (let L = 0; L <= 360; L++) {
                const [X, P] = v((L / 360) * On);
                W += `${L ? "L" : "M"}${X.toFixed(1)},${P.toFixed(1)}`;
            }
            return W;
        },
        M = H(Y),
        A = H(E(y - 0.9)),
        [R, _] = Y(y),
        K = [];
    for (let v = s % 12; v < c; v += 12)
        K.push(
            e.jsx(
                "line",
                {
                    x1: v,
                    y1: p,
                    x2: v,
                    y2: p + (Math.abs(v - s) % 48 < 1 ? 5 : 2.5),
                },
                `x${v}`,
            ),
        );
    for (let v = p - Math.floor((p - d * 0.3) / 12) * 12; v < d; v += 12)
        K.push(
            e.jsx(
                "line",
                {
                    x1: s,
                    y1: v,
                    x2: s - (Math.abs(v - p) % 48 < 1 ? 5 : 2.5),
                    y2: v,
                },
                `y${v}`,
            ),
        );
    const J = (v, W) => ({
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: W, ease: [0.6, 0, 0.2, 1], delay: v },
    });
    return e.jsxs("svg", {
        className: "mn-geo",
        width: c,
        height: d,
        viewBox: `0 0 ${c} ${d}`,
        "aria-hidden": !0,
        children: [
            e.jsxs("defs", {
                children: [
                    e.jsx("pattern", {
                        id: "mn-geo-lat",
                        width: "12",
                        height: "12",
                        patternUnits: "userSpaceOnUse",
                        x: s % 12,
                        y: p % 12,
                        children: e.jsx("circle", {
                            cx: "0",
                            cy: "0",
                            r: ".6",
                            className: "lat",
                        }),
                    }),
                    e.jsxs("radialGradient", {
                        id: "mn-geo-fade",
                        cx: s / c,
                        cy: p / d,
                        r: "0.55",
                        children: [
                            e.jsx("stop", { offset: "0", stopColor: "#fff" }),
                            e.jsx("stop", {
                                offset: "1",
                                stopColor: "#fff",
                                stopOpacity: "0",
                            }),
                        ],
                    }),
                    e.jsx("mask", {
                        id: "mn-geo-mask",
                        children: e.jsx("rect", {
                            width: c,
                            height: d,
                            fill: "url(#mn-geo-fade)",
                        }),
                    }),
                ],
            }),
            e.jsx(x.rect, {
                width: c,
                height: d,
                fill: "url(#mn-geo-lat)",
                mask: "url(#mn-geo-mask)",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 1.2, delay: 0.2 },
            }),
            e.jsx(x.line, {
                x1: 0,
                y1: p,
                x2: c,
                y2: p,
                className: "axis",
                ...J(0.3, 1.1),
            }),
            e.jsx(x.line, {
                x1: s,
                y1: d * 0.3,
                x2: s,
                y2: d,
                className: "axis",
                ...J(0.45, 1.1),
            }),
            e.jsx(x.g, {
                className: "tick",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 1.1 },
                children: K,
            }),
            e.jsx(x.path, {
                d: A,
                className: "echo",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 2.2, duration: 0.8 },
            }),
            e.jsx(x.path, { d: M, className: "curve", ...J(0.5, 2.2) }),
            e.jsxs(x.g, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 1.6 },
                children: [
                    e.jsx("line", {
                        x1: R,
                        y1: _,
                        x2: R,
                        y2: p,
                        className: "proj",
                    }),
                    e.jsx("line", {
                        x1: R,
                        y1: _,
                        x2: s,
                        y2: _,
                        className: "proj",
                    }),
                    e.jsx("rect", {
                        x: R - 2,
                        y: p - 2,
                        width: "4",
                        height: "4",
                        className: "foot",
                    }),
                    e.jsx("rect", {
                        x: s - 2,
                        y: _ - 2,
                        width: "4",
                        height: "4",
                        className: "foot",
                    }),
                    e.jsx("circle", {
                        cx: R,
                        cy: _,
                        r: "2.4",
                        className: "dot",
                    }),
                    e.jsx("circle", {
                        cx: R,
                        cy: _,
                        r: "7",
                        className: "ring",
                    }),
                    e.jsxs("text", {
                        x: s + 7,
                        y: p - 7,
                        className: "read",
                        children: ["θ ", u.toFixed(1).padStart(5, "0"), "°"],
                    }),
                    e.jsx("text", {
                        x: s + 7,
                        y: d * 0.3 + 8,
                        className: "read sm",
                        children: "x = sin(3t + θ)",
                    }),
                    e.jsx("text", {
                        x: s + 7,
                        y: d * 0.3 + 20,
                        className: "read sm",
                        children: "y = sin 2t",
                    }),
                ],
            }),
        ],
    });
}
function vt({ rows: t, className: i = "", tilt: a = -1.2, delay: l = 0.2 }) {
    return e.jsx(x.div, {
        className: `mn-info ${i}`,
        initial: { opacity: 0, y: 14, rotate: a - 2 },
        animate: { opacity: 1, y: 0, rotate: a },
        transition: { type: "spring", stiffness: 160, damping: 18, delay: l },
        children: t.map(([m, c, d, u], y) =>
            e.jsxs(
                x.div,
                {
                    className: "mn-info-row",
                    initial: { opacity: 0, x: -10 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: l + 0.15 + y * 0.08, duration: 0.45 },
                    children: [
                        e.jsxs("span", {
                            className: "mn-info-k",
                            children: [e.jsx("b", { children: c }), m],
                        }),
                        e.jsx("span", {
                            className: "mn-info-v",
                            children: e.jsx(re, {
                                mode: "popLayout",
                                initial: !1,
                                children: e.jsx(
                                    x.span,
                                    {
                                        className: "mn-info-vv",
                                        initial: {
                                            opacity: 0,
                                            y: 8,
                                            filter: "blur(3px)",
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0,
                                            filter: "blur(0px)",
                                        },
                                        exit: { opacity: 0, y: -8 },
                                        transition: { duration: 0.35 },
                                        children: d,
                                    },
                                    u ?? y,
                                ),
                            }),
                        }),
                    ],
                },
                y,
            ),
        ),
    });
}
const Rn = ({ delay: t = 0 }) =>
    e.jsx("svg", {
        className: "mn-frame",
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        "aria-hidden": !0,
        children: e.jsx(x.rect, {
            x: "0.3",
            y: "0.3",
            width: "99.4",
            height: "99.4",
            fill: "none",
            vectorEffect: "non-scaling-stroke",
            initial: { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { duration: 1.4, ease: [0.6, 0, 0.2, 1], delay: t },
        }),
    });
function Fn({ max: t, value: i, onChange: a, now: l }) {
    const m = h.useRef(null),
        c = 44;
    h.useEffect(() => {
        m.current && (m.current.scrollLeft = i * c);
    }, []);
    const d = () => {
            var s;
            const y = Math.max(
                1,
                Math.min(t, Math.round(m.current.scrollLeft / c)),
            );
            if (y !== i) {
                a(y);
                try {
                    (s = navigator.vibrate) == null || s.call(navigator, 4);
                } catch {}
            }
        },
        u = new Date(l).getFullYear();
    return e.jsxs("div", {
        className: "mn-dial",
        children: [
            e.jsx("i", { className: "mn-dial-needle" }),
            e.jsxs("div", {
                className: "mn-dial-track",
                ref: m,
                onScroll: d,
                children: [
                    e.jsx("span", { className: "mn-dial-pad" }),
                    Array.from({ length: t + 1 }, (y, s) =>
                        e.jsxs(
                            "button",
                            {
                                className: `btn-plain mn-dial-tick ${s === i ? "on" : ""} ${s === 0 ? "zero" : ""}`,
                                style: { width: c },
                                onClick: () => {
                                    var p;
                                    s > 0 &&
                                        ((p = m.current) == null ||
                                            p.scrollTo({
                                                left: s * c,
                                                behavior: "smooth",
                                            }));
                                },
                                children: [
                                    e.jsx("i", {}),
                                    e.jsx("span", {
                                        children: String(u - s).slice(2),
                                    }),
                                ],
                            },
                            s,
                        ),
                    ),
                    e.jsx("span", { className: "mn-dial-pad" }),
                ],
            }),
        ],
    });
}
function Pn({ fromYear: t, toYear: i, date: a }) {
    const [l, m] = h.useState(0);
    h.useEffect(() => {
        const y = Date.now(),
            s = setInterval(() => m((Date.now() - y) / 1e3), 60);
        return () => clearInterval(s);
    }, []);
    const c = 1 - ((l * 0.9) % 1),
        d = Math.min(1, l / 3),
        u = Math.round(t - (t - i) * (1 - (1 - d) ** 3));
    return e.jsxs(x.div, {
        className: "mn-veil",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0.6 } },
        children: [
            e.jsxs("div", {
                className: "mn-veil-frame",
                children: [
                    e.jsx("span", { className: "mn-caps", children: "REWIND" }),
                    e.jsx("span", { className: "mn-caps r", children: Ae(a) }),
                    e.jsx(x.div, {
                        layoutId: "mn-moon",
                        className: "mn-veil-moon",
                        transition: {
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                        },
                        children: e.jsx("pre", {
                            className: "mn-moon",
                            children: fe(c, 13),
                        }),
                    }),
                    e.jsx(x.div, {
                        className: "mn-veil-year",
                        initial: { opacity: 0, y: 10 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.3 },
                        children: e.jsx(ee, { value: u }),
                    }),
                ],
            }),
            e.jsxs(x.p, {
                className: "mn-veil-sub",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.6 },
                children: [
                    "正在回到 ",
                    In(a),
                    e.jsx("span", { className: "mn-caret", children: "_" }),
                ],
            }),
        ],
    });
}
function Bn({ year: t, age: i }) {
    return e.jsxs(x.div, {
        className: "mn-step",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0.5 } },
        children: [
            [0, 1, 2].map((a) =>
                e.jsx(
                    x.i,
                    {
                        className: "mn-step-ring",
                        initial: { scale: 0.2, opacity: 0.7 },
                        animate: { scale: 3.2, opacity: 0 },
                        transition: {
                            delay: a * 0.28,
                            duration: 1.6,
                            ease: "easeOut",
                        },
                    },
                    a,
                ),
            ),
            e.jsxs(x.p, {
                initial: { opacity: 0, y: 8, letterSpacing: "0.1em" },
                animate: { opacity: 1, y: 0, letterSpacing: "0.32em" },
                transition: { delay: 0.25, duration: 0.9 },
                children: ["你走进了 ", t, " 年"],
            }),
            e.jsxs(x.small, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.7 },
                children: ["以 ", i, " 岁的样子"],
            }),
        ],
    });
}
function Hn({ dream: t }) {
    const [i, a] = h.useState(0.25);
    return (
        h.useEffect(() => {
            const l = Date.now(),
                m = setInterval(() => {
                    const c = Math.min(1, (Date.now() - l) / 1500);
                    (a(0.25 + 0.25 * c), c >= 1 && clearInterval(m));
                }, 50);
            return () => clearInterval(m);
        }, []),
        e.jsxs(x.div, {
            className: "mn-veil",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0, transition: { duration: 0.6 } },
            children: [
                e.jsx(x.div, {
                    className: "mn-keep-sheet",
                    initial: { scale: 1, opacity: 1, borderRadius: 0 },
                    animate: { scale: 0.12, opacity: 0, borderRadius: 200 },
                    transition: { duration: 0.9, ease: [0.6, 0, 0.3, 1] },
                }),
                e.jsx(x.pre, {
                    className: "mn-moon",
                    initial: { opacity: 0, scale: 0.6 },
                    animate: { opacity: 1, scale: 1 },
                    transition: {
                        delay: 0.6,
                        type: "spring",
                        stiffness: 160,
                        damping: 18,
                    },
                    children: fe(i, 11, { earthshine: !1 }),
                }),
                e.jsx(x.p, {
                    className: "mn-wake-t",
                    initial: { opacity: 0, y: 6 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 1.1 },
                    children: t
                        ? "已作为一场梦收进 TA 的记忆"
                        : "已作为过去收进 TA 的记忆",
                }),
            ],
        })
    );
}
function Wn({ name: t, onDone: i }) {
    const [a, l] = h.useState(0.5);
    return (
        h.useEffect(() => {
            const m = Date.now(),
                c = setInterval(() => {
                    const u = Math.min(1, (Date.now() - m) / 2200);
                    (l(0.5 + 0.47 * u), u >= 1 && clearInterval(c));
                }, 50),
                d = setTimeout(i, 3800);
            return () => {
                (clearInterval(c), clearTimeout(d));
            };
        }, []),
        e.jsxs(x.div, {
            className: "mn-veil",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            children: [
                e.jsx("pre", {
                    className: "mn-moon",
                    children: fe(a, 13, { earthshine: !1 }),
                }),
                e.jsxs(x.p, {
                    className: "mn-wake-t",
                    initial: { opacity: 0, y: 6 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 1.6, duration: 0.9 },
                    children: [t, " 醒了"],
                }),
                e.jsx(x.p, {
                    className: "mn-veil-sub",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 2.5 },
                    children: "正在回到聊天",
                }),
            ],
        })
    );
}
const St = ({ onMenu: t }) =>
    t
        ? e.jsx("button", {
              type: "button",
              className: "btn-plain mn-more",
              "aria-label": "这一段的操作",
              onClick: t,
              children: "⋯",
          })
        : null;
function _n(t, i, a = 420) {
    if (!t || t.__mnLong) return;
    t.__mnLong = !0;
    let l = null;
    const m = () => {
        l && (clearTimeout(l.t), (l = null));
    };
    (t.addEventListener("pointerdown", (c) => {
        (m(),
            (l = {
                x: c.clientX,
                y: c.clientY,
                t: setTimeout(() => {
                    var d, u;
                    l = null;
                    try {
                        (d = navigator.vibrate) == null ||
                            d.call(navigator, 12);
                    } catch {}
                    (u = i.current) == null || u.call(i);
                }, a),
            }));
    }),
        t.addEventListener("pointermove", (c) => {
            l && Math.hypot(c.clientX - l.x, c.clientY - l.y) > 8 && m();
        }),
        ["pointerup", "pointercancel", "scroll"].forEach((c) =>
            t.addEventListener(c, m, !0),
        ),
        t.addEventListener("contextmenu", (c) => {
            i.current && c.preventDefault();
        }));
}
function Gn({ s: t, i, fresh: a, label: l, onOpen: m, onMenu: c }) {
    const d = h.useRef(!1),
        u = Ct(() => {
            ((d.current = !0), c());
        });
    return e.jsxs(x.button, {
        ...u,
        className: `btn-plain mn-neg ${a ? "fresh" : ""}`,
        onClick: () => {
            if (d.current) {
                d.current = !1;
                return;
            }
            m();
        },
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0 },
        transition: { delay: 0.05 + i * 0.07, duration: 0.5 },
        whileTap: { scale: 0.96 },
        children: [
            e.jsx("span", {
                role: "button",
                tabIndex: 0,
                className: "mn-more",
                "aria-label": "这一天的操作",
                onClick: (y) => {
                    (y.stopPropagation(), c());
                },
                children: "⋯",
            }),
            e.jsx("span", { className: "mn-neg-no", children: ae(i) }),
            e.jsx("pre", { children: fe(It(t.date), 5, { earthshine: !1 }) }),
            e.jsx("b", { children: t.title || "那年今日" }),
            e.jsx("span", { className: "mn-neg-d", children: le(t.date) }),
            e.jsx("small", { children: l }),
        ],
    });
}
function Yn({ f: t, n: i, photo: a = null, onMenu: l = null }) {
    var T;
    const m = h.useRef(null),
        [c, d] = h.useState(320),
        u = h.useRef(l);
    u.current = l;
    const y = Ct(() => {
            var f;
            return (f = u.current) == null ? void 0 : f.call(u);
        }),
        s = l ? y : {};
    if (t.role === "user")
        return e.jsxs(x.div, {
            ...s,
            className: `mn-note ${t.say || t.act ? "" : "want"} ${l ? "mn-pressable" : ""}`,
            initial: { opacity: 0, y: -18, rotate: 3 },
            animate: { opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 },
            transition: { type: "spring", stiffness: 200, damping: 16 },
            children: [
                e.jsx("i", { className: "mn-tape" }),
                e.jsx(St, { onMenu: l }),
                e.jsx("span", {
                    className: "mn-note-k",
                    children: t.say || t.act ? "YOU · 你" : "WISH · 想看",
                }),
                t.say || t.act
                    ? e.jsxs(e.Fragment, {
                          children: [
                              t.act &&
                                  e.jsx("p", {
                                      className: "mn-note-act",
                                      children: t.act,
                                  }),
                              t.say &&
                                  e.jsxs("p", {
                                      className: "mn-note-say",
                                      children: ["「", t.say, "」"],
                                  }),
                          ],
                      })
                    : e.jsx("p", {
                          className: "mn-note-want",
                          children: t.text,
                      }),
            ],
        });
    if (t.role === "join")
        return e.jsxs("div", {
            className: "mn-joinmark",
            children: [
                e.jsx(x.i, {
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1 },
                    transition: { duration: 0.8 },
                }),
                e.jsxs(x.span, {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.4 },
                    children: [
                        "你以 ",
                        e.jsx("b", { children: t.age }),
                        " 岁的样子走进了这一天",
                    ],
                }),
                e.jsx(x.i, {
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1 },
                    transition: { duration: 0.8 },
                }),
            ],
        });
    const p = String(t.text || "")
        .split(/\n{1,}/)
        .map((f) => f.trim())
        .filter(Boolean);
    return e.jsxs("div", {
        ...s,
        className: `mn-floor ${l ? "mn-pressable" : ""}`,
        children: [
            e.jsx(St, { onMenu: l }),
            e.jsxs(x.p, {
                className: "mn-scene",
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                children: [e.jsx("span", { children: ae(i) }), t.scene || "　"],
            }),
            t.html
                ? e.jsx("iframe", {
                      ref: m,
                      className: "mn-html",
                      title: t.title || "剧场",
                      sandbox: "allow-same-origin",
                      style: { height: c },
                      srcDoc: `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent;font-family:"Songti SC","Noto Serif SC",serif;color:#1c1c1c;overflow-x:hidden}img{max-width:100%}</style>${t.html}`,
                      onLoad: () => {
                          try {
                              const f = m.current.contentDocument;
                              (d(
                                  Math.min(
                                      2400,
                                      f.documentElement.scrollHeight + 8,
                                  ),
                              ),
                                  _n(f, u));
                          } catch {}
                      },
                  })
                : p.map((f, b) =>
                      e.jsx(
                          x.p,
                          {
                              className: "mn-para",
                              initial: {
                                  opacity: 0,
                                  y: 6,
                                  filter: "blur(6px)",
                              },
                              animate: {
                                  opacity: 1,
                                  y: 0,
                                  filter: "blur(0px)",
                              },
                              transition: {
                                  delay: 0.25 + b * 0.28,
                                  duration: 1.2,
                              },
                              children: f,
                          },
                          b,
                      ),
                  ),
            a &&
                ((T = t.photo) == null ? void 0 : T.desc) &&
                e.jsx("div", {
                    className: "mn-photo",
                    children: e.jsx(nn, {
                        variant: "polaroid",
                        className: "mn-pol",
                        src: t.photo.ref || "",
                        desc: t.photo.desc,
                        genKey: a.key,
                        caption: a.caption,
                        label: "那年的照片",
                        onRegen: a.can ? () => a.shoot(t.photo.desc) : void 0,
                        onDescChange: a.can
                            ? (f) => a.shoot(f, { edited: !0 })
                            : void 0,
                    }),
                }),
        ],
    });
}
function je({ open: t, onClose: i, title: a, no: l, children: m }) {
    return (
        kt(t, i),
        e.jsx(re, {
            children:
                t &&
                e.jsx(x.div, {
                    className: "mn-modal-bg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    onClick: i,
                    children: e.jsxs(x.div, {
                        className: "mn-modal",
                        onClick: (c) => c.stopPropagation(),
                        initial: { opacity: 0, y: 26, rotate: -1.4 },
                        animate: { opacity: 1, y: 0, rotate: -0.4 },
                        exit: { opacity: 0, y: 16 },
                        transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 26,
                        },
                        children: [
                            e.jsx("i", { className: "mn-tape" }),
                            e.jsxs("div", {
                                className: "mn-modal-h",
                                children: [
                                    e.jsx("b", { children: a }),
                                    e.jsx("span", { children: l }),
                                ],
                            }),
                            m,
                        ],
                    }),
                }),
        })
    );
}
const V = ({ cn: t, en: i, children: a }) =>
    e.jsxs("label", {
        className: "mn-field",
        children: [
            e.jsxs("span", {
                className: "mn-info-k",
                children: [e.jsx("b", { children: i }), t],
            }),
            a,
        ],
    });
function Kn({ open: t, onCancel: i, onSend: a, no: l }) {
    const [m, c] = h.useState(""),
        [d, u] = h.useState("");
    h.useEffect(() => {
        t && (c(""), u(""));
    }, [t]);
    const y = m.trim() || d.trim();
    return e.jsxs(je, {
        open: t,
        onClose: i,
        title: "你的这一步",
        no: l,
        children: [
            e.jsx("p", {
                className: "mn-modal-s",
                children: "写下你在这一天里做的事和说的话，可以只写一项。",
            }),
            e.jsxs("div", {
                className: "mn-form",
                children: [
                    e.jsx(V, {
                        cn: "动作",
                        en: "ACTION",
                        children: e.jsx("textarea", {
                            rows: 2,
                            value: d,
                            maxLength: 200,
                            autoFocus: !0,
                            placeholder: "你做的事",
                            onChange: (s) => u(s.target.value),
                        }),
                    }),
                    e.jsx(V, {
                        cn: "对话",
                        en: "LINE",
                        children: e.jsx("textarea", {
                            rows: 2,
                            value: m,
                            maxLength: 200,
                            placeholder: "你说的话",
                            onChange: (s) => c(s.target.value),
                        }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "mn-modal-act",
                children: [
                    e.jsx("button", {
                        className: "btn-plain mn-txt",
                        onClick: i,
                        children: "取消",
                    }),
                    e.jsxs("button", {
                        className: "btn-plain mn-box",
                        disabled: !y,
                        onClick: () => a({ say: m.trim(), act: d.trim() }),
                        children: [
                            e.jsx("span", { children: "写进这一天" }),
                            e.jsx("i", { children: "→" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
const Un = (t) => {
    const i = String(t || "")
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/\son\w+="[^"]*"/gi, "")
        .trim();
    return { html: i, text: Te(i) };
};
function Jn({ open: t, f: i, no: a, onCancel: l, onSave: m }) {
    const [c, d] = h.useState(""),
        [u, y] = h.useState(""),
        [s, p] = h.useState("");
    h.useEffect(() => {
        t && i && (d(i.html || i.text || ""), y(i.say || ""), p(i.act || ""));
    }, [t, i]);
    const T = (i == null ? void 0 : i.role) === "user" && (i.say || i.act),
        f = !!(i != null && i.html),
        b = T ? u.trim() || s.trim() : c.trim();
    return e.jsxs(je, {
        open: t,
        onClose: l,
        title: "改这一段",
        no: a,
        children: [
            e.jsx("div", {
                className: "mn-form",
                children: T
                    ? e.jsxs(e.Fragment, {
                          children: [
                              e.jsx(V, {
                                  cn: "动作",
                                  en: "ACTION",
                                  children: e.jsx("textarea", {
                                      rows: 2,
                                      value: s,
                                      maxLength: 200,
                                      onChange: ($) => p($.target.value),
                                  }),
                              }),
                              e.jsx(V, {
                                  cn: "对话",
                                  en: "LINE",
                                  children: e.jsx("textarea", {
                                      rows: 2,
                                      value: u,
                                      maxLength: 200,
                                      onChange: ($) => y($.target.value),
                                  }),
                              }),
                          ],
                      })
                    : e.jsx(V, {
                          cn:
                              (i == null ? void 0 : i.role) === "user"
                                  ? "想看"
                                  : f
                                    ? "页面代码"
                                    : "正文",
                          en: f ? "HTML" : "TEXT",
                          children: e.jsx("textarea", {
                              className: `mn-edit-ta ${f ? "code" : ""}`,
                              spellCheck: !f,
                              rows:
                                  (i == null ? void 0 : i.role) === "user"
                                      ? 3
                                      : 12,
                              value: c,
                              onChange: ($) => d($.target.value),
                          }),
                      }),
            }),
            e.jsxs("div", {
                className: "mn-modal-act",
                children: [
                    e.jsx("button", {
                        className: "btn-plain mn-txt",
                        onClick: l,
                        children: "取消",
                    }),
                    e.jsxs("button", {
                        className: "btn-plain mn-box",
                        disabled: !b,
                        onClick: () =>
                            m(
                                T
                                    ? {
                                          say: u.trim(),
                                          act: s.trim(),
                                          text: [
                                              s.trim() && `（${s.trim()}）`,
                                              u.trim() && `“${u.trim()}”`,
                                          ]
                                              .filter(Boolean)
                                              .join(" "),
                                      }
                                    : f
                                      ? Un(c)
                                      : { text: c.trim() },
                            ),
                        children: [
                            e.jsx("span", { children: "保存" }),
                            e.jsx("i", { children: "→" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Xn({
    open: t,
    year: i,
    defAge: a,
    maxAge: l,
    onCancel: m,
    onJoin: c,
}) {
    const [d, u] = h.useState(a),
        [y, s] = h.useState(""),
        [p, T] = h.useState(""),
        [f, b] = h.useState("");
    return (
        h.useEffect(() => {
            t && (u(a), s(""), T(""), b(""));
        }, [t]),
        e.jsxs(je, {
            open: t,
            onClose: m,
            title: "加入这一天",
            no: i,
            children: [
                e.jsxs("p", {
                    className: "mn-modal-s",
                    children: [
                        "你将以下面的年龄出现在 ",
                        i,
                        " 年。加入后，这一天收进记忆时会成为 TA 做的一场梦。",
                    ],
                }),
                e.jsxs("div", {
                    className: "mn-form",
                    children: [
                        e.jsx(V, {
                            cn: "年龄",
                            en: "AGE",
                            children: e.jsxs("span", {
                                className: "mn-age",
                                children: [
                                    e.jsx("input", {
                                        type: "range",
                                        min: 3,
                                        max: l,
                                        value: d,
                                        onChange: ($) =>
                                            u(Number($.target.value)),
                                    }),
                                    e.jsx("b", {
                                        children: e.jsx(ee, { value: d }),
                                    }),
                                ],
                            }),
                        }),
                        e.jsx(V, {
                            cn: "样子",
                            en: "LOOK",
                            children: e.jsx("input", {
                                value: y,
                                maxLength: 80,
                                placeholder: "当时的样子（选填）",
                                onChange: ($) => s($.target.value),
                            }),
                        }),
                        e.jsx(V, {
                            cn: "动作",
                            en: "ACTION",
                            children: e.jsx("textarea", {
                                rows: 2,
                                value: f,
                                maxLength: 200,
                                placeholder: "走进去时做的事（选填）",
                                onChange: ($) => b($.target.value),
                            }),
                        }),
                        e.jsx(V, {
                            cn: "对话",
                            en: "LINE",
                            children: e.jsx("textarea", {
                                rows: 2,
                                value: p,
                                maxLength: 200,
                                placeholder: "走进去时说的话（选填）",
                                onChange: ($) => T($.target.value),
                            }),
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "mn-modal-act",
                    children: [
                        e.jsx("button", {
                            className: "btn-plain mn-txt",
                            onClick: m,
                            children: "取消",
                        }),
                        e.jsxs("button", {
                            className: "btn-plain mn-box",
                            onClick: () =>
                                c({
                                    age: d,
                                    look: y.trim(),
                                    say: p.trim(),
                                    act: f.trim(),
                                }),
                            children: [
                                e.jsx("span", { children: "走进去" }),
                                e.jsx("i", { children: "→" }),
                            ],
                        }),
                    ],
                }),
            ],
        })
    );
}
function $e({
    open: t,
    onCancel: i,
    title: a,
    no: l,
    sub: m,
    opts: c,
    onPick: d,
}) {
    return e.jsxs(je, {
        open: t,
        onClose: i,
        title: a,
        no: l,
        children: [
            m && e.jsx("p", { className: "mn-modal-s", children: m }),
            e.jsx("div", {
                className: "mn-opts",
                children: c.map(([u, y, s, p], T) =>
                    e.jsxs(
                        x.button,
                        {
                            className: `btn-plain mn-opt ${p ? "on" : ""}`,
                            onClick: () => d(u),
                            initial: { opacity: 0, x: -8 },
                            animate: { opacity: 1, x: 0 },
                            transition: { delay: 0.06 + T * 0.06 },
                            children: [
                                e.jsx("span", { children: ae(T) }),
                                e.jsx("b", { children: y }),
                                s && e.jsx("small", { children: s }),
                                e.jsx("i", { children: "→" }),
                            ],
                        },
                        u,
                    ),
                ),
            }),
            e.jsx("div", {
                className: "mn-modal-act",
                children: e.jsx("button", {
                    className: "btn-plain mn-txt",
                    onClick: i,
                    children: "取消",
                }),
            }),
        ],
    });
}
function qn({
    open: t,
    onClose: i,
    state: a,
    char: l,
    settings: m,
    onSet: c,
    photo: d = "off",
    canPhoto: u = !1,
    onPhoto: y,
}) {
    var ce;
    const s = sn(m),
        p = (j) => c({ ...s, ...j, custom: !0 }),
        T = ((ce = a.offlinePresets) == null ? void 0 : ce.style) || [],
        f = l ? At(a, l, "offline") : [],
        b = (a.worldbook || []).filter((j) => j.enabled !== !1),
        [$, E] = h.useState(s.styleText || ""),
        [Y, H] = h.useState(""),
        [M, A] = h.useState("");
    h.useEffect(() => {
        t &&
            (E(s.styleText || ""),
            H(
                typeof s.words == "number" && !ft.some(([j]) => j === s.words)
                    ? String(s.words)
                    : "",
            ),
            A(""));
    }, [t]);
    const R = [
            ["offline", "沿用线下"],
            ...T.map((j) => [j.id, j.name]),
            ["custom", "自定义"],
        ],
        _ = f.map((j) => j.id),
        K = new Set(_),
        J = $t(s, _),
        v = s.wbOffline !== !1,
        W = b.reduce((j, O) => {
            const D = O.category || "未分类";
            return ((j[D] = j[D] || []).push(O), j);
        }, {}),
        L = (j, O) => {
            v && K.has(j.id)
                ? p({
                      wbOff: O
                          ? (s.wbOff || []).filter((D) => D !== j.id)
                          : [...new Set([...(s.wbOff || []), j.id])],
                  })
                : p({
                      wbIds: O
                          ? [...new Set([...(s.wbIds || []), j.id])]
                          : (s.wbIds || []).filter((D) => D !== j.id),
                  });
        },
        X = (j, O) => {
            const D = j.filter((I) => v && K.has(I.id)).map((I) => I.id),
                U = j.filter((I) => !(v && K.has(I.id))).map((I) => I.id);
            p({
                wbOff: O
                    ? (s.wbOff || []).filter((I) => !D.includes(I))
                    : [...new Set([...(s.wbOff || []), ...D])],
                wbIds: O
                    ? [...new Set([...(s.wbIds || []), ...U])]
                    : (s.wbIds || []).filter((I) => !U.includes(I)),
            });
        },
        P = () => {
            (s.style === "custom" && p({ styleText: $.trim() }), i());
        },
        te = ({ list: j, value: O, onPick: D }) =>
            e.jsx("span", {
                className: "mn-chips",
                children: j.map(([U, I]) =>
                    e.jsx(
                        "button",
                        {
                            type: "button",
                            className: `btn-plain mn-chip ${O === U ? "on" : ""}`,
                            onClick: () => D(U),
                            children: I,
                        },
                        U,
                    ),
                ),
            });
    return e.jsxs(je, {
        open: t,
        onClose: P,
        title: "线下设置",
        no: "SETTINGS",
        children: [
            e.jsx("p", {
                className: "mn-modal-s",
                children:
                    "月相按线下的写法来写。这里可以单独调整，没改过的一律沿用线下设置。",
            }),
            e.jsxs("div", {
                className: "mn-form",
                children: [
                    e.jsxs("div", {
                        className: "mn-field col",
                        children: [
                            e.jsxs("span", {
                                className: "mn-info-k",
                                children: [
                                    e.jsx("b", { children: "STYLE" }),
                                    "文风",
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mn-field-v",
                                children: [
                                    e.jsx(te, {
                                        list: R,
                                        value: s.style,
                                        onPick: (j) => p({ style: j }),
                                    }),
                                    s.style === "custom" &&
                                        e.jsx("textarea", {
                                            rows: 3,
                                            value: $,
                                            maxLength: 1200,
                                            placeholder: "描述你想要的文风",
                                            onChange: (j) => E(j.target.value),
                                            onBlur: () =>
                                                p({ styleText: $.trim() }),
                                        }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mn-field col",
                        children: [
                            e.jsxs("span", {
                                className: "mn-info-k",
                                children: [
                                    e.jsx("b", { children: "LENGTH" }),
                                    "字数",
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mn-field-v",
                                children: [
                                    e.jsx(te, {
                                        list: [
                                            ["offline", "沿用线下"],
                                            ...ft.map(([j, O]) => [
                                                j,
                                                `${O} · ${j}`,
                                            ]),
                                        ],
                                        value: s.words,
                                        onPick: (j) => {
                                            (H(""), p({ words: j }));
                                        },
                                    }),
                                    e.jsx("input", {
                                        inputMode: "numeric",
                                        value: Y,
                                        placeholder: "自定义字数，如 700",
                                        onChange: (j) =>
                                            H(
                                                j.target.value
                                                    .replace(/\D/g, "")
                                                    .slice(0, 4),
                                            ),
                                        onBlur: () =>
                                            Y && p({ words: Number(Y) }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mn-field col",
                        children: [
                            e.jsxs("span", {
                                className: "mn-info-k",
                                children: [
                                    e.jsx("b", { children: "POV" }),
                                    "视角",
                                ],
                            }),
                            e.jsx("div", {
                                className: "mn-field-v",
                                children: e.jsx(te, {
                                    list: [
                                        ["offline", "沿用线下"],
                                        ["first", "第一人称"],
                                        ["second", "第二人称"],
                                        ["third", "第三人称"],
                                    ],
                                    value: s.pov,
                                    onPick: (j) => p({ pov: j }),
                                }),
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mn-field col",
                        children: [
                            e.jsxs("span", {
                                className: "mn-info-k",
                                children: [
                                    e.jsx("b", { children: "PHOTO" }),
                                    "配图",
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mn-field-v",
                                children: [
                                    e.jsx(te, {
                                        list: an,
                                        value: d,
                                        onPick: (j) =>
                                            y == null ? void 0 : y(j),
                                    }),
                                    e.jsx("small", {
                                        className: "mn-wb-empty",
                                        children: u
                                            ? jt[d] || jt.off
                                            : "开启「API 设置 → 生图」后可用。",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mn-field col",
                        children: [
                            e.jsxs("span", {
                                className: "mn-info-k",
                                children: [
                                    e.jsx("b", { children: "LORE" }),
                                    "世界书",
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mn-field-v",
                                children: [
                                    e.jsxs("button", {
                                        type: "button",
                                        className: "btn-plain mn-wb-row",
                                        onClick: () => p({ wbOffline: !v }),
                                        children: [
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx("b", {
                                                        children:
                                                            "沿用线下的绑定",
                                                    }),
                                                    e.jsx("small", {
                                                        children: f.length
                                                            ? `${new Set(f.map((j) => j.category || "未分类")).size} 本 · ${f.length} 条，可在下面逐条关闭`
                                                            : "线下未绑定世界书",
                                                    }),
                                                ],
                                            }),
                                            e.jsx("i", {
                                                className: `mn-sw ${v ? "on" : ""}`,
                                            }),
                                        ],
                                    }),
                                    Object.entries(W).map(([j, O]) => {
                                        const D = O.filter((I) =>
                                                J.has(I.id),
                                            ).length,
                                            U = M === j;
                                        return e.jsxs(
                                            zt.Fragment,
                                            {
                                                children: [
                                                    e.jsxs("div", {
                                                        className: "mn-wb-row",
                                                        children: [
                                                            e.jsxs("button", {
                                                                type: "button",
                                                                className:
                                                                    "btn-plain mn-wb-book",
                                                                onClick: () =>
                                                                    A(
                                                                        U
                                                                            ? ""
                                                                            : j,
                                                                    ),
                                                                children: [
                                                                    e.jsxs(
                                                                        "b",
                                                                        {
                                                                            children:
                                                                                [
                                                                                    j,
                                                                                    e.jsx(
                                                                                        "em",
                                                                                        {
                                                                                            className:
                                                                                                U
                                                                                                    ? "on"
                                                                                                    : "",
                                                                                            children:
                                                                                                "›",
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    e.jsx(
                                                                        "small",
                                                                        {
                                                                            children:
                                                                                D &&
                                                                                D <
                                                                                    O.length
                                                                                    ? `部分 · 已开启 ${D} / ${O.length} 条`
                                                                                    : D
                                                                                      ? `已开启 ${D} 条`
                                                                                      : `${O.length} 条`,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            e.jsx("button", {
                                                                type: "button",
                                                                className:
                                                                    "btn-plain",
                                                                "aria-label": `${j} 开关`,
                                                                onClick: () =>
                                                                    X(O, !D),
                                                                children: e.jsx(
                                                                    "i",
                                                                    {
                                                                        className: `mn-sw ${D ? "on" : ""}`,
                                                                    },
                                                                ),
                                                            }),
                                                        ],
                                                    }),
                                                    U &&
                                                        O.map((I) =>
                                                            e.jsxs(
                                                                "button",
                                                                {
                                                                    type: "button",
                                                                    className:
                                                                        "btn-plain mn-wb-row sub",
                                                                    onClick:
                                                                        () =>
                                                                            L(
                                                                                I,
                                                                                !J.has(
                                                                                    I.id,
                                                                                ),
                                                                            ),
                                                                    children: [
                                                                        e.jsxs(
                                                                            "span",
                                                                            {
                                                                                children:
                                                                                    [
                                                                                        e.jsx(
                                                                                            "b",
                                                                                            {
                                                                                                children:
                                                                                                    I.name ||
                                                                                                    "未命名条目",
                                                                                            },
                                                                                        ),
                                                                                        v &&
                                                                                        K.has(
                                                                                            I.id,
                                                                                        )
                                                                                            ? e.jsx(
                                                                                                  "small",
                                                                                                  {
                                                                                                      children:
                                                                                                          "线下已绑定",
                                                                                                  },
                                                                                              )
                                                                                            : null,
                                                                                    ],
                                                                            },
                                                                        ),
                                                                        e.jsx(
                                                                            "i",
                                                                            {
                                                                                className: `mn-sw ${J.has(I.id) ? "on" : ""}`,
                                                                            },
                                                                        ),
                                                                    ],
                                                                },
                                                                I.id,
                                                            ),
                                                        ),
                                                ],
                                            },
                                            j,
                                        );
                                    }),
                                    !b.length &&
                                        e.jsx("small", {
                                            className: "mn-wb-empty",
                                            children: "还没有世界书。",
                                        }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "mn-modal-act",
                children: [
                    e.jsxs("span", {
                        className: "mn-txt dim",
                        children: ["已开启 ", J.size, " 条世界书"],
                    }),
                    e.jsxs("button", {
                        className: "btn-plain mn-box",
                        onClick: P,
                        children: [
                            e.jsx("span", { children: "完成" }),
                            e.jsx("i", { children: "→" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function as({ onBack: t, onOpenChat: i }) {
    var st, at, it, ot, lt, rt, ct, dt, mt, ht;
    const { state: a, patch: l, patchChar: m } = Vt(),
        c = Qt(),
        d = a.characters || [],
        [u, y] = h.useState(() => {
            var n;
            return (
                a.activeCharId || ((n = d[0]) == null ? void 0 : n.id) || null
            );
        }),
        s = d.find((n) => n.id === u) || d[0] || null,
        p = h.useMemo(() => Date.now(), []),
        T = (((st = a.moon) == null ? void 0 : st.stories) || [])
            .filter((n) => n.charId === (s == null ? void 0 : s.id))
            .sort((n, r) => r.createdAt - n.createdAt),
        f = ke(s),
        b = ke(a.me),
        $ = Math.max(3, Math.min(40, f ? f - 4 : 30)),
        [E, Y] = h.useState(Math.min(10, $)),
        [H, M] = h.useState(null),
        [A, R] = h.useState(null),
        [_, K] = h.useState(""),
        [J, v] = h.useState(!1),
        [W, L] = h.useState(!1),
        [X, P] = h.useState(!1),
        [te, ce] = h.useState(null),
        [j, O] = h.useState(null),
        [D, U] = h.useState(!1),
        [I, ze] = h.useState(null),
        [Mt, Ce] = h.useState(!1),
        ye = h.useRef(null),
        Ve = h.useRef(null),
        Qe = fn(0),
        Ot = jn(Qe, (n) => Math.min(60, n * 0.18)),
        Ze = h.useRef(null);
    (h.useEffect(
        () => () => {
            var n;
            return (n = ye.current) == null ? void 0 : n.abort();
        },
        [],
    ),
        h.useEffect(() => {
            M(null);
        }, [s == null ? void 0 : s.id]));
    const ne = bn(E, p),
        ie = Et(ne.getTime()),
        ge = Xe(ie),
        o = H
            ? (((at = a.moon) == null ? void 0 : at.stories) || []).find(
                  (n) => n.id === H,
              )
            : null;
    kt(!!o, () => M(null));
    const Q = (n, r) =>
            l((g) => {
                var N;
                return {
                    moon: {
                        ...(g.moon || {}),
                        stories: (
                            ((N = g.moon) == null ? void 0 : N.stories) || []
                        ).map((w) =>
                            w.id === n
                                ? {
                                      ...w,
                                      ...(typeof r == "function" ? r(w) : r),
                                  }
                                : w,
                        ),
                    },
                };
            }),
        Ee = () =>
            setTimeout(() => {
                const n = Ve.current;
                n && n.scrollTo({ top: n.scrollHeight, behavior: "smooth" });
            }, 120),
        Ie = (it = a.moon) == null ? void 0 : it.settings,
        Dt = xn(a, Ie),
        Lt = (() => {
            const n = $t(Ie, s ? At(a, s, "offline").map((r) => r.id) : []);
            return (a.worldbook || []).filter(
                (r) => r.enabled !== !1 && n.has(r.id),
            );
        })(),
        [Rt, Me] = h.useState(!1),
        Oe = async (n, r = "") => {
            var C;
            const g = [
                ...new Set(
                    ["offline", "chat"]
                        .map((k) => Z.usableLane(pe(a, k)))
                        .filter((k) => (k == null ? void 0 : k.baseUrl)),
                ),
            ];
            if (!g.length)
                throw new Error("请先在「设置 → 模型与 API」中配置模型通道。");
            const N = [
                ...ln(a, s, { worldbook: Lt, past: r ? { date: r } : null }),
                ...n,
                rn(a, s),
                {
                    role: "user",
                    content:
                        "(System note: write the JSON described in the task above, as yourself. JSON only.)",
                },
            ].filter(Boolean);
            ((C = ye.current) == null || C.abort(),
                (ye.current = new AbortController()));
            let w = null;
            for (const k of g)
                try {
                    let S = null;
                    const F = await Z.chat(k, N, {
                        signal: ye.current.signal,
                        temperature: 0.9,
                        _keepAlive: !0,
                        _onSent: (G) => {
                            S || (S = G);
                        },
                    });
                    S &&
                        cn(
                            {
                                tag: "月相",
                                char: xe(s),
                                model:
                                    (F == null ? void 0 : F.model) ||
                                    (k == null ? void 0 : k.model) ||
                                    "",
                            },
                            S,
                        );
                    const B = yt(
                        gt(String((F == null ? void 0 : F.content) || "")),
                    );
                    if (B && typeof B == "object") return B;
                    w = new Error("返回内容无法解析，请重试。");
                } catch (S) {
                    if ((S == null ? void 0 : S.name) === "AbortError") throw S;
                    w = S;
                }
            throw w || new Error("生成失败，请重试。");
        },
        De = Sn((ot = a.moon) == null ? void 0 : ot.photo),
        oe = !!s && Zt(a, "offline", s.id),
        Ne = h.useRef(a);
    Ne.current = a;
    const Le = (n, r, g) =>
            Q(n, (N) => ({
                floors: N.floors.map((w) =>
                    w.at === r && w.role === "char" ? { ...w, ...g } : w,
                ),
            })),
        de = (n, r, g = "", { compose: N = !1, edited: w = !1 } = {}) => {
            if (!oe || !n) return;
            const C = n.floors || [],
                k = C.findIndex((z) => z.at === r && z.role === "char"),
                S = C[k];
            if (!S) return;
            const F = String(n.date || "").slice(0, 4),
                B = g || "正在整理画面描述";
            let G = g;
            (Le(n.id, r, {
                photo: { desc: B, ...(w ? { edited: !0 } : null) },
            }),
                dn({
                    key: `moon-img:${n.id}:${r}`,
                    desc: `${F} 年，${B}`,
                    charId: s.id,
                    withMe: n.whose === "together" || !!n.joined,
                    albumOwner: s.id,
                    orient: "landscape",
                    context: { text: Ge(S.text, 600) },
                    getState: () => Ne.current,
                    fallback: N ? `${F} 年，${g || mn(S.text)}` : "",
                    compose: N
                        ? async (z) => {
                              const Se = Ne.current,
                                  Xt = C.slice(Math.max(0, k - 2), k)
                                      .filter((_e) => _e.role === "char")
                                      .map((_e) => Ge(_e.text, 700)).join(`

`),
                                  qt =
                                      Z.usableLane(pe(Se, "offline")) ||
                                      Z.usableLane(pe(Se, "chat")),
                                  We = await Z.chat(
                                      qt,
                                      hn({
                                          passage: `（${n.date}，${F} 年）
${Ge(S.text, 2400)}`,
                                          earlier: Xt,
                                          hint: g,
                                          charName: ut(s),
                                          meName: xt(Se.me),
                                          note: pn(un(Se)),
                                      }),
                                      {
                                          _noFloor: !0,
                                          max_tokens: 500,
                                          temperature: 0.5,
                                          signal: z,
                                          task: "月相 · 照片描述",
                                      },
                                  ),
                                  pt = String(
                                      (We == null ? void 0 : We.content) || "",
                                  )
                                      .replace(/```[a-z]*|```/g, "")
                                      .trim()
                                      .slice(0, 400);
                              return pt ? `${F} 年，${pt}` : "";
                          }
                        : null,
                    onDesc: (z) => {
                        ((G = z.replace(/^\d{4} 年，/, "")),
                            Le(n.id, r, { photo: { desc: G } }));
                    },
                    apply: (z) =>
                        Le(n.id, r, {
                            photo: {
                                desc: G || B,
                                ref: z,
                                ...(w ? { edited: !0 } : null),
                            },
                        }),
                }));
        },
        Ft = (n, r) => {
            if (r.role !== "char") return null;
            const [, g, N] = String(n.date || "").split("-");
            return {
                key: `moon-img:${n.id}:${r.at}`,
                caption: `那年 · ${Number(g) || ""} 月 ${Number(N) || ""} 日`,
                can: oe,
                shoot: (w, C) => {
                    var k, S;
                    return de(
                        ((S =
                            (k = Ne.current.moon) == null
                                ? void 0
                                : k.stories) == null
                            ? void 0
                            : S.find((F) => F.id === n.id)) || n,
                        r.at,
                        w,
                        C,
                    );
                },
            };
        },
        Pt = () => {
            var g;
            if (!o) return;
            if (!oe) {
                c("开启「API 设置 → 生图」后可用");
                return;
            }
            const n = [...o.floors].reverse().find((N) => N.role === "char");
            if (!n) {
                c("还没有可以配图的段落");
                return;
            }
            const r =
                (g = n.photo) != null &&
                g.desc &&
                n.photo.desc !== "正在整理画面描述"
                    ? n.photo.desc
                    : "";
            de(o, n.at, r, { compose: !r });
        },
        we = {
            charName: ut(s),
            meName: xt(a.me),
            writing: Dt,
            photo: oe ? De : "off",
        },
        et =
            ((lt = a.moon) == null ? void 0 : lt.format) === "html"
                ? "html"
                : "prose",
        Bt = async () => {
            var g;
            const n = {
                id: En(),
                charId: s.id,
                createdAt: Date.now(),
                yearsBack: E,
                date: ue(ne),
                whose: null,
                joined: null,
                charAge: f != null ? f - E : null,
                meAge: b != null ? b - E : null,
                format: et,
                title: "",
                floors: [],
                endedAs: null,
            };
            R("go");
            const r = Date.now();
            try {
                const N = await Oe(Ue({ ...n, ...we }), n.date),
                    w = Je(N, et);
                if (!w) throw new Error("这一次没有生成内容，请重试。");
                await new Promise((k) =>
                    setTimeout(k, Math.max(0, 3200 - (Date.now() - r))),
                );
                const C = {
                    ...n,
                    whose: $n(N, s),
                    title: w.title || "那年今日",
                    floors: [w],
                };
                (l((k) => {
                    var S;
                    return {
                        moon: {
                            ...(k.moon || {}),
                            stories: [
                                ...(((S = k.moon) == null
                                    ? void 0
                                    : S.stories) || []),
                                C,
                            ],
                        },
                    };
                }),
                    M(n.id),
                    (g = w.photo) != null &&
                        g.desc &&
                        setTimeout(() => de(C, w.at, w.photo.desc), 0));
            } catch (N) {
                (N == null ? void 0 : N.name) !== "AbortError" &&
                    c(N.message || "生成失败", "error");
            } finally {
                R(null);
            }
        },
        me = async ({
            joinNow: n = !1,
            joined: r = null,
            turn: g = null,
        } = {}) => {
            var F;
            if (!o) return;
            const N = (g == null ? void 0 : g.say) || "",
                w = (g == null ? void 0 : g.act) || "",
                C = g
                    ? [w && `（${w}）`, N && `“${N}”`].filter(Boolean).join(" ")
                    : _.trim(),
                k = g
                    ? N || w
                        ? {
                              role: "user",
                              say: N,
                              act: w,
                              text: C,
                              at: Date.now(),
                          }
                        : null
                    : C
                      ? { role: "user", text: C, at: Date.now() }
                      : null,
                S = r ? { ...o, joined: r } : o;
            (R("more"), Ee());
            try {
                const B = await Oe(
                        Ue({
                            ...S,
                            floors: S.floors,
                            herLine: C,
                            title: S.title,
                            joinNow: n,
                            ...we,
                        }),
                        S.date,
                    ),
                    G = Je(B, S.format);
                if (!G) throw new Error("这一段没有生成内容，请重试。");
                (Q(o.id, (z) => ({
                    ...(r ? { joined: r, meAge: r.age, meLook: r.look } : null),
                    floors: [
                        ...z.floors,
                        ...(r
                            ? [{ role: "join", age: r.age, at: Date.now() }]
                            : []),
                        ...(k ? [k] : []),
                        G,
                    ],
                })),
                    (F = G.photo) != null &&
                        F.desc &&
                        setTimeout(
                            () =>
                                de(
                                    { ...S, floors: [...S.floors, G] },
                                    G.at,
                                    G.photo.desc,
                                ),
                            0,
                        ),
                    g || K(""),
                    Ee());
            } catch (B) {
                (B == null ? void 0 : B.name) !== "AbortError" &&
                    c(B.message || "生成失败", "error");
            } finally {
                R(null);
            }
        },
        [se, Re] = h.useState(-1),
        [be, Fe] = h.useState(null),
        Pe = (n) => {
            var g;
            const r = (((g = a.moon) == null ? void 0 : g.stories) || []).find(
                (N) => N.id === n,
            );
            r &&
                window.confirm(
                    `删除「${r.title || "那年今日"}」这一天？删除后不能恢复。${r.entryId ? "已经收进 TA 记忆的那一条不受影响，要删去记忆里删。" : ""}`,
                ) &&
                (H === n && M(null),
                l((N) => {
                    var w;
                    return {
                        moon: {
                            ...(N.moon || {}),
                            stories: (
                                ((w = N.moon) == null ? void 0 : w.stories) ||
                                []
                            ).filter((C) => C.id !== n),
                        },
                    };
                }),
                c("已删除这一天"));
        },
        [he, Be] = h.useState(-1),
        tt = o ? o.floors.map((n) => n.role).lastIndexOf("char") : -1,
        Ht = async (n) => {
            var C;
            if (!o || n !== tt) return;
            const r = o.floors[n - 1],
                g = (r == null ? void 0 : r.role) === "user" ? n - 1 : n,
                N =
                    (r == null ? void 0 : r.role) === "user"
                        ? r.text ||
                          [r.act && `（${r.act}）`, r.say && `“${r.say}”`]
                              .filter(Boolean)
                              .join(" ")
                        : "",
                w = o.floors[n];
            (R("more"), Ee());
            try {
                const k = await Oe(
                        Ue({
                            ...o,
                            floors: o.floors.slice(0, g),
                            herLine: N,
                            title: o.title,
                            joinNow: !1,
                            ...we,
                        }),
                        o.date,
                    ),
                    S = Je(k, o.format);
                if (!S) throw new Error("这一段没有生成内容，请重试。");
                (Q(o.id, (F) => ({
                    floors: F.floors.map((B, G) =>
                        G === n && B.at === w.at ? S : B,
                    ),
                })),
                    (C = S.photo) != null &&
                        C.desc &&
                        setTimeout(
                            () =>
                                de(
                                    {
                                        ...o,
                                        floors: [...o.floors.slice(0, n), S],
                                    },
                                    S.at,
                                    S.photo.desc,
                                ),
                            0,
                        ));
            } catch (k) {
                (k == null ? void 0 : k.name) !== "AbortError" &&
                    c(k.message || "生成失败", "error");
            } finally {
                R(null);
            }
        },
        Wt = (n) => {
            var g;
            const r =
                (g = o == null ? void 0 : o.floors[n]) == null ? void 0 : g.at;
            r != null &&
                Q(o.id, (N) => ({
                    floors: N.floors.filter((w, C) => !(C === n && w.at === r)),
                }));
        },
        _t = (n, r) => {
            var N;
            const g =
                (N = o == null ? void 0 : o.floors[n]) == null ? void 0 : N.at;
            g != null &&
                (Q(o.id, (w) => ({
                    floors: w.floors.map((C, k) =>
                        k === n && C.at === g ? { ...C, ...r, edited: !0 } : C,
                    ),
                })),
                Be(-1));
        },
        Gt = (n) => {
            const r = se;
            (Re(-1),
                n === "edit"
                    ? Be(r)
                    : n === "redo"
                      ? Ht(r)
                      : n === "del" &&
                        window.confirm("删除这一段？删除后不能恢复。") &&
                        Wt(r));
        },
        Yt = (n) => {
            L(!1);
            const r = { age: n.age, look: n.look, at: o.floors.length };
            (ce({ year: o.date.slice(0, 4), age: n.age }),
                setTimeout(() => ce(null), 2e3),
                me({
                    joinNow: !0,
                    joined: r,
                    turn: { say: n.say, act: n.act },
                }));
        },
        Kt = async (n) => {
            if ((v(!1), !!o)) {
                if (n === "none") {
                    (Q(o.id, { endedAs: "none" }),
                        c("这一天留在月相里，不会收进 TA 的记忆"));
                    return;
                }
                R("end");
                try {
                    const r =
                            Z.usableLane(pe(a, "memory")) ||
                            Z.usableLane(pe(a, "chat")),
                        g = await Z.chat(r, An(o, we), {
                            temperature: 0.6,
                            task:
                                n === "dream"
                                    ? "月相 · 写成梦"
                                    : "月相 · 写进过去",
                        }),
                        N = Tn(
                            o,
                            yt(
                                gt(
                                    String(
                                        (g == null ? void 0 : g.content) || "",
                                    ),
                                ),
                            ),
                        );
                    if (!N) throw new Error("未能生成记忆，请重试。");
                    (m(s.id, (w) => ({
                        ...on(w, N),
                        ...(n === "dream"
                            ? {
                                  dreamTalk: {
                                      at: Date.now(),
                                      text: N.text.replace(/^（[^）]*）/, ""),
                                      moonId: o.id,
                                  },
                              }
                            : null),
                    })),
                        Q(o.id, { endedAs: n, entryId: N.id }),
                        O(n),
                        setTimeout(() => {
                            (O(null),
                                n === "dream"
                                    ? U(!0)
                                    : (ze(o.id),
                                      M(null),
                                      setTimeout(() => ze(null), 2400)));
                        }, 2600));
                } catch (r) {
                    c(r.message || "未能收进记忆", "error");
                } finally {
                    R(null);
                }
            }
        };
    if (!s)
        return e.jsxs("div", {
            className: "pk mn",
            children: [
                e.jsx("div", {
                    className: "mn-top",
                    children: e.jsx("button", {
                        className: "btn-plain mn-back",
                        onClick: t,
                        "aria-label": "返回",
                        children: "‹",
                    }),
                }),
                e.jsx("p", {
                    className: "mn-empty",
                    children: "在联系人中添加角色后即可使用。",
                }),
            ],
        });
    const ve = ne.getFullYear(),
        nt = o && (o.whose === "together" || o.joined),
        Ut = o && !o.endedAs && o.whose !== "together" && !o.joined,
        Jt = o && qe(o),
        He = o ? o.floors.filter((n) => n.role === "char") : [];
    return e.jsxs("div", {
        className: "pk mn",
        children: [
            e.jsxs("div", {
                className: "mn-top",
                children: [
                    e.jsx("button", {
                        className: "btn-plain mn-back",
                        onClick: () => (o ? M(null) : t()),
                        "aria-label": "返回",
                        children: "‹",
                    }),
                    e.jsx(re, {
                        mode: "wait",
                        initial: !1,
                        children: e.jsx(
                            x.span,
                            {
                                className: "mn-top-t",
                                initial: { opacity: 0, y: -4 },
                                animate: { opacity: 1, y: 0 },
                                exit: { opacity: 0, y: 4 },
                                children: o ? le(o.date) : "MOON PHASE",
                            },
                            o ? "r" : "h",
                        ),
                    }),
                    e.jsxs("button", {
                        className: "btn-plain mn-with",
                        onClick: () => Ce(!0),
                        children: [
                            e.jsx("span", { children: xe(s) }),
                            e.jsx("i", { children: "切换" }),
                        ],
                    }),
                ],
            }),
            e.jsx(re, {
                mode: "wait",
                initial: !1,
                children: o
                    ? e.jsxs(
                          x.div,
                          {
                              className: "mn-read-wrap",
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              exit: { opacity: 0 },
                              transition: { duration: 0.3 },
                              children: [
                                  e.jsx("div", {
                                      className: "mn-scroll mn-read",
                                      ref: Ve,
                                      children: e.jsxs(x.div, {
                                          className: "mn-sheet",
                                          initial: {
                                              y: 80,
                                              rotate: -1.2,
                                              opacity: 0,
                                          },
                                          animate: {
                                              y: 0,
                                              rotate: 0,
                                              opacity: 1,
                                          },
                                          transition: {
                                              type: "spring",
                                              stiffness: 120,
                                              damping: 18,
                                          },
                                          children: [
                                              e.jsx(Cn, { n: 6 }),
                                              e.jsx("i", {
                                                  className: "mn-sheet-rule",
                                                  "aria-hidden": !0,
                                              }),
                                              e.jsx("span", {
                                                  className: "mn-tab",
                                                  children: ae(
                                                      Math.max(
                                                          0,
                                                          He.length - 1,
                                                      ),
                                                  ),
                                              }),
                                              e.jsxs("div", {
                                                  className: "mn-sheet-head",
                                                  children: [
                                                      e.jsx("span", {
                                                          className: "mn-caps",
                                                          children: e.jsx("b", {
                                                              children:
                                                                  "那年今日",
                                                          }),
                                                      }),
                                                      e.jsx("span", {
                                                          className:
                                                              "mn-sheet-date",
                                                          children: le(o.date),
                                                      }),
                                                      e.jsxs("div", {
                                                          className: "mn-tags",
                                                          children: [
                                                              o.whose &&
                                                                  e.jsx(x.i, {
                                                                      initial: {
                                                                          opacity: 0,
                                                                          scale: 0.8,
                                                                      },
                                                                      animate: {
                                                                          opacity: 1,
                                                                          scale: 1,
                                                                      },
                                                                      transition:
                                                                          {
                                                                              delay: 0.4,
                                                                          },
                                                                      children:
                                                                          wt[
                                                                              o
                                                                                  .whose
                                                                          ],
                                                                  }),
                                                              o.joined &&
                                                                  e.jsx(x.i, {
                                                                      className:
                                                                          "on",
                                                                      initial: {
                                                                          opacity: 0,
                                                                          scale: 0.8,
                                                                      },
                                                                      animate: {
                                                                          opacity: 1,
                                                                          scale: 1,
                                                                      },
                                                                      children:
                                                                          "你已加入",
                                                                  }),
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                              e.jsx(vt, {
                                                  className: "sm",
                                                  tilt: 1.2,
                                                  delay: 0.35,
                                                  rows: [
                                                      [
                                                          "地点",
                                                          "LOCATION",
                                                          ((rt = He[0]) == null
                                                              ? void 0
                                                              : rt.scene) ||
                                                              "—",
                                                      ],
                                                      [
                                                          "年龄",
                                                          "AGE",
                                                          `TA ${o.charAge ?? "—"}${nt && o.meAge != null ? `　你 ${o.meAge}` : ""}`,
                                                      ],
                                                      [
                                                          "编号",
                                                          "NO.",
                                                          `${Ae(o.date)} · ${Xe(It(o.date)).cn}`,
                                                      ],
                                                  ],
                                              }),
                                              e.jsx("h2", {
                                                  className: "mn-wide",
                                                  children: (
                                                      o.title || "那年今日"
                                                  )
                                                      .split("")
                                                      .map((n, r) =>
                                                          e.jsx(
                                                              x.span,
                                                              {
                                                                  initial: {
                                                                      opacity: 0,
                                                                      y: 8,
                                                                  },
                                                                  animate: {
                                                                      opacity: 1,
                                                                      y: 0,
                                                                  },
                                                                  transition: {
                                                                      delay:
                                                                          0.5 +
                                                                          r *
                                                                              0.07,
                                                                  },
                                                                  children: n,
                                                              },
                                                              r,
                                                          ),
                                                      ),
                                              }),
                                              e.jsxs("div", {
                                                  className: "mn-sheet-text",
                                                  children: [
                                                      (() => {
                                                          let n = -1;
                                                          return o.floors.map(
                                                              (r, g) => (
                                                                  r.role ===
                                                                      "char" &&
                                                                      (n += 1),
                                                                  e.jsx(
                                                                      Yn,
                                                                      {
                                                                          f: r,
                                                                          n:
                                                                              r.role ===
                                                                              "user"
                                                                                  ? g
                                                                                  : n,
                                                                          photo: Ft(
                                                                              o,
                                                                              r,
                                                                          ),
                                                                          onMenu:
                                                                              !A &&
                                                                              r.role !==
                                                                                  "join"
                                                                                  ? () =>
                                                                                        Re(
                                                                                            g,
                                                                                        )
                                                                                  : null,
                                                                      },
                                                                      g,
                                                                  )
                                                              ),
                                                          );
                                                      })(),
                                                      e.jsx(re, {
                                                          children:
                                                              A === "more" &&
                                                              e.jsxs(x.div, {
                                                                  className:
                                                                      "mn-dev",
                                                                  initial: {
                                                                      opacity: 0,
                                                                      height: 0,
                                                                  },
                                                                  animate: {
                                                                      opacity: 1,
                                                                      height: "auto",
                                                                  },
                                                                  exit: {
                                                                      opacity: 0,
                                                                      height: 0,
                                                                  },
                                                                  children: [
                                                                      e.jsx(
                                                                          "pre",
                                                                          {
                                                                              children:
                                                                                  ". . .",
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  "正在写下一段",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                      }),
                                                  ],
                                              }),
                                              o.endedAs &&
                                                  e.jsx(x.p, {
                                                      className: "mn-ended",
                                                      initial: { opacity: 0 },
                                                      animate: { opacity: 1 },
                                                      children: e.jsx("span", {
                                                          className: "mn-boxed",
                                                          children:
                                                              bt[o.endedAs],
                                                      }),
                                                  }),
                                          ],
                                      }),
                                  }),
                                  o.endedAs
                                      ? e.jsxs("div", {
                                            className: "mn-bar done",
                                            children: [
                                                e.jsx("div", {
                                                    className: "mn-menu",
                                                    children: e.jsx("button", {
                                                        className:
                                                            "btn-plain mn-txt",
                                                        onClick: () => Pe(o.id),
                                                        children: "删除这一天",
                                                    }),
                                                }),
                                                e.jsxs("button", {
                                                    className:
                                                        "btn-plain mn-box",
                                                    onClick: () => M(null),
                                                    children: [
                                                        e.jsx("span", {
                                                            children:
                                                                "返回月相",
                                                        }),
                                                        e.jsx("i", {
                                                            children: "→",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        })
                                      : e.jsxs(x.div, {
                                            className: "mn-bar",
                                            initial: { y: 120 },
                                            animate: { y: 0 },
                                            transition: {
                                                type: "spring",
                                                stiffness: 240,
                                                damping: 28,
                                                delay: 0.25,
                                            },
                                            children: [
                                                e.jsxs("div", {
                                                    className: "mn-menu",
                                                    children: [
                                                        Ut &&
                                                            e.jsx("button", {
                                                                className:
                                                                    "btn-plain mn-txt strong",
                                                                disabled: !!A,
                                                                onClick: () =>
                                                                    L(!0),
                                                                children:
                                                                    "加入这一天",
                                                            }),
                                                        o.joined &&
                                                            e.jsxs("span", {
                                                                className:
                                                                    "mn-txt dim",
                                                                children: [
                                                                    "已加入 · ",
                                                                    o.joined
                                                                        .age,
                                                                    " 岁",
                                                                ],
                                                            }),
                                                        o.whose ===
                                                            "together" &&
                                                            e.jsx("span", {
                                                                className:
                                                                    "mn-txt dim",
                                                                children:
                                                                    "你在这一天里",
                                                            }),
                                                        e.jsx("i", {
                                                            children: "／",
                                                        }),
                                                        e.jsxs("button", {
                                                            className:
                                                                "btn-plain mn-txt",
                                                            disabled: !!A,
                                                            onClick: () => {
                                                                const n =
                                                                    o.format ===
                                                                    "html"
                                                                        ? "prose"
                                                                        : "html";
                                                                (Q(o.id, {
                                                                    format: n,
                                                                }),
                                                                    l((r) => ({
                                                                        moon: {
                                                                            ...(r.moon ||
                                                                                {}),
                                                                            format: n,
                                                                        },
                                                                    })));
                                                            },
                                                            children: [
                                                                e.jsx("span", {
                                                                    className:
                                                                        o.format !==
                                                                        "html"
                                                                            ? "on"
                                                                            : "",
                                                                    children:
                                                                        "正文",
                                                                }),
                                                                " · ",
                                                                e.jsx("span", {
                                                                    className:
                                                                        o.format ===
                                                                        "html"
                                                                            ? "on"
                                                                            : "",
                                                                    children:
                                                                        "剧场",
                                                                }),
                                                            ],
                                                        }),
                                                        e.jsx("i", {
                                                            children: "／",
                                                        }),
                                                        oe &&
                                                            De !== "off" &&
                                                            e.jsxs(e.Fragment, {
                                                                children: [
                                                                    e.jsx(
                                                                        "button",
                                                                        {
                                                                            className:
                                                                                "btn-plain mn-txt",
                                                                            disabled:
                                                                                !!A,
                                                                            onClick:
                                                                                Pt,
                                                                            children:
                                                                                "配图",
                                                                        },
                                                                    ),
                                                                    e.jsx("i", {
                                                                        children:
                                                                            "／",
                                                                    }),
                                                                ],
                                                            }),
                                                        e.jsx("button", {
                                                            className:
                                                                "btn-plain mn-txt",
                                                            disabled: !!A,
                                                            onClick: () =>
                                                                Me(!0),
                                                            children: "设置",
                                                        }),
                                                        e.jsx("i", {
                                                            children: "／",
                                                        }),
                                                        e.jsx("button", {
                                                            className:
                                                                "btn-plain mn-txt",
                                                            disabled: !!A,
                                                            onClick: () =>
                                                                v(!0),
                                                            children:
                                                                "结束这一天",
                                                        }),
                                                        e.jsx("i", {
                                                            children: "／",
                                                        }),
                                                        e.jsx("button", {
                                                            className:
                                                                "btn-plain mn-txt",
                                                            disabled: !!A,
                                                            onClick: () =>
                                                                Pe(o.id),
                                                            children: "删除",
                                                        }),
                                                    ],
                                                }),
                                                nt
                                                    ? e.jsxs("div", {
                                                          className:
                                                              "mn-next-row",
                                                          children: [
                                                              e.jsxs(x.button, {
                                                                  className:
                                                                      "btn-plain mn-box wide",
                                                                  disabled: !!A,
                                                                  onClick: () =>
                                                                      P(!0),
                                                                  whileTap: {
                                                                      scale: 0.98,
                                                                  },
                                                                  children: [
                                                                      e.jsx(
                                                                          "em",
                                                                          {
                                                                              children:
                                                                                  "NEXT",
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  A ===
                                                                                  "more"
                                                                                      ? "正在写下一段"
                                                                                      : "写下你的话与动作",
                                                                          },
                                                                      ),
                                                                      A ===
                                                                      "more"
                                                                          ? e.jsx(
                                                                                "span",
                                                                                {
                                                                                    className:
                                                                                        "mn-spin",
                                                                                },
                                                                            )
                                                                          : e.jsx(
                                                                                "i",
                                                                                {
                                                                                    children:
                                                                                        "→",
                                                                                },
                                                                            ),
                                                                  ],
                                                              }),
                                                              e.jsxs(x.button, {
                                                                  className:
                                                                      "btn-plain mn-box-go mn-ai",
                                                                  disabled: !!A,
                                                                  onClick: () =>
                                                                      me({
                                                                          turn: {
                                                                              say: "",
                                                                              act: "",
                                                                          },
                                                                      }),
                                                                  whileTap: {
                                                                      scale: 0.96,
                                                                  },
                                                                  "aria-label":
                                                                      "让 TA 接着写",
                                                                  children: [
                                                                      e.jsx(
                                                                          "em",
                                                                          {
                                                                              children:
                                                                                  "AI",
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  "续写",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                          ],
                                                      })
                                                    : e.jsxs("div", {
                                                          className:
                                                              "mn-box wide input",
                                                          children: [
                                                              e.jsx("em", {
                                                                  children:
                                                                      "WISH",
                                                              }),
                                                              e.jsx("input", {
                                                                  value: _,
                                                                  maxLength: 300,
                                                                  placeholder:
                                                                      "想看到的内容（选填）",
                                                                  onChange: (
                                                                      n,
                                                                  ) =>
                                                                      K(
                                                                          n
                                                                              .target
                                                                              .value,
                                                                      ),
                                                                  onKeyDown: (
                                                                      n,
                                                                  ) => {
                                                                      n.key ===
                                                                          "Enter" &&
                                                                          !A &&
                                                                          me();
                                                                  },
                                                              }),
                                                              e.jsx("button", {
                                                                  className:
                                                                      "btn-plain mn-box-go",
                                                                  disabled: !!A,
                                                                  onClick: () =>
                                                                      me(),
                                                                  "aria-label":
                                                                      "往下",
                                                                  children:
                                                                      A ===
                                                                      "more"
                                                                          ? e.jsx(
                                                                                "span",
                                                                                {
                                                                                    className:
                                                                                        "mn-spin",
                                                                                },
                                                                            )
                                                                          : "往下 →",
                                                              }),
                                                          ],
                                                      }),
                                            ],
                                        }),
                              ],
                          },
                          o.id,
                      )
                    : e.jsxs(
                          x.div,
                          {
                              className: "mn-scroll",
                              onScroll: (n) =>
                                  Qe.set(n.currentTarget.scrollTop),
                              initial: { opacity: 0, y: 12 },
                              animate: {
                                  opacity: A === "go" ? 0.3 : 1,
                                  y: 0,
                                  scale: A === "go" ? 0.97 : 1,
                                  filter:
                                      A === "go" ? "blur(4px)" : "blur(0px)",
                              },
                              exit: { opacity: 0, filter: "blur(6px)" },
                              transition: { duration: 0.45 },
                              children: [
                                  e.jsxs("div", {
                                      className: "mn-head",
                                      children: [
                                          e.jsxs("span", {
                                              className: "mn-caps",
                                              children: [
                                                  e.jsx("b", {
                                                      children: "月相",
                                                  }),
                                                  "001",
                                              ],
                                          }),
                                          e.jsxs("span", {
                                              className: "mn-caps r",
                                              children: [
                                                  xe(s),
                                                  f != null ? ` · ${f}` : "",
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsxs("div", {
                                      className: "mn-cover",
                                      ref: Ze,
                                      children: [
                                          e.jsx(Rn, {}),
                                          e.jsx(Ln, {
                                              phase: ie,
                                              coverRef: Ze,
                                          }),
                                          e.jsxs(x.div, {
                                              className: "mn-cover-tr",
                                              initial: { opacity: 0, x: 12 },
                                              animate: { opacity: 1, x: 0 },
                                              transition: { delay: 0.5 },
                                              children: [
                                                  e.jsx("b", {
                                                      children: "BACK TO",
                                                  }),
                                                  e.jsxs("span", {
                                                      children: [
                                                          e.jsx(ee, {
                                                              value: ve,
                                                          }),
                                                          ".",
                                                          le(ue(ne)).slice(5),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          A !== "go" &&
                                              e.jsx(x.div, {
                                                  layoutId: "mn-moon",
                                                  className: "mn-cover-moon",
                                                  children: e.jsx(x.div, {
                                                      style: { y: Ot },
                                                      initial: {
                                                          clipPath:
                                                              "inset(0 0 100% 0)",
                                                      },
                                                      animate: {
                                                          clipPath:
                                                              "inset(0 0 0% 0)",
                                                      },
                                                      transition: {
                                                          duration: 1.3,
                                                          ease: [
                                                              0.5, 0, 0.2, 1,
                                                          ],
                                                          delay: 0.2,
                                                      },
                                                      children: e.jsx(Mn, {
                                                          phase: ie,
                                                          rows: 14,
                                                      }),
                                                  }),
                                              }),
                                          e.jsxs(x.div, {
                                              className: "mn-cover-bl",
                                              initial: { opacity: 0, y: 10 },
                                              animate: { opacity: 1, y: 0 },
                                              transition: { delay: 0.65 },
                                              children: [
                                                  e.jsx("b", {
                                                      children: e.jsx(ee, {
                                                          value: E,
                                                      }),
                                                  }),
                                                  e.jsxs("span", {
                                                      className: "mn-en",
                                                      children: [
                                                          E === 1
                                                              ? "YEAR"
                                                              : "YEARS",
                                                          e.jsx("br", {}),
                                                          "AGO",
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          e.jsxs(x.div, {
                                              className: "mn-cover-br",
                                              initial: { opacity: 0, y: 10 },
                                              animate: { opacity: 1, y: 0 },
                                              transition: { delay: 0.75 },
                                              children: [
                                                  e.jsx("span", {
                                                      className:
                                                          "mn-boxed mn-en",
                                                      children: "ILLUMINATION",
                                                  }),
                                                  e.jsxs("b", {
                                                      children: [
                                                          e.jsx(ee, {
                                                              value: Math.round(
                                                                  Ye(ie) * 100,
                                                              ),
                                                          }),
                                                          "%",
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsx("p", {
                                      className: "mn-spaced",
                                      "aria-hidden": !0,
                                      children: ge.en
                                          .toLowerCase()
                                          .split("")
                                          .map((n, r) =>
                                              e.jsx(
                                                  x.span,
                                                  {
                                                      initial: {
                                                          opacity: 0,
                                                          y: 4,
                                                      },
                                                      animate: {
                                                          opacity: 1,
                                                          y: 0,
                                                      },
                                                      transition: {
                                                          delay: 0.02 * r,
                                                      },
                                                      children:
                                                          n === " " ? " " : n,
                                                  },
                                                  `${ge.en}${r}`,
                                              ),
                                          ),
                                  }),
                                  e.jsx(Fn, {
                                      max: $,
                                      value: E,
                                      onChange: Y,
                                      now: p,
                                  }),
                                  e.jsxs("div", {
                                      className: "mn-slot",
                                      children: [
                                          e.jsx(vt, {
                                              rows: [
                                                  [
                                                      "日期",
                                                      "DATE",
                                                      e.jsxs(e.Fragment, {
                                                          children: [
                                                              e.jsx(ee, {
                                                                  value: ve,
                                                              }),
                                                              ".",
                                                              le(ue(ne)).slice(
                                                                  5,
                                                              ),
                                                          ],
                                                      }),
                                                      "d",
                                                  ],
                                                  [
                                                      "年龄",
                                                      "AGE",
                                                      e.jsxs(e.Fragment, {
                                                          children: [
                                                              e.jsx("span", {
                                                                  className:
                                                                      "mn-agewho",
                                                                  children:
                                                                      Tt(s),
                                                              }),
                                                              f != null
                                                                  ? e.jsx(ee, {
                                                                        value:
                                                                            f -
                                                                            E,
                                                                    })
                                                                  : "—",
                                                              b != null &&
                                                                  e.jsxs(
                                                                      e.Fragment,
                                                                      {
                                                                          children:
                                                                              [
                                                                                  e.jsx(
                                                                                      "span",
                                                                                      {
                                                                                          className:
                                                                                              "mn-agewho",
                                                                                          children:
                                                                                              "　你",
                                                                                      },
                                                                                  ),
                                                                                  b -
                                                                                      E >
                                                                                  0
                                                                                      ? e.jsx(
                                                                                            ee,
                                                                                            {
                                                                                                value:
                                                                                                    b -
                                                                                                    E,
                                                                                            },
                                                                                        )
                                                                                      : "—",
                                                                              ],
                                                                      },
                                                                  ),
                                                          ],
                                                      }),
                                                      "a",
                                                  ],
                                                  [
                                                      "月相",
                                                      "PHASE",
                                                      `${ge.cn} · ${Math.round(Ye(ie) * 100)}%`,
                                                      `p${ge.cn}${Math.round(Ye(ie) * 100)}`,
                                                  ],
                                                  [
                                                      "编号",
                                                      "NO.",
                                                      Ae(ue(ne)),
                                                      `n${E}`,
                                                  ],
                                              ],
                                          }),
                                          e.jsx("span", {
                                              className: "mn-margin",
                                              "aria-hidden": !0,
                                              children: String(ve).split("")
                                                  .join(`
`),
                                          }),
                                      ],
                                  }),
                                  e.jsxs(x.button, {
                                      className: "btn-plain mn-go",
                                      disabled: !!A,
                                      onClick: Bt,
                                      whileTap: { scale: 0.98 },
                                      children: [
                                          e.jsx("span", {
                                              children: "回到这一天",
                                          }),
                                          e.jsx("i", { children: "→" }),
                                      ],
                                  }),
                                  e.jsx("p", {
                                      className: "mn-hint",
                                      children:
                                          "写谁的过去由 TA 根据人设与记忆决定；如果是 TA 一个人的过去，你可以在阅读时加入。",
                                  }),
                                  e.jsxs("button", {
                                      className: "btn-plain mn-set-entry",
                                      onClick: () => Me(!0),
                                      children: [
                                          e.jsxs("span", {
                                              className: "mn-info-k",
                                              children: [
                                                  e.jsx("b", {
                                                      children: "SETTINGS",
                                                  }),
                                                  "线下设置",
                                              ],
                                          }),
                                          e.jsx("span", {
                                              children:
                                                  "文风 · 字数 · 视角 · 世界书",
                                          }),
                                          e.jsx("i", { children: "→" }),
                                      ],
                                  }),
                                  T.length > 0 &&
                                      e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsxs("div", {
                                                  className: "mn-head sec",
                                                  children: [
                                                      e.jsxs("span", {
                                                          className: "mn-caps",
                                                          children: [
                                                              e.jsx("b", {
                                                                  children:
                                                                      "去过的日子",
                                                              }),
                                                              "ARCHIVE",
                                                          ],
                                                      }),
                                                      e.jsx("span", {
                                                          className:
                                                              "mn-caps r",
                                                          children: String(
                                                              T.length,
                                                          ).padStart(2, "0"),
                                                      }),
                                                  ],
                                              }),
                                              e.jsx("div", {
                                                  className: "mn-strip",
                                                  children: T.map((n, r) =>
                                                      e.jsx(
                                                          Gn,
                                                          {
                                                              s: n,
                                                              i: r,
                                                              fresh: I === n.id,
                                                              label: n.endedAs
                                                                  ? bt[
                                                                        n
                                                                            .endedAs
                                                                    ]
                                                                  : n.whose
                                                                    ? wt[
                                                                          n
                                                                              .whose
                                                                      ]
                                                                    : "未结束",
                                                              onOpen: () =>
                                                                  M(n.id),
                                                              onMenu: () =>
                                                                  Fe(n.id),
                                                          },
                                                          n.id,
                                                      ),
                                                  ),
                                              }),
                                          ],
                                      }),
                              ],
                          },
                          "home",
                      ),
            }),
            e.jsxs(re, {
                children: [
                    A === "go" &&
                        e.jsx(
                            Pn,
                            {
                                fromYear: new Date(p).getFullYear(),
                                toYear: ve,
                                date: ue(ne),
                            },
                            "rw",
                        ),
                    te && e.jsx(Bn, { ...te }, "st"),
                    j && e.jsx(Hn, { dream: j === "dream" }, "kp"),
                    D &&
                        e.jsx(
                            Wn,
                            {
                                name: xe(s),
                                onDone: () => {
                                    (U(!1), i == null || i(s.id));
                                },
                            },
                            "wk",
                        ),
                ],
            }),
            e.jsx(qn, {
                open: Rt,
                onClose: () => Me(!1),
                state: a,
                char: s,
                settings: Ie,
                onSet: (n) =>
                    l((r) => ({ moon: { ...(r.moon || {}), settings: n } })),
                photo: De,
                canPhoto: oe,
                onPhoto: (n) =>
                    l((r) => ({ moon: { ...(r.moon || {}), photo: n } })),
            }),
            e.jsx(Xn, {
                open: W,
                year:
                    (ct = o == null ? void 0 : o.date) == null
                        ? void 0
                        : ct.slice(0, 4),
                defAge:
                    o != null && o.meAge && o.meAge > 2
                        ? o.meAge
                        : (o == null ? void 0 : o.charAge) || 16,
                maxAge: Math.max(20, (b || 30) + 10),
                onCancel: () => L(!1),
                onJoin: Yt,
            }),
            e.jsx($e, {
                open: se >= 0,
                onCancel: () => Re(-1),
                title: "这一段",
                no: se >= 0 ? ae(se) : "",
                opts: [
                    [
                        "edit",
                        "编辑",
                        (dt = o == null ? void 0 : o.floors[se]) != null &&
                        dt.html
                            ? "改动这一段的页面代码"
                            : "改动这一段的文字",
                    ],
                    ...(se >= 0 && se === tt && !(o != null && o.endedAs)
                        ? [["redo", "重回", "按前面的内容重新写这一段"]]
                        : []),
                    ["del", "删除", "从这一天里去掉这一段"],
                ],
                onPick: Gt,
            }),
            e.jsx($e, {
                open: !!be,
                onCancel: () => Fe(null),
                title: "这一天",
                no: be
                    ? le(
                          ((ht = (
                              ((mt = a.moon) == null ? void 0 : mt.stories) ||
                              []
                          ).find((n) => n.id === be)) == null
                              ? void 0
                              : ht.date) || "",
                      )
                    : "",
                opts: [
                    ["open", "打开", "回到这一天接着看"],
                    ["del", "删除", "从月相里去掉这一天"],
                ],
                onPick: (n) => {
                    const r = be;
                    (Fe(null), n === "open" ? M(r) : n === "del" && Pe(r));
                },
            }),
            e.jsx(Jn, {
                open: he >= 0,
                f: o == null ? void 0 : o.floors[he],
                no: he >= 0 ? ae(he) : "",
                onCancel: () => Be(-1),
                onSave: (n) => _t(he, n),
            }),
            e.jsx(Kn, {
                open: X,
                no: o ? `${ae(He.length)}` : "",
                onCancel: () => P(!1),
                onSend: (n) => {
                    (P(!1), me({ turn: n }));
                },
            }),
            e.jsx($e, {
                open: J,
                onCancel: () => v(!1),
                title: "这一天结束了",
                no: o ? Ae(o.date) : "",
                sub: "选择是否收进 TA 的记忆。",
                onPick: (n) => Kt(n),
                opts: Jt
                    ? [
                          [
                              "dream",
                              "作为 TA 的一场梦收进记忆",
                              "那一年的事是真实的，你出现在那里是梦；收进后 TA 会在聊天中先提起。",
                          ],
                          ["none", "不收进记忆", "仅保留在月相中。"],
                      ]
                    : [
                          [
                              "past",
                              "作为真实的过去收进记忆",
                              "TA 会记得这一天发生过。",
                          ],
                          ["none", "不收进记忆", "仅保留在月相中。"],
                      ],
            }),
            e.jsx($e, {
                open: Mt,
                onCancel: () => Ce(!1),
                title: "选择角色",
                no: String(d.length).padStart(2, "0"),
                sub: "回到哪一位的那一年。",
                onPick: (n) => {
                    (y(n), Ce(!1));
                },
                opts: d.map((n) => [
                    n.id,
                    xe(n),
                    ke(n) != null ? `${ke(n)} 岁` : "",
                    n.id === s.id,
                ]),
            }),
        ],
    });
}
export { as as default };
