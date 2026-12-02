import { r as u, j as e } from "./vendor-react-95fb27ea.js";
import {
    a7 as Jt,
    cw as Yt,
    cf as Rt,
    eE as Mt,
    aD as Ot,
    eF as Qt,
    ac as Xt,
    t as Zt,
    eD as It,
    cE as en,
} from "./vendor-icons-9b064e5e.js";
import {
    u as Ra,
    a as Ka,
    a0 as pt,
    n0 as Lt,
    n1 as an,
    dH as la,
    n2 as tn,
    n3 as Sa,
    n4 as nn,
    n5 as gt,
    ax as sn,
    ay as rn,
    n6 as ln,
    n7 as Ne,
    n8 as Et,
    cz as cn,
    c as va,
    l as _a,
    n9 as Ua,
    aF as Ja,
    na as kt,
    nb as xt,
    nc as yt,
    nd as on,
    ne as Xe,
    nf as dn,
    ng as bt,
    nh as Ba,
    m_ as mn,
    ni as vt,
    nj as un,
    aB as fn,
    aD as hn,
    nk as pn,
    nl as gn,
    nm as kn,
    mI as xn,
    an as yn,
    nn as jt,
    no as St,
    np as bn,
    nq as wt,
    nr as vn,
    ns as Be,
    nt as jn,
    nu as Sn,
    nv as Ga,
    nw as Nt,
    nx as wn,
    ny as Nn,
    nz as Ct,
    mQ as $t,
    nA as Cn,
    mS as $n,
    mT as _n,
    mU as Tn,
    A as ja,
    mV as An,
    bg as Pt,
    mt as Rn,
    dK as Pe,
    f2 as xa,
    dL as ya,
    mv as Ye,
    mx as ba,
    a3 as _t,
    nB as Mn,
    nC as Dt,
    nD as Ya,
    nE as On,
    nF as Ln,
    nG as En,
    nH as Pn,
    dv as Dn,
} from "./app-8da4ef6d.js";
import {
    G as Fn,
    R as qn,
    k as zn,
    m as Un,
    N as Bn,
    T as Ha,
    d as Gn,
    e as Hn,
    o as Wn,
} from "./GroupMoney-5483f48a.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const Vn = sn(rn, "Link"),
    Kn = 2500,
    Ge = new Map(),
    Wa = new Set();
function Jn(n, r) {
    const [, N] = u.useState(0),
        L = r.join(",");
    return (
        u.useEffect(() => {
            let R = !0;
            for (const x of r)
                !x ||
                    Ge.has(x) ||
                    Wa.has(x) ||
                    (Wa.add(x),
                    Mn(n, x)
                        .then((b) => {
                            b != null && b.dataUrl && Ge.set(x, b.dataUrl);
                        })
                        .catch((b) => {
                            (b == null ? void 0 : b.status) === 404 &&
                                Ge.set(x, null);
                        })
                        .finally(() => {
                            (Wa.delete(x), R && N((b) => b + 1));
                        }));
            return () => {
                R = !1;
            };
        }, [n, L]),
        (R) => (R && Ge.get(R)) || ""
    );
}
const Yn = (n) => !!n && Ge.has(n) && Ge.get(n) === null;
async function Qn(n) {
    let r = n;
    if (
        (typeof n == "string" && n.startsWith("asset:") && (r = await Dt(n)),
        typeof r == "string" && /^https?:/.test(r))
    ) {
        const L = await (await fetch(r)).blob();
        r = await new Promise((R, x) => {
            const b = new FileReader();
            ((b.onload = () => R(b.result)),
                (b.onerror = x),
                b.readAsDataURL(L));
        });
    }
    if (typeof r != "string" || !r.startsWith("data:image/"))
        throw new Error("这张表情读不出来");
    if (r.startsWith("data:image/gif") && r.length < 1e3 * 1024) return r;
    const N = await Ya(r, { maxPx: 320, quality: 0.85 });
    return N && N.startsWith("data:image/") ? N : r;
}
function Xn(n, r) {
    var L;
    const N = n.stickerBindings || {};
    return (((L = n.gallery) == null ? void 0 : L.stickers) || []).filter(
        (R) => {
            const x = N[R.category || "未分类"] || [];
            return x.length === 0 || x.includes(r == null ? void 0 : r.id);
        },
    );
}
const Qe = (n, r) => {
        var N, L, R, x, b, d;
        return r === "me"
            ? Number(
                  (L = (N = n.wallet) == null ? void 0 : N.me) == null
                      ? void 0
                      : L.balance,
              ) || 0
            : Number(
                  ((b =
                      (x = (R = n.wallet) == null ? void 0 : R.chars) == null
                          ? void 0
                          : x[r]) == null
                      ? void 0
                      : b.balance) ??
                      ((d = n.wallet) == null
                          ? void 0
                          : d.defaultCharBalance) ??
                      1e4,
              ) || 0;
    },
    Zn = 8e3,
    Va = {
        room_not_found: "没有这个房间 —— 检查一下房间码，或者房间已经解散了。",
        room_full: "这个房间人满了。",
        room_media_full:
            "这个房间的图片和语音存满了（100MB），过一阵旧的会自动清掉。",
        too_many_rooms: "你同时在的房间太多了，先退出几个不用的。",
        char_required: "先选一个要带进去的人。",
        bad_code: "房间码是 6 位。",
        code_busy: "服务器忙，再点一次。",
        packet_empty: "手慢了，红包派完了",
        packet_expired: "红包已过期",
        media_too_big: "文件太大了，发不出去",
        bad_target: "转账对象不在房间里了",
        not_owner: "只有群主能这么做。",
        not_admin: "只有群主和管理员能这么做。",
        not_allowed: "管理员只能移出普通成员，群主不能被移出。",
        bad_avatar: "这张图用不了，换一张小一点的。",
    },
    ne = (n) =>
        Va[n == null ? void 0 : n.message] ||
        ((n == null ? void 0 : n.status) === 429
            ? "点得太快了，歇几秒再试。"
            : n != null && n.status
              ? `出错了（${n.message}）`
              : "连不上服务器，检查一下网络。"),
    In = (n) => {
        const r = new Date(n);
        return Number.isFinite(r.getTime())
            ? new Date().toDateString() === r.toDateString()
                ? r.toLocaleTimeString("zh-CN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: !1,
                  })
                : `${r.getMonth() + 1}/${r.getDate()}`
            : "";
    };
async function Ta(n) {
    try {
        return (await navigator.clipboard.writeText(n), !0);
    } catch {}
    try {
        const r = document.createElement("textarea");
        ((r.value = n),
            (r.style.position = "fixed"),
            (r.style.opacity = "0"),
            document.body.appendChild(r),
            r.select());
        const N = document.execCommand("copy");
        return (r.remove(), N);
    } catch {
        return !1;
    }
}
async function Aa(n) {
    if (!n) return "";
    try {
        const r = await Ya(n, {
            maxPx: 96,
            quality: 0.72,
            remote: "inline",
            passFallback: !0,
        });
        if (
            typeof r == "string" &&
            (r.startsWith("data:image/") || r.startsWith("https://")) &&
            r.length < 6e4
        )
            return r;
    } catch {}
    return "";
}
async function es({ me: n, char: r, meName: N, intro: L }) {
    const [R, x] = await Promise.all([
        Aa(n == null ? void 0 : n.avatar),
        Aa(r == null ? void 0 : r.avatar),
    ]);
    return {
        me: { name: (N || la(n)).slice(0, 20), avatar: R },
        char: {
            name: Ja(r).slice(0, 20),
            avatar: x,
            intro: (L || "").slice(0, 80),
        },
    };
}
function as({ src: n, name: r, local: N = !1, className: L = "" }) {
    const R = e.jsx("i", { children: (r || "?").slice(0, 1) });
    return e.jsx("div", {
        className: `gc-ava ${L}`,
        children: n
            ? N
                ? e.jsx(_a, { src: n, alt: "", fallback: R })
                : e.jsx("img", {
                      src: n,
                      alt: "",
                      referrerPolicy: "no-referrer",
                  })
            : R,
    });
}
function fs({ onBack: n, onOpenCloud: r }) {
    var Te;
    const { state: N, patch: L } = Ra(),
        R = Ka(),
        x = pt(),
        b = ((Te = Lt()) == null ? void 0 : Te.id) || "",
        [d, E] = u.useState(null),
        [c, P] = u.useState(""),
        [O, f] = u.useState(null),
        [le, U] = u.useState(null),
        [he, A] = u.useState(null),
        pe = u.useRef(""),
        J = u.useRef(new Map()),
        _e = u.useRef(new Map()),
        Z = u.useCallback(async () => {
            if (pt())
                try {
                    const p = await an(pe.current),
                        j = (p.rooms || []).map((m) => ({
                            ...m,
                            avatar:
                                "avatar" in m
                                    ? (_e.current.set(m.id, m.avatar || ""),
                                      m.avatar || "")
                                    : _e.current.get(m.id) || "",
                            members: (m.members || []).map((y) => {
                                const F = `${m.id}:${y.user_id}`;
                                return y.profile
                                    ? (J.current.set(F, y.profile), y)
                                    : { ...y, profile: J.current.get(F) || {} };
                            }),
                        }));
                    (p.membersHash && (pe.current = p.membersHash),
                        E(j),
                        P(""));
                } catch (p) {
                    (P(ne(p)), E((j) => j || []));
                }
        }, []);
    u.useEffect(() => {
        if (he || !x) return;
        Z();
        const p = setInterval(() => {
            document.hidden || Z();
        }, Zn);
        return () => clearInterval(p);
    }, [he, x, Z]);
    const ge = (p, j) => {
        const m = p.room;
        L((y) => {
            var F;
            return {
                linkRooms: {
                    ...(y.linkRooms || {}),
                    [m.id]: {
                        ...ln,
                        ...Ne((F = y.linkRooms) == null ? void 0 : F[m.id]),
                        charId: j,
                        myUserId: b,
                        name: m.name || "",
                        code: m.code,
                        members: p.members || [],
                        left: !1,
                        leftAt: 0,
                        leftReason: "",
                    },
                },
            };
        });
    };
    if (he)
        return e.jsx(ss, {
            roomId: he,
            onBack: () => {
                (A(null), Z());
            },
        });
    const Ce = { meName: la(N.me) },
        je = x ? tn(N.linkRooms, c ? null : d, b) : [];
    return e.jsxs("main", {
        className: "lk-app",
        children: [
            e.jsxs("header", {
                className: "lk-top",
                children: [
                    e.jsx("button", {
                        onClick: n,
                        "aria-label": "返回",
                        children: e.jsx(Jt, { size: 22 }),
                    }),
                    e.jsx("b", { children: "联机" }),
                    e.jsx("span", {}),
                ],
            }),
            e.jsxs("section", {
                className: "lk-scroll",
                children: [
                    e.jsxs("div", {
                        className: "lk-hero",
                        children: [
                            e.jsx("h1", { children: "带着 TA 见朋友" }),
                            e.jsxs("p", {
                                children: [
                                    "你带着 TA，朋友们各带着自己的那位，几对人在一个群里。",
                                    e.jsx("br", {}),
                                    "各自的 TA 用各自手机上的 API 和记忆说话。",
                                ],
                            }),
                        ],
                    }),
                    x
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsxs("div", {
                                      className: "lk-actions",
                                      children: [
                                          e.jsxs("button", {
                                              className: "lk-action primary",
                                              onClick: () => f("create"),
                                              children: [
                                                  e.jsx("span", {
                                                      children: e.jsx(Rt, {
                                                          size: 20,
                                                          weight: "bold",
                                                      }),
                                                  }),
                                                  e.jsx("b", {
                                                      children: "创建房间",
                                                  }),
                                                  e.jsx("small", {
                                                      children:
                                                          "生成房间码，发给朋友",
                                                  }),
                                              ],
                                          }),
                                          e.jsxs("button", {
                                              className: "lk-action",
                                              onClick: () => f("join"),
                                              children: [
                                                  e.jsx("span", {
                                                      children: e.jsx(Mt, {
                                                          size: 20,
                                                          weight: "bold",
                                                      }),
                                                  }),
                                                  e.jsx("b", {
                                                      children: "输入房间码",
                                                  }),
                                                  e.jsx("small", {
                                                      children:
                                                          "朋友发来的 6 位码",
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsxs("div", {
                                      className: "wx-seclabel lk-seclabel",
                                      children: [
                                          "Rooms",
                                          e.jsx("b", {
                                              children:
                                                  ((d == null
                                                      ? void 0
                                                      : d.length) || 0) +
                                                  je.length,
                                          }),
                                      ],
                                  }),
                                  c &&
                                      e.jsx("div", {
                                          className: "lk-err",
                                          children: c,
                                      }),
                                  d === null
                                      ? e.jsx("div", {
                                            className: "lk-empty",
                                            children: "加载中…",
                                        })
                                      : d.length + je.length === 0
                                        ? e.jsxs("div", {
                                              className: "lk-empty",
                                              children: [
                                                  "还没有房间。",
                                                  e.jsx("br", {}),
                                                  "建一个，把房间码发给朋友；或者填朋友发来的码。",
                                              ],
                                          })
                                        : e.jsxs("div", {
                                              className: "lk-rooms",
                                              children: [
                                                  d.map((p) => {
                                                      var y, F, I;
                                                      const j =
                                                              (y =
                                                                  N.linkRooms) ==
                                                              null
                                                                  ? void 0
                                                                  : y[p.id],
                                                          { mine: m } = Sa(
                                                              p.members,
                                                              b,
                                                          );
                                                      return e.jsx(
                                                          At,
                                                          {
                                                              r: p,
                                                              myUserId: b,
                                                              unread: nn(
                                                                  j,
                                                                  p.last,
                                                                  b,
                                                              ),
                                                              preview: gt(
                                                                  p.last,
                                                                  p.members,
                                                                  b,
                                                                  {
                                                                      ...Ce,
                                                                      myCharName:
                                                                          (I =
                                                                              (F =
                                                                                  m ==
                                                                                  null
                                                                                      ? void 0
                                                                                      : m.profile) ==
                                                                              null
                                                                                  ? void 0
                                                                                  : F.char) ==
                                                                          null
                                                                              ? void 0
                                                                              : I.name,
                                                                  },
                                                              ),
                                                              at: p.last_msg_at,
                                                              onOpen: () =>
                                                                  A(p.id),
                                                          },
                                                          p.id,
                                                      );
                                                  }),
                                                  je.map((p) => {
                                                      var m, y, F;
                                                      const { mine: j } = Sa(
                                                          p.members,
                                                          b,
                                                      );
                                                      return e.jsx(
                                                          At,
                                                          {
                                                              r: {
                                                                  ...p,
                                                                  name: p.name,
                                                              },
                                                              myUserId: b,
                                                              left:
                                                                  p.leftReason ===
                                                                  "gone"
                                                                      ? "群聊已不在"
                                                                      : "已退出",
                                                              preview: p.last
                                                                  ? gt(
                                                                        p.last,
                                                                        p.members,
                                                                        b,
                                                                        {
                                                                            ...Ce,
                                                                            myCharName:
                                                                                (y =
                                                                                    (m =
                                                                                        j ==
                                                                                        null
                                                                                            ? void 0
                                                                                            : j.profile) ==
                                                                                    null
                                                                                        ? void 0
                                                                                        : m.char) ==
                                                                                null
                                                                                    ? void 0
                                                                                    : y.name,
                                                                        },
                                                                    )
                                                                  : "",
                                                              at:
                                                                  (F =
                                                                      p.last) ==
                                                                  null
                                                                      ? void 0
                                                                      : F.created_at,
                                                              onOpen: () =>
                                                                  A(p.id),
                                                          },
                                                          p.id,
                                                      );
                                                  }),
                                              ],
                                          }),
                              ],
                          })
                        : e.jsxs("div", {
                              className: "lk-login",
                              children: [
                                  e.jsx(Yt, { size: 28, weight: "duotone" }),
                                  e.jsx("b", { children: "联机要先登录账号" }),
                                  e.jsx("p", {
                                      children:
                                          "房间和房间里的话要经过服务器转给朋友，所以两边都得登录。人设、记忆和 API 密钥不会上传。",
                                  }),
                                  r &&
                                      e.jsx("button", {
                                          onClick: r,
                                          children: "去登录",
                                      }),
                              ],
                          }),
                ],
            }),
            O &&
                e.jsx(ns, {
                    mode: O,
                    created: le,
                    onClose: () => {
                        (f(null), U(null));
                    },
                    onDone: async (p, j) => {
                        var m, y, F, I;
                        (ge(p, j),
                            O === "create"
                                ? (U({
                                      id: p.room.id,
                                      code: p.room.code,
                                      name: p.room.name || "",
                                      at: p.room.created_at || Date.now(),
                                      charId: j,
                                      meName:
                                          ((I =
                                              (F =
                                                  (y =
                                                      (m = p.members) == null
                                                          ? void 0
                                                          : m.find(
                                                                (ee) =>
                                                                    String(
                                                                        ee.user_id,
                                                                    ) ===
                                                                    String(b),
                                                            )) == null
                                                      ? void 0
                                                      : y.profile) == null
                                                  ? void 0
                                                  : F.me) == null
                                              ? void 0
                                              : I.name) || la(N.me),
                                  }),
                                  Z())
                                : (f(null), A(p.room.id)));
                    },
                    onEnter: (p) => {
                        (f(null), U(null), A(p));
                    },
                    toast: R,
                }),
        ],
    });
}
function Tt({ m: n, empty: r = !1 }) {
    var L, R;
    if (r)
        return e.jsx("span", {
            className: "lk-pair empty",
            "aria-label": "空位",
            children: e.jsx("i", { children: "+" }),
        });
    const N = (x) =>
        x != null && x.avatar
            ? e.jsx("img", {
                  src: x.avatar,
                  alt: "",
                  referrerPolicy: "no-referrer",
              })
            : e.jsx("i", {
                  children: ((x == null ? void 0 : x.name) || "·").slice(0, 1),
              });
    return e.jsxs("span", {
        className: "lk-pair",
        children: [
            e.jsx("span", {
                className: "a",
                children: N(
                    (L = n == null ? void 0 : n.profile) == null
                        ? void 0
                        : L.me,
                ),
            }),
            e.jsx("span", {
                className: "b",
                children: N(
                    (R = n == null ? void 0 : n.profile) == null
                        ? void 0
                        : R.char,
                ),
            }),
        ],
    });
}
const ts = (n) => {
    const r = new Date(n);
    return Number.isFinite(r.getTime())
        ? `${r.getFullYear()}年${r.getMonth() + 1}月${r.getDate()}日建群`
        : "";
};
function At({
    r: n,
    myUserId: r,
    unread: N = 0,
    preview: L,
    at: R,
    left: x = "",
    onOpen: b,
}) {
    const { mine: d, others: E, otherHere: c } = Sa(n.members, r),
        P = [d, ...E].filter(Boolean),
        O = x || (c ? `${P.length} 对在场` : "等朋友进来"),
        f = n.avatar ? 3 : 4;
    return e.jsxs("button", {
        className: `lk-room${x ? " left" : ""}`,
        onClick: b,
        children: [
            e.jsxs("div", {
                className: "lk-room-top",
                children: [
                    e.jsxs("div", {
                        className: "lk-pairs",
                        children: [
                            n.avatar
                                ? e.jsx("img", {
                                      className: "lk-room-ava",
                                      src: n.avatar,
                                      alt: "",
                                  })
                                : null,
                            P.slice(0, f).map((le) =>
                                e.jsx(Tt, { m: le }, le.user_id),
                            ),
                            !x && !c && e.jsx(Tt, { empty: !0 }),
                            P.length > f &&
                                e.jsxs("span", {
                                    className: "lk-more",
                                    children: ["+", P.length - f],
                                }),
                        ],
                    }),
                    e.jsx("time", { children: R ? In(R) : "" }),
                ],
            }),
            e.jsxs("div", {
                className: "lk-room-name",
                children: [
                    e.jsx("b", { children: Et(n, n.members, r) }),
                    N > 0 && e.jsx("i", { className: "lk-dot" }),
                ],
            }),
            e.jsxs("div", {
                className: "lk-room-meta",
                children: [
                    e.jsx("span", {
                        className: `lk-state${!x && !c ? " wait" : ""}`,
                        children: O,
                    }),
                    !x &&
                        n.created_at &&
                        e.jsx("span", { children: ts(n.created_at) }),
                    !x &&
                        !c &&
                        n.code &&
                        e.jsx("span", { className: "mono", children: n.code }),
                ],
            }),
            n.notice && !x
                ? e.jsxs("div", {
                      className: "lk-room-notice",
                      children: [e.jsx("em", { children: "公告" }), n.notice],
                  })
                : null,
            L ? e.jsx("div", { className: "lk-room-last", children: L }) : null,
        ],
    });
}
function ns({
    mode: n,
    created: r,
    onClose: N,
    onDone: L,
    onEnter: R,
    toast: x,
}) {
    var p, j;
    const { state: b } = Ra(),
        d = u.useMemo(
            () => (b.characters || []).filter((m) => cn(m)),
            [b.characters],
        ),
        [E, c] = u.useState(() => {
            var m;
            return (
                ((m = d.find((y) => y.id === b.activeCharId) || d[0]) == null
                    ? void 0
                    : m.id) || ""
            );
        }),
        [P, O] = u.useState(""),
        [f, le] = u.useState(() => la(b.me)),
        [U, he] = u.useState(""),
        [A, pe] = u.useState(""),
        [J, _e] = u.useState(!1),
        [Z, ge] = u.useState(""),
        Ce = u.useRef(null);
    u.useEffect(() => {
        n === "join" &&
            setTimeout(() => {
                var m;
                return (m = Ce.current) == null ? void 0 : m.focus();
            }, 250);
    }, [n]);
    const je = async () => {
            let m = "";
            try {
                m = await navigator.clipboard.readText();
            } catch {}
            const y = Ua(m);
            y.length === 6 ? (pe(y), ge("")) : ge("剪贴板里没找到 6 位房间码");
        },
        Te = async () => {
            if (J) return;
            const m = d.find((y) => y.id === E);
            if (!m) {
                ge(Va.char_required);
                return;
            }
            if (n === "join" && A.length !== 6) {
                ge(Va.bad_code);
                return;
            }
            (_e(!0), ge(""));
            try {
                const y = await es({
                        me: b.me,
                        char: m,
                        meName: f.trim(),
                        intro: U.trim(),
                    }),
                    F = n === "create" ? await On(P.trim(), y) : await Ln(A, y);
                await L(F, m.id);
            } catch (y) {
                ge(ne(y));
            } finally {
                _e(!1);
            }
        };
    if (r) {
        const m =
                (p = b.characters) == null
                    ? void 0
                    : p.find((ce) => ce.id === r.charId),
            y = m ? va(m) : "TA",
            F = new Date(r.at),
            I = `${F.getFullYear()}.${String(F.getMonth() + 1).padStart(2, "0")}.${String(F.getDate()).padStart(2, "0")}`,
            ee = r.name || "联机房间",
            ke = `「${ee}」
${r.meName} 带着 ${y}，等你带着你的那位来。
打开 LiToT → 联机 → 输入房间码：${r.code}`;
        return e.jsx("div", {
            className: "lk-mask",
            onClick: N,
            children: e.jsxs("div", {
                className: "lk-sheet",
                onClick: (ce) => ce.stopPropagation(),
                children: [
                    e.jsx("i", { className: "lk-grab" }),
                    e.jsxs("div", {
                        className: "lk-ticket",
                        children: [
                            e.jsxs("div", {
                                className: "lk-ticket-top",
                                children: [
                                    e.jsx("small", {
                                        children: "INVITATION · LiToT",
                                    }),
                                    e.jsx("h3", { children: ee }),
                                    e.jsxs("div", {
                                        className: "lk-ticket-host",
                                        children: [
                                            e.jsxs("span", {
                                                className: "lk-pair big",
                                                children: [
                                                    e.jsx("span", {
                                                        className: "a",
                                                        children:
                                                            (j = b.me) !=
                                                                null && j.avatar
                                                                ? e.jsx(_a, {
                                                                      src: b.me
                                                                          .avatar,
                                                                      alt: "",
                                                                      fallback:
                                                                          e.jsx(
                                                                              "i",
                                                                              {
                                                                                  children:
                                                                                      (
                                                                                          r.meName ||
                                                                                          "我"
                                                                                      ).slice(
                                                                                          0,
                                                                                          1,
                                                                                      ),
                                                                              },
                                                                          ),
                                                                  })
                                                                : e.jsx("i", {
                                                                      children:
                                                                          (
                                                                              r.meName ||
                                                                              "我"
                                                                          ).slice(
                                                                              0,
                                                                              1,
                                                                          ),
                                                                  }),
                                                    }),
                                                    e.jsx("span", {
                                                        className: "b",
                                                        children:
                                                            m != null &&
                                                            m.avatar
                                                                ? e.jsx(_a, {
                                                                      src: m.avatar,
                                                                      alt: "",
                                                                      fallback:
                                                                          e.jsx(
                                                                              "i",
                                                                              {
                                                                                  children:
                                                                                      y.slice(
                                                                                          0,
                                                                                          1,
                                                                                      ),
                                                                              },
                                                                          ),
                                                                  })
                                                                : e.jsx("i", {
                                                                      children:
                                                                          y.slice(
                                                                              0,
                                                                              1,
                                                                          ),
                                                                  }),
                                                    }),
                                                ],
                                            }),
                                            e.jsxs("p", {
                                                children: [
                                                    e.jsx("b", {
                                                        children: r.meName,
                                                    }),
                                                    " 带着 ",
                                                    e.jsx("b", { children: y }),
                                                    e.jsx("br", {}),
                                                    "等你带着你的那位来",
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsx("div", {
                                        className: "lk-ticket-date",
                                        children: I,
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "lk-ticket-cut",
                                "aria-hidden": !0,
                            }),
                            e.jsxs("div", {
                                className: "lk-ticket-code",
                                children: [
                                    e.jsx("small", { children: "房间码" }),
                                    e.jsx("div", {
                                        className: "lk-code big",
                                        children: r.code
                                            .split("")
                                            .map((ce, oe) =>
                                                e.jsx(
                                                    "span",
                                                    { children: ce },
                                                    oe,
                                                ),
                                            ),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "lk-sheet-row",
                        children: [
                            e.jsxs("button", {
                                onClick: async () =>
                                    x == null
                                        ? void 0
                                        : x(
                                              (await Ta(ke))
                                                  ? "邀请已复制，发给朋友即可"
                                                  : "复制失败，请手动记下房间码",
                                              "success",
                                          ),
                                children: [
                                    e.jsx(Ot, { size: 17 }),
                                    " 复制邀请",
                                ],
                            }),
                            e.jsx("button", {
                                className: "primary",
                                onClick: () => R(r.id),
                                children: "进入房间",
                            }),
                        ],
                    }),
                    e.jsx("p", {
                        className: "lk-hint small",
                        children:
                            "朋友在「联机 → 输入房间码」中填入后，即可带着自己的那位进入房间。",
                    }),
                ],
            }),
        });
    }
    return e.jsx("div", {
        className: "lk-mask",
        onClick: N,
        children: e.jsxs("div", {
            className: "lk-sheet",
            onClick: (m) => m.stopPropagation(),
            children: [
                e.jsx("i", { className: "lk-grab" }),
                e.jsx("h3", {
                    children: n === "create" ? "创建房间" : "输入房间码",
                }),
                n === "join" &&
                    e.jsxs("label", {
                        className: "lk-code-input",
                        onClick: () => {
                            var m;
                            return (m = Ce.current) == null
                                ? void 0
                                : m.focus();
                        },
                        children: [
                            e.jsx("div", {
                                className: "lk-code",
                                children: Array.from({ length: 6 }).map(
                                    (m, y) =>
                                        e.jsx(
                                            "span",
                                            {
                                                className:
                                                    y === A.length
                                                        ? "cursor"
                                                        : "",
                                                children: A[y] || "",
                                            },
                                            y,
                                        ),
                                ),
                            }),
                            e.jsx("input", {
                                ref: Ce,
                                value: A,
                                inputMode: "text",
                                autoCapitalize: "characters",
                                autoComplete: "off",
                                autoCorrect: "off",
                                spellCheck: !1,
                                "aria-label": "房间码",
                                onChange: (m) => pe(Ua(m.target.value)),
                                onPaste: (m) => {
                                    var F;
                                    const y =
                                        (F = m.clipboardData) == null
                                            ? void 0
                                            : F.getData("text");
                                    y && (m.preventDefault(), pe(Ua(y)));
                                },
                            }),
                        ],
                    }),
                n === "join" &&
                    e.jsxs("button", {
                        className: "lk-paste",
                        onClick: je,
                        children: [e.jsx(Qt, { size: 16 }), " 粘贴房间码"],
                    }),
                e.jsx("div", {
                    className: "lk-field-label",
                    children: "带谁去",
                }),
                d.length === 0
                    ? e.jsx("div", {
                          className: "lk-hint",
                          children: "通讯录里还没有能带的人（得先是好友）。",
                      })
                    : e.jsx("div", {
                          className: "lk-picker",
                          children: d.map((m) =>
                              e.jsxs(
                                  "button",
                                  {
                                      className: m.id === E ? "on" : "",
                                      onClick: () => c(m.id),
                                      children: [
                                          e.jsxs("span", {
                                              className: "lk-pick-ava",
                                              children: [
                                                  e.jsx(_a, {
                                                      src: m.avatar,
                                                      alt: "",
                                                      fallback: e.jsx("i", {
                                                          children: va(m).slice(
                                                              0,
                                                              1,
                                                          ),
                                                      }),
                                                  }),
                                                  m.id === E &&
                                                      e.jsx("em", {
                                                          children: e.jsx(Xt, {
                                                              size: 11,
                                                              weight: "bold",
                                                          }),
                                                      }),
                                              ],
                                          }),
                                          e.jsx("small", { children: va(m) }),
                                      ],
                                  },
                                  m.id,
                              ),
                          ),
                      }),
                e.jsxs("div", {
                    className: "lk-fields",
                    children: [
                        n === "create" &&
                            e.jsxs("label", {
                                className: "gc-field",
                                children: [
                                    e.jsx("span", { children: "房间名" }),
                                    e.jsx("input", {
                                        value: P,
                                        maxLength: 30,
                                        placeholder: "可不填",
                                        onChange: (m) => O(m.target.value),
                                    }),
                                ],
                            }),
                        e.jsxs("label", {
                            className: "gc-field",
                            children: [
                                e.jsx("span", { children: "我在房间里叫" }),
                                e.jsx("input", {
                                    value: f,
                                    maxLength: 20,
                                    onChange: (m) => le(m.target.value),
                                }),
                            ],
                        }),
                        e.jsxs("label", {
                            className: "gc-field",
                            children: [
                                e.jsx("span", { children: "给朋友看的介绍" }),
                                e.jsx("input", {
                                    value: U,
                                    maxLength: 80,
                                    placeholder: "可不填，一句话介绍你的 TA",
                                    onChange: (m) => he(m.target.value),
                                }),
                            ],
                        }),
                    ],
                }),
                Z && e.jsx("div", { className: "lk-err", children: Z }),
                e.jsx("button", {
                    className: "lk-submit",
                    disabled: J || !E || (n === "join" && A.length !== 6),
                    onClick: Te,
                    children: J
                        ? "稍等…"
                        : n === "create"
                          ? "创建并生成房间码"
                          : "进入房间",
                }),
                e.jsx("p", {
                    className: "lk-hint small",
                    children:
                        "朋友那边只看得到名字、头像和这句介绍。TA 的人设、你们俩的记忆、你的 API 密钥都留在你手机上。",
                }),
            ],
        }),
    });
}
function ss({ roomId: n, onBack: r }) {
    var et, at, tt, nt, st, rt, it, lt, ct, ot, dt;
    const { state: N, patch: L, patchChar: R, walletAppend: x } = Ra(),
        b = Ka(),
        d = ((et = Lt()) == null ? void 0 : et.id) || "",
        E = Ne((at = N.linkRooms) == null ? void 0 : at[n]),
        c = (N.characters || []).find((a) => a.id === E.charId) || null,
        P = la(N.me),
        O = c ? Ja(c) : "TA",
        [f, le] = u.useState({
            id: n,
            name: E.name,
            code: E.code,
            avatar: E.avatar || "",
            owner_id: E.ownerId || "",
            show_level: !!E.showLevel,
        }),
        [U, he] = u.useState(E.members),
        [A, pe] = u.useState(E.log),
        [J, _e] = u.useState({}),
        Z = u.useRef(new Map()),
        ge = u.useRef(new Set());
    u.useEffect(() => {
        for (const a of A.slice(-40)) {
            if (
                a.speaker !== "char" ||
                (a.kind && a.kind !== "text") ||
                ge.current.has(a.id)
            )
                continue;
            const t = String(a.content || "")
                .replace(/^(@\S+\s+)+/, "")
                .trim();
            if (!kt(t)) continue;
            ge.current.add(a.id);
            const l =
                    Z.current.get(
                        String(a.content || "")
                            .replace(/^(@\S+\s+)+/, "")
                            .trim(),
                    ) || Z.current.get(t),
                s = (o) => {
                    o &&
                        o.trim() &&
                        o.trim() !== t &&
                        _e((k) => ({ ...k, [a.id]: o.trim() }));
                };
            if (l) {
                s(l);
                continue;
            }
            xt(t, "中文", `link:${n}:${a.id}|zh`)
                .then(s)
                .catch(() => {});
        }
    }, [A, n]);
    const [Ce, je] = u.useState(!1),
        [Te, p] = u.useState(""),
        [j, m] = u.useState(!!E.left),
        [y, F] = u.useState(!1),
        [I, ee] = u.useState(!1),
        [ke, ce] = u.useState(!1),
        [oe, De] = u.useState(!1),
        [Ze, Ae] = u.useState(null),
        [Ma, ca] = u.useState(null),
        [oa, de] = u.useState(null),
        [Q, He] = u.useState(null),
        Ie = u.useRef(A);
    Ie.current = A;
    const da = u.useRef(!1),
        ea = u.useRef(0),
        wa = u.useRef(""),
        Oe = u.useRef(new Map()),
        Fe = u.useRef(E.handledId || 0),
        ma = u.useRef(null),
        me = u.useRef(N);
    me.current = N;
    const K = u.useCallback(
            (a) =>
                L((t) => {
                    var s;
                    const l = Ne((s = t.linkRooms) == null ? void 0 : s[n]);
                    return {
                        linkRooms: {
                            ...(t.linkRooms || {}),
                            [n]: {
                                ...l,
                                ...(typeof a == "function" ? a(l) : a),
                            },
                        },
                    };
                }),
            [L, n],
        ),
        ue = u.useCallback(
            (a, t = {}) => {
                var o;
                if (!(a != null && a.length) && !Object.keys(t).length) return;
                const l = yt(Ie.current, a || []);
                ((Ie.current = l), pe(l));
                const s = ((o = l[l.length - 1]) == null ? void 0 : o.id) || 0;
                K((k) => ({
                    log: yt(k.log, a || []),
                    readId: Math.max(k.readId || 0, s),
                    ...t,
                }));
            },
            [K],
        ),
        Le = u.useCallback(async () => {
            var a, t, l, s, o, k, C, v, g;
            try {
                const B = ea.current ? Math.max(0, ea.current - 8) : 0,
                    T = await on(n, B, wa.current);
                if (T.membersSame)
                    T.members = (T.members || []).map((X) => ({
                        ...X,
                        profile: Oe.current.get(String(X.user_id)) || {},
                    }));
                else
                    for (const X of T.members || [])
                        Oe.current.set(String(X.user_id), X.profile || {});
                T.membersHash && (wa.current = T.membersHash);
                const re = (T.messages || []).reduce(
                    (X, $e) => Math.max(X, Number($e.id) || 0),
                    0,
                );
                (re > ea.current && (ea.current = re),
                    le((X) => ({
                        ...T.room,
                        avatar:
                            "avatar" in (T.room || {})
                                ? T.room.avatar
                                : (X == null ? void 0 : X.avatar) || "",
                    })),
                    he(T.members || []));
                const ye = (T.members || []).map(({ typing: X, ...$e }) => $e),
                    we = Ne((a = me.current.linkRooms) == null ? void 0 : a[n]),
                    q =
                        "avatar" in (T.room || {})
                            ? T.room.avatar || ""
                            : we.avatar || "",
                    be =
                        JSON.stringify(ye) !== JSON.stringify(we.members) ||
                        (((t = T.room) == null ? void 0 : t.name) || "") !==
                            (we.name || "") ||
                        q !== (we.avatar || "") ||
                        (((l = T.room) == null ? void 0 : l.owner_id) || "") !==
                            (we.ownerId || "") ||
                        !!((s = T.room) != null && s.show_level) !=
                            !!we.showLevel;
                return (
                    ue(
                        T.messages || [],
                        be
                            ? {
                                  members: ye,
                                  name:
                                      ((o = T.room) == null
                                          ? void 0
                                          : o.name) || "",
                                  code:
                                      ((k = T.room) == null
                                          ? void 0
                                          : k.code) || "",
                                  avatar: q,
                                  ownerId:
                                      ((C = T.room) == null
                                          ? void 0
                                          : C.owner_id) || "",
                                  showLevel: !!(
                                      (v = T.room) != null && v.show_level
                                  ),
                              }
                            : {},
                    ),
                    T
                );
            } catch (B) {
                return (
                    (B == null ? void 0 : B.message) === "room_not_found" &&
                        (m(!0),
                        Ne((g = me.current.linkRooms) == null ? void 0 : g[n])
                            .left ||
                            (K({
                                left: !0,
                                leftAt: Date.now(),
                                leftReason: "gone",
                            }),
                            F(!0))),
                    null
                );
            }
        }, [n, ue, K]);
    u.useEffect(() => {
        var t;
        if (Ne((t = me.current.linkRooms) == null ? void 0 : t[n]).left) return;
        Le();
        const a = setInterval(() => {
            document.hidden || Le();
        }, Kn);
        return () => {
            (clearInterval(a), clearTimeout(ma.current));
        };
    }, [Le]);
    const { mine: D, others: aa, otherHere: ta } = Sa(U, d),
        ua =
            String(f.owner_id || "") === String(d) ||
            (D == null ? void 0 : D.role) === "admin",
        fa =
            ((D == null ? void 0 : D.muted) || []).includes("char") ||
            (!!f.all_muted && !ua),
        na = u.useRef("");
    u.useEffect(() => {
        var t;
        if (j || !(D != null && D.profile) || !c) return;
        const a = `${((t = N.me) == null ? void 0 : t.avatar) || ""}|${c.avatar || ""}`;
        na.current !== a &&
            ((na.current = a),
            (async () => {
                var k, C, v, g, B, T, re, Se;
                const [l, s] = await Promise.all([
                        Aa((k = N.me) == null ? void 0 : k.avatar),
                        Aa(c.avatar),
                    ]),
                    o = D.profile;
                if (!(
                    (((C = o.me) == null ? void 0 : C.avatar) || "") === l &&
                    (((v = o.char) == null ? void 0 : v.avatar) || "") === s
                ))
                    try {
                        const ye = await Xe(n, {
                            profile: {
                                me: {
                                    name:
                                        ((g = o.me) == null
                                            ? void 0
                                            : g.card) ||
                                        ((B = o.me) == null
                                            ? void 0
                                            : B.name) ||
                                        P,
                                    avatar: l,
                                },
                                char: {
                                    name:
                                        ((T = o.char) == null
                                            ? void 0
                                            : T.card) ||
                                        ((re = o.char) == null
                                            ? void 0
                                            : re.name) ||
                                        O,
                                    avatar: s,
                                    intro:
                                        ((Se = o.char) == null
                                            ? void 0
                                            : Se.intro) || "",
                                },
                            },
                        });
                        ye != null && ye.members && he(ye.members);
                    } catch {
                        na.current = "";
                    }
            })());
    }, [j, D, c, (tt = N.me) == null ? void 0 : tt.avatar, n, P, O]);
    const ae = u.useCallback(
            (a, t, l = U) => {
                var o, k, C, v, g;
                if (String(a) === String(d))
                    return t === "char"
                        ? O
                        : ((k =
                              (o = D == null ? void 0 : D.profile) == null
                                  ? void 0
                                  : o.me) == null
                              ? void 0
                              : k.name) || P;
                const s =
                    ((C = l.find((B) => String(B.user_id) === String(a))) ==
                    null
                        ? void 0
                        : C.profile) || {};
                return (
                    (t === "char"
                        ? (v = s.char) == null
                            ? void 0
                            : v.name
                        : (g = s.me) == null
                          ? void 0
                          : g.name) || "有人"
                );
            },
            [U, d, O, P, D],
        ),
        fe = u.useCallback(
            async (a) => {
                const t = await dn(n, a);
                return (ue(t.messages || []), t.messages || []);
            },
            [n, ue],
        ),
        sa = u.useCallback(
            async (a) => {
                var o, k;
                const t =
                    (k = Ne(
                        (o = me.current.linkRooms) == null ? void 0 : o[n],
                    ).stickerMedia) == null
                        ? void 0
                        : k[a.id];
                if (t) return t;
                const l = await Qn(a.dataUrl),
                    { id: s } = await bt(n, l);
                return (
                    Ge.set(s, l),
                    K((C) => ({
                        stickerMedia: { ...(C.stickerMedia || {}), [a.id]: s },
                    })),
                    s
                );
            },
            [n, K],
        ),
        We = u.useRef(new Set());
    u.useEffect(() => {
        var k, C, v;
        if (!c || !d) return;
        const a = Ne((k = me.current.linkRooms) == null ? void 0 : k[n]),
            t = new Set([
                ...(a.collectCredited || []),
                ...[...We.current]
                    .filter((g) => g[0] === "p")
                    .map((g) => Number(g.slice(1))),
            ]),
            l = new Set([
                ...(a.collectTried || []),
                ...[...We.current]
                    .filter((g) => g[0] === "c")
                    .map((g) => Number(g.slice(1))),
            ]),
            s = [],
            o = [];
        for (const g of A)
            if (
                (g.kind === "collect_pay" &&
                    String((C = g.payload) == null ? void 0 : C.to) ===
                        String(d) &&
                    !t.has(g.id) &&
                    (s.push(g.id),
                    We.current.add(`p${g.id}`),
                    x(g.payload.toSide === "char" ? c.id : "me", {
                        amount: Number(g.payload.amount) || 0,
                        note: `${ae(g.user_id, g.payload.side)} 付的群收款（${f.name || "联机"}）`,
                        kind: "transfer",
                        ref: `link:${g.id}`,
                    })),
                g.kind === "collect" &&
                    (
                        ((v = g.payload) == null ? void 0 : v.members) || []
                    ).includes(`${d}:char`) &&
                    !l.has(g.id))
            ) {
                (o.push(g.id), We.current.add(`c${g.id}`));
                const B = Ba(A, g.id),
                    T = Number(g.payload.each) || 0;
                !B.closed &&
                    !B.paid[`${d}:char`] &&
                    !j &&
                    Math.random() < mn &&
                    Qe(me.current, c.id) >= T &&
                    setTimeout(
                        () => {
                            qe(g, "char").catch(() => {});
                        },
                        1500 + Math.random() * 8e3,
                    );
            }
        (s.length || o.length) &&
            K((g) => ({
                collectCredited: [...(g.collectCredited || []), ...s].slice(
                    -300,
                ),
                collectTried: [...(g.collectTried || []), ...o].slice(-300),
            }));
    }, [A]);
    const i = u.useCallback(
        async (a = !1, t = null, { extend: l = !1 } = {}) => {
            var o,
                k,
                C,
                v,
                g,
                B,
                T,
                re,
                Se,
                ye,
                we,
                q,
                be,
                X,
                $e,
                ze,
                Ue,
                ha,
                pa,
                mt,
                ut;
            if (da.current || !c) return;
            ((da.current = !0), je(!0), p(""));
            let s = !1;
            try {
                let _ = await Le();
                for (
                    let w = 0;
                    w < 8 &&
                    ((_ == null ? void 0 : _.members) || []).some(
                        (h) =>
                            String(h.user_id) !== String(d) &&
                            h.typing &&
                            !h.left &&
                            String(h.user_id) < String(d),
                    );
                    w++
                )
                    (await new Promise((h) => setTimeout(h, 1500)),
                        (_ = (await Le()) || _));
                vt(n, !0).catch(() => {});
                const Ca = Ie.current,
                    Ee = (_ == null ? void 0 : _.members) || U,
                    ve = Sa(Ee, d),
                    ra = me.current,
                    ft = Ne((o = ra.linkRooms) == null ? void 0 : o[n]),
                    Wt = ft.memoryIn
                        ? un(c, { living: fn(c), moments: hn(c), meName: P })
                        : "",
                    Fa =
                        ((k = c.autonomy) == null ? void 0 : k.sendSticker) ===
                        !1
                            ? []
                            : Xn(ra, c),
                    ht = pn(Ca, d),
                    Vt = gn({
                        char: c,
                        me: ra.me,
                        friends: ve.others.map((w) => {
                            var M, h, G, V, te, ie;
                            return {
                                name:
                                    (h =
                                        (M = w.profile) == null
                                            ? void 0
                                            : M.me) == null
                                        ? void 0
                                        : h.name,
                                charName:
                                    (V =
                                        (G = w.profile) == null
                                            ? void 0
                                            : G.char) == null
                                        ? void 0
                                        : V.name,
                                intro:
                                    (ie =
                                        (te = w.profile) == null
                                            ? void 0
                                            : te.char) == null
                                        ? void 0
                                        : ie.intro,
                            };
                        }),
                        recent: kn(Ca, Ee, d, { meName: P, myCharName: O }),
                        privateNotes: Wt,
                        roomName:
                            ((C = _ == null ? void 0 : _.room) == null
                                ? void 0
                                : C.name) || f.name,
                        notice:
                            ((v = _ == null ? void 0 : _.room) == null
                                ? void 0
                                : v.notice) ??
                            f.notice ??
                            "",
                        meRoomName:
                            ((T =
                                (B =
                                    (g = ve.mine) == null
                                        ? void 0
                                        : g.profile) == null
                                    ? void 0
                                    : B.me) == null
                                ? void 0
                                : T.name) || "",
                        situation: xn(c, { deviceTz: yn() }),
                        met: (c.acquaintances || [])
                            .filter(
                                (w) =>
                                    w.times > 1 ||
                                    Date.now() - (w.firstMet || 0) > 2 * 36e5,
                            )
                            .filter((w) =>
                                ve.others.some((M) => {
                                    var h, G, V, te;
                                    return [
                                        (G =
                                            (h = M.profile) == null
                                                ? void 0
                                                : h.me) == null
                                            ? void 0
                                            : G.name,
                                        (te =
                                            (V = M.profile) == null
                                                ? void 0
                                                : V.char) == null
                                            ? void 0
                                            : te.name,
                                    ].includes(w.name);
                                }),
                            ),
                        extend: l,
                        trigger: l
                            ? null
                            : (() => {
                                  const w =
                                      t ||
                                      [...Ca]
                                          .reverse()
                                          .find(
                                              (h) =>
                                                  h.speaker !== "system" &&
                                                  !(
                                                      h.speaker === "char" &&
                                                      String(h.user_id) ===
                                                          String(d)
                                                  ),
                                          );
                                  if (!w) return null;
                                  const M = jt(w, Ee, d, {
                                      meName: P,
                                      myCharName: O,
                                  });
                                  return {
                                      who: M.name,
                                      relation: M.relation,
                                      text: St(w, Ee, d, {
                                          meName: P,
                                          myCharName: O,
                                      }),
                                  };
                              })(),
                        facts: (() => {
                            var G, V, te, ie, Je;
                            const w =
                                    ((G = ve.mine) == null
                                        ? void 0
                                        : G.aliases) || {},
                                M = (ia) => {
                                    var za, ga, ka;
                                    return ia
                                        ? String(ia) === String(d)
                                            ? P
                                            : ((ka =
                                                  (ga =
                                                      (za = Ee.find(
                                                          (Y) =>
                                                              String(
                                                                  Y.user_id,
                                                              ) === String(ia),
                                                      )) == null
                                                          ? void 0
                                                          : za.profile) == null
                                                      ? void 0
                                                      : ga.me) == null
                                                  ? void 0
                                                  : ka.name) || "有人"
                                        : "";
                                },
                                h =
                                    String(
                                        ((_ == null ? void 0 : _.room) || f)
                                            .owner_id || "",
                                    ) === String(d);
                            return {
                                myAlias: w.char || "",
                                myAliasBy:
                                    (V = w.by) != null &&
                                    V.char &&
                                    String(w.by.char) !== String(d)
                                        ? M(w.by.char)
                                        : "",
                                meAlias: w.me || "",
                                meAliasBy:
                                    (te = w.by) != null &&
                                    te.me &&
                                    String(w.by.me) !== String(d)
                                        ? M(w.by.me)
                                        : "",
                                allMuted: !!((_ == null ? void 0 : _.room) || f)
                                    .all_muted,
                                iManage: h
                                    ? "owner"
                                    : ((ie = ve.mine) == null
                                            ? void 0
                                            : ie.role) === "admin"
                                      ? "admin"
                                      : "",
                                meMuted: (
                                    ((Je = ve.mine) == null
                                        ? void 0
                                        : Je.muted) || []
                                ).includes("me"),
                            };
                        })(),
                        abilities: {
                            acts:
                                ((re = c.autonomy) == null
                                    ? void 0
                                    : re.groupActs) !== !1,
                            manage:
                                String(
                                    ((_ == null ? void 0 : _.room) || f)
                                        .owner_id || "",
                                ) === String(d) ||
                                ((Se = ve.mine) == null ? void 0 : Se.role) ===
                                    "admin",
                            stickers: [
                                ...new Set(
                                    Fa.map((w) => (w.name || "").trim()).filter(
                                        Boolean,
                                    ),
                                ),
                            ],
                            balance: Qe(ra, c.id),
                            pendingTransfers: ht.map((w) => {
                                var M, h;
                                return {
                                    id: w.id,
                                    from: ae(
                                        w.user_id,
                                        (M = w.payload) == null
                                            ? void 0
                                            : M.side,
                                        Ee,
                                    ),
                                    amount:
                                        (h = w.payload) == null
                                            ? void 0
                                            : h.amount,
                                    note: w.content,
                                };
                            }),
                            grabbed: ft.grabbed || [],
                        },
                    }),
                    qa = await Vn.memory(
                        (ye = ra.api) == null ? void 0 : ye.chat,
                        Vt,
                        {
                            fallback: (we = ra.api) == null ? void 0 : we.chat,
                            max_tokens: 900,
                            temperature: 0.9,
                            _inRole: !0,
                            _noTask: !0,
                            task: "联机群聊",
                            taskMeta: {
                                charId: c.id,
                                sub: `${O} · ${((q = _ == null ? void 0 : _.room) == null ? void 0 : q.name) || f.name || "联机房间"}`,
                            },
                        },
                    ),
                    z = bn(qa == null ? void 0 : qa.content);
                if (z === null) {
                    p("这一轮没写出来（格式不对），可以点「戳一下」再试。");
                    return;
                }
                K({ grabbed: [] });
                for (const w of z.replies) {
                    const M = ht.find((h) => Number(h.id) === w.id);
                    if (M)
                        try {
                            const h = await wt(n, M.id, w.action);
                            (ue([h.message]),
                                (s = !0),
                                w.action === "accept" &&
                                    x(c.id, {
                                        amount: Number(M.payload.amount) || 0,
                                        note: `${ae(M.user_id, M.payload.side, Ee)} 的转账（${f.name || "联机"}）`,
                                        kind: "transfer",
                                        ref: `link:${M.id}`,
                                    }));
                        } catch {}
                }
                if (z.meta.length) {
                    const w = [
                            {
                                user: d,
                                side: "me",
                                name:
                                    (($e =
                                        (X =
                                            (be = ve.mine) == null
                                                ? void 0
                                                : be.profile) == null
                                            ? void 0
                                            : X.me) == null
                                        ? void 0
                                        : $e.name) || P,
                            },
                            ...ve.others.flatMap((h) => {
                                var G, V, te, ie;
                                return [
                                    {
                                        user: h.user_id,
                                        side: "me",
                                        name:
                                            (V =
                                                (G = h.profile) == null
                                                    ? void 0
                                                    : G.me) == null
                                                ? void 0
                                                : V.name,
                                    },
                                    {
                                        user: h.user_id,
                                        side: "char",
                                        name:
                                            (ie =
                                                (te = h.profile) == null
                                                    ? void 0
                                                    : te.char) == null
                                                ? void 0
                                                : ie.name,
                                    },
                                ];
                            }),
                        ].filter((h) => h.name),
                        M = (h) =>
                            w.find((G) => G.name === h) ||
                            w.find(
                                (G) => G.name.includes(h) || h.includes(G.name),
                            );
                    if (!z.voice)
                        for (const h of z.meta) {
                            const G = vn(c.id, "link", h.text);
                            if (!(
                                !G.active ||
                                G.visualOrder === "chinese_first" ||
                                kt(h.text)
                            ))
                                try {
                                    const V = String(
                                        (await xt(
                                            h.text,
                                            G.outputLanguage,
                                            `link:${c.id}:${h.text}|foreign:${G.outputLanguage}`,
                                        )) || "",
                                    ).trim();
                                    V &&
                                        V !== h.text &&
                                        (Z.current.set(V, h.text),
                                        (h.text = V));
                                } catch {}
                        }
                    (await fe(
                        z.meta.map((h) => {
                            var ga, ka;
                            if (z.voice)
                                return {
                                    speaker: "char",
                                    kind: "voice",
                                    content: h.text,
                                    payload: {
                                        durationMs: Math.min(
                                            6e4,
                                            Math.max(1500, h.text.length * 260),
                                        ),
                                    },
                                };
                            const G =
                                    ((ga = c.autonomy) == null
                                        ? void 0
                                        : ga.groupActs) !== !1,
                                V =
                                    String(
                                        ((_ == null ? void 0 : _.room) || f)
                                            .owner_id || "",
                                    ) === String(d) ||
                                    ((ka = ve.mine) == null
                                        ? void 0
                                        : ka.role) === "admin",
                                te =
                                    G &&
                                    V &&
                                    h.at.some((Y) =>
                                        /^(所有人|全体成员|all)$/i.test(Y),
                                    ),
                                ie = G
                                    ? [
                                          ...(te ? ["all"] : []),
                                          ...h.at
                                              .filter(
                                                  (Y) =>
                                                      !/^(所有人|全体成员|all)$/i.test(
                                                          Y,
                                                      ),
                                              )
                                              .map(M)
                                              .filter(Boolean)
                                              .map((Y) => ({
                                                  user: Y.user,
                                                  side: Y.side,
                                                  name: Y.name,
                                              })),
                                      ]
                                    : [],
                                Je = h.quote
                                    ? Ca.find(
                                          (Y) =>
                                              Number(Y.id) === h.quote &&
                                              Y.speaker !== "system",
                                      )
                                    : null,
                                ia = Je
                                    ? {
                                          id: Je.id,
                                          name: jt(Je, Ee, d, {
                                              meName: P,
                                              myCharName: O,
                                          }).name.replace(/^你（(.*)）$/, "$1"),
                                          text: St(Je, Ee, d, {
                                              meName: P,
                                              myCharName: O,
                                          }).slice(0, 80),
                                      }
                                    : null;
                            return {
                                speaker: "char",
                                content: `${ie
                                    .map((Y) =>
                                        Y === "all" ? { name: "所有人" } : Y,
                                    )
                                    .filter(
                                        (Y) => !h.text.includes(`@${Y.name}`),
                                    )
                                    .map((Y) => `@${Y.name} `)
                                    .join("")}${h.text}`,
                                payload: {
                                    ...(ie.length ? { at: ie } : {}),
                                    ...(ia ? { quote: ia } : {}),
                                },
                            };
                        }),
                    ),
                        (s = !0));
                }
                if (z.sticker) {
                    const w = z.sticker.toLowerCase(),
                        M =
                            Fa.find(
                                (h) => (h.name || "").toLowerCase() === w,
                            ) ||
                            Fa.find((h) =>
                                (h.name || "").toLowerCase().includes(w),
                            );
                    if (M)
                        try {
                            (await fe([
                                {
                                    speaker: "char",
                                    kind: "sticker",
                                    content: M.name || "[表情]",
                                    payload: {
                                        mediaId: await sa(M),
                                        name: M.name || "",
                                    },
                                },
                            ]),
                                (s = !0));
                        } catch {}
                }
                const $a =
                        ((ze = c.autonomy) == null ? void 0 : ze.groupActs) !==
                        !1,
                    Kt =
                        String(
                            ((_ == null ? void 0 : _.room) || f).owner_id || "",
                        ) === String(d) ||
                        ((Ue = ve.mine) == null ? void 0 : Ue.role) === "admin";
                if (
                    $a &&
                    z.myAlias !== null &&
                    z.myAlias !==
                        (((pa = (ha = ve.mine) == null ? void 0 : ha.aliases) ==
                        null
                            ? void 0
                            : pa.char) || "")
                )
                    try {
                        const w = await Be(n, d, {
                            alias: {
                                side: "char",
                                name: z.myAlias,
                                by: "char",
                            },
                        });
                        (w != null && w.members && he(w.members), (s = !0));
                    } catch {}
                if (
                    $a &&
                    Kt &&
                    z.rename &&
                    z.rename !== ((_ == null ? void 0 : _.room) || f).name
                )
                    try {
                        const w = await Xe(n, { name: z.rename });
                        (w != null &&
                            w.room &&
                            le((M) => ({ ...M, ...w.room })),
                            (s = !0));
                    } catch {}
                if (
                    ($a &&
                        z.redpacket &&
                        z.redpacket.total <= Qe(me.current, c.id) &&
                        z.redpacket.total * 100 >= z.redpacket.count &&
                        (await fe([
                            {
                                speaker: "char",
                                kind: "redpacket",
                                content: z.redpacket.note,
                                payload: z.redpacket,
                            },
                        ]),
                        x(c.id, {
                            amount: -z.redpacket.total,
                            note: `群红包（${f.name || "联机"}）`,
                            kind: "redpacket",
                        }),
                        (s = !0)),
                    $a &&
                        z.transfer &&
                        z.transfer.amount <= Qe(me.current, c.id))
                ) {
                    const w = [
                            {
                                user: d,
                                side: "me",
                                name:
                                    ((ut =
                                        (mt = D == null ? void 0 : D.profile) ==
                                        null
                                            ? void 0
                                            : mt.me) == null
                                        ? void 0
                                        : ut.name) || P,
                            },
                            ...ve.others.flatMap((h) => {
                                var G, V, te, ie;
                                return [
                                    {
                                        user: h.user_id,
                                        side: "me",
                                        name:
                                            (V =
                                                (G = h.profile) == null
                                                    ? void 0
                                                    : G.me) == null
                                                ? void 0
                                                : V.name,
                                    },
                                    {
                                        user: h.user_id,
                                        side: "char",
                                        name:
                                            (ie =
                                                (te = h.profile) == null
                                                    ? void 0
                                                    : te.char) == null
                                                ? void 0
                                                : ie.name,
                                    },
                                ];
                            }),
                        ],
                        M =
                            w.find((h) => h.name && h.name === z.transfer.to) ||
                            w.find(
                                (h) =>
                                    h.name &&
                                    (h.name.includes(z.transfer.to) ||
                                        z.transfer.to.includes(h.name)),
                            );
                    M &&
                        (await fe([
                            {
                                speaker: "char",
                                kind: "transfer",
                                content: z.transfer.note,
                                payload: {
                                    amount: z.transfer.amount,
                                    toUser: M.user,
                                    toSide: M.side,
                                },
                            },
                        ]),
                        x(c.id, {
                            amount: -z.transfer.amount,
                            note: `转账给 ${M.name}（${f.name || "联机"}）`,
                            kind: "transfer",
                        }),
                        (s = !0));
                }
                !s && a && p(`${O} 这一轮没说话。`);
            } catch (_) {
                p(
                    _ != null && _.status
                        ? ne(_)
                        : (_ == null ? void 0 : _.message) ||
                              "这一轮没发出去，检查一下聊天 API。",
                );
            } finally {
                (s || vt(n, !1).catch(() => {}), (da.current = !1), je(!1));
            }
        },
        [c, n, Le, U, d, P, O, f.name, ue, fe, sa, ae, D, K, x],
    );
    (u.useEffect(() => {
        if (!E.autoReply || !c || j || fa) return;
        const a = jn(A, d, Fe.current, Date.now());
        if (!a) return;
        ((Fe.current = Number(a.id)),
            K({ handledId: Number(a.id) }),
            clearTimeout(ma.current));
        const t = String(a.user_id) === String(d);
        ma.current = setTimeout(
            () => i(!1, a),
            t ? 900 + Math.random() * 1300 : 2400 + Math.random() * 2400,
        );
    }, [A, E.autoReply, c, j, d, K, i, fa]),
        u.useEffect(() => {
            if (!c || !U.length) return;
            const a = Sn(c.acquaintances, U, d, { roomName: f.name || "" });
            a && R(c.id, { acquaintances: a });
        }, [U, c == null ? void 0 : c.id, d]));
    const S = u.useRef(new Set());
    (u.useEffect(() => {
        var t, l;
        if (!E.autoReply || !c || j) return;
        const a = Date.now();
        for (const s of A.slice(-60)) {
            if (
                s.kind !== "redpacket" ||
                S.current.has(s.id) ||
                (String(s.user_id) === String(d) &&
                    ((t = s.payload) == null ? void 0 : t.side) === "char") ||
                a - new Date(s.created_at).getTime() > 10 * 60 * 1e3
            )
                continue;
            const o = Ga(A, s.id);
            o.length >= (((l = s.payload) == null ? void 0 : l.count) || 0) ||
                o.some((k) => k.who === `${d}:char`) ||
                (S.current.add(s.id),
                setTimeout(
                    async () => {
                        var k;
                        try {
                            const C = await Nt(n, s.id, "char");
                            if ((C.message && ue([C.message]), !C.already)) {
                                const v = ae(
                                    s.user_id,
                                    (k = s.payload) == null ? void 0 : k.side,
                                );
                                (x(c.id, {
                                    amount: C.amount,
                                    note: `抢到 ${v} 的红包（${f.name || "联机"}）`,
                                    kind: "redpacket",
                                    ref: `link:${s.id}`,
                                }),
                                    K((g) => ({
                                        grabbed: [
                                            ...(g.grabbed || []),
                                            { from: v, amount: C.amount },
                                        ].slice(-5),
                                    })));
                            }
                        } catch {}
                    },
                    1500 + Math.random() * 4500,
                ));
        }
    }, [A, E.autoReply, c, j, d, n, ue, ae, x, K, f.name]),
        u.useEffect(() => {
            var l, s;
            const a = new Set(E.refunded || []),
                t = [];
            for (const o of A) {
                if (
                    o.kind !== "transfer_response" ||
                    ((l = o.payload) == null ? void 0 : l.action) !== "reject"
                )
                    continue;
                const k = A.find((v) => Number(v.id) === Number(o.payload.of));
                if (!k || String(k.user_id) !== String(d) || a.has(k.id))
                    continue;
                const C =
                    ((s = k.payload) == null ? void 0 : s.side) === "char"
                        ? c == null
                            ? void 0
                            : c.id
                        : "me";
                C &&
                    (x(C, {
                        amount: Number(k.payload.amount) || 0,
                        note: `转账被退回（${f.name || "联机"}）`,
                        kind: "transfer",
                        ref: `link:${k.id}`,
                    }),
                    t.push(k.id));
            }
            t.length &&
                K((o) => ({
                    refunded: [...(o.refunded || []), ...t].slice(-200),
                }));
        }, [A]));
    const $ = (a) => {
            var t;
            a &&
                !Ne((t = me.current.linkRooms) == null ? void 0 : t[n])
                    .autoReply &&
                setTimeout(() => i(!0), 600);
        },
        W = async (a, { reply: t = !1, at: l = [], quote: s = null } = {}) => {
            if (!a) {
                t && c && !j && i(!0, null, { extend: !0 });
                return;
            }
            p("");
            const o = {
                ...(l.length ? { at: l } : {}),
                ...(s
                    ? {
                          quote: {
                              id: Number(String(s.id).replace(/^lk/, "")) || 0,
                              name: s.name,
                              text: s.text,
                          },
                      }
                    : {}),
            };
            try {
                (await fe([{ speaker: "user", content: a, payload: o }]), $(t));
            } catch (k) {
                p(ne(k));
            }
        },
        se = async (a) => {
            p("");
            try {
                let t = null;
                if (a.mode === "real" && a.audioUrl)
                    try {
                        const s = await Dt(a.audioUrl);
                        s && ((t = (await bt(n, s)).id), Ge.set(t, s));
                    } catch {}
                const l = String(a.text || "").trim() || (t ? "" : "（语音）");
                await fe([
                    {
                        speaker: "user",
                        kind: "voice",
                        content: l,
                        payload: {
                            durationMs: a.durationMs,
                            mediaId: t,
                            mode: a.mode,
                        },
                    },
                ]);
            } catch (t) {
                p(ne(t));
            }
        },
        xe = async (a) => {
            p("");
            try {
                const t = await sa(a);
                await fe([
                    {
                        speaker: "user",
                        kind: "sticker",
                        content: a.name || "[表情]",
                        payload: { mediaId: t, name: a.name || "" },
                    },
                ]);
            } catch (t) {
                p(
                    t != null && t.status
                        ? ne(t)
                        : (t == null ? void 0 : t.message) || "表情没发出去",
                );
            }
        },
        Re = async ({ total: a, count: t, mode: l, note: s }) => {
            try {
                await fe([
                    {
                        speaker: "user",
                        kind: "redpacket",
                        content: s,
                        payload: { total: a, count: t, mode: l },
                    },
                ]);
            } catch (o) {
                throw new Error(ne(o));
            }
            x("me", {
                amount: -a,
                note: `群红包（${f.name || "联机"}）`,
                kind: "redpacket",
            });
        },
        Me = async ({ target: a, amount: t, note: l }) => {
            try {
                await fe([
                    {
                        speaker: "user",
                        kind: "transfer",
                        content: l,
                        payload: { amount: t, toUser: a.user, toSide: a.side },
                    },
                ]);
            } catch (s) {
                throw new Error(ne(s));
            }
            x("me", {
                amount: -t,
                note: `转账给 ${a.name}（${f.name || "联机"}）`,
                kind: "transfer",
            });
        },
        Ve = async ({ mode: a, each: t, members: l, note: s }) => {
            try {
                await fe([
                    {
                        speaker: "user",
                        kind: "collect",
                        content: s || "群收款",
                        payload: { mode: a, each: t, members: l },
                    },
                ]);
            } catch (o) {
                throw new Error(ne(o));
            }
        },
        qe = async (a, t) => {
            var o;
            const l = Number((o = a.payload) == null ? void 0 : o.each) || 0;
            let s;
            try {
                s = await wn(n, a.id, t);
            } catch (k) {
                throw new Error(ne(k));
            }
            (s != null && s.message && ue([s.message]),
                x(t === "char" ? c.id : "me", {
                    amount: -l,
                    note: `群收款（${f.name || "联机"}）`,
                    kind: "transfer",
                    ref: `link:${a.id}`,
                }));
        },
        Ke = async (a) => {
            try {
                const t = await En(n, a.id);
                t != null && t.message && ue([t.message]);
            } catch (t) {
                b == null || b(ne(t), "error");
            }
        },
        Na = async (a) => {
            var l;
            let t;
            try {
                t = await Nt(n, a.id, "me");
            } catch (s) {
                throw new Error(ne(s));
            }
            (t.message && ue([t.message]),
                t.already ||
                    x("me", {
                        amount: t.amount,
                        note: `领取 ${ae(a.user_id, (l = a.payload) == null ? void 0 : l.side)} 的红包（${f.name || "联机"}）`,
                        kind: "redpacket",
                        ref: `link:${a.id}`,
                    }));
        },
        Qa = async (a, t) => {
            var l;
            try {
                const s = await wt(n, a.id, t);
                (ue([s.message]),
                    t === "accept" &&
                        x("me", {
                            amount: Number(a.payload.amount) || 0,
                            note: `${ae(a.user_id, (l = a.payload) == null ? void 0 : l.side)} 的转账（${f.name || "联机"}）`,
                            kind: "transfer",
                            ref: `link:${a.id}`,
                        }));
            } catch (s) {
                b == null || b(ne(s), "error");
            }
        },
        Ft = (a) => {
            var l, s;
            const t = A.find((o) => `lk${o.id}` === a.id);
            if (t) {
                if (t.kind === "redpacket") {
                    ca(t);
                    return;
                }
                if (t.kind === "collect") {
                    de(t.id);
                    return;
                }
                if (t.kind === "transfer") {
                    const o = Ct(A, t.id),
                        k =
                            String(
                                (l = t.payload) == null ? void 0 : l.toUser,
                            ) === String(d) &&
                            ((s = t.payload) == null ? void 0 : s.toSide) ===
                                "me";
                    k && o === "pending" && j
                        ? b == null ||
                          b("已经不在这个群里了，收不了这笔转账", "error")
                        : k && o === "pending"
                          ? He(t)
                          : b == null ||
                            b(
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
        Oa = Et(f, U, d),
        qt = U.filter(
            (a) => String(a.user_id) !== String(d) && a.typing && !a.left,
        ),
        Xa = async () =>
            b == null
                ? void 0
                : b(
                      (await Ta(f.code || ""))
                          ? "房间码已复制"
                          : "复制失败，手动记一下",
                      "success",
                  ),
        La = Jn(
            n,
            j
                ? []
                : A.map((a) => {
                      var t;
                      return (t = a.payload) == null ? void 0 : t.mediaId;
                  }).filter(Boolean),
        ),
        Za = `${d}:me`,
        zt = (a) => {
            var C, v, g, B, T;
            const t = A.find((re) => {
                    var Se;
                    return (
                        Number(re.id) ===
                        Number((Se = a.payload) == null ? void 0 : Se.of)
                    );
                }),
                l = String(a.user_id) === String(d),
                s = t && String(t.user_id) === String(d);
            if (!l && !s) return "";
            const o =
                    l && ((C = a.payload) == null ? void 0 : C.side) === "me"
                        ? "你"
                        : ae(
                              a.user_id,
                              (v = a.payload) == null ? void 0 : v.side,
                          ),
                k =
                    s && ((g = t.payload) == null ? void 0 : g.side) === "me"
                        ? "你"
                        : t
                          ? ae(
                                t.user_id,
                                (B = t.payload) == null ? void 0 : B.side,
                            )
                          : "有人";
            return `${o} 领取了${k === "你" ? "你" : ` ${k} `}的红包${(T = a.payload) != null && T.finished ? "，红包已被领完" : ""}`;
        },
        Ut = (a, t) => {
            var o, k;
            const l = U.find((C) => String(C.user_id) === String(a)),
                s =
                    t !== "me"
                        ? "member"
                        : String(f.owner_id) === String(a)
                          ? "owner"
                          : (l == null ? void 0 : l.role) === "admin"
                            ? "admin"
                            : "member";
            return Wn({
                role: s,
                title:
                    ((o = l == null ? void 0 : l.titles) == null
                        ? void 0
                        : o[t]) || "",
                level:
                    ((k = l == null ? void 0 : l.lv) == null ? void 0 : k[t]) ||
                    0,
                showLevel: !!f.show_level,
            });
        },
        Bt = A.map((a) => {
            var g, B, T, re, Se, ye, we;
            const t = new Date(a.created_at).getTime() || 0,
                l = `lk${a.id}`;
            if (a.kind === "claim") {
                const q = zt(a);
                return q
                    ? { id: l, kind: "claim", content: q, createdAt: t }
                    : null;
            }
            if (a.speaker === "system") {
                const q = String(a.content || "").match(
                    /^(.+?) 带着 (.+?) (建了房间|进了房间|离开了房间|被移出了群聊)$/,
                );
                if (q) {
                    const be =
                            U.find(($e) => {
                                var ze, Ue, ha, pa;
                                return (
                                    ((Ue =
                                        (ze = $e.profile) == null
                                            ? void 0
                                            : ze.me) == null
                                        ? void 0
                                        : Ue.name) === q[1] &&
                                    ((pa =
                                        (ha = $e.profile) == null
                                            ? void 0
                                            : ha.char) == null
                                        ? void 0
                                        : pa.name) === q[2]
                                );
                            }) ||
                            U.find(($e) => {
                                var ze, Ue;
                                return (
                                    ((Ue =
                                        (ze = $e.profile) == null
                                            ? void 0
                                            : ze.char) == null
                                        ? void 0
                                        : Ue.name) === q[2]
                                );
                            }),
                        X = q[3] === "离开了房间" || q[3] === "被移出了群聊";
                    return {
                        id: l,
                        kind: "arrival",
                        gone: X,
                        me: {
                            name: q[1],
                            avatar:
                                ((B =
                                    (g = be == null ? void 0 : be.profile) ==
                                    null
                                        ? void 0
                                        : g.me) == null
                                    ? void 0
                                    : B.avatar) || "",
                        },
                        char: {
                            name: q[2],
                            avatar:
                                ((re =
                                    (T = be == null ? void 0 : be.profile) ==
                                    null
                                        ? void 0
                                        : T.char) == null
                                    ? void 0
                                    : re.avatar) || "",
                        },
                        content: X
                            ? `${q[1]} 带着 ${q[2]} ${q[3] === "离开了房间" ? "离开了" : "被移出了群聊"}`
                            : `${q[1]} 带着 ${q[2]} ${q[3] === "建了房间" ? "开好了房间" : "到了"}`,
                        createdAt: t,
                    };
                }
                return {
                    id: l,
                    kind: "system",
                    content: a.content,
                    createdAt: t,
                };
            }
            const s = Nn(a, U, d, { meName: P, myCharName: O }),
                o =
                    ((Se = U.find(
                        (q) => String(q.user_id) === String(a.user_id),
                    )) == null
                        ? void 0
                        : Se.profile) || {},
                k =
                    s.side === "myChar"
                        ? {
                              key: "myChar",
                              name: c ? va(c) : s.name,
                              avatar: c == null ? void 0 : c.avatar,
                          }
                        : s.side === "friendChar"
                          ? {
                                key: `fc:${a.user_id}`,
                                name: s.name,
                                avatar:
                                    (ye = o.char) == null ? void 0 : ye.avatar,
                            }
                          : {
                                key: `f:${a.user_id}`,
                                name: s.name,
                                avatar:
                                    (we = o.me) == null ? void 0 : we.avatar,
                            },
                C = {
                    id: l,
                    out: s.side === "me",
                    content: a.content,
                    createdAt: t,
                    who: k,
                    tags: Ut(a.user_id, a.speaker === "char" ? "char" : "me"),
                },
                v = a.payload || {};
            switch (a.kind) {
                case "voice":
                    return {
                        ...C,
                        kind: "voice",
                        durationMs: v.durationMs,
                        audioUrl: v.mediaId ? La(v.mediaId) : "",
                    };
                case "sticker":
                    return Yn(v.mediaId) || (j && !La(v.mediaId))
                        ? {
                              ...C,
                              kind: "text",
                              content: `[表情${v.name ? `：${v.name}` : ""}${j ? "" : "（已过期）"}]`,
                          }
                        : {
                              ...C,
                              kind: "sticker",
                              src: La(v.mediaId),
                              name: v.name,
                          };
                case "redpacket": {
                    const q = Ga(A, a.id);
                    return {
                        ...C,
                        kind: "redpacket",
                        mode: v.mode,
                        packetStatus: $t({
                            count: v.count,
                            createdAt: t,
                            grabs: q,
                            me: Za,
                        }).status,
                    };
                }
                case "transfer": {
                    const be =
                        String(v.toUser) === String(d) && v.toSide === "me"
                            ? "你"
                            : ae(v.toUser, v.toSide);
                    return {
                        ...C,
                        kind: "transfer",
                        amount: v.amount,
                        note: `转给${be}${a.content ? ` · ${a.content}` : ""}`,
                        status: Ct(A, a.id),
                    };
                }
                case "transfer_response":
                    return {
                        ...C,
                        kind: "transfer_response",
                        action: v.action,
                        amount: v.amount,
                    };
                case "collect": {
                    const q = Ba(A, a.id);
                    return {
                        ...C,
                        kind: "collect",
                        each: v.each,
                        note: a.content === "群收款" ? "" : a.content,
                        members: v.members || [],
                        paid: q.paid,
                        closed: q.closed,
                    };
                }
                default:
                    return {
                        ...C,
                        kind: "text",
                        ...(v.quote
                            ? {
                                  quote: {
                                      name: v.quote.name,
                                      text: v.quote.text,
                                  },
                              }
                            : {}),
                        ...(J[a.id] ? { tr: J[a.id] } : {}),
                    };
            }
        }).filter(Boolean),
        Gt = [
            ...(Ce && c
                ? [{ key: "myChar", name: va(c), avatar: c.avatar }]
                : []),
            ...qt.map((a) => {
                var t, l, s, o;
                return {
                    key: `fc:${a.user_id}`,
                    name:
                        ((l = (t = a.profile) == null ? void 0 : t.char) == null
                            ? void 0
                            : l.name) || "TA",
                    avatar:
                        (o = (s = a.profile) == null ? void 0 : s.char) == null
                            ? void 0
                            : o.avatar,
                };
            }),
        ],
        Ea = Cn(U);
    if (oe)
        return e.jsx(rs, {
            roomId: n,
            room: f,
            myUserId: d,
            char: c,
            mine: D,
            others: aa,
            onClose: () => De(!1),
            onRenamed: (a) => {
                (le((t) => ({
                    ...a.room,
                    avatar: "avatar" in a.room ? a.room.avatar : t.avatar,
                })),
                    he(a.members || []),
                    Le());
            },
            members: U,
            onLeft: r,
        });
    const Ht = (a) =>
            String(a.user) === String(d)
                ? "myChar"
                : `${a.side === "char" ? "fc" : "f"}:${a.user}`,
        Pa = [
            ...(c
                ? [
                      {
                          key: `${d}:char`,
                          user: d,
                          side: "char",
                          name: O,
                          avatar: c.avatar,
                          local: !0,
                      },
                  ]
                : []),
            ...aa.flatMap((a) => {
                var t, l, s, o, k, C, v, g;
                return [
                    {
                        key: `${a.user_id}:me`,
                        user: a.user_id,
                        side: "me",
                        name:
                            ((l = (t = a.profile) == null ? void 0 : t.me) ==
                            null
                                ? void 0
                                : l.name) || "朋友",
                        avatar:
                            (o = (s = a.profile) == null ? void 0 : s.me) ==
                            null
                                ? void 0
                                : o.avatar,
                    },
                    {
                        key: `${a.user_id}:char`,
                        user: a.user_id,
                        side: "char",
                        name:
                            ((C = (k = a.profile) == null ? void 0 : k.char) ==
                            null
                                ? void 0
                                : C.name) || "TA",
                        avatar:
                            (g = (v = a.profile) == null ? void 0 : v.char) ==
                            null
                                ? void 0
                                : g.avatar,
                    },
                ];
            }),
        ],
        Da = (a, t) => {
            var s, o, k, C, v, g, B, T;
            if (String(a) === String(d))
                return t === "char"
                    ? {
                          name: O,
                          avatar: c == null ? void 0 : c.avatar,
                          local: !0,
                      }
                    : {
                          name:
                              ((o =
                                  (s = D == null ? void 0 : D.profile) == null
                                      ? void 0
                                      : s.me) == null
                                  ? void 0
                                  : o.name) || P,
                          avatar: (k = N.me) == null ? void 0 : k.avatar,
                          local: !0,
                      };
            const l =
                ((C = U.find((re) => String(re.user_id) === String(a))) == null
                    ? void 0
                    : C.profile) || {};
            return t === "char"
                ? {
                      name: ((v = l.char) == null ? void 0 : v.name) || "TA",
                      avatar: (g = l.char) == null ? void 0 : g.avatar,
                  }
                : {
                      name: ((B = l.me) == null ? void 0 : B.name) || "朋友",
                      avatar: (T = l.me) == null ? void 0 : T.avatar,
                  };
        },
        H = Ma,
        Ia = H
            ? Ga(A, H.id).map((a) => ({ ...a, ...Da(a.user_id, a.side) }))
            : [];
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(Fn, {
                skinChar: c,
                title: j ? Oa : `${Oa}${Ea ? `(${Ea})` : ""}`,
                subtitle: j || ta ? "" : "等朋友进来",
                faces: [
                    {
                        name: O,
                        avatar: c == null ? void 0 : c.avatar,
                        local: !0,
                    },
                    {
                        name: P,
                        avatar: (nt = N.me) == null ? void 0 : nt.avatar,
                        local: !0,
                    },
                    ...aa.flatMap((a) => {
                        var t, l, s, o, k, C, v, g;
                        return [
                            {
                                name:
                                    ((l =
                                        (t = a.profile) == null
                                            ? void 0
                                            : t.char) == null
                                        ? void 0
                                        : l.name) || "",
                                avatar:
                                    (o =
                                        (s = a.profile) == null
                                            ? void 0
                                            : s.char) == null
                                        ? void 0
                                        : o.avatar,
                            },
                            {
                                name:
                                    ((C =
                                        (k = a.profile) == null
                                            ? void 0
                                            : k.me) == null
                                        ? void 0
                                        : C.name) || "",
                                avatar:
                                    (g =
                                        (v = a.profile) == null
                                            ? void 0
                                            : v.me) == null
                                        ? void 0
                                        : g.avatar,
                            },
                        ];
                    }),
                ],
                onBack: r,
                onMore: () => (j ? ee(!0) : De(!0)),
                onVoice: j ? void 0 : se,
                onSticker: j ? void 0 : xe,
                onCardTap: Ft,
                members: Pa.map((a) => ({
                    key: Ht(a),
                    name: a.name,
                    avatar: a.avatar,
                    local: a.local,
                    ref: { user: a.user, side: a.side, name: a.name },
                    tag:
                        a.side === "char"
                            ? String(a.user) === String(d)
                                ? "我的 TA"
                                : `${ae(a.user, "me")}的 TA`
                            : "朋友",
                })),
                canAtAll:
                    !j &&
                    (String(f.owner_id || "") === String(d) ||
                        (D == null ? void 0 : D.role) === "admin"),
                groupAvatar: f.avatar || "",
                items: Bt,
                typing: Gt,
                note: j ? "" : Te,
                readOnly: j
                    ? E.leftReason === "gone"
                        ? "这个群聊已经不在了，无法发送消息"
                        : "你已退出该群聊，无法发送消息"
                    : ((D == null ? void 0 : D.muted) || []).includes("me")
                      ? "你已被禁言"
                      : f.all_muted && !ua
                        ? "全员禁言中，只有群主和管理员可以发言"
                        : null,
                placeholder: ta ? "" : "等朋友进来的时候也可以先说",
                notice: j ? "" : f.notice || "",
                top: e.jsxs(e.Fragment, {
                    children: [
                        !c &&
                            !j &&
                            e.jsxs("div", {
                                className: "lk-wait",
                                children: [
                                    e.jsx("b", {
                                        children:
                                            "带进这个房间的人已经不在通讯录里了",
                                    }),
                                    e.jsx("small", {
                                        children:
                                            "在房间设置里退出，重新带一个人进来。",
                                    }),
                                ],
                            }),
                        !ta &&
                            !j &&
                            f.code &&
                            e.jsxs("div", {
                                className: "lk-wait",
                                children: [
                                    e.jsx("b", {
                                        children:
                                            "等朋友进来 · 把房间码发给朋友们",
                                    }),
                                    e.jsx("div", {
                                        className: "lk-code",
                                        children: f.code
                                            .split("")
                                            .map((a, t) =>
                                                e.jsx(
                                                    "span",
                                                    { children: a },
                                                    t,
                                                ),
                                            ),
                                    }),
                                    e.jsxs("button", {
                                        onClick: Xa,
                                        children: [
                                            e.jsx(Ot, { size: 15 }),
                                            " 复制房间码",
                                        ],
                                    }),
                                ],
                            }),
                    ],
                }),
                plusItems: j
                    ? []
                    : [
                          {
                              label: "红包转账",
                              icon: e.jsx(Zt, { size: 26, weight: "regular" }),
                              onClick: () => Ae("money"),
                          },
                          {
                              label: `戳一下${O}`,
                              icon: e.jsx(It, { size: 26, weight: "regular" }),
                              onClick: () => i(!0, null, { extend: !0 }),
                          },
                          {
                              label: "房间码",
                              icon: e.jsx(Mt, { size: 26, weight: "regular" }),
                              onClick: Xa,
                          },
                          {
                              label: "房间设置",
                              icon: e.jsx(en, { size: 26, weight: "regular" }),
                              onClick: () => De(!0),
                          },
                      ],
                onSend: W,
            }),
            e.jsx($n, {
                open: Ze === "money",
                group: !0,
                onClose: () => Ae((a) => (a === "money" ? null : a)),
                onPick: (a) => Ae(a),
            }),
            e.jsx(qn, {
                open: Ze === "packet",
                onClose: () => Ae(null),
                onSend: Re,
                people: Ea,
                balance: Qe(N, "me"),
            }),
            Ze === "collect" &&
                e.jsx(_n, {
                    group: { targets: Pa },
                    onClose: () => Ae(null),
                    onSend: Ve,
                }),
            (() => {
                var k, C, v;
                const a = oa ? A.find((g) => g.id === oa) : null;
                if (!a) return null;
                const t = Ba(A, a.id),
                    l = String(a.user_id) === String(d),
                    s =
                        (
                            ((k = a.payload) == null ? void 0 : k.members) || []
                        ).includes(`${d}:me`) &&
                        !t.paid[`${d}:me`] &&
                        !t.closed &&
                        !j,
                    o = (g) => {
                        const [B, T] = [
                            String(g).slice(0, 36),
                            String(g).slice(37),
                        ];
                        return Da(B, T);
                    };
                return e.jsx(Tn, {
                    m: {
                        each: (C = a.payload) == null ? void 0 : C.each,
                        note: a.content === "群收款" ? "" : a.content,
                        members:
                            ((v = a.payload) == null ? void 0 : v.members) ||
                            [],
                        paid: t.paid,
                        closed: t.closed,
                    },
                    faceOf: o,
                    onEnd: l ? () => Ke(a) : null,
                    onClose: () => de(null),
                    onPay: s ? () => qe(a, "me") : null,
                    balance: Qe(N, "me"),
                });
            })(),
            e.jsx(zn, {
                open: Ze === "transfer",
                onClose: () => Ae(null),
                onSend: Me,
                targets: Pa,
                balance: Qe(N, "me"),
            }),
            e.jsx(Un, {
                open: !!H,
                onClose: () => ca(null),
                sender: H
                    ? Da(H.user_id, (st = H.payload) == null ? void 0 : st.side)
                    : null,
                note: H == null ? void 0 : H.content,
                total:
                    (rt = H == null ? void 0 : H.payload) == null
                        ? void 0
                        : rt.total,
                count:
                    (it = H == null ? void 0 : H.payload) == null
                        ? void 0
                        : it.count,
                mode:
                    (lt = H == null ? void 0 : H.payload) == null
                        ? void 0
                        : lt.mode,
                state: H
                    ? $t({
                          count: (ct = H.payload) == null ? void 0 : ct.count,
                          createdAt: new Date(H.created_at).getTime(),
                          grabs: Ia,
                          me: Za,
                      })
                    : null,
                grabs: Ia,
                mineIsSender: H ? String(H.user_id) === String(d) : !1,
                onGrab: () =>
                    j ? Promise.reject(new Error("已经不在这个群里了")) : Na(H),
            }),
            e.jsx(ja, {
                open: !!Q,
                onClose: () => He(null),
                title: Q
                    ? `${ae(Q.user_id, (ot = Q.payload) == null ? void 0 : ot.side)} 转给你 ¥${An((dt = Q.payload) == null ? void 0 : dt.amount)}`
                    : "",
                message: (Q == null ? void 0 : Q.content) || "",
                actions: Q
                    ? [
                          {
                              label: "收款",
                              onClick: () => {
                                  const a = Q;
                                  (He(null), Qa(a, "accept"));
                              },
                          },
                          {
                              label: "退还",
                              destructive: !0,
                              onClick: () => {
                                  const a = Q;
                                  (He(null), Qa(a, "reject"));
                              },
                          },
                      ]
                    : [],
            }),
            e.jsx(ja, {
                open: y,
                onClose: () => F(!1),
                title: "这个群聊已经不在了",
                message: `聊天记录还留在你手机上。这次房间里的聊天，要记进${O}的记忆吗？`,
                actions: [
                    {
                        label: `记进${O}的记忆`,
                        onClick: () => {
                            (F(!1), K({ memoryOut: !0 }));
                        },
                    },
                    {
                        label: "不记",
                        onClick: () => {
                            (F(!1), K({ memoryOut: !1 }));
                        },
                    },
                ],
            }),
            e.jsx(ja, {
                open: I,
                onClose: () => ee(!1),
                title: Oa,
                message: E.memoryOut
                    ? `这次的聊天在${O}的记忆里。`
                    : `这次的聊天没有记进${O}的记忆。`,
                actions: [
                    E.memoryOut
                        ? {
                              label: `从${O}的记忆里拿掉`,
                              onClick: () => {
                                  (ee(!1), K({ memoryOut: !1 }));
                              },
                          }
                        : {
                              label: `记进${O}的记忆`,
                              onClick: () => {
                                  (ee(!1), K({ memoryOut: !0 }));
                              },
                          },
                    {
                        label: "删除聊天记录",
                        destructive: !0,
                        onClick: () => {
                            (ee(!1), ce(!0));
                        },
                    },
                ],
            }),
            e.jsx(Pt, {
                open: ke,
                onClose: () => ce(!1),
                title: "删除这个群的聊天记录？",
                message: `会从你手机上删掉，列表里也不再出现。${E.memoryOut ? `已经总结进${O}记忆里的那部分不受影响。` : ""}这一步撤不回来。`,
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (L((a) => {
                            const t = { ...(a.linkRooms || {}) };
                            return (delete t[n], { linkRooms: t });
                        }),
                            r());
                    },
                },
            }),
        ],
    });
}
function rs({
    roomId: n,
    room: r,
    myUserId: N,
    char: L,
    mine: R,
    others: x,
    members: b = [],
    onClose: d,
    onRenamed: E,
    onLeft: c,
}) {
    var D, aa, ta, ua, fa, na, ae, fe, sa, We;
    const { state: P, patch: O } = Ra(),
        f = Ka(),
        le = Ne((D = P.linkRooms) == null ? void 0 : D[n]),
        [U, he] = u.useState(r.name || ""),
        [A, pe] = u.useState(!1),
        J = L ? Ja(L) : "TA",
        _e = la(P.me),
        Z = (i) =>
            O((S) => {
                var $;
                return {
                    linkRooms: {
                        ...(S.linkRooms || {}),
                        [n]: {
                            ...Ne(($ = S.linkRooms) == null ? void 0 : $[n]),
                            ...i,
                        },
                    },
                };
            }),
        ge = async () => {
            if ((U || "").trim() !== (r.name || ""))
                try {
                    E(await Xe(n, { name: U.trim() }));
                } catch (i) {
                    f == null || f(ne(i), "error");
                }
        },
        Ce = async (i) => {
            try {
                await Pn(n);
            } catch (S) {
                if ((S == null ? void 0 : S.message) !== "room_not_found") {
                    f == null || f(ne(S), "error");
                    return;
                }
            }
            (Z({
                left: !0,
                leftAt: Date.now(),
                leftReason: "self",
                memoryOut: !!i,
            }),
                c == null || c());
        },
        je = (i) => {
            var S;
            return String(r.owner_id || "") === String(i)
                ? "owner"
                : ((S = b.find(($) => String($.user_id) === String(i))) == null
                        ? void 0
                        : S.role) === "admin"
                  ? "admin"
                  : "member";
        },
        Te = je(N),
        p = Te === "owner",
        j = Te !== "member",
        m = { owner: "群主", admin: "管理员" },
        [y, F] = u.useState(null),
        [I, ee] = u.useState(null),
        [ke, ce] = u.useState(null),
        [oe, De] = u.useState(null),
        [Ze, Ae] = u.useState(!1),
        [Ma, ca] = u.useState(!1),
        oa = u.useRef(null),
        de = async (i, S) => {
            try {
                (E(await i()), S && (f == null || f(S, "success")));
            } catch ($) {
                f == null || f(ne($), "error");
            }
        },
        Q = (i) => b.find((S) => String(S.user_id) === String(i)),
        He = (i, S) => {
            var W, se, xe;
            const $ = ((W = Q(i)) == null ? void 0 : W.titles) || {};
            ee({
                uid: i,
                meName:
                    ((se = S == null ? void 0 : S.me) == null
                        ? void 0
                        : se.name) || "朋友",
                charName:
                    ((xe = S == null ? void 0 : S.char) == null
                        ? void 0
                        : xe.name) || "TA",
                me: $.me || "",
                char: $.char || "",
            });
        },
        Ie = async (i) => {
            var $;
            const S = ($ = i.target.files) == null ? void 0 : $[0];
            if (((i.target.value = ""), !!S))
                try {
                    const W = await Dn(
                        S,
                        { aspect: 1, shape: "rounded", title: "头像" },
                        { note: "群头像" },
                    );
                    if (!W) return;
                    const se = await Ya(W, { maxPx: 200, quality: 0.85 });
                    await de(() => Xe(n, { avatar: se }), "群头像已更新");
                } catch {
                    f == null || f("这张图读不出来", "error");
                }
        },
        da = (i) => {
            (i || "").trim() !== (r.notice || "") &&
                de(
                    () => Xe(n, { notice: i.trim() }),
                    i.trim() ? "群公告已发布" : "群公告已清除",
                );
        },
        ea = [
            {
                key: "me",
                uid: N,
                name:
                    ((ta =
                        (aa = R == null ? void 0 : R.profile) == null
                            ? void 0
                            : aa.me) == null
                        ? void 0
                        : ta.name) || _e,
                src: (ua = P.me) == null ? void 0 : ua.avatar,
                local: !0,
                tag: m[Te] || "我",
            },
            {
                key: "myChar",
                uid: N,
                name: J,
                src: L == null ? void 0 : L.avatar,
                local: !0,
                tag: "我的 TA",
            },
            ...x.flatMap((i) => {
                var S, $, W, se, xe, Re, Me, Ve, qe, Ke;
                return [
                    {
                        key: `f:${i.user_id}`,
                        uid: i.user_id,
                        friend: i,
                        name:
                            (($ = (S = i.profile) == null ? void 0 : S.me) ==
                            null
                                ? void 0
                                : $.name) || "朋友",
                        src:
                            (se = (W = i.profile) == null ? void 0 : W.me) ==
                            null
                                ? void 0
                                : se.avatar,
                        tag: m[je(i.user_id)] || "朋友",
                    },
                    {
                        key: `fc:${i.user_id}`,
                        uid: i.user_id,
                        friend: i,
                        name:
                            ((Re =
                                (xe = i.profile) == null ? void 0 : xe.char) ==
                            null
                                ? void 0
                                : Re.name) || "TA",
                        src:
                            (Ve =
                                (Me = i.profile) == null ? void 0 : Me.char) ==
                            null
                                ? void 0
                                : Ve.avatar,
                        tag: `${((Ke = (qe = i.profile) == null ? void 0 : qe.me) == null ? void 0 : Ke.name) || "朋友"}的 TA`,
                    },
                ];
            }),
        ],
        wa = (i) => {
            var S, $;
            if (i.friend) {
                j && F(i.friend);
                return;
            }
            p &&
                He(N, {
                    me: {
                        name:
                            (($ =
                                (S = R == null ? void 0 : R.profile) == null
                                    ? void 0
                                    : S.me) == null
                                ? void 0
                                : $.name) || _e,
                    },
                    char: { name: J },
                });
        },
        Oe =
            ((na =
                (fa = y == null ? void 0 : y.profile) == null
                    ? void 0
                    : fa.me) == null
                ? void 0
                : na.name) || "朋友",
        Fe = y ? je(y.user_id) : "member",
        ma = (i) => {
            var S;
            return ((S = Q(i)) == null ? void 0 : S.muted) || [];
        },
        me = (i, S) => {
            var se, xe, Re, Me, Ve, qe, Ke, Na;
            const $ = Q(i),
                W = ($ == null ? void 0 : $.aliases) || {};
            ce({
                uid: i,
                self: S,
                meName:
                    ((xe =
                        (se = $ == null ? void 0 : $.profile) == null
                            ? void 0
                            : se.me) == null
                        ? void 0
                        : xe.card) ||
                    ((Me =
                        (Re = $ == null ? void 0 : $.profile) == null
                            ? void 0
                            : Re.me) == null
                        ? void 0
                        : Me.name) ||
                    "朋友",
                charName:
                    ((qe =
                        (Ve = $ == null ? void 0 : $.profile) == null
                            ? void 0
                            : Ve.char) == null
                        ? void 0
                        : qe.card) ||
                    ((Na =
                        (Ke = $ == null ? void 0 : $.profile) == null
                            ? void 0
                            : Ke.char) == null
                        ? void 0
                        : Na.name) ||
                    "TA",
                me: W.me || "",
                char: W.char || "",
            });
        },
        K = (i) =>
            ["me", "char"].map((S) => {
                var se, xe, Re, Me;
                const $ = ma(i.user_id).includes(S),
                    W =
                        S === "me"
                            ? ((xe =
                                  (se = i.profile) == null ? void 0 : se.me) ==
                              null
                                  ? void 0
                                  : xe.name) || "朋友"
                            : ((Me =
                                  (Re = i.profile) == null
                                      ? void 0
                                      : Re.char) == null
                                  ? void 0
                                  : Me.name) || "TA";
                return {
                    label: $ ? `解除 ${W} 的禁言` : `禁言 ${W}`,
                    onClick: () =>
                        de(
                            () =>
                                Be(n, i.user_id, { mute: { side: S, on: !$ } }),
                            $ ? "已解除禁言" : "已禁言",
                        ),
                };
            }),
        ue = y
            ? [
                  ...(p
                      ? [
                            {
                                label: "修改群昵称",
                                sub: `给 ${Oe} 和 TA 带来的那位改群里的名字`,
                                onClick: () => me(y.user_id, !1),
                            },
                        ]
                      : []),
                  ...(p || (j && Fe === "member") ? K(y) : []),
                  ...(p
                      ? [
                            Fe === "admin"
                                ? {
                                      label: "取消管理员",
                                      onClick: () =>
                                          de(() =>
                                              Be(n, y.user_id, {
                                                  role: "member",
                                              }),
                                          ),
                                  }
                                : {
                                      label: "设为管理员",
                                      onClick: () =>
                                          de(() =>
                                              Be(n, y.user_id, {
                                                  role: "admin",
                                              }),
                                          ),
                                  },
                            {
                                label: "设置群头衔",
                                sub: `给 ${Oe} 和 TA 带来的那位各起一个`,
                                onClick: () => He(y.user_id, y.profile),
                            },
                            {
                                label: "转让群主",
                                onClick: () =>
                                    De({
                                        title: `把群主转让给 ${Oe}？`,
                                        message:
                                            "转让之后你就是普通成员了，设管理员、头衔、活跃等级这些都由新群主来管。",
                                        label: "转让",
                                        run: () =>
                                            de(
                                                () =>
                                                    Be(n, y.user_id, {
                                                        owner: !0,
                                                    }),
                                                "群主已转让",
                                            ),
                                    }),
                            },
                        ]
                      : []),
                  ...(p || (j && Fe === "member")
                      ? [
                            {
                                label: "移出群聊",
                                destructive: !0,
                                onClick: () => {
                                    var i, S;
                                    return De({
                                        title: `把 ${Oe} 移出群聊？`,
                                        message: `${Oe} 带来的 ${((S = (i = y.profile) == null ? void 0 : i.char) == null ? void 0 : S.name) || "TA"} 也会一起离开。TA 手机上的聊天记录还在，只是不能再说话。`,
                                        label: "移出",
                                        run: () =>
                                            de(
                                                () =>
                                                    Be(n, y.user_id, {
                                                        remove: !0,
                                                    }),
                                                "已移出",
                                            ),
                                    });
                                },
                            },
                        ]
                      : []),
              ]
            : [],
        Le = async () =>
            f == null
                ? void 0
                : f(
                      (await Ta(r.code || ""))
                          ? "房间码已复制，发给朋友就能进来"
                          : "复制失败",
                      "success",
                  );
    return e.jsxs(Rn, {
        title: "聊天信息",
        onClose: d,
        children: [
            e.jsx(Pe, {
                children: e.jsxs("div", {
                    className: "lk-members",
                    children: [
                        ea.map((i) =>
                            e.jsxs(
                                "button",
                                {
                                    className: "lk-member",
                                    onClick: () => wa(i),
                                    children: [
                                        e.jsx(as, {
                                            src: i.src,
                                            name: i.name,
                                            local: i.local,
                                            className: "lg",
                                        }),
                                        e.jsx("span", { children: i.name }),
                                        e.jsx("em", { children: i.tag }),
                                    ],
                                },
                                i.key,
                            ),
                        ),
                        e.jsxs("button", {
                            className: "lk-invite",
                            onClick: Le,
                            children: [
                                e.jsx("div", {
                                    className: "gc-ava lg dashed",
                                    children: e.jsx(Rt, { size: 20 }),
                                }),
                                e.jsx("span", { children: "邀请朋友" }),
                            ],
                        }),
                    ],
                }),
            }),
            e.jsxs(Pe, {
                children: [
                    e.jsx(xa, {
                        label: "群聊名称",
                        children: e.jsx(ya, {
                            value: U,
                            placeholder: "房间里的人都看得到",
                            onChange: (i) => he(i.slice(0, 30)),
                            onBlur: ge,
                        }),
                    }),
                    e.jsx(Ye, {
                        title: "房间码",
                        value: r.code,
                        onClick: async () =>
                            f == null
                                ? void 0
                                : f(
                                      (await Ta(r.code || ""))
                                          ? "房间码已复制"
                                          : "复制失败",
                                      "success",
                                  ),
                        chevron: !1,
                    }),
                    e.jsx(Ye, {
                        title: "群头像",
                        value: r.avatar
                            ? e.jsx("img", {
                                  className: "lk-group-ava",
                                  src: r.avatar,
                                  alt: "",
                              })
                            : j
                              ? "未设置"
                              : "",
                        onClick: j
                            ? () => {
                                  var i;
                                  return (i = oa.current) == null
                                      ? void 0
                                      : i.click();
                              }
                            : void 0,
                    }),
                    e.jsx("input", {
                        ref: oa,
                        type: "file",
                        accept: "image/*",
                        hidden: !0,
                        onChange: Ie,
                    }),
                    e.jsx(Ye, {
                        title: "群公告",
                        value: r.notice ? (j ? "编辑" : "") : "未设置",
                        onClick: j ? () => Ae(!0) : void 0,
                        chevron: j,
                    }),
                    r.notice
                        ? e.jsx(Bn, {
                              text: r.notice,
                              onClick: () => (j ? Ae(!0) : ca(!0)),
                          })
                        : null,
                ],
            }),
            e.jsx(Pe, {
                footer: `群昵称只在这个群里用。${J} 自己也可以改（「自主权限 → 在群里」开着的话），改了群里会有一行提示。`,
                children: e.jsx(Ye, {
                    title: "我和 TA 的群昵称",
                    value:
                        [
                            (fe = (ae = Q(N)) == null ? void 0 : ae.aliases) ==
                            null
                                ? void 0
                                : fe.me,
                            (We = (sa = Q(N)) == null ? void 0 : sa.aliases) ==
                            null
                                ? void 0
                                : We.char,
                        ]
                            .filter(Boolean)
                            .join(" · ") || "没设",
                    onClick: () => me(N, !0),
                }),
            }),
            e.jsx(Pe, {
                footer: r.all_muted
                    ? "全员禁言中：只有群主和管理员（以及他们带来的 TA）能说话。"
                    : j
                      ? "开启后只有群主和管理员（以及他们带来的 TA）能说话。"
                      : "",
                children: j
                    ? e.jsx(ba, {
                          title: "全员禁言",
                          on: !!r.all_muted,
                          onChange: (i) => de(() => Xe(n, { all_muted: i })),
                      })
                    : e.jsx(Ye, {
                          title: "全员禁言",
                          value: r.all_muted ? "已开启" : "未开启",
                          chevron: !1,
                      }),
            }),
            e.jsx(Pe, {
                footer: p
                    ? "开着的话，每个人名字前面挂「LV3 吐槽」这样的等级，按在这个群里说过多少话算，TA 们也一样。只有群主能开关。"
                    : `活跃等级由群主决定开不开，现在是${r.show_level ? "开着" : "关着"}的。${j ? "" : "群主给你起了头衔的话，会挂在你的名字前面。"}`,
                children: p
                    ? e.jsx(ba, {
                          title: "群活跃等级",
                          on: !!r.show_level,
                          onChange: (i) => de(() => Xe(n, { show_level: i })),
                      })
                    : e.jsx(Ye, {
                          title: "群活跃等级",
                          value: r.show_level ? "已开启" : "未开启",
                          chevron: !1,
                      }),
            }),
            e.jsx(Pe, {
                header: `${J} 在这个房间里`,
                footer: `有人说话后，${J} 用你的 API 决定接不接、说什么，每轮最多开口一次。关掉之后只在你点「回复」或加号里的「戳一下」时说话。`,
                children: e.jsx(ba, {
                    title: "自动接话",
                    sub: "开启后，你发送消息时 TA 会接着回应；关闭时点按「回复」才回应。其他人的消息 TA 偶尔会接一句，被 @ 时会回应。",
                    on: le.autoReply,
                    onChange: (i) => Z({ autoReply: i }),
                }),
            }),
            e.jsx(Pe, {
                footer: `${J} 说话时知道你们之间的默契、最近的事和私聊里最近几句。这些是你们俩私下的事，当着朋友说不说由 TA 自己把握。`,
                children: e.jsx(ba, {
                    title: "带着我们俩的记忆",
                    on: le.memoryIn,
                    onChange: (i) => Z({ memoryIn: i }),
                }),
            }),
            e.jsx(Pe, {
                footer: "开着的话，这次见面会进你们俩的记忆时间线，单聊时 TA 记得房间里发生过什么。关着的话，房间里的事不会带回你们俩的单聊。这三项只在你手机上，朋友看不到。",
                children: e.jsx(ba, {
                    title: `房间里的事记进${J}的记忆`,
                    on: le.memoryOut,
                    onChange: (i) => Z({ memoryOut: i }),
                }),
            }),
            e.jsx(Pe, {
                footer:
                    p && x.length
                        ? "你是群主。退出之后，群主会交给管理员里最早进来的那位；没有管理员就交给最早进来的人。"
                        : "",
                children: e.jsx(Ye, {
                    title: "退出群聊",
                    danger: !0,
                    chevron: !1,
                    onClick: () => pe(!0),
                }),
            }),
            e.jsx(ja, {
                open: !!y,
                onClose: () => F(null),
                title: Oe,
                message: m[Fe] ? `${m[Fe]}` : "",
                actions: ue,
            }),
            e.jsx(Pt, {
                open: !!oe,
                onClose: () => De(null),
                title: oe == null ? void 0 : oe.title,
                message: oe == null ? void 0 : oe.message,
                confirm: oe
                    ? {
                          label: oe.label,
                          destructive: !0,
                          onClick: () => {
                              const i = oe;
                              (De(null), i.run());
                          },
                      }
                    : void 0,
            }),
            e.jsx(_t, {
                open: !!I,
                onClose: () => ee(null),
                title: "群头衔",
                maxWidth: 340,
                children:
                    I &&
                    e.jsxs("div", {
                        className: "lk-title-form",
                        children: [
                            e.jsxs("p", {
                                className: "lk-hint",
                                children: [
                                    "头衔挂在名字前面，群里所有人都看得到。最多 ",
                                    Ha,
                                    " 个字，留空则不显示。",
                                ],
                            }),
                            e.jsx(xa, {
                                label: I.meName,
                                children: e.jsx(ya, {
                                    value: I.me,
                                    placeholder: "未设置",
                                    onChange: (i) =>
                                        ee((S) => ({
                                            ...S,
                                            me: i.slice(0, Ha),
                                        })),
                                }),
                            }),
                            e.jsx(xa, {
                                label: I.charName,
                                children: e.jsx(ya, {
                                    value: I.char,
                                    placeholder: "未设置",
                                    onChange: (i) =>
                                        ee((S) => ({
                                            ...S,
                                            char: i.slice(0, Ha),
                                        })),
                                }),
                            }),
                            e.jsx("button", {
                                className: "lk-submit",
                                onClick: () => {
                                    const i = I;
                                    (ee(null),
                                        de(
                                            () =>
                                                Be(n, i.uid, {
                                                    titles: {
                                                        me: i.me,
                                                        char: i.char,
                                                    },
                                                }),
                                            "头衔已更新",
                                        ));
                                },
                                children: "保存",
                            }),
                        ],
                    }),
            }),
            e.jsx(_t, {
                open: !!ke,
                onClose: () => ce(null),
                title: "群昵称",
                maxWidth: 340,
                children:
                    ke &&
                    e.jsxs("div", {
                        className: "lk-title-form",
                        children: [
                            e.jsx("p", {
                                className: "lk-hint",
                                children:
                                    "群昵称仅在本群生效，群内所有成员均可见。留空时显示名片上的名字。",
                            }),
                            e.jsx(xa, {
                                label: ke.meName,
                                children: e.jsx(ya, {
                                    value: ke.me,
                                    placeholder: ke.meName,
                                    onChange: (i) =>
                                        ce((S) => ({
                                            ...S,
                                            me: i.slice(0, 16),
                                        })),
                                }),
                            }),
                            e.jsx(xa, {
                                label: ke.charName,
                                children: e.jsx(ya, {
                                    value: ke.char,
                                    placeholder: ke.charName,
                                    onChange: (i) =>
                                        ce((S) => ({
                                            ...S,
                                            char: i.slice(0, 16),
                                        })),
                                }),
                            }),
                            e.jsx("button", {
                                className: "lk-submit",
                                onClick: async () => {
                                    var $;
                                    const i = ke;
                                    ce(null);
                                    const S =
                                        (($ = Q(i.uid)) == null
                                            ? void 0
                                            : $.aliases) || {};
                                    for (const W of ["me", "char"])
                                        (S[W] || "") !== i[W].trim() &&
                                            (await de(() =>
                                                Be(n, i.uid, {
                                                    alias: {
                                                        side: W,
                                                        name: i[W].trim(),
                                                    },
                                                }),
                                            ));
                                },
                                children: "保存",
                            }),
                        ],
                    }),
            }),
            e.jsx(ja, {
                open: A,
                onClose: () => pe(!1),
                title: "退出群聊",
                message: `退出后聊天记录还留在你手机上，但不能再在这个群里说话。这次房间里的聊天，要记进${J}的记忆吗？`,
                actions: [
                    {
                        label: `记进${J}的记忆，退出`,
                        onClick: () => {
                            (pe(!1), Ce(!0));
                        },
                    },
                    {
                        label: "不记，退出",
                        destructive: !0,
                        onClick: () => {
                            (pe(!1), Ce(!1));
                        },
                    },
                ],
            }),
            e.jsx(Gn, {
                open: Ze,
                onClose: () => Ae(!1),
                value: r.notice || "",
                onSave: da,
            }),
            e.jsx(Hn, {
                open: Ma,
                onClose: () => ca(!1),
                text: r.notice || "",
                group: r.name || "",
            }),
            e.jsx("div", { style: { height: 40 } }),
        ],
    });
}
export { fs as default };
