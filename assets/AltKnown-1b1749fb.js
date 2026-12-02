import { r as w, j as c, R as Z } from "./vendor-react-95fb27ea.js";
import {
    f8 as H,
    dI as J,
    dJ as K,
    gd as D,
    ax as Y,
    ay as U,
    l as I,
    u as E,
    a as Q,
    co as V,
    cV as G,
    f as R,
    bo as _,
    fi as q,
    dR as v,
    fb as T,
    a3 as L,
} from "./app-8da4ef6d.js";
import { c as tt, S as nt, a as et, N as st } from "./vendor-icons-9b064e5e.js";
function P(n, e, o = 0) {
    const s = e == null ? void 0 : e.replyToId;
    if (!s || o > 8) return e == null ? void 0 : e.id;
    const r = n.get(s);
    return r ? P(n, r, o + 1) : e.id;
}
function ot(n) {
    const e = Array.isArray(n) ? n.filter(Boolean) : [],
        o = new Map(e.map((t) => [t.id, t])),
        s = (t) => Number(t == null ? void 0 : t.createdAt) || 0,
        r = [],
        a = new Map();
    for (const t of e) {
        const l = P(o, t);
        if (l === t.id) {
            r.push({ ...t, replies: [] });
            continue;
        }
        (a.has(l) || a.set(l, []), a.get(l).push(t));
    }
    for (const t of r)
        t.replies = (a.get(t.id) || []).sort((l, u) => s(l) - s(u));
    return r.sort((t, l) => s(t) - s(l));
}
function yt(n) {
    const e = [];
    for (const o of ot(n)) {
        const { replies: s, ...r } = o;
        e.push({ ...r, depth: 0, rootId: o.id, replyCount: s.length });
        for (const a of s)
            e.push({ ...a, depth: 1, rootId: o.id, replyCount: 0 });
    }
    return e;
}
const A = (n, e = 240) =>
        String(n || "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, e),
    rt = "[\\p{L}\\p{N}_.]",
    at = new RegExp(`(^|[^A-Za-z0-9_.@])@(${rt}{0,30})$`, "u"),
    z = /[A-Za-z0-9_]/;
function F(n, e) {
    const o = String(n || ""),
        s = o.slice(0, e ?? o.length),
        r = s.match(at);
    return r ? { start: s.length - r[2].length - 1, query: r[2] } : null;
}
function lt(n, e, o = 6) {
    const s = String(e || "").toLowerCase(),
        r = (Array.isArray(n) ? n : []).filter((t) => t && t.handle);
    if (!s) return r.slice(0, o);
    const a = (t) => {
        const l = String(t.handle).toLowerCase(),
            u = String(t.name || "").toLowerCase();
        return l.startsWith(s)
            ? 0
            : u.startsWith(s)
              ? 1
              : l.includes(s) || u.includes(s)
                ? 2
                : 9;
    };
    return r
        .map((t) => [a(t), t])
        .filter(([t]) => t < 9)
        .sort((t, l) => t[0] - l[0])
        .slice(0, o)
        .map(([, t]) => t);
}
function ct(n, e, o) {
    const s = String(n || ""),
        r = F(s, e),
        a = e ?? s.length,
        t = r ? r.start : a,
        l = `@${o} `,
        u = s.slice(a).replace(/^ /, "");
    return { value: s.slice(0, t) + l + u, caret: t + l.length };
}
function W(n, e, o) {
    const s = e > 0 ? n[e - 1] : "";
    if (s && /[A-Za-z0-9_.]/.test(s)) return null;
    const r = n.slice(e + 1),
        a = r.toLowerCase();
    for (const l of o) {
        const u = String(l.handle);
        if (!a.startsWith(u.toLowerCase())) continue;
        const f = r[u.length] || "";
        if (!(f && z.test(u[u.length - 1]) && z.test(f)))
            return {
                len: 1 + u.length,
                handle: r.slice(0, u.length),
                id: l.id,
            };
    }
    const t = r.match(/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*/);
    return t ? { len: 1 + t[0].length, handle: t[0], id: null } : null;
}
const X = (n) =>
    (Array.isArray(n) ? n : [])
        .filter((e) => (e == null ? void 0 : e.handle))
        .slice()
        .sort((e, o) => String(o.handle).length - String(e.handle).length);
function gt(n, e) {
    const o = String(n || ""),
        s = X(e),
        r = [];
    for (let a = o.indexOf("@"); a >= 0; a = o.indexOf("@", a + 1)) {
        const t = W(o, a, s);
        t != null && t.id && !r.includes(t.id) && r.push(t.id);
    }
    return r;
}
function it(n, e = []) {
    const o = String(n || ""),
        s = X(e),
        r = [];
    let a = 0;
    for (let t = o.indexOf("@"); t >= 0; t = o.indexOf("@", t + 1)) {
        if (t < a) continue;
        const l = W(o, t, s);
        l &&
            (t > a && r.push({ text: o.slice(a, t) }),
            r.push({ text: `@${l.handle}`, at: !0, id: l.id }),
            (a = t + l.len));
    }
    return (a < o.length && r.push({ text: o.slice(a) }), r);
}
const B = {
    x: { name: "X", post: "推", comment: "回复" },
    insta: { name: "Insta", post: "动态", comment: "评论" },
    tube: { name: "Tube", post: "视频", comment: "评论" },
};
function ut(n) {
    const e = (o, s) =>
        s != null && s.length
            ? `${o}：
${s.map((r) => `- ${r}`).join(`
`)}`
            : "";
    return [
        `角色：${n.name || "TA"}`,
        D(n.gender) ? `性别：${D(n.gender)}` : "",
        n.persona ? `完整人设：${n.persona}` : "",
        n.platformName ? `你在这个平台上的账号名：${n.platformName}` : "",
        n.relation ? `与她的关系现状：${n.relation}` : "",
        n.mood ? `此刻情绪线索：${n.mood}` : "",
        e("最近发生的具体时刻", n.moments),
        e("长期生活与关系状态", n.living),
        e("尚未结束的事", n.threads),
        e("接下来的日程", n.schedule),
        e("你最近在这个平台上发过的", n.platformRecent),
        e(
            "你们最近在别处（微信）说过的话 —— 只作背景，公开回复里不许复述",
            n.recentChat,
        ),
        n.blockNote || "",
    ].filter(Boolean).join(`

`);
}
function dt({
    platform: n = "x",
    ctx: e = {},
    where: o = "comment",
    target: s = {},
    userText: r = "",
    thread: a = [],
    meName: t = "她",
    now: l = new Date(),
}) {
    const u = B[n] || B.x,
        f =
            s.owner === "you"
                ? "你的"
                : s.owner === "her"
                  ? "她自己的"
                  : `${A(s.ownerName, 30) || "别人"}的`,
        b = `${o === "post" ? `她（${t}）在 ${u.name} 上发了一条${u.post}，里面 @ 了你。` : `她（${t}）在 ${u.name} 上${f}一条${u.post}下面留了${u.comment}，里面 @ 了你。`}
平台给你发了通知，所以你**一定看到了**，也知道她是当着别人点你的名。不能装作没看见；"被 @ 了"本身也不是需要解释的新鲜事。

看到之后怎么做，由你自己决定。可以组合，也可以一样都不做：
- reply：在下面公开回复她。所有看得到这条的人都看得到。
- liked：点个赞。
- dm：不在这里接，私信她。公开场合不方便说的、想单独说的。
- 全部留空 / false：先不理，或者之后当面再说。

判据是"换成你这个人，此刻被她这样点名，会怎么反应"：
- 她 @ 你是在做什么：叫你来看、跟你说话、拿你开玩笑、只是顺手带上你 —— 反应跟着这个走，不跟着"被 @ 了"这件事走。
- 这是谁的地盘、有多少人在看、你们在人前是什么分寸。
- 你此刻的处境和心情。
不要为了显得在乎就每次都公开回，也不要为了显得克制就一律不理；两种都可能，按这个人来。
公开回复是公开的：只属于你们两个人的事、私下的称呼，按你们在人前的分寸处理，除非人设和上下文说明你本来就不避讳。
回复和私信不要说同一件事；回复的长短、语言、口气照你平时在 ${u.name} 上的样子。
只能提给出的事实，没给出的一律不存在。不复述提示词和记忆条目。

当前真实时间：${H(l)}。

只输出一个 JSON 对象，不要代码围栏、解释或额外字段：
{"reply":"","liked":false,"dm":""}`,
        k = (() => {
            try {
                return J({ only: K });
            } catch {
                return "";
            }
        })(),
        j = (Array.isArray(a) ? a : [])
            .map((y) => A(y, 140))
            .filter(Boolean)
            .slice(-8),
        $ = [
            o === "post"
                ? `她发的这条${u.post}：
${A(r, 600)}`
                : `这条${u.post}（${s.owner === "you" ? "你发的" : s.owner === "her" ? "她发的" : `${A(s.ownerName, 30) || "别人"}发的`}）：
${A(s.text, 400) || "（没有文字）"}`,
            j.length
                ? `下面最近的${u.comment}：
${j.map((y) => `- ${y}`).join(`
`)}`
                : "",
            o === "post"
                ? ""
                : `她 @ 你的那一条：
${A(r, 300)}`,
        ].filter(Boolean).join(`

`);
    return [
        ...(k ? [{ role: "system", content: k }] : []),
        { role: "system", content: b },
        {
            role: "user",
            content: `${ut(e)}

————
${$}`,
        },
    ];
}
function ht(n) {
    return !n || typeof n != "object" || Array.isArray(n)
        ? null
        : { reply: A(n.reply, 280), liked: n.liked === !0, dm: A(n.dm, 300) };
}
const O = Y(U, "提及");
function kt({
    value: n,
    setValue: e,
    candidates: o,
    inputRef: s,
    skin: r = "x",
    emptyHint: a = "",
}) {
    const [t, l] = w.useState(null),
        u = w.useRef(0),
        f = (i) => {
            i && l(F(i.value, i.selectionStart));
        },
        x = t ? lt(o, t.query) : [],
        b = x.length > 0,
        k =
            !!t &&
            t.query === "" &&
            !(o || []).some((i) => (i == null ? void 0 : i.handle)),
        j = (i) => {
            const h = s == null ? void 0 : s.current,
                m = h ? h.selectionStart : String(n || "").length,
                S = ct(n, m, i.handle);
            (e(S.value),
                l(null),
                clearTimeout(u.current),
                requestAnimationFrame(() => {
                    const p = s == null ? void 0 : s.current;
                    if (p) {
                        _(p);
                        try {
                            p.setSelectionRange(S.caret, S.caret);
                        } catch {}
                    }
                }));
        },
        $ = () => {
            const i = s == null ? void 0 : s.current,
                h = String(n || ""),
                m =
                    i && typeof i.selectionStart == "number"
                        ? i.selectionStart
                        : h.length,
                S = h.slice(0, m),
                p = S && !/\s$/.test(S) ? " " : "",
                M = `${S}${p}@${h.slice(m)}`,
                g = m + p.length + 1;
            (e(M),
                l({ start: g - 1, query: "" }),
                clearTimeout(u.current),
                requestAnimationFrame(() => {
                    const N = s == null ? void 0 : s.current;
                    if (N) {
                        _(N);
                        try {
                            N.setSelectionRange(g, g);
                        } catch {}
                    }
                }));
        },
        y = {
            onChange: (i) => {
                (e(i.target.value), f(i.target));
            },
            onSelect: (i) => f(i.target),
            onClick: (i) => f(i.target),
            onBlur: () => {
                u.current = setTimeout(() => l(null), 180);
            },
        },
        C = (i) => (h) => {
            var m;
            if (
                b &&
                (h.key === "Enter" || h.key === "Tab") &&
                !((m = h.nativeEvent) != null && m.isComposing)
            ) {
                (h.preventDefault(), j(x[0]));
                return;
            }
            if (b && h.key === "Escape") {
                l(null);
                return;
            }
            i == null || i(h);
        },
        d = k
            ? c.jsx("div", {
                  className: `mn-list mn-${r} mn-none`,
                  children: a || "还没有可以 @ 的人",
              })
            : b
              ? c.jsx("div", {
                    className: `mn-list mn-${r}`,
                    role: "listbox",
                    "aria-label": "提到的人",
                    children: x.map((i) =>
                        c.jsxs(
                            "button",
                            {
                                type: "button",
                                role: "option",
                                className: "mn-item",
                                onPointerDown: (h) => h.preventDefault(),
                                onMouseDown: (h) => h.preventDefault(),
                                onClick: () => j(i),
                                children: [
                                    c.jsx("span", {
                                        className: "mn-av",
                                        children: i.avatar
                                            ? c.jsx(I, {
                                                  src: i.avatar,
                                                  alt: "",
                                              })
                                            : c.jsx("i", {
                                                  children: String(
                                                      i.name || i.handle,
                                                  )
                                                      .slice(0, 1)
                                                      .toUpperCase(),
                                              }),
                                    }),
                                    c.jsxs("span", {
                                        className: "mn-who",
                                        children: [
                                            c.jsx("b", {
                                                children: i.name || i.handle,
                                            }),
                                            c.jsxs("span", {
                                                children: ["@", i.handle],
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            i.id,
                        ),
                    ),
                })
              : null;
    return {
        bind: y,
        keyDown: C,
        panel: d,
        open: b,
        trigger: $,
        hasCandidates: (o || []).some((i) => (i == null ? void 0 : i.handle)),
    };
}
function wt({ text: n, candidates: e, onOpen: o, skin: s = "x" }) {
    const r = it(n, e);
    return r.some((a) => a.at)
        ? c.jsx(c.Fragment, {
              children: r.map((a, t) =>
                  a.at
                      ? c.jsx(
                            "span",
                            {
                                className: `mn-at mn-at-${s}`,
                                onClick:
                                    a.id && o
                                        ? (l) => {
                                              (l.stopPropagation(), o(a.id));
                                          }
                                        : void 0,
                                children: a.text,
                            },
                            t,
                        )
                      : c.jsx(Z.Fragment, { children: a.text }, t),
              ),
          })
        : c.jsx(c.Fragment, { children: n });
}
const mt = { x: "x", insta: "insta", tube: "tube" },
    ft = { x: "X", insta: "Insta", tube: "Tube" };
function $t(n) {
    const { state: e, dmAppend: o } = E(),
        s = Q(),
        r = w.useRef(e);
    return (
        (r.current = e),
        w.useCallback(
            async ({
                ids: a = [],
                where: t = "comment",
                target: l = {},
                userText: u = "",
                thread: f = [],
                nameOf: x = () => "TA",
                onReply: b,
                onLike: k,
            }) => {
                var d, i, h;
                const j = r.current,
                    $ = O.usableLane((d = j.api) == null ? void 0 : d.chat),
                    y = [...new Set(a)].slice(0, 5);
                if (!y.length) return;
                if (!($ != null && $.baseUrl)) {
                    s("提到的人要配好聊天通道才会看到", "error");
                    return;
                }
                const C =
                    ((i = j.me) == null ? void 0 : i.nickname) ||
                    ((h = j.me) == null ? void 0 : h.name) ||
                    "她";
                await Promise.all(
                    y.map(async (m) => {
                        const S = (j.characters || []).find((p) => p.id === m);
                        if (S)
                            try {
                                const p = V(j, S, n),
                                    M = await O.chat(
                                        $,
                                        dt({
                                            platform: n,
                                            ctx: p,
                                            where: t,
                                            target: {
                                                ...l,
                                                owner:
                                                    l.ownerId === m
                                                        ? "you"
                                                        : typeof l.ownerFor ==
                                                            "function"
                                                          ? l.ownerFor(m)
                                                          : l.owner,
                                            },
                                            userText: u,
                                            thread: f,
                                            meName: C,
                                        }),
                                    ),
                                    g = ht(G(M == null ? void 0 : M.content));
                                if (!g) return;
                                (g.liked && (k == null || k(m)),
                                    g.reply && (b == null || b(m, g.reply)),
                                    g.dm &&
                                        o(mt[n] || n, m, {
                                            id: R("dm_"),
                                            createdAt: Date.now(),
                                            role: "assistant",
                                            content: g.dm,
                                        }));
                                const N = [
                                    g.reply && "回复了你",
                                    g.liked && !g.reply && "赞了你",
                                    g.dm && `给你发了 ${ft[n] || ""} 私信`,
                                ].filter(Boolean);
                                N.length && s(`${x(m)} ${N.join("，")}`);
                            } catch (p) {
                                s(
                                    `${x(m)} 那边没生成出来：${(p == null ? void 0 : p.message) || p}`,
                                    "error",
                                );
                            }
                    }),
                );
            },
            [n, o, s],
        )
    );
}
function St(n) {
    const e = w.useRef(null),
        [o, s] = w.useState(0);
    return {
        dx: o,
        handlers: {
            onTouchStart: (r) => {
                const a = r.touches[0];
                e.current = { x: a.clientX, y: a.clientY, lock: null };
            },
            onTouchMove: (r) => {
                const a = e.current;
                if (!a) return;
                const t = r.touches[0],
                    l = t.clientX - a.x,
                    u = t.clientY - a.y;
                (a.lock == null &&
                    (Math.abs(l) > 8 || Math.abs(u) > 8) &&
                    (a.lock = Math.abs(l) > Math.abs(u) ? "x" : "y"),
                    a.lock === "x" && s(Math.max(-64, Math.min(64, l))));
            },
            onTouchEnd: () => {
                (Math.abs(o) >= 48 && n(), (e.current = null), s(0));
            },
        },
    };
}
function At() {
    const [n, e] = w.useState(!1),
        [o, s] = w.useState(() => new Set());
    return {
        on: n,
        ids: o,
        count: o.size,
        start: (r) => {
            (e(!0), s(new Set(r ? [r] : [])));
        },
        stop: () => {
            (e(!1), s(new Set()));
        },
        toggle: (r) =>
            s((a) => {
                const t = new Set(a);
                return (t.has(r) ? t.delete(r) : t.add(r), t);
            }),
        has: (r) => o.has(r),
    };
}
function Nt({ platform: n, altRef: e }) {
    const { state: o, socialPatchAlt: s } = E(),
        [r, a] = w.useState(!1),
        [t, l] = w.useState(""),
        u = o.characters || [],
        f = q(o, n, e) || {},
        x = (f.knownBy || []).filter((d) => u.some((i) => i.id === d)),
        b = t.trim().toLowerCase(),
        k = w.useMemo(
            () => u.filter((d) => !b || v(d).toLowerCase().includes(b)),
            [u, b],
        );
    if (!u.length) return null;
    const j = (d) => s(n, "me", T(e), { knownBy: d }),
        $ = (d) => j(x.includes(d) ? x.filter((i) => i !== d) : [...x, d]),
        y = x.map((d) => v(u.find((i) => i.id === d))).filter(Boolean),
        C = y.length
            ? y.length > 2
                ? `${y.slice(0, 2).join("、")} 等 ${y.length} 人`
                : y.join("、")
            : "无";
    return c.jsxs(c.Fragment, {
        children: [
            c.jsxs("button", {
                type: "button",
                className: "altk-row btn-plain",
                onClick: () => {
                    (l(""), a(!0));
                },
                children: [
                    c.jsx("span", { children: "知道是你的人" }),
                    c.jsx("em", { children: C }),
                    c.jsx(tt, { size: 15, strokeWidth: 2.2 }),
                ],
            }),
            c.jsx(L, {
                open: r,
                onClose: () => a(!1),
                title: "谁知道这个号是你",
                bare: !0,
                footer: c.jsxs("div", {
                    className: "altk-foot",
                    children: [
                        c.jsx("button", {
                            type: "button",
                            className: "btn-plain altk-clear",
                            disabled: !x.length,
                            onClick: () => j([]),
                            children: "全部取消",
                        }),
                        c.jsx("button", {
                            type: "button",
                            className: "btn-plain altk-done",
                            onClick: () => a(!1),
                            children: "完成",
                        }),
                    ],
                }),
                children: c.jsxs("div", {
                    className: "altk-sheet",
                    children: [
                        c.jsxs("p", {
                            className: "altk-sub",
                            children: [
                                "@",
                                f.handle || f.nickname || "小号",
                                " · 已选 ",
                                x.length,
                                " 人",
                            ],
                        }),
                        u.length > 6 &&
                            c.jsxs("label", {
                                className: "altk-search",
                                children: [
                                    c.jsx(nt, { size: 14, strokeWidth: 2.2 }),
                                    c.jsx("input", {
                                        value: t,
                                        onChange: (d) => l(d.target.value),
                                        placeholder: "搜索角色",
                                        enterKeyHint: "search",
                                    }),
                                    t
                                        ? c.jsx("button", {
                                              type: "button",
                                              className: "btn-plain",
                                              "aria-label": "清除",
                                              onClick: () => l(""),
                                              children: c.jsx(et, { size: 13 }),
                                          })
                                        : null,
                                ],
                            }),
                        c.jsxs("div", {
                            className: "altk-list",
                            role: "listbox",
                            "aria-multiselectable": "true",
                            children: [
                                k.map((d) => {
                                    const i = x.includes(d.id),
                                        h = v(d);
                                    return c.jsxs(
                                        "button",
                                        {
                                            type: "button",
                                            role: "option",
                                            "aria-selected": i,
                                            className: "altk-item btn-plain",
                                            onClick: () => $(d.id),
                                            children: [
                                                c.jsx("span", {
                                                    className: "altk-av",
                                                    children: d.avatar
                                                        ? c.jsx(I, {
                                                              src: d.avatar,
                                                              alt: "",
                                                          })
                                                        : h.slice(0, 1),
                                                }),
                                                c.jsx("b", { children: h }),
                                                c.jsx("i", {
                                                    className: `altk-check${i ? " on" : ""}`,
                                                    children: i
                                                        ? c.jsx(st, {
                                                              size: 13,
                                                              strokeWidth: 3,
                                                          })
                                                        : null,
                                                }),
                                            ],
                                        },
                                        d.id,
                                    );
                                }),
                                !k.length &&
                                    c.jsx("div", {
                                        className: "altk-empty",
                                        children: "没有匹配的角色。",
                                    }),
                            ],
                        }),
                        c.jsx("p", {
                            className: "altk-note",
                            children:
                                "勾选的角色知道这个号属于你；未勾选的角色会把它当作陌生账号。",
                        }),
                    ],
                }),
            }),
        ],
    });
}
function Ct({ platform: n, target: e, onClose: o, onOpen: s }) {
    const { state: r, socialPatchAlt: a, socialRemoveAlt: t } = E(),
        l = e ? q(r, n, e.ref) || {} : {},
        u = e ? (r.characters || []).find((f) => f.id === e.owner) : null;
    return c.jsx(xt, {
        open: !!e && !!l.id,
        onClose: o,
        name: l.nickname || l.handle,
        handle: l.handle,
        avatar: l.avatar,
        ownerName: u ? v(u) : "TA",
        onView: () => {
            (a(n, e.owner, T(e.ref), { linked: !0, discoveredAt: Date.now() }),
                s == null || s(e.ref));
        },
        onDelete: () => {
            (t(n, e.owner, T(e.ref)), o == null || o());
        },
    });
}
function xt({
    open: n,
    name: e,
    handle: o,
    avatar: s,
    ownerName: r,
    onView: a,
    onDelete: t,
    onClose: l,
}) {
    const u = e || o || "这个账号";
    return c.jsx(L, {
        open: n,
        onClose: l,
        noHead: !0,
        maxWidth: 320,
        children: c.jsxs("div", {
            className: "sxa",
            children: [
                c.jsx("span", {
                    className: "sxa-av",
                    children: s
                        ? c.jsx(I, { src: s, alt: "" })
                        : String(u).slice(0, 1),
                }),
                c.jsx("b", { children: u }),
                o ? c.jsxs("small", { children: ["@", o] }) : null,
                c.jsxs("p", {
                    className: "sxa-q",
                    children: ["这个账号疑似是「", r || "TA", "」的小号"],
                }),
                c.jsx("p", {
                    className: "sxa-note",
                    children:
                        "查看主页后将确认绑定，该账号会出现在 TA 的资料与查手机中，之后可随时解除绑定。",
                }),
                c.jsx("button", {
                    type: "button",
                    className: "btn-plain sxa-go",
                    onClick: a,
                    children: "查看主页",
                }),
                c.jsxs("div", {
                    className: "sxa-row",
                    children: [
                        c.jsx("button", {
                            type: "button",
                            className: "btn-plain",
                            onClick: t,
                            children: "删除这个账号",
                        }),
                        c.jsx("i", { "aria-hidden": "true" }),
                        c.jsx("button", {
                            type: "button",
                            className: "btn-plain",
                            onClick: l,
                            children: "取消",
                        }),
                    ],
                }),
            ],
        }),
    });
}
export {
    Nt as A,
    wt as M,
    xt as S,
    St as a,
    kt as b,
    $t as c,
    Ct as d,
    yt as f,
    gt as m,
    ot as t,
    At as u,
};
