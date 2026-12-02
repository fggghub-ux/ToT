var mr =
    typeof globalThis < "u"
        ? globalThis
        : typeof window < "u"
          ? window
          : typeof global < "u"
            ? global
            : typeof self < "u"
              ? self
              : {};
function co(n) {
    return n &&
        n.__esModule &&
        Object.prototype.hasOwnProperty.call(n, "default")
        ? n.default
        : n;
}
const yr = "modulepreload",
    pr = function (n) {
        return "/ToT/" + n;
    },
    Xt = {},
    br = function (t, r, o) {
        if (!r || r.length === 0) return t();
        const s = document.getElementsByTagName("link");
        return Promise.all(
            r.map((l) => {
                if (((l = pr(l)), l in Xt)) return;
                Xt[l] = !0;
                const u = l.endsWith(".css"),
                    i = u ? '[rel="stylesheet"]' : "";
                if (!!o)
                    for (let y = s.length - 1; y >= 0; y--) {
                        const f = s[y];
                        if (f.href === l && (!u || f.rel === "stylesheet"))
                            return;
                    }
                else if (document.querySelector(`link[href="${l}"]${i}`))
                    return;
                const x = document.createElement("link");
                if (
                    ((x.rel = u ? "stylesheet" : yr),
                    u || ((x.as = "script"), (x.crossOrigin = "")),
                    (x.href = l),
                    document.head.appendChild(x),
                    u)
                )
                    return new Promise((y, f) => {
                        (x.addEventListener("load", y),
                            x.addEventListener("error", () =>
                                f(new Error(`Unable to preload CSS for ${l}`)),
                            ));
                    });
            }),
        )
            .then(() => t())
            .catch((l) => {
                const u = new Event("vite:preloadError", { cancelable: !0 });
                if (
                    ((u.payload = l),
                    window.dispatchEvent(u),
                    !u.defaultPrevented)
                )
                    throw l;
            });
    };
var le = Uint8Array,
    ve = Uint16Array,
    xt = Int32Array,
    Ze = new le([
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0, 0, 0, 0,
    ]),
    et = new le([
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    ht = new le([
        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]),
    cn = function (n, t) {
        for (var r = new ve(31), o = 0; o < 31; ++o) r[o] = t += 1 << n[o - 1];
        for (var s = new xt(r[30]), o = 1; o < 30; ++o)
            for (var l = r[o]; l < r[o + 1]; ++l) s[l] = ((l - r[o]) << 5) | o;
        return { b: r, r: s };
    },
    un = cn(Ze, 2),
    fn = un.b,
    gt = un.r;
((fn[28] = 258), (gt[258] = 28));
var dn = cn(et, 0),
    xr = dn.b,
    Jt = dn.r,
    wt = new ve(32768);
for (var oe = 0; oe < 32768; ++oe) {
    var De = ((oe & 43690) >> 1) | ((oe & 21845) << 1);
    ((De = ((De & 52428) >> 2) | ((De & 13107) << 2)),
        (De = ((De & 61680) >> 4) | ((De & 3855) << 4)),
        (wt[oe] = (((De & 65280) >> 8) | ((De & 255) << 8)) >> 1));
}
var ke = function (n, t, r) {
        for (var o = n.length, s = 0, l = new ve(t); s < o; ++s)
            n[s] && ++l[n[s] - 1];
        var u = new ve(t);
        for (s = 1; s < t; ++s) u[s] = (u[s - 1] + l[s - 1]) << 1;
        var i;
        if (r) {
            i = new ve(1 << t);
            var g = 15 - t;
            for (s = 0; s < o; ++s)
                if (n[s])
                    for (
                        var x = (s << 4) | n[s],
                            y = t - n[s],
                            f = u[n[s] - 1]++ << y,
                            w = f | ((1 << y) - 1);
                        f <= w;
                        ++f
                    )
                        i[wt[f] >> g] = x;
        } else
            for (i = new ve(o), s = 0; s < o; ++s)
                n[s] && (i[s] = wt[u[n[s] - 1]++] >> (15 - n[s]));
        return i;
    },
    _e = new le(288);
for (var oe = 0; oe < 144; ++oe) _e[oe] = 8;
for (var oe = 144; oe < 256; ++oe) _e[oe] = 9;
for (var oe = 256; oe < 280; ++oe) _e[oe] = 7;
for (var oe = 280; oe < 288; ++oe) _e[oe] = 8;
var Ke = new le(32);
for (var oe = 0; oe < 32; ++oe) Ke[oe] = 5;
var Ar = ke(_e, 9, 0),
    Er = ke(_e, 9, 1),
    Cr = ke(Ke, 5, 0),
    Sr = ke(Ke, 5, 1),
    lt = function (n) {
        for (var t = n[0], r = 1; r < n.length; ++r) n[r] > t && (t = n[r]);
        return t;
    },
    Ae = function (n, t, r) {
        var o = (t / 8) | 0;
        return ((n[o] | (n[o + 1] << 8)) >> (t & 7)) & r;
    },
    ct = function (n, t) {
        var r = (t / 8) | 0;
        return (n[r] | (n[r + 1] << 8) | (n[r + 2] << 16)) >> (t & 7);
    },
    At = function (n) {
        return ((n + 7) / 8) | 0;
    },
    ze = function (n, t, r) {
        return (
            (t == null || t < 0) && (t = 0),
            (r == null || r > n.length) && (r = n.length),
            new le(n.subarray(t, r))
        );
    },
    kr = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        "no callback",
        "invalid UTF-8 data",
        "extra field too long",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data",
    ],
    we = function (n, t, r) {
        var o = new Error(t || kr[n]);
        if (
            ((o.code = n),
            Error.captureStackTrace && Error.captureStackTrace(o, we),
            !r)
        )
            throw o;
        return o;
    },
    Tr = function (n, t, r, o) {
        var s = n.length,
            l = o ? o.length : 0;
        if (!s || (t.f && !t.l)) return r || new le(0);
        var u = !r,
            i = u || t.i != 2,
            g = t.i;
        u && (r = new le(s * 3));
        var x = function (xe) {
                var Re = r.length;
                if (xe > Re) {
                    var Pe = new le(Math.max(Re * 2, xe));
                    (Pe.set(r), (r = Pe));
                }
            },
            y = t.f || 0,
            f = t.p || 0,
            w = t.b || 0,
            L = t.l,
            B = t.d,
            R = t.m,
            j = t.n,
            X = s * 8;
        do {
            if (!L) {
                y = Ae(n, f, 1);
                var J = Ae(n, f + 1, 3);
                if (((f += 3), J))
                    if (J == 1) ((L = Er), (B = Sr), (R = 9), (j = 5));
                    else if (J == 2) {
                        var se = Ae(n, f, 31) + 257,
                            m = Ae(n, f + 10, 15) + 4,
                            v = se + Ae(n, f + 5, 31) + 1;
                        f += 14;
                        for (
                            var h = new le(v), b = new le(19), p = 0;
                            p < m;
                            ++p
                        )
                            b[ht[p]] = Ae(n, f + p * 3, 7);
                        f += m * 3;
                        for (
                            var k = lt(b),
                                D = (1 << k) - 1,
                                U = ke(b, k, 1),
                                p = 0;
                            p < v;
                        ) {
                            var I = U[Ae(n, f, D)];
                            f += I & 15;
                            var Y = I >> 4;
                            if (Y < 16) h[p++] = Y;
                            else {
                                var q = 0,
                                    M = 0;
                                for (
                                    Y == 16
                                        ? ((M = 3 + Ae(n, f, 3)),
                                          (f += 2),
                                          (q = h[p - 1]))
                                        : Y == 17
                                          ? ((M = 3 + Ae(n, f, 7)), (f += 3))
                                          : Y == 18 &&
                                            ((M = 11 + Ae(n, f, 127)),
                                            (f += 7));
                                    M--;
                                )
                                    h[p++] = q;
                            }
                        }
                        var V = h.subarray(0, se),
                            G = h.subarray(se);
                        ((R = lt(V)),
                            (j = lt(G)),
                            (L = ke(V, R, 1)),
                            (B = ke(G, j, 1)));
                    } else we(1);
                else {
                    var Y = At(f) + 4,
                        Z = n[Y - 4] | (n[Y - 3] << 8),
                        Q = Y + Z;
                    if (Q > s) {
                        g && we(0);
                        break;
                    }
                    (i && x(w + Z),
                        r.set(n.subarray(Y, Q), w),
                        (t.b = w += Z),
                        (t.p = f = Q * 8),
                        (t.f = y));
                    continue;
                }
                if (f > X) {
                    g && we(0);
                    break;
                }
            }
            i && x(w + 131072);
            for (var me = (1 << R) - 1, ce = (1 << j) - 1, he = f; ; he = f) {
                var q = L[ct(n, f) & me],
                    te = q >> 4;
                if (((f += q & 15), f > X)) {
                    g && we(0);
                    break;
                }
                if ((q || we(2), te < 256)) r[w++] = te;
                else if (te == 256) {
                    ((he = f), (L = null));
                    break;
                } else {
                    var ue = te - 254;
                    if (te > 264) {
                        var p = te - 257,
                            ie = Ze[p];
                        ((ue = Ae(n, f, (1 << ie) - 1) + fn[p]), (f += ie));
                    }
                    var ye = B[ct(n, f) & ce],
                        fe = ye >> 4;
                    (ye || we(3), (f += ye & 15));
                    var G = xr[fe];
                    if (fe > 3) {
                        var ie = et[fe];
                        ((G += ct(n, f) & ((1 << ie) - 1)), (f += ie));
                    }
                    if (f > X) {
                        g && we(0);
                        break;
                    }
                    i && x(w + 131072);
                    var pe = w + ue;
                    if (w < G) {
                        var Ne = l - G,
                            Ie = Math.min(G, pe);
                        for (Ne + w < 0 && we(3); w < Ie; ++w) r[w] = o[Ne + w];
                    }
                    for (; w < pe; ++w) r[w] = r[w - G];
                }
            }
            ((t.l = L),
                (t.p = he),
                (t.b = w),
                (t.f = y),
                L && ((y = 1), (t.m = R), (t.d = B), (t.n = j)));
        } while (!y);
        return w != r.length && u ? ze(r, 0, w) : r.subarray(0, w);
    },
    Te = function (n, t, r) {
        r <<= t & 7;
        var o = (t / 8) | 0;
        ((n[o] |= r), (n[o + 1] |= r >> 8));
    },
    He = function (n, t, r) {
        r <<= t & 7;
        var o = (t / 8) | 0;
        ((n[o] |= r), (n[o + 1] |= r >> 8), (n[o + 2] |= r >> 16));
    },
    ut = function (n, t) {
        for (var r = [], o = 0; o < n.length; ++o)
            n[o] && r.push({ s: o, f: n[o] });
        var s = r.length,
            l = r.slice();
        if (!s) return { t: gn, l: 0 };
        if (s == 1) {
            var u = new le(r[0].s + 1);
            return ((u[r[0].s] = 1), { t: u, l: 1 });
        }
        (r.sort(function (Q, se) {
            return Q.f - se.f;
        }),
            r.push({ s: -1, f: 25001 }));
        var i = r[0],
            g = r[1],
            x = 0,
            y = 1,
            f = 2;
        for (r[0] = { s: -1, f: i.f + g.f, l: i, r: g }; y != s - 1;)
            ((i = r[r[x].f < r[f].f ? x++ : f++]),
                (g = r[x != y && r[x].f < r[f].f ? x++ : f++]),
                (r[y++] = { s: -1, f: i.f + g.f, l: i, r: g }));
        for (var w = l[0].s, o = 1; o < s; ++o) l[o].s > w && (w = l[o].s);
        var L = new ve(w + 1),
            B = vt(r[y - 1], L, 0);
        if (B > t) {
            var o = 0,
                R = 0,
                j = B - t,
                X = 1 << j;
            for (
                l.sort(function (se, m) {
                    return L[m.s] - L[se.s] || se.f - m.f;
                });
                o < s;
                ++o
            ) {
                var J = l[o].s;
                if (L[J] > t) ((R += X - (1 << (B - L[J]))), (L[J] = t));
                else break;
            }
            for (R >>= j; R > 0;) {
                var Y = l[o].s;
                L[Y] < t ? (R -= 1 << (t - L[Y]++ - 1)) : ++o;
            }
            for (; o >= 0 && R; --o) {
                var Z = l[o].s;
                L[Z] == t && (--L[Z], ++R);
            }
            B = t;
        }
        return { t: new le(L), l: B };
    },
    vt = function (n, t, r) {
        return n.s == -1
            ? Math.max(vt(n.l, t, r + 1), vt(n.r, t, r + 1))
            : (t[n.s] = r);
    },
    Qt = function (n) {
        for (var t = n.length; t && !n[--t];);
        for (
            var r = new ve(++t),
                o = 0,
                s = n[0],
                l = 1,
                u = function (g) {
                    r[o++] = g;
                },
                i = 1;
            i <= t;
            ++i
        )
            if (n[i] == s && i != t) ++l;
            else {
                if (!s && l > 2) {
                    for (; l > 138; l -= 138) u(32754);
                    l > 2 &&
                        (u(
                            l > 10
                                ? ((l - 11) << 5) | 28690
                                : ((l - 3) << 5) | 12305,
                        ),
                        (l = 0));
                } else if (l > 3) {
                    for (u(s), --l; l > 6; l -= 6) u(8304);
                    l > 2 && (u(((l - 3) << 5) | 8208), (l = 0));
                }
                for (; l--;) u(s);
                ((l = 1), (s = n[i]));
            }
        return { c: r.subarray(0, o), n: t };
    },
    qe = function (n, t) {
        for (var r = 0, o = 0; o < t.length; ++o) r += n[o] * t[o];
        return r;
    },
    hn = function (n, t, r) {
        var o = r.length,
            s = At(t + 2);
        ((n[s] = o & 255),
            (n[s + 1] = o >> 8),
            (n[s + 2] = n[s] ^ 255),
            (n[s + 3] = n[s + 1] ^ 255));
        for (var l = 0; l < o; ++l) n[s + l + 4] = r[l];
        return (s + 4 + o) * 8;
    },
    Yt = function (n, t, r, o, s, l, u, i, g, x, y) {
        (Te(t, y++, r), ++s[256]);
        for (
            var f = ut(s, 15),
                w = f.t,
                L = f.l,
                B = ut(l, 15),
                R = B.t,
                j = B.l,
                X = Qt(w),
                J = X.c,
                Y = X.n,
                Z = Qt(R),
                Q = Z.c,
                se = Z.n,
                m = new ve(19),
                v = 0;
            v < J.length;
            ++v
        )
            ++m[J[v] & 31];
        for (var v = 0; v < Q.length; ++v) ++m[Q[v] & 31];
        for (
            var h = ut(m, 7), b = h.t, p = h.l, k = 19;
            k > 4 && !b[ht[k - 1]];
            --k
        );
        var D = (x + 5) << 3,
            U = qe(s, _e) + qe(l, Ke) + u,
            I =
                qe(s, w) +
                qe(l, R) +
                u +
                14 +
                3 * k +
                qe(m, b) +
                2 * m[16] +
                3 * m[17] +
                7 * m[18];
        if (g >= 0 && D <= U && D <= I) return hn(t, y, n.subarray(g, g + x));
        var q, M, V, G;
        if ((Te(t, y, 1 + (I < U)), (y += 2), I < U)) {
            ((q = ke(w, L, 0)), (M = w), (V = ke(R, j, 0)), (G = R));
            var me = ke(b, p, 0);
            (Te(t, y, Y - 257),
                Te(t, y + 5, se - 1),
                Te(t, y + 10, k - 4),
                (y += 14));
            for (var v = 0; v < k; ++v) Te(t, y + 3 * v, b[ht[v]]);
            y += 3 * k;
            for (var ce = [J, Q], he = 0; he < 2; ++he)
                for (var te = ce[he], v = 0; v < te.length; ++v) {
                    var ue = te[v] & 31;
                    (Te(t, y, me[ue]),
                        (y += b[ue]),
                        ue > 15 &&
                            (Te(t, y, (te[v] >> 5) & 127), (y += te[v] >> 12)));
                }
        } else ((q = Ar), (M = _e), (V = Cr), (G = Ke));
        for (var v = 0; v < i; ++v) {
            var ie = o[v];
            if (ie > 255) {
                var ue = (ie >> 18) & 31;
                (He(t, y, q[ue + 257]),
                    (y += M[ue + 257]),
                    ue > 7 && (Te(t, y, (ie >> 23) & 31), (y += Ze[ue])));
                var ye = ie & 31;
                (He(t, y, V[ye]),
                    (y += G[ye]),
                    ye > 3 && (He(t, y, (ie >> 5) & 8191), (y += et[ye])));
            } else (He(t, y, q[ie]), (y += M[ie]));
        }
        return (He(t, y, q[256]), y + M[256]);
    },
    Pr = new xt([
        65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560,
        2117632,
    ]),
    gn = new le(0),
    Dr = function (n, t, r, o, s, l) {
        var u = l.z || n.length,
            i = new le(o + u + 5 * (1 + Math.ceil(u / 7e3)) + s),
            g = i.subarray(o, i.length - s),
            x = l.l,
            y = (l.r || 0) & 7;
        if (t) {
            y && (g[0] = l.r >> 3);
            for (
                var f = Pr[t - 1],
                    w = f >> 13,
                    L = f & 8191,
                    B = (1 << r) - 1,
                    R = l.p || new ve(32768),
                    j = l.h || new ve(B + 1),
                    X = Math.ceil(r / 3),
                    J = 2 * X,
                    Y = function (Ee) {
                        return (
                            (n[Ee] ^ (n[Ee + 1] << X) ^ (n[Ee + 2] << J)) & B
                        );
                    },
                    Z = new xt(25e3),
                    Q = new ve(288),
                    se = new ve(32),
                    m = 0,
                    v = 0,
                    h = l.i || 0,
                    b = 0,
                    p = l.w || 0,
                    k = 0;
                h + 2 < u;
                ++h
            ) {
                var D = Y(h),
                    U = h & 32767,
                    I = j[D];
                if (((R[U] = I), (j[D] = U), p <= h)) {
                    var q = u - h;
                    if ((m > 7e3 || b > 24576) && (q > 423 || !x)) {
                        ((y = Yt(n, g, 0, Z, Q, se, v, b, k, h - k, y)),
                            (b = m = v = 0),
                            (k = h));
                        for (var M = 0; M < 286; ++M) Q[M] = 0;
                        for (var M = 0; M < 30; ++M) se[M] = 0;
                    }
                    var V = 2,
                        G = 0,
                        me = L,
                        ce = (U - I) & 32767;
                    if (q > 2 && D == Y(h - ce))
                        for (
                            var he = Math.min(w, q) - 1,
                                te = Math.min(32767, h),
                                ue = Math.min(258, q);
                            ce <= te && --me && U != I;
                        ) {
                            if (n[h + V] == n[h + V - ce]) {
                                for (
                                    var ie = 0;
                                    ie < ue && n[h + ie] == n[h + ie - ce];
                                    ++ie
                                );
                                if (ie > V) {
                                    if (((V = ie), (G = ce), ie > he)) break;
                                    for (
                                        var ye = Math.min(ce, ie - 2),
                                            fe = 0,
                                            M = 0;
                                        M < ye;
                                        ++M
                                    ) {
                                        var pe = (h - ce + M) & 32767,
                                            Ne = R[pe],
                                            Ie = (pe - Ne) & 32767;
                                        Ie > fe && ((fe = Ie), (I = pe));
                                    }
                                }
                            }
                            ((U = I), (I = R[U]), (ce += (U - I) & 32767));
                        }
                    if (G) {
                        Z[b++] = 268435456 | (gt[V] << 18) | Jt[G];
                        var xe = gt[V] & 31,
                            Re = Jt[G] & 31;
                        ((v += Ze[xe] + et[Re]),
                            ++Q[257 + xe],
                            ++se[Re],
                            (p = h + V),
                            ++m);
                    } else ((Z[b++] = n[h]), ++Q[n[h]]);
                }
            }
            for (h = Math.max(h, p); h < u; ++h) ((Z[b++] = n[h]), ++Q[n[h]]);
            ((y = Yt(n, g, x, Z, Q, se, v, b, k, h - k, y)),
                x ||
                    ((l.r = (y & 7) | (g[(y / 8) | 0] << 3)),
                    (y -= 7),
                    (l.h = j),
                    (l.p = R),
                    (l.i = h),
                    (l.w = p)));
        } else {
            for (var h = l.w || 0; h < u + x; h += 65535) {
                var Pe = h + 65535;
                (Pe >= u && ((g[(y / 8) | 0] = x), (Pe = u)),
                    (y = hn(g, y + 1, n.subarray(h, Pe))));
            }
            l.i = u;
        }
        return ze(i, 0, o + At(y) + s);
    },
    Br = (function () {
        for (var n = new Int32Array(256), t = 0; t < 256; ++t) {
            for (var r = t, o = 9; --o;) r = (r & 1 && -306674912) ^ (r >>> 1);
            n[t] = r;
        }
        return n;
    })(),
    Lr = function () {
        var n = -1;
        return {
            p: function (t) {
                for (var r = n, o = 0; o < t.length; ++o)
                    r = Br[(r & 255) ^ t[o]] ^ (r >>> 8);
                n = r;
            },
            d: function () {
                return ~n;
            },
        };
    },
    Mr = function (n, t, r, o, s) {
        if (!s && ((s = { l: 1 }), t.dictionary)) {
            var l = t.dictionary.subarray(-32768),
                u = new le(l.length + n.length);
            (u.set(l), u.set(n, l.length), (n = u), (s.w = l.length));
        }
        return Dr(
            n,
            t.level == null ? 6 : t.level,
            t.mem == null
                ? s.l
                    ? Math.ceil(
                          Math.max(8, Math.min(13, Math.log(n.length))) * 1.5,
                      )
                    : 20
                : 12 + t.mem,
            r,
            o,
            s,
        );
    },
    wn = function (n, t) {
        var r = {};
        for (var o in n) r[o] = n[o];
        for (var o in t) r[o] = t[o];
        return r;
    },
    Se = function (n, t) {
        return n[t] | (n[t + 1] << 8);
    },
    be = function (n, t) {
        return (
            (n[t] | (n[t + 1] << 8) | (n[t + 2] << 16) | (n[t + 3] << 24)) >>> 0
        );
    },
    ft = function (n, t) {
        return be(n, t) + be(n, t + 4) * 4294967296;
    },
    de = function (n, t, r) {
        for (; r; ++t) ((n[t] = r), (r >>>= 8));
    };
function _r(n, t) {
    return Mr(n, t || {}, 0, 0);
}
function Nr(n, t) {
    return Tr(n, { i: 2 }, t && t.out, t && t.dictionary);
}
var vn = function (n, t, r, o) {
        for (var s in n) {
            var l = n[s],
                u = t + s,
                i = o;
            (Array.isArray(l) && ((i = wn(o, l[1])), (l = l[0])),
                ArrayBuffer.isView(l)
                    ? (r[u] = [l, i])
                    : ((r[(u += "/")] = [new le(0), i]), vn(l, u, r, o)));
        }
    },
    Zt = typeof TextEncoder < "u" && new TextEncoder(),
    mt = typeof TextDecoder < "u" && new TextDecoder(),
    Rr = 0;
try {
    (mt.decode(gn, { stream: !0 }), (Rr = 1));
} catch {}
var Or = function (n) {
    for (var t = "", r = 0; ;) {
        var o = n[r++],
            s = (o > 127) + (o > 223) + (o > 239);
        if (r + s > n.length) return { s: t, r: ze(n, r - 1) };
        s
            ? s == 3
                ? ((o =
                      (((o & 15) << 18) |
                          ((n[r++] & 63) << 12) |
                          ((n[r++] & 63) << 6) |
                          (n[r++] & 63)) -
                      65536),
                  (t += String.fromCharCode(
                      55296 | (o >> 10),
                      56320 | (o & 1023),
                  )))
                : s & 1
                  ? (t += String.fromCharCode(((o & 31) << 6) | (n[r++] & 63)))
                  : (t += String.fromCharCode(
                        ((o & 15) << 12) | ((n[r++] & 63) << 6) | (n[r++] & 63),
                    ))
            : (t += String.fromCharCode(o));
    }
};
function en(n, t) {
    if (t) {
        for (var r = new le(n.length), o = 0; o < n.length; ++o)
            r[o] = n.charCodeAt(o);
        return r;
    }
    if (Zt) return Zt.encode(n);
    for (
        var s = n.length,
            l = new le(n.length + (n.length >> 1)),
            u = 0,
            i = function (y) {
                l[u++] = y;
            },
            o = 0;
        o < s;
        ++o
    ) {
        if (u + 5 > l.length) {
            var g = new le(u + 8 + ((s - o) << 1));
            (g.set(l), (l = g));
        }
        var x = n.charCodeAt(o);
        x < 128 || t
            ? i(x)
            : x < 2048
              ? (i(192 | (x >> 6)), i(128 | (x & 63)))
              : x > 55295 && x < 57344
                ? ((x = (65536 + (x & 1047552)) | (n.charCodeAt(++o) & 1023)),
                  i(240 | (x >> 18)),
                  i(128 | ((x >> 12) & 63)),
                  i(128 | ((x >> 6) & 63)),
                  i(128 | (x & 63)))
                : (i(224 | (x >> 12)),
                  i(128 | ((x >> 6) & 63)),
                  i(128 | (x & 63)));
    }
    return ze(l, 0, u);
}
function Ir(n, t) {
    if (t) {
        for (var r = "", o = 0; o < n.length; o += 16384)
            r += String.fromCharCode.apply(null, n.subarray(o, o + 16384));
        return r;
    } else {
        if (mt) return mt.decode(n);
        var s = Or(n),
            l = s.s,
            r = s.r;
        return (r.length && we(8), l);
    }
}
var $r = function (n, t) {
        return t + 30 + Se(n, t + 26) + Se(n, t + 28);
    },
    Ur = function (n, t, r) {
        var o = Se(n, t + 28),
            s = Se(n, t + 30),
            l = Ir(n.subarray(t + 46, t + 46 + o), !(Se(n, t + 8) & 2048)),
            u = t + 46 + o,
            i = Fr(n, u, s, r, be(n, t + 20), be(n, t + 24), be(n, t + 42)),
            g = i[0],
            x = i[1],
            y = i[2];
        return [Se(n, t + 10), g, x, l, u + s + Se(n, t + 32), y];
    },
    Fr = function (n, t, r, o, s, l, u) {
        var i = s == 4294967295,
            g = l == 4294967295,
            x = u == 4294967295,
            y = t + r,
            f = i + g + x;
        if (o && f) {
            for (; t + 4 < y; t += 4 + Se(n, t + 2))
                if (Se(n, t) == 1)
                    return [
                        i ? ft(n, t + 4 + 8 * g) : s,
                        g ? ft(n, t + 4) : l,
                        x ? ft(n, t + 4 + 8 * (g + i)) : u,
                        1,
                    ];
            o < 2 && we(13);
        }
        return [s, l, u, 0];
    },
    yt = function (n) {
        var t = 0;
        if (n)
            for (var r in n) {
                var o = n[r].length;
                (o > 65535 && we(9), (t += o + 4));
            }
        return t;
    },
    tn = function (n, t, r, o, s, l, u, i) {
        var g = o.length,
            x = r.extra,
            y = i && i.length,
            f = yt(x);
        (de(n, t, u != null ? 33639248 : 67324752),
            (t += 4),
            u != null && ((n[t++] = 20), (n[t++] = r.os)),
            (n[t] = 20),
            (t += 2),
            (n[t++] = (r.flag << 1) | (l < 0 && 8)),
            (n[t++] = s && 8),
            (n[t++] = r.compression & 255),
            (n[t++] = r.compression >> 8));
        var w = new Date(r.mtime == null ? Date.now() : r.mtime),
            L = w.getFullYear() - 1980;
        if (
            ((L < 0 || L > 119) && we(10),
            de(
                n,
                t,
                (L << 25) |
                    ((w.getMonth() + 1) << 21) |
                    (w.getDate() << 16) |
                    (w.getHours() << 11) |
                    (w.getMinutes() << 5) |
                    (w.getSeconds() >> 1),
            ),
            (t += 4),
            l != -1 &&
                (de(n, t, r.crc),
                de(n, t + 4, l < 0 ? -l - 2 : l),
                de(n, t + 8, r.size)),
            de(n, t + 12, g),
            de(n, t + 14, f),
            (t += 16),
            u != null &&
                (de(n, t, y),
                de(n, t + 6, r.attrs),
                de(n, t + 10, u),
                (t += 14)),
            n.set(o, t),
            (t += g),
            f)
        )
            for (var B in x) {
                var R = x[B],
                    j = R.length;
                (de(n, t, +B), de(n, t + 2, j), n.set(R, t + 4), (t += 4 + j));
            }
        return (y && (n.set(i, t), (t += y)), t);
    },
    jr = function (n, t, r, o, s) {
        (de(n, t, 101010256),
            de(n, t + 8, r),
            de(n, t + 10, r),
            de(n, t + 12, o),
            de(n, t + 16, s));
    };
function uo(n, t) {
    t || (t = {});
    var r = {},
        o = [];
    vn(n, "", r, t);
    var s = 0,
        l = 0;
    for (var u in r) {
        var i = r[u],
            g = i[0],
            x = i[1],
            y = x.level == 0 ? 0 : 8,
            f = en(u),
            w = f.length,
            L = x.comment,
            B = L && en(L),
            R = B && B.length,
            j = yt(x.extra);
        w > 65535 && we(11);
        var X = y ? _r(g, x) : g,
            J = X.length,
            Y = Lr();
        (Y.p(g),
            o.push(
                wn(x, {
                    size: g.length,
                    crc: Y.d(),
                    c: X,
                    f,
                    m: B,
                    u: w != u.length || (B && L.length != R),
                    o: s,
                    compression: y,
                }),
            ),
            (s += 30 + w + j + J),
            (l += 76 + 2 * (w + j) + (R || 0) + J));
    }
    for (var Z = new le(l + 22), Q = s, se = l - s, m = 0; m < o.length; ++m) {
        var f = o[m];
        tn(Z, f.o, f, f.f, f.u, f.c.length);
        var v = 30 + f.f.length + yt(f.extra);
        (Z.set(f.c, f.o + v),
            tn(Z, s, f, f.f, f.u, f.c.length, f.o, f.m),
            (s += 16 + v + (f.m ? f.m.length : 0)));
    }
    return (jr(Z, s, o.length, se, Q), Z);
}
function fo(n, t) {
    for (var r = {}, o = n.length - 22; be(n, o) != 101010256; --o)
        (!o || n.length - o > 65558) && we(13);
    var s = Se(n, o + 8);
    if (!s) return {};
    var l = be(n, o + 16),
        u = be(n, o - 20) == 117853008;
    if (u) {
        var i = be(n, o - 12);
        ((u = be(n, i) == 101075792),
            u && ((s = be(n, i + 32)), (l = be(n, i + 48))));
    }
    for (var g = t && t.filter, x = 0; x < s; ++x) {
        var y = Ur(n, l, u),
            f = y[0],
            w = y[1],
            L = y[2],
            B = y[3],
            R = y[4],
            j = y[5],
            X = $r(n, j);
        ((l = R),
            (!g || g({ name: B, size: w, originalSize: L, compression: f })) &&
                (f
                    ? f == 8
                        ? (r[B] = Nr(n.subarray(X, X + w), { out: new le(L) }))
                        : we(14, "unknown compression type " + f)
                    : (r[B] = ze(n, X, X + w))));
    }
    return r;
}
/*! Capacitor: https://capacitorjs.com/ - MIT License */ var je;
(function (n) {
    ((n.Unimplemented = "UNIMPLEMENTED"), (n.Unavailable = "UNAVAILABLE"));
})(je || (je = {}));
class dt extends Error {
    constructor(t, r, o) {
        (super(t), (this.message = t), (this.code = r), (this.data = o));
    }
}
const Wr = (n) => {
        var t, r;
        return n != null && n.androidBridge
            ? "android"
            : !(
                    (r =
                        (t = n == null ? void 0 : n.webkit) === null ||
                        t === void 0
                            ? void 0
                            : t.messageHandlers) === null || r === void 0
                ) && r.bridge
              ? "ios"
              : "web";
    },
    Hr = (n) => {
        const t = n.CapacitorCustomPlatform || null,
            r = n.Capacitor || {},
            o = (r.Plugins = r.Plugins || {}),
            s = () => (t !== null ? t.name : Wr(n)),
            l = () => s() !== "web",
            u = (f) => {
                const w = x.get(f);
                return !!((w != null && w.platforms.has(s())) || i(f));
            },
            i = (f) => {
                var w;
                return (w = r.PluginHeaders) === null || w === void 0
                    ? void 0
                    : w.find((L) => L.name === f);
            },
            g = (f) => n.console.error(f),
            x = new Map(),
            y = (f, w = {}) => {
                const L = x.get(f);
                if (L)
                    return (
                        console.warn(
                            `Capacitor plugin "${f}" already registered. Cannot register plugins twice.`,
                        ),
                        L.proxy
                    );
                const B = s(),
                    R = i(f);
                let j;
                const X = async () => (
                        !j && B in w
                            ? (j =
                                  typeof w[B] == "function"
                                      ? (j = await w[B]())
                                      : (j = w[B]))
                            : t !== null &&
                              !j &&
                              "web" in w &&
                              (j =
                                  typeof w.web == "function"
                                      ? (j = await w.web())
                                      : (j = w.web)),
                        j
                    ),
                    J = (v, h) => {
                        var b, p;
                        if (R) {
                            const k =
                                R == null
                                    ? void 0
                                    : R.methods.find((D) => h === D.name);
                            if (k)
                                return k.rtype === "promise"
                                    ? (D) => r.nativePromise(f, h.toString(), D)
                                    : (D, U) =>
                                          r.nativeCallback(
                                              f,
                                              h.toString(),
                                              D,
                                              U,
                                          );
                            if (v)
                                return (b = v[h]) === null || b === void 0
                                    ? void 0
                                    : b.bind(v);
                        } else {
                            if (v)
                                return (p = v[h]) === null || p === void 0
                                    ? void 0
                                    : p.bind(v);
                            throw new dt(
                                `"${f}" plugin is not implemented on ${B}`,
                                je.Unimplemented,
                            );
                        }
                    },
                    Y = (v) => {
                        let h;
                        const b = (...p) => {
                            const k = X().then((D) => {
                                const U = J(D, v);
                                if (U) {
                                    const I = U(...p);
                                    return (
                                        (h = I == null ? void 0 : I.remove),
                                        I
                                    );
                                } else
                                    throw new dt(
                                        `"${f}.${v}()" is not implemented on ${B}`,
                                        je.Unimplemented,
                                    );
                            });
                            return (
                                v === "addListener" &&
                                    (k.remove = async () => h()),
                                k
                            );
                        };
                        return (
                            (b.toString = () =>
                                `${v.toString()}() { [capacitor code] }`),
                            Object.defineProperty(b, "name", {
                                value: v,
                                writable: !1,
                                configurable: !1,
                            }),
                            b
                        );
                    },
                    Z = Y("addListener"),
                    Q = Y("removeListener"),
                    se = (v, h) => {
                        const b = Z({ eventName: v }, h).then((D) => D),
                            p = async () => {
                                const D = await b;
                                await Q({ eventName: v, callbackId: D });
                            },
                            k = new Promise((D) =>
                                b.then(() => D({ remove: p })),
                            );
                        return (
                            (k.remove = async () => {
                                (console.warn(
                                    "Using addListener() without 'await' is deprecated.",
                                ),
                                    await p());
                            }),
                            k
                        );
                    },
                    m = new Proxy(
                        {},
                        {
                            get(v, h) {
                                switch (h) {
                                    case "$$typeof":
                                        return;
                                    case "toJSON":
                                        return () => ({});
                                    case "addListener":
                                        return R ? se : Z;
                                    case "removeListener":
                                        return Q;
                                    default:
                                        return Y(h);
                                }
                            },
                        },
                    );
                return (
                    (o[f] = m),
                    x.set(f, {
                        name: f,
                        proxy: m,
                        platforms: new Set([
                            ...Object.keys(w),
                            ...(R ? [B] : []),
                        ]),
                    }),
                    m
                );
            };
        return (
            r.convertFileSrc || (r.convertFileSrc = (f) => f),
            (r.getPlatform = s),
            (r.handleError = g),
            (r.isNativePlatform = l),
            (r.isPluginAvailable = u),
            (r.registerPlugin = y),
            (r.Exception = dt),
            (r.DEBUG = !!r.DEBUG),
            (r.isLoggingEnabled = !!r.isLoggingEnabled),
            r
        );
    },
    qr = (n) => (n.Capacitor = Hr(n)),
    pt = qr(
        typeof globalThis < "u"
            ? globalThis
            : typeof self < "u"
              ? self
              : typeof window < "u"
                ? window
                : typeof global < "u"
                  ? global
                  : {},
    ),
    tt = pt.registerPlugin;
class nt {
    constructor() {
        ((this.listeners = {}),
            (this.retainedEventArguments = {}),
            (this.windowListeners = {}));
    }
    addListener(t, r) {
        let o = !1;
        (this.listeners[t] || ((this.listeners[t] = []), (o = !0)),
            this.listeners[t].push(r));
        const l = this.windowListeners[t];
        (l && !l.registered && this.addWindowListener(l),
            o && this.sendRetainedArgumentsForEvent(t));
        const u = async () => this.removeListener(t, r);
        return Promise.resolve({ remove: u });
    }
    async removeAllListeners() {
        this.listeners = {};
        for (const t in this.windowListeners)
            this.removeWindowListener(this.windowListeners[t]);
        this.windowListeners = {};
    }
    notifyListeners(t, r, o) {
        const s = this.listeners[t];
        if (!s) {
            if (o) {
                let l = this.retainedEventArguments[t];
                (l || (l = []),
                    l.push(r),
                    (this.retainedEventArguments[t] = l));
            }
            return;
        }
        s.forEach((l) => l(r));
    }
    hasListeners(t) {
        var r;
        return !!(
            !((r = this.listeners[t]) === null || r === void 0) && r.length
        );
    }
    registerWindowListener(t, r) {
        this.windowListeners[r] = {
            registered: !1,
            windowEventName: t,
            pluginEventName: r,
            handler: (o) => {
                this.notifyListeners(r, o);
            },
        };
    }
    unimplemented(t = "not implemented") {
        return new pt.Exception(t, je.Unimplemented);
    }
    unavailable(t = "not available") {
        return new pt.Exception(t, je.Unavailable);
    }
    async removeListener(t, r) {
        const o = this.listeners[t];
        if (!o) return;
        const s = o.indexOf(r);
        (s !== -1 && this.listeners[t].splice(s, 1),
            this.listeners[t].length ||
                this.removeWindowListener(this.windowListeners[t]));
    }
    addWindowListener(t) {
        (window.addEventListener(t.windowEventName, t.handler),
            (t.registered = !0));
    }
    removeWindowListener(t) {
        t &&
            (window.removeEventListener(t.windowEventName, t.handler),
            (t.registered = !1));
    }
    sendRetainedArgumentsForEvent(t) {
        const r = this.retainedEventArguments[t];
        r &&
            (delete this.retainedEventArguments[t],
            r.forEach((o) => {
                this.notifyListeners(t, o);
            }));
    }
}
const nn = (n) =>
        encodeURIComponent(n)
            .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
            .replace(/[()]/g, escape),
    rn = (n) => n.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class Vr extends nt {
    async getCookies() {
        const t = document.cookie,
            r = {};
        return (
            t.split(";").forEach((o) => {
                if (o.length <= 0) return;
                let [s, l] = o.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
                ((s = rn(s).trim()), (l = rn(l).trim()), (r[s] = l));
            }),
            r
        );
    }
    async setCookie(t) {
        try {
            const r = nn(t.key),
                o = nn(t.value),
                s = t.expires
                    ? `; expires=${t.expires.replace("expires=", "")}`
                    : "",
                l = (t.path || "/").replace("path=", ""),
                u = t.url != null && t.url.length > 0 ? `domain=${t.url}` : "";
            document.cookie = `${r}=${o || ""}${s}; path=${l}; ${u};`;
        } catch (r) {
            return Promise.reject(r);
        }
    }
    async deleteCookie(t) {
        try {
            document.cookie = `${t.key}=; Max-Age=0`;
        } catch (r) {
            return Promise.reject(r);
        }
    }
    async clearCookies() {
        try {
            const t = document.cookie.split(";") || [];
            for (const r of t)
                document.cookie = r
                    .replace(/^ +/, "")
                    .replace(
                        /=.*/,
                        `=;expires=${new Date().toUTCString()};path=/`,
                    );
        } catch (t) {
            return Promise.reject(t);
        }
    }
    async clearAllCookies() {
        try {
            await this.clearCookies();
        } catch (t) {
            return Promise.reject(t);
        }
    }
}
tt("CapacitorCookies", { web: () => new Vr() });
const Kr = async (n) =>
        new Promise((t, r) => {
            const o = new FileReader();
            ((o.onload = () => {
                const s = o.result;
                t(s.indexOf(",") >= 0 ? s.split(",")[1] : s);
            }),
                (o.onerror = (s) => r(s)),
                o.readAsDataURL(n));
        }),
    Gr = (n = {}) => {
        const t = Object.keys(n);
        return Object.keys(n)
            .map((s) => s.toLocaleLowerCase())
            .reduce((s, l, u) => ((s[l] = n[t[u]]), s), {});
    },
    zr = (n, t = !0) =>
        n
            ? Object.entries(n)
                  .reduce((o, s) => {
                      const [l, u] = s;
                      let i, g;
                      return (
                          Array.isArray(u)
                              ? ((g = ""),
                                u.forEach((x) => {
                                    ((i = t ? encodeURIComponent(x) : x),
                                        (g += `${l}=${i}&`));
                                }),
                                g.slice(0, -1))
                              : ((i = t ? encodeURIComponent(u) : u),
                                (g = `${l}=${i}`)),
                          `${o}&${g}`
                      );
                  }, "")
                  .substr(1)
            : null,
    Xr = (n, t = {}) => {
        const r = Object.assign(
                { method: n.method || "GET", headers: n.headers },
                t,
            ),
            s = Gr(n.headers)["content-type"] || "";
        if (typeof n.data == "string") r.body = n.data;
        else if (s.includes("application/x-www-form-urlencoded")) {
            const l = new URLSearchParams();
            for (const [u, i] of Object.entries(n.data || {})) l.set(u, i);
            r.body = l.toString();
        } else if (
            s.includes("multipart/form-data") ||
            n.data instanceof FormData
        ) {
            const l = new FormData();
            if (n.data instanceof FormData)
                n.data.forEach((i, g) => {
                    l.append(g, i);
                });
            else for (const i of Object.keys(n.data)) l.append(i, n.data[i]);
            r.body = l;
            const u = new Headers(r.headers);
            (u.delete("content-type"), (r.headers = u));
        } else
            (s.includes("application/json") || typeof n.data == "object") &&
                (r.body = JSON.stringify(n.data));
        return r;
    };
class Jr extends nt {
    async request(t) {
        const r = Xr(t, t.webFetchExtra),
            o = zr(t.params, t.shouldEncodeUrlParams),
            s = o ? `${t.url}?${o}` : t.url,
            l = await fetch(s, r),
            u = l.headers.get("content-type") || "";
        let { responseType: i = "text" } = l.ok ? t : {};
        u.includes("application/json") && (i = "json");
        let g, x;
        switch (i) {
            case "arraybuffer":
            case "blob":
                ((x = await l.blob()), (g = await Kr(x)));
                break;
            case "json":
                g = await l.json();
                break;
            case "document":
            case "text":
            default:
                g = await l.text();
        }
        const y = {};
        return (
            l.headers.forEach((f, w) => {
                y[w] = f;
            }),
            { data: g, headers: y, status: l.status, url: l.url }
        );
    }
    async get(t) {
        return this.request(
            Object.assign(Object.assign({}, t), { method: "GET" }),
        );
    }
    async post(t) {
        return this.request(
            Object.assign(Object.assign({}, t), { method: "POST" }),
        );
    }
    async put(t) {
        return this.request(
            Object.assign(Object.assign({}, t), { method: "PUT" }),
        );
    }
    async patch(t) {
        return this.request(
            Object.assign(Object.assign({}, t), { method: "PATCH" }),
        );
    }
    async delete(t) {
        return this.request(
            Object.assign(Object.assign({}, t), { method: "DELETE" }),
        );
    }
}
const ho = tt("CapacitorHttp", { web: () => new Jr() });
var on;
(function (n) {
    ((n.Dark = "DARK"), (n.Light = "LIGHT"), (n.Default = "DEFAULT"));
})(on || (on = {}));
var an;
(function (n) {
    ((n.StatusBar = "StatusBar"), (n.NavigationBar = "NavigationBar"));
})(an || (an = {}));
class Qr extends nt {
    async setStyle() {
        this.unavailable("not available for web");
    }
    async setAnimation() {
        this.unavailable("not available for web");
    }
    async show() {
        this.unavailable("not available for web");
    }
    async hide() {
        this.unavailable("not available for web");
    }
}
tt("SystemBars", { web: () => new Qr() });
var bt = { exports: {} };
(function (n, t) {
    (function (r, o) {
        o(t);
    })(mr, function (r) {
        var o = Object.defineProperty,
            s = Object.defineProperties,
            l = Object.getOwnPropertyDescriptors,
            u = Object.getOwnPropertySymbols,
            i = Object.prototype.hasOwnProperty,
            g = Object.prototype.propertyIsEnumerable,
            x = Math.pow,
            y = (e, a, c) =>
                a in e
                    ? o(e, a, {
                          enumerable: !0,
                          configurable: !0,
                          writable: !0,
                          value: c,
                      })
                    : (e[a] = c),
            f = (e, a) => {
                for (var c in a || (a = {})) i.call(a, c) && y(e, c, a[c]);
                if (u) for (var c of u(a)) g.call(a, c) && y(e, c, a[c]);
                return e;
            },
            w = (e, a) => s(e, l(a)),
            L = (e, a) => {
                var c = {};
                for (var d in e)
                    i.call(e, d) && a.indexOf(d) < 0 && (c[d] = e[d]);
                if (e != null && u)
                    for (var d of u(e))
                        a.indexOf(d) < 0 && g.call(e, d) && (c[d] = e[d]);
                return c;
            },
            B = (e, a, c) =>
                new Promise((d, E) => {
                    var A = (T) => {
                            try {
                                C(c.next(T));
                            } catch (_) {
                                E(_);
                            }
                        },
                        S = (T) => {
                            try {
                                C(c.throw(T));
                            } catch (_) {
                                E(_);
                            }
                        },
                        C = (T) =>
                            T.done
                                ? d(T.value)
                                : Promise.resolve(T.value).then(A, S);
                    C((c = c.apply(e, a)).next());
                }),
            R;
        function j(e, a) {
            return (
                (e[13] = 1),
                (e[14] = a >> 8),
                (e[15] = a & 255),
                (e[16] = a >> 8),
                (e[17] = a & 255),
                e
            );
        }
        const X = 112,
            J = 72,
            Y = 89,
            Z = 115;
        let Q;
        function se() {
            const e = new Int32Array(256);
            for (let a = 0; a < 256; a++) {
                let c = a;
                for (let d = 0; d < 8; d++)
                    c = c & 1 ? 3988292384 ^ (c >>> 1) : c >>> 1;
                e[a] = c;
            }
            return e;
        }
        function m(e) {
            let a = -1;
            Q || (Q = se());
            for (let c = 0; c < e.length; c++)
                a = Q[(a ^ e[c]) & 255] ^ (a >>> 8);
            return a ^ -1;
        }
        function v(e) {
            const a = e.length - 1;
            for (let c = a; c >= 4; c--)
                if (
                    e[c - 4] === 9 &&
                    e[c - 3] === X &&
                    e[c - 2] === J &&
                    e[c - 1] === Y &&
                    e[c] === Z
                )
                    return c - 3;
            return 0;
        }
        function h(e, a, c = !1) {
            const d = new Uint8Array(13);
            ((a *= 39.3701),
                (d[0] = X),
                (d[1] = J),
                (d[2] = Y),
                (d[3] = Z),
                (d[4] = a >>> 24),
                (d[5] = a >>> 16),
                (d[6] = a >>> 8),
                (d[7] = a & 255),
                (d[8] = d[4]),
                (d[9] = d[5]),
                (d[10] = d[6]),
                (d[11] = d[7]),
                (d[12] = 1));
            const E = m(d),
                A = new Uint8Array(4);
            if (
                ((A[0] = E >>> 24),
                (A[1] = E >>> 16),
                (A[2] = E >>> 8),
                (A[3] = E & 255),
                c)
            ) {
                const S = v(e);
                return (e.set(d, S), e.set(A, S + 13), e);
            } else {
                const S = new Uint8Array(4);
                ((S[0] = 0), (S[1] = 0), (S[2] = 0), (S[3] = 9));
                const C = new Uint8Array(54);
                return (
                    C.set(e, 0),
                    C.set(S, 33),
                    C.set(d, 37),
                    C.set(A, 50),
                    C
                );
            }
        }
        const b = "AAlwSFlz",
            p = "AAAJcEhZ",
            k = "AAAACXBI";
        function D(e) {
            let a = e.indexOf(b);
            return (
                a === -1 && (a = e.indexOf(p)),
                a === -1 && (a = e.indexOf(k)),
                a
            );
        }
        const U = "[modern-screenshot]",
            I = typeof window < "u",
            q = I && "Worker" in window,
            M = I && "atob" in window,
            V = I && "btoa" in window,
            G = I
                ? (R = window.navigator) == null
                    ? void 0
                    : R.userAgent
                : "",
            me = G.includes("Chrome"),
            ce = G.includes("AppleWebKit") && !me,
            he = G.includes("Firefox"),
            te = (e) => e && "__CONTEXT__" in e,
            ue = (e) => e.constructor.name === "CSSFontFaceRule",
            ie = (e) => e.constructor.name === "CSSImportRule",
            ye = (e) => e.constructor.name === "CSSLayerBlockRule",
            fe = (e) => e.nodeType === 1,
            pe = (e) => typeof e.className == "object",
            Ne = (e) => e.tagName === "image",
            Ie = (e) => e.tagName === "use",
            xe = (e) => fe(e) && typeof e.style < "u" && !pe(e),
            Re = (e) => e.nodeType === 8,
            Pe = (e) => e.nodeType === 3,
            Ee = (e) => e.tagName === "IMG",
            Xe = (e) => e.tagName === "VIDEO",
            yn = (e) => e.tagName === "CANVAS",
            pn = (e) => e.tagName === "TEXTAREA",
            bn = (e) => e.tagName === "INPUT",
            xn = (e) => e.tagName === "STYLE",
            An = (e) => e.tagName === "SCRIPT",
            En = (e) => e.tagName === "SELECT",
            Cn = (e) => e.tagName === "SLOT",
            Sn = (e) => e.tagName === "IFRAME",
            kn = (...e) => console.warn(U, ...e);
        function Tn(e) {
            var a;
            const c =
                (a = e == null ? void 0 : e.createElement) == null
                    ? void 0
                    : a.call(e, "canvas");
            return (
                c && (c.height = c.width = 1),
                !!c &&
                    "toDataURL" in c &&
                    !!c.toDataURL("image/webp").includes("image/webp")
            );
        }
        const ot = (e) => e.startsWith("data:");
        function Et(e, a) {
            if (e.match(/^[a-z]+:\/\//i)) return e;
            if (I && e.match(/^\/\//)) return window.location.protocol + e;
            if (e.match(/^[a-z]+:/i) || !I) return e;
            const c = Je().implementation.createHTMLDocument(),
                d = c.createElement("base"),
                E = c.createElement("a");
            return (
                c.head.appendChild(d),
                c.body.appendChild(E),
                a && (d.href = a),
                (E.href = e),
                E.href
            );
        }
        function Je(e) {
            var a;
            return (a =
                e && fe(e) ? (e == null ? void 0 : e.ownerDocument) : e) != null
                ? a
                : window.document;
        }
        const Qe = "http://www.w3.org/2000/svg";
        function Ct(e, a, c) {
            const d = Je(c).createElementNS(Qe, "svg");
            return (
                d.setAttributeNS(null, "width", e.toString()),
                d.setAttributeNS(null, "height", a.toString()),
                d.setAttributeNS(null, "viewBox", `0 0 ${e} ${a}`),
                d
            );
        }
        function St(e, a) {
            let c = new XMLSerializer().serializeToString(e);
            return (
                a &&
                    (c = c.replace(
                        /[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,
                        "",
                    )),
                `data:image/svg+xml;charset=utf-8,${encodeURIComponent(c)}`
            );
        }
        function Pn(e, a = "image/png", c = 1) {
            return B(this, null, function* () {
                try {
                    return yield new Promise((d, E) => {
                        e.toBlob(
                            (A) => {
                                A ? d(A) : E(new Error("Blob is null"));
                            },
                            a,
                            c,
                        );
                    });
                } catch (d) {
                    if (M) return Dn(e.toDataURL(a, c));
                    throw d;
                }
            });
        }
        function Dn(e) {
            var a, c;
            const [d, E] = e.split(","),
                A =
                    (c = (a = d.match(/data:(.+);/)) == null ? void 0 : a[1]) !=
                    null
                        ? c
                        : void 0,
                S = window.atob(E),
                C = S.length,
                T = new Uint8Array(C);
            for (let _ = 0; _ < C; _ += 1) T[_] = S.charCodeAt(_);
            return new Blob([T], { type: A });
        }
        function kt(e, a) {
            return new Promise((c, d) => {
                const E = new FileReader();
                ((E.onload = () => c(E.result)),
                    (E.onerror = () => d(E.error)),
                    (E.onabort = () =>
                        d(new Error(`Failed read blob to ${a}`))),
                    a === "dataUrl"
                        ? E.readAsDataURL(e)
                        : a === "arrayBuffer" && E.readAsArrayBuffer(e));
            });
        }
        const Bn = (e) => kt(e, "dataUrl"),
            Ln = (e) => kt(e, "arrayBuffer");
        function Oe(e, a) {
            const c = Je(a).createElement("img");
            return (
                (c.decoding = "sync"),
                (c.loading = "eager"),
                (c.src = e),
                c
            );
        }
        function $e(e, a) {
            return new Promise((c) => {
                const {
                        timeout: d,
                        ownerDocument: E,
                        onError: A,
                        onWarn: S,
                    } = a ?? {},
                    C = typeof e == "string" ? Oe(e, Je(E)) : e;
                let T = null,
                    _ = null;
                function P() {
                    (c(C), T && clearTimeout(T), _ == null || _());
                }
                if ((d && (T = setTimeout(P, d)), Xe(C))) {
                    const N = C.currentSrc || C.src;
                    if (!N) return C.poster ? $e(C.poster, a).then(c) : P();
                    if (C.readyState >= 2) return P();
                    const F = P,
                        $ = (O) => {
                            (S == null || S("Failed video load", N, O),
                                A == null || A(O),
                                P());
                        };
                    ((_ = () => {
                        (C.removeEventListener("loadeddata", F),
                            C.removeEventListener("error", $));
                    }),
                        C.addEventListener("loadeddata", F, { once: !0 }),
                        C.addEventListener("error", $, { once: !0 }));
                } else {
                    const N = Ne(C) ? C.href.baseVal : C.currentSrc || C.src;
                    if (!N) return P();
                    const F = () =>
                            B(this, null, function* () {
                                if (Ee(C) && "decode" in C)
                                    try {
                                        yield C.decode();
                                    } catch (O) {
                                        S == null ||
                                            S(
                                                "Failed to decode image, trying to render anyway",
                                                C.dataset.originalSrc || N,
                                                O,
                                            );
                                    }
                                P();
                            }),
                        $ = (O) => {
                            (S == null ||
                                S(
                                    "Failed image load",
                                    C.dataset.originalSrc || N,
                                    O,
                                ),
                                P());
                        };
                    if (Ee(C) && C.complete) return F();
                    ((_ = () => {
                        (C.removeEventListener("load", F),
                            C.removeEventListener("error", $));
                    }),
                        C.addEventListener("load", F, { once: !0 }),
                        C.addEventListener("error", $, { once: !0 }));
                }
            });
        }
        function Tt(e, a) {
            return B(this, null, function* () {
                xe(e) &&
                    (Ee(e) || Xe(e)
                        ? yield $e(e, a)
                        : yield Promise.all(
                              ["img", "video"].flatMap((c) =>
                                  Array.from(e.querySelectorAll(c)).map((d) =>
                                      $e(d, a),
                                  ),
                              ),
                          ));
            });
        }
        const Pt = (function () {
            let e = 0;
            const a = () =>
                `0000${((Math.random() * x(36, 4)) << 0).toString(36)}`.slice(
                    -4,
                );
            return () => ((e += 1), `u${a()}${e}`);
        })();
        function Dt(e) {
            return e == null
                ? void 0
                : e
                      .split(",")
                      .map((a) => a.trim().replace(/"|'/g, "").toLowerCase())
                      .filter(Boolean);
        }
        let Bt = 0;
        function Mn(e) {
            const a = `${U}[#${Bt}]`;
            return (
                Bt++,
                {
                    time: (c) => e && console.time(`${a} ${c}`),
                    timeEnd: (c) => e && console.timeEnd(`${a} ${c}`),
                    warn: (...c) => e && kn(...c),
                }
            );
        }
        function _n(e) {
            return { cache: e ? "no-cache" : "force-cache" };
        }
        function Ce(e, a) {
            return B(this, null, function* () {
                return te(e) ? e : Lt(e, w(f({}, a), { autoDestruct: !0 }));
            });
        }
        function Lt(e, a) {
            return B(this, null, function* () {
                var c, d, E, A, S;
                const {
                        scale: C = 1,
                        workerUrl: T,
                        workerNumber: _ = 1,
                    } = a || {},
                    P = !!(a != null && a.debug),
                    N = (c = a == null ? void 0 : a.features) != null ? c : !0,
                    F =
                        (d = e.ownerDocument) != null
                            ? d
                            : I
                              ? window.document
                              : void 0,
                    $ =
                        (A =
                            (E = e.ownerDocument) == null
                                ? void 0
                                : E.defaultView) != null
                            ? A
                            : I
                              ? window
                              : void 0,
                    O = new Map(),
                    W = w(
                        f(
                            {
                                width: 0,
                                height: 0,
                                quality: 1,
                                type: "image/png",
                                scale: C,
                                backgroundColor: null,
                                style: null,
                                filter: null,
                                maximumCanvasSize: 0,
                                timeout: 3e4,
                                progress: null,
                                debug: P,
                                fetch: f(
                                    {
                                        requestInit: _n(
                                            (S =
                                                a == null ? void 0 : a.fetch) ==
                                                null
                                                ? void 0
                                                : S.bypassingCache,
                                        ),
                                        placeholderImage:
                                            "data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
                                        bypassingCache: !1,
                                    },
                                    a == null ? void 0 : a.fetch,
                                ),
                                fetchFn: null,
                                font: {},
                                drawImageInterval: 100,
                                workerUrl: null,
                                workerNumber: _,
                                onCloneEachNode: null,
                                onCloneNode: null,
                                onEmbedNode: null,
                                onCreateForeignObjectSvg: null,
                                includeStyleProperties: null,
                                autoDestruct: !1,
                            },
                            a,
                        ),
                        {
                            __CONTEXT__: !0,
                            log: Mn(P),
                            node: e,
                            ownerDocument: F,
                            ownerWindow: $,
                            dpi: C === 1 ? null : 96 * C,
                            svgStyleElement: Mt(F),
                            svgDefsElement:
                                F == null
                                    ? void 0
                                    : F.createElementNS(Qe, "defs"),
                            svgStyles: new Map(),
                            defaultComputedStyles: new Map(),
                            workers: [
                                ...Array.from({ length: q && T && _ ? _ : 0 }),
                            ]
                                .map(() => {
                                    try {
                                        const ne = new Worker(T);
                                        return (
                                            (ne.onmessage = (H) =>
                                                B(this, null, function* () {
                                                    var ee, ae, re, Fe;
                                                    const {
                                                        url: st,
                                                        result: zt,
                                                    } = H.data;
                                                    zt
                                                        ? (ae =
                                                              (ee =
                                                                  O.get(st)) ==
                                                              null
                                                                  ? void 0
                                                                  : ee.resolve) ==
                                                              null ||
                                                          ae.call(ee, zt)
                                                        : (Fe =
                                                              (re =
                                                                  O.get(st)) ==
                                                              null
                                                                  ? void 0
                                                                  : re.reject) ==
                                                              null ||
                                                          Fe.call(
                                                              re,
                                                              new Error(
                                                                  `Error receiving message from worker: ${st}`,
                                                              ),
                                                          );
                                                })),
                                            (ne.onmessageerror = (H) => {
                                                var ee, ae;
                                                const { url: re } = H.data;
                                                (ae =
                                                    (ee = O.get(re)) == null
                                                        ? void 0
                                                        : ee.reject) == null ||
                                                    ae.call(
                                                        ee,
                                                        new Error(
                                                            `Error receiving message from worker: ${re}`,
                                                        ),
                                                    );
                                            }),
                                            ne
                                        );
                                    } catch (ne) {
                                        return (
                                            W.log.warn(
                                                "Failed to new Worker",
                                                ne,
                                            ),
                                            null
                                        );
                                    }
                                })
                                .filter(Boolean),
                            fontFamilies: new Map(),
                            fontCssTexts: new Map(),
                            acceptOfImage: `${[Tn(F) && "image/webp", "image/svg+xml", "image/*", "*/*"].filter(Boolean).join(",")};q=0.8`,
                            requests: O,
                            drawImageCount: 0,
                            tasks: [],
                            features: N,
                            isEnable: (ne) => {
                                var H, ee;
                                return ne === "restoreScrollPosition"
                                    ? typeof N == "boolean"
                                        ? !1
                                        : (H = N[ne]) != null
                                          ? H
                                          : !1
                                    : typeof N == "boolean"
                                      ? N
                                      : (ee = N[ne]) != null
                                        ? ee
                                        : !0;
                            },
                            shadowRoots: [],
                        },
                    );
                (W.log.time("wait until load"),
                    yield Tt(e, { timeout: W.timeout, onWarn: W.log.warn }),
                    W.log.timeEnd("wait until load"));
                const { width: K, height: z } = Nn(e, W);
                return ((W.width = K), (W.height = z), W);
            });
        }
        function Mt(e) {
            if (!e) return;
            const a = e.createElement("style"),
                c = a.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);
            return (a.appendChild(c), a);
        }
        function Nn(e, a) {
            let { width: c, height: d } = a;
            if (fe(e) && (!c || !d)) {
                const E = e.getBoundingClientRect();
                ((c = c || E.width || Number(e.getAttribute("width")) || 0),
                    (d =
                        d ||
                        E.height ||
                        Number(e.getAttribute("height")) ||
                        0));
            }
            return { width: c, height: d };
        }
        function Rn(e, a) {
            return B(this, null, function* () {
                const {
                    log: c,
                    timeout: d,
                    drawImageCount: E,
                    drawImageInterval: A,
                } = a;
                c.time("image to canvas");
                const S = yield $e(e, { timeout: d, onWarn: a.log.warn }),
                    { canvas: C, context2d: T } = On(e.ownerDocument, a),
                    _ = () => {
                        try {
                            T == null ||
                                T.drawImage(S, 0, 0, C.width, C.height);
                        } catch (P) {
                            a.log.warn("Failed to drawImage", P);
                        }
                    };
                if ((_(), a.isEnable("fixSvgXmlDecode")))
                    for (let P = 0; P < E; P++)
                        yield new Promise((N) => {
                            setTimeout(() => {
                                (T == null ||
                                    T.clearRect(0, 0, C.width, C.height),
                                    _(),
                                    N());
                            }, P + A);
                        });
                return (
                    (a.drawImageCount = 0),
                    c.timeEnd("image to canvas"),
                    C
                );
            });
        }
        function On(e, a) {
            const {
                    width: c,
                    height: d,
                    scale: E,
                    backgroundColor: A,
                    maximumCanvasSize: S,
                } = a,
                C = e.createElement("canvas");
            ((C.width = Math.floor(c * E)),
                (C.height = Math.floor(d * E)),
                (C.style.width = `${c}px`),
                (C.style.height = `${d}px`),
                S &&
                    (C.width > S || C.height > S) &&
                    (C.width > S && C.height > S
                        ? C.width > C.height
                            ? ((C.height *= S / C.width), (C.width = S))
                            : ((C.width *= S / C.height), (C.height = S))
                        : C.width > S
                          ? ((C.height *= S / C.width), (C.width = S))
                          : ((C.width *= S / C.height), (C.height = S))));
            const T = C.getContext("2d");
            return (
                T &&
                    A &&
                    ((T.fillStyle = A), T.fillRect(0, 0, C.width, C.height)),
                { canvas: C, context2d: T }
            );
        }
        function _t(e, a) {
            if (e.ownerDocument)
                try {
                    const A = e.toDataURL();
                    if (A !== "data:,") return Oe(A, e.ownerDocument);
                } catch (A) {
                    a.log.warn("Failed to clone canvas", A);
                }
            const c = e.cloneNode(!1),
                d = e.getContext("2d"),
                E = c.getContext("2d");
            try {
                return (
                    d &&
                        E &&
                        E.putImageData(
                            d.getImageData(0, 0, e.width, e.height),
                            0,
                            0,
                        ),
                    c
                );
            } catch (A) {
                a.log.warn("Failed to clone canvas", A);
            }
            return c;
        }
        function In(e, a) {
            var c;
            try {
                if (
                    (c = e == null ? void 0 : e.contentDocument) != null &&
                    c.body
                )
                    return it(e.contentDocument.body, a);
            } catch (d) {
                a.log.warn("Failed to clone iframe", d);
            }
            return e.cloneNode(!1);
        }
        function $n(e) {
            const a = e.cloneNode(!1);
            return (
                e.currentSrc &&
                    e.currentSrc !== e.src &&
                    ((a.src = e.currentSrc), (a.srcset = "")),
                a.loading === "lazy" && (a.loading = "eager"),
                a
            );
        }
        function Un(e, a) {
            return B(this, null, function* () {
                if (e.ownerDocument && !e.currentSrc && e.poster)
                    return Oe(e.poster, e.ownerDocument);
                const c = e.cloneNode(!1);
                ((c.crossOrigin = "anonymous"),
                    e.currentSrc &&
                        e.currentSrc !== e.src &&
                        (c.src = e.currentSrc));
                const d = c.ownerDocument;
                if (d) {
                    let E = !0;
                    if (
                        (yield $e(c, {
                            onError: () => (E = !1),
                            onWarn: a.log.warn,
                        }),
                        !E)
                    )
                        return e.poster ? Oe(e.poster, e.ownerDocument) : c;
                    ((c.currentTime = e.currentTime),
                        yield new Promise((S) => {
                            c.addEventListener("seeked", S, { once: !0 });
                        }));
                    const A = d.createElement("canvas");
                    ((A.width = e.offsetWidth), (A.height = e.offsetHeight));
                    try {
                        const S = A.getContext("2d");
                        S && S.drawImage(c, 0, 0, A.width, A.height);
                    } catch (S) {
                        return (
                            a.log.warn("Failed to clone video", S),
                            e.poster ? Oe(e.poster, e.ownerDocument) : c
                        );
                    }
                    return _t(A, a);
                }
                return c;
            });
        }
        function Fn(e, a) {
            return yn(e)
                ? _t(e, a)
                : Sn(e)
                  ? In(e, a)
                  : Ee(e)
                    ? $n(e)
                    : Xe(e)
                      ? Un(e, a)
                      : e.cloneNode(!1);
        }
        function jn(e) {
            let a = e.sandbox;
            if (!a) {
                const { ownerDocument: c } = e;
                try {
                    c &&
                        ((a = c.createElement("iframe")),
                        (a.id = `__SANDBOX__${Pt()}`),
                        (a.width = "0"),
                        (a.height = "0"),
                        (a.style.visibility = "hidden"),
                        (a.style.position = "fixed"),
                        c.body.appendChild(a),
                        (a.srcdoc =
                            '<!DOCTYPE html><meta charset="UTF-8"><title></title><body>'),
                        (e.sandbox = a));
                } catch (d) {
                    e.log.warn("Failed to getSandBox", d);
                }
            }
            return a;
        }
        const Wn = ["width", "height", "-webkit-text-fill-color"],
            Hn = ["stroke", "fill"];
        function Nt(e, a, c) {
            const { defaultComputedStyles: d } = c,
                E = e.nodeName.toLowerCase(),
                A = pe(e) && E !== "svg",
                S = A
                    ? Hn.map((W) => [W, e.getAttribute(W)]).filter(
                          ([, W]) => W !== null,
                      )
                    : [],
                C = [A && "svg", E, S.map((W, K) => `${W}=${K}`).join(","), a]
                    .filter(Boolean)
                    .join(":");
            if (d.has(C)) return d.get(C);
            const T = jn(c),
                _ = T == null ? void 0 : T.contentWindow;
            if (!_) return new Map();
            const P = _ == null ? void 0 : _.document;
            let N, F;
            (A
                ? ((N = P.createElementNS(Qe, "svg")),
                  (F = N.ownerDocument.createElementNS(N.namespaceURI, E)),
                  S.forEach(([W, K]) => {
                      F.setAttributeNS(null, W, K);
                  }),
                  N.appendChild(F))
                : (N = F = P.createElement(E)),
                (F.textContent = " "),
                P.body.appendChild(N));
            const $ = _.getComputedStyle(F, a),
                O = new Map();
            for (let W = $.length, K = 0; K < W; K++) {
                const z = $.item(K);
                Wn.includes(z) || O.set(z, $.getPropertyValue(z));
            }
            return (P.body.removeChild(N), d.set(C, O), O);
        }
        function Rt(e, a, c) {
            var d;
            const E = new Map(),
                A = [],
                S = new Map();
            if (c) for (const T of c) C(T);
            else
                for (let T = e.length, _ = 0; _ < T; _++) {
                    const P = e.item(_);
                    C(P);
                }
            for (let T = A.length, _ = 0; _ < T; _++)
                (d = S.get(A[_])) == null || d.forEach((P, N) => E.set(N, P));
            function C(T) {
                const _ = e.getPropertyValue(T),
                    P = e.getPropertyPriority(T),
                    N = T.lastIndexOf("-"),
                    F = N > -1 ? T.substring(0, N) : void 0;
                if (F) {
                    let $ = S.get(F);
                    ($ || (($ = new Map()), S.set(F, $)), $.set(T, [_, P]));
                }
                (a.get(T) === _ && !P) || (F ? A.push(F) : E.set(T, [_, P]));
            }
            return E;
        }
        function qn(e, a, c, d) {
            var E, A, S, C;
            const {
                    ownerWindow: T,
                    includeStyleProperties: _,
                    currentParentNodeStyle: P,
                } = d,
                N = a.style,
                F = T.getComputedStyle(e),
                $ = Nt(e, null, d);
            P == null ||
                P.forEach((W, K) => {
                    $.delete(K);
                });
            const O = Rt(F, $, _);
            (O.delete("transition-property"),
                O.delete("all"),
                O.delete("d"),
                O.delete("content"),
                c &&
                    (O.delete("margin-top"),
                    O.delete("margin-right"),
                    O.delete("margin-bottom"),
                    O.delete("margin-left"),
                    O.delete("margin-block-start"),
                    O.delete("margin-block-end"),
                    O.delete("margin-inline-start"),
                    O.delete("margin-inline-end"),
                    O.set("box-sizing", ["border-box", ""])),
                ((E = O.get("background-clip")) == null ? void 0 : E[0]) ===
                    "text" && a.classList.add("______background-clip--text"),
                me &&
                    (O.has("font-kerning") ||
                        O.set("font-kerning", ["normal", ""]),
                    (((A = O.get("overflow-x")) == null ? void 0 : A[0]) ===
                        "hidden" ||
                        ((S = O.get("overflow-y")) == null ? void 0 : S[0]) ===
                            "hidden") &&
                        ((C = O.get("text-overflow")) == null
                            ? void 0
                            : C[0]) === "ellipsis" &&
                        e.scrollWidth === e.clientWidth &&
                        O.set("text-overflow", ["clip", ""])));
            for (let W = N.length, K = 0; K < W; K++)
                N.removeProperty(N.item(K));
            return (
                O.forEach(([W, K], z) => {
                    N.setProperty(z, W, K);
                }),
                O
            );
        }
        function Vn(e, a) {
            (pn(e) || bn(e) || En(e)) && a.setAttribute("value", e.value);
        }
        const Kn = ["::before", "::after"],
            Gn = [
                "::-webkit-scrollbar",
                "::-webkit-scrollbar-button",
                "::-webkit-scrollbar-thumb",
                "::-webkit-scrollbar-track",
                "::-webkit-scrollbar-track-piece",
                "::-webkit-scrollbar-corner",
                "::-webkit-resizer",
            ];
        function zn(e, a, c, d, E) {
            const {
                ownerWindow: A,
                svgStyleElement: S,
                svgStyles: C,
                currentNodeStyle: T,
            } = d;
            if (!S || !A) return;
            function _(P) {
                var N;
                const F = A.getComputedStyle(e, P);
                let $ = F.getPropertyValue("content");
                if (!$ || $ === "none") return;
                (E == null || E($),
                    ($ = $.replace(/(')|(")|(counter\(.+\))/g, "")));
                const O = [Pt()],
                    W = Nt(e, P, d);
                T == null ||
                    T.forEach((ee, ae) => {
                        W.delete(ae);
                    });
                const K = Rt(F, W, d.includeStyleProperties);
                (K.delete("content"),
                    K.delete("-webkit-locale"),
                    ((N = K.get("background-clip")) == null ? void 0 : N[0]) ===
                        "text" &&
                        a.classList.add("______background-clip--text"));
                const z = [`content: '${$}';`];
                if (
                    (K.forEach(([ee, ae], re) => {
                        z.push(`${re}: ${ee}${ae ? " !important" : ""};`);
                    }),
                    z.length === 1)
                )
                    return;
                try {
                    a.className = [a.className, ...O].join(" ");
                } catch (ee) {
                    d.log.warn("Failed to copyPseudoClass", ee);
                    return;
                }
                const ne = z.join(`
  `);
                let H = C.get(ne);
                (H || ((H = []), C.set(ne, H)), H.push(`.${O[0]}${P}`));
            }
            (Kn.forEach(_), c && Gn.forEach(_));
        }
        const Ot = new Set(["symbol"]);
        function It(e, a, c, d, E) {
            return B(this, null, function* () {
                if ((fe(c) && (xn(c) || An(c))) || (d.filter && !d.filter(c)))
                    return;
                Ot.has(a.nodeName) || Ot.has(c.nodeName)
                    ? (d.currentParentNodeStyle = void 0)
                    : (d.currentParentNodeStyle = d.currentNodeStyle);
                const A = yield it(c, d, !1, E);
                (d.isEnable("restoreScrollPosition") && Xn(e, A),
                    a.appendChild(A));
            });
        }
        function $t(e, a, c, d) {
            return B(this, null, function* () {
                var E;
                let A = e.firstChild;
                fe(e) &&
                    e.shadowRoot &&
                    ((A = (E = e.shadowRoot) == null ? void 0 : E.firstChild),
                    c.shadowRoots.push(e.shadowRoot));
                for (let S = A; S; S = S.nextSibling)
                    if (!Re(S))
                        if (
                            fe(S) &&
                            Cn(S) &&
                            typeof S.assignedNodes == "function"
                        ) {
                            const C = S.assignedNodes();
                            for (let T = 0; T < C.length; T++)
                                yield It(e, a, C[T], c, d);
                        } else yield It(e, a, S, c, d);
            });
        }
        function Xn(e, a) {
            if (!xe(e) || !xe(a)) return;
            const { scrollTop: c, scrollLeft: d } = e;
            if (!c && !d) return;
            const { transform: E } = a.style,
                A = new DOMMatrix(E),
                { a: S, b: C, c: T, d: _ } = A;
            ((A.a = 1),
                (A.b = 0),
                (A.c = 0),
                (A.d = 1),
                A.translateSelf(-d, -c),
                (A.a = S),
                (A.b = C),
                (A.c = T),
                (A.d = _),
                (a.style.transform = A.toString()));
        }
        function Jn(e, a) {
            const { backgroundColor: c, width: d, height: E, style: A } = a,
                S = e.style;
            if (
                (c && S.setProperty("background-color", c, "important"),
                d && S.setProperty("width", `${d}px`, "important"),
                E && S.setProperty("height", `${E}px`, "important"),
                A)
            )
                for (const C in A) S[C] = A[C];
        }
        const Qn = /^[\w-:]+$/;
        function it(e, a, c = !1, d) {
            return B(this, null, function* () {
                var E, A, S, C;
                const {
                    ownerDocument: T,
                    ownerWindow: _,
                    fontFamilies: P,
                    onCloneEachNode: N,
                } = a;
                if (T && Pe(e))
                    return (
                        d && /\S/.test(e.data) && d(e.data),
                        T.createTextNode(e.data)
                    );
                if (T && _ && fe(e) && (xe(e) || pe(e))) {
                    const $ = yield Fn(e, a);
                    if (a.isEnable("removeAbnormalAttributes")) {
                        const H = $.getAttributeNames();
                        for (let ee = H.length, ae = 0; ae < ee; ae++) {
                            const re = H[ae];
                            Qn.test(re) || $.removeAttribute(re);
                        }
                    }
                    const O = (a.currentNodeStyle = qn(e, $, c, a));
                    c && Jn($, a);
                    let W = !1;
                    if (a.isEnable("copyScrollbar")) {
                        const H = [
                            (E = O.get("overflow-x")) == null ? void 0 : E[0],
                            (A = O.get("overflow-y")) == null ? void 0 : A[0],
                        ];
                        W =
                            H.includes("scroll") ||
                            ((H.includes("auto") || H.includes("overlay")) &&
                                (e.scrollHeight > e.clientHeight ||
                                    e.scrollWidth > e.clientWidth));
                    }
                    const K =
                            (S = O.get("text-transform")) == null
                                ? void 0
                                : S[0],
                        z = Dt(
                            (C = O.get("font-family")) == null ? void 0 : C[0],
                        ),
                        ne = z
                            ? (H) => {
                                  (K === "uppercase"
                                      ? (H = H.toUpperCase())
                                      : K === "lowercase"
                                        ? (H = H.toLowerCase())
                                        : K === "capitalize" &&
                                          (H =
                                              H[0].toUpperCase() +
                                              H.substring(1)),
                                      z.forEach((ee) => {
                                          let ae = P.get(ee);
                                          (ae || P.set(ee, (ae = new Set())),
                                              H.split("").forEach((re) =>
                                                  ae.add(re),
                                              ));
                                      }));
                              }
                            : void 0;
                    return (
                        zn(e, $, W, a, ne),
                        Vn(e, $),
                        Xe(e) || (yield $t(e, $, a, ne)),
                        yield N == null ? void 0 : N($),
                        $
                    );
                }
                const F = e.cloneNode(!1);
                return (yield $t(e, F, a), yield N == null ? void 0 : N(F), F);
            });
        }
        function Ut(e) {
            if (
                ((e.ownerDocument = void 0),
                (e.ownerWindow = void 0),
                (e.svgStyleElement = void 0),
                (e.svgDefsElement = void 0),
                e.svgStyles.clear(),
                e.defaultComputedStyles.clear(),
                e.sandbox)
            ) {
                try {
                    e.sandbox.remove();
                } catch (a) {
                    e.log.warn("Failed to destroyContext", a);
                }
                e.sandbox = void 0;
            }
            ((e.workers = []),
                e.fontFamilies.clear(),
                e.fontCssTexts.clear(),
                e.requests.clear(),
                (e.tasks = []),
                (e.shadowRoots = []));
        }
        function Yn(e) {
            const a = e,
                { url: c, timeout: d, responseType: E } = a,
                A = L(a, ["url", "timeout", "responseType"]),
                S = new AbortController(),
                C = d ? setTimeout(() => S.abort(), d) : void 0;
            return fetch(c, f({ signal: S.signal }, A))
                .then((T) => {
                    if (!T.ok)
                        throw new Error("Failed fetch, not 2xx response", {
                            cause: T,
                        });
                    switch (E) {
                        case "arrayBuffer":
                            return T.arrayBuffer();
                        case "dataUrl":
                            return T.blob().then(Bn);
                        case "text":
                        default:
                            return T.text();
                    }
                })
                .finally(() => clearTimeout(C));
        }
        function We(e, a) {
            const {
                url: c,
                requestType: d = "text",
                responseType: E = "text",
                imageDom: A,
            } = a;
            let S = c;
            const {
                timeout: C,
                acceptOfImage: T,
                requests: _,
                fetchFn: P,
                fetch: {
                    requestInit: N,
                    bypassingCache: F,
                    placeholderImage: $,
                },
                font: O,
                workers: W,
                fontFamilies: K,
            } = e;
            d === "image" && (ce || he) && e.drawImageCount++;
            let z = _.get(c);
            if (!z) {
                F &&
                    F instanceof RegExp &&
                    F.test(S) &&
                    (S += (/\?/.test(S) ? "&" : "?") + new Date().getTime());
                const ne = d.startsWith("font") && O && O.minify,
                    H = new Set();
                ne &&
                    d
                        .split(";")[1]
                        .split(",")
                        .forEach((re) => {
                            K.has(re) && K.get(re).forEach((Fe) => H.add(Fe));
                        });
                const ee = ne && H.size,
                    ae = f(
                        {
                            url: S,
                            timeout: C,
                            responseType: ee ? "arrayBuffer" : E,
                            headers: d === "image" ? { accept: T } : void 0,
                        },
                        N,
                    );
                ((z = {
                    type: d,
                    resolve: void 0,
                    reject: void 0,
                    response: null,
                }),
                    (z.response = B(this, null, function* () {
                        if (P && d === "image") {
                            const re = yield P(c);
                            if (re) return re;
                        }
                        return !ce && c.startsWith("http") && W.length
                            ? new Promise((re, Fe) => {
                                  (W[_.size & (W.length - 1)].postMessage(
                                      f({ rawUrl: c }, ae),
                                  ),
                                      (z.resolve = re),
                                      (z.reject = Fe));
                              })
                            : Yn(ae);
                    }).catch((re) => {
                        if ((_.delete(c), d === "image" && $))
                            return (
                                e.log.warn(
                                    "Failed to fetch image base64, trying to use placeholder image",
                                    S,
                                ),
                                typeof $ == "string" ? $ : $(A)
                            );
                        throw re;
                    })),
                    _.set(c, z));
            }
            return z.response;
        }
        function Ft(e, a, c, d) {
            return B(this, null, function* () {
                if (!jt(e)) return e;
                for (const [E, A] of Zn(e, a))
                    try {
                        const S = yield We(c, {
                            url: A,
                            requestType: d ? "image" : "text",
                            responseType: "dataUrl",
                        });
                        e = e.replace(er(E), `$1${S}$3`);
                    } catch (S) {
                        c.log.warn("Failed to fetch css data url", E, S);
                    }
                return e;
            });
        }
        function jt(e) {
            return /url\((['"]?)([^'"]+?)\1\)/.test(e);
        }
        const Wt = /url\((['"]?)([^'"]+?)\1\)/g;
        function Zn(e, a) {
            const c = [];
            return (
                e.replace(Wt, (d, E, A) => (c.push([A, Et(A, a)]), d)),
                c.filter(([d]) => !ot(d))
            );
        }
        function er(e) {
            const a = e.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
            return new RegExp(`(url\\(['"]?)(${a})(['"]?\\))`, "g");
        }
        const tr = [
            "background-image",
            "border-image-source",
            "-webkit-border-image",
            "-webkit-mask-image",
            "list-style-image",
        ];
        function nr(e, a) {
            return tr
                .map((c) => {
                    const d = e.getPropertyValue(c);
                    return !d || d === "none"
                        ? null
                        : ((ce || he) && a.drawImageCount++,
                          Ft(d, null, a, !0).then((E) => {
                              !E ||
                                  d === E ||
                                  e.setProperty(c, E, e.getPropertyPriority(c));
                          }));
                })
                .filter(Boolean);
        }
        function rr(e, a) {
            if (Ee(e)) {
                const c = e.currentSrc || e.src;
                if (!ot(c))
                    return [
                        We(a, {
                            url: c,
                            imageDom: e,
                            requestType: "image",
                            responseType: "dataUrl",
                        }).then((d) => {
                            d &&
                                ((e.srcset = ""),
                                (e.dataset.originalSrc = c),
                                (e.src = d || ""));
                        }),
                    ];
                (ce || he) && a.drawImageCount++;
            } else if (pe(e) && !ot(e.href.baseVal)) {
                const c = e.href.baseVal;
                return [
                    We(a, {
                        url: c,
                        imageDom: e,
                        requestType: "image",
                        responseType: "dataUrl",
                    }).then((d) => {
                        d &&
                            ((e.dataset.originalSrc = c),
                            (e.href.baseVal = d || ""));
                    }),
                ];
            }
            return [];
        }
        function or(e, a) {
            var c;
            const { ownerDocument: d, svgDefsElement: E } = a,
                A =
                    (c = e.getAttribute("href")) != null
                        ? c
                        : e.getAttribute("xlink:href");
            if (!A) return [];
            const [S, C] = A.split("#");
            if (C) {
                const T = `#${C}`,
                    _ = a.shadowRoots.reduce(
                        (P, N) => P ?? N.querySelector(`svg ${T}`),
                        d == null ? void 0 : d.querySelector(`svg ${T}`),
                    );
                if (
                    (S && e.setAttribute("href", T),
                    E != null && E.querySelector(T))
                )
                    return [];
                if (_) return (E == null || E.appendChild(_.cloneNode(!0)), []);
                if (S)
                    return [
                        We(a, { url: S, responseType: "text" }).then((P) => {
                            E == null || E.insertAdjacentHTML("beforeend", P);
                        }),
                    ];
            }
            return [];
        }
        function Ht(e, a) {
            const { tasks: c } = a;
            (fe(e) &&
                ((Ee(e) || Ne(e)) && c.push(...rr(e, a)),
                Ie(e) && c.push(...or(e, a))),
                xe(e) && c.push(...nr(e.style, a)),
                e.childNodes.forEach((d) => {
                    Ht(d, a);
                }));
        }
        function ir(e, a) {
            return B(this, null, function* () {
                const {
                    ownerDocument: c,
                    svgStyleElement: d,
                    fontFamilies: E,
                    fontCssTexts: A,
                    tasks: S,
                    font: C,
                } = a;
                if (!(!c || !d || !E.size))
                    if (C && C.cssText) {
                        const T = Vt(C.cssText, a);
                        d.appendChild(
                            c.createTextNode(`${T}
`),
                        );
                    } else {
                        const T = Array.from(c.styleSheets).filter((P) => {
                            try {
                                return "cssRules" in P && !!P.cssRules.length;
                            } catch (N) {
                                return (
                                    a.log.warn(
                                        `Error while reading CSS rules from ${P.href}`,
                                        N,
                                    ),
                                    !1
                                );
                            }
                        });
                        yield Promise.all(
                            T.flatMap((P) =>
                                Array.from(P.cssRules).map((N, F) =>
                                    B(this, null, function* () {
                                        if (ie(N)) {
                                            let $ = F + 1;
                                            const O = N.href;
                                            let W = "";
                                            try {
                                                W = yield We(a, {
                                                    url: O,
                                                    requestType: "text",
                                                    responseType: "text",
                                                });
                                            } catch (z) {
                                                a.log.warn(
                                                    `Error fetch remote css import from ${O}`,
                                                    z,
                                                );
                                            }
                                            const K = W.replace(
                                                Wt,
                                                (z, ne, H) =>
                                                    z.replace(H, Et(H, O)),
                                            );
                                            for (const z of sr(K))
                                                try {
                                                    P.insertRule(
                                                        z,
                                                        z.startsWith("@import")
                                                            ? ($ += 1)
                                                            : P.cssRules.length,
                                                    );
                                                } catch (ne) {
                                                    a.log.warn(
                                                        "Error inserting rule from remote css import",
                                                        { rule: z, error: ne },
                                                    );
                                                }
                                        }
                                    }),
                                ),
                            ),
                        );
                        const _ = [];
                        (T.forEach((P) => {
                            at(P.cssRules, _);
                        }),
                            _.filter((P) => {
                                var N;
                                return (
                                    ue(P) &&
                                    jt(P.style.getPropertyValue("src")) &&
                                    ((N = Dt(
                                        P.style.getPropertyValue("font-family"),
                                    )) == null
                                        ? void 0
                                        : N.some((F) => E.has(F)))
                                );
                            }).forEach((P) => {
                                const N = P,
                                    F = A.get(N.cssText);
                                F
                                    ? d.appendChild(
                                          c.createTextNode(`${F}
`),
                                      )
                                    : S.push(
                                          Ft(
                                              N.cssText,
                                              N.parentStyleSheet
                                                  ? N.parentStyleSheet.href
                                                  : null,
                                              a,
                                          ).then(($) => {
                                              (($ = Vt($, a)),
                                                  A.set(N.cssText, $),
                                                  d.appendChild(
                                                      c.createTextNode(`${$}
`),
                                                  ));
                                          }),
                                      );
                            }));
                    }
            });
        }
        const ar = /(\/\*[\s\S]*?\*\/)/g,
            qt = /((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;
        function sr(e) {
            if (e == null) return [];
            const a = [];
            let c = e.replace(ar, "");
            for (;;) {
                const A = qt.exec(c);
                if (!A) break;
                a.push(A[0]);
            }
            c = c.replace(qt, "");
            const d = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,
                E = new RegExp(
                    "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",
                    "gi",
                );
            for (;;) {
                let A = d.exec(c);
                if (A) E.lastIndex = d.lastIndex;
                else if (((A = E.exec(c)), A)) d.lastIndex = E.lastIndex;
                else break;
                a.push(A[0]);
            }
            return a;
        }
        const lr = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,
            cr = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
        function Vt(e, a) {
            const { font: c } = a,
                d = c ? (c == null ? void 0 : c.preferredFormat) : void 0;
            return d
                ? e.replace(cr, (E) => {
                      for (;;) {
                          const [A, , S] = lr.exec(E) || [];
                          if (!S) return "";
                          if (S === d) return `src: ${A};`;
                      }
                  })
                : e;
        }
        function at(e, a = []) {
            for (const c of Array.from(e))
                ye(c)
                    ? a.push(...at(c.cssRules))
                    : "cssRules" in c
                      ? at(c.cssRules, a)
                      : a.push(c);
            return a;
        }
        function Kt(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a);
                if (fe(c.node) && pe(c.node)) return c.node;
                const {
                    ownerDocument: d,
                    log: E,
                    tasks: A,
                    svgStyleElement: S,
                    svgDefsElement: C,
                    svgStyles: T,
                    font: _,
                    progress: P,
                    autoDestruct: N,
                    onCloneNode: F,
                    onEmbedNode: $,
                    onCreateForeignObjectSvg: O,
                } = c;
                E.time("clone node");
                const W = yield it(c.node, c, !0);
                if (S && d) {
                    let ee = "";
                    (T.forEach((ae, re) => {
                        ee += `${ae.join(`,
`)} {
  ${re}
}
`;
                    }),
                        S.appendChild(d.createTextNode(ee)));
                }
                (E.timeEnd("clone node"),
                    yield F == null ? void 0 : F(W),
                    _ !== !1 &&
                        fe(W) &&
                        (E.time("embed web font"),
                        yield ir(W, c),
                        E.timeEnd("embed web font")),
                    E.time("embed node"),
                    Ht(W, c));
                const K = A.length;
                let z = 0;
                const ne = () =>
                    B(this, null, function* () {
                        for (;;) {
                            const ee = A.pop();
                            if (!ee) break;
                            try {
                                yield ee;
                            } catch (ae) {
                                c.log.warn("Failed to run task", ae);
                            }
                            P == null || P(++z, K);
                        }
                    });
                (P == null || P(z, K),
                    yield Promise.all([...Array.from({ length: 4 })].map(ne)),
                    E.timeEnd("embed node"),
                    yield $ == null ? void 0 : $(W));
                const H = ur(W, c);
                return (
                    C && H.insertBefore(C, H.children[0]),
                    S && H.insertBefore(S, H.children[0]),
                    N && Ut(c),
                    yield O == null ? void 0 : O(H),
                    H
                );
            });
        }
        function ur(e, a) {
            const { width: c, height: d } = a,
                E = Ct(c, d, e.ownerDocument),
                A = E.ownerDocument.createElementNS(
                    E.namespaceURI,
                    "foreignObject",
                );
            return (
                A.setAttributeNS(null, "x", "0%"),
                A.setAttributeNS(null, "y", "0%"),
                A.setAttributeNS(null, "width", "100%"),
                A.setAttributeNS(null, "height", "100%"),
                A.append(e),
                E.appendChild(A),
                E
            );
        }
        function Ye(e, a) {
            return B(this, null, function* () {
                var c;
                const d = yield Ce(e, a),
                    E = yield Kt(d),
                    A = St(E, d.isEnable("removeControlCharacter"));
                d.autoDestruct ||
                    ((d.svgStyleElement = Mt(d.ownerDocument)),
                    (d.svgDefsElement =
                        (c = d.ownerDocument) == null
                            ? void 0
                            : c.createElementNS(Qe, "defs")),
                    d.svgStyles.clear());
                const S = Oe(A, E.ownerDocument);
                return yield Rn(S, d);
            });
        }
        function fr(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a),
                    { log: d, type: E, quality: A, dpi: S } = c,
                    C = yield Ye(c);
                d.time("canvas to blob");
                const T = yield Pn(C, E, A);
                if (["image/png", "image/jpeg"].includes(E) && S) {
                    const _ = yield Ln(T.slice(0, 33));
                    let P = new Uint8Array(_);
                    return (
                        E === "image/png"
                            ? (P = h(P, S))
                            : E === "image/jpeg" && (P = j(P, S)),
                        d.timeEnd("canvas to blob"),
                        new Blob([P, T.slice(33)], { type: E })
                    );
                }
                return (d.timeEnd("canvas to blob"), T);
            });
        }
        function Ue(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a),
                    { log: d, quality: E, type: A, dpi: S } = c,
                    C = yield Ye(c);
                d.time("canvas to data url");
                let T = C.toDataURL(A, E);
                if (["image/png", "image/jpeg"].includes(A) && S && M && V) {
                    const [_, P] = T.split(",");
                    let N = 0,
                        F = !1;
                    if (A === "image/png") {
                        const H = D(P);
                        H >= 0
                            ? ((N = Math.ceil((H + 28) / 3) * 4), (F = !0))
                            : (N = (33 / 3) * 4);
                    } else A === "image/jpeg" && (N = (18 / 3) * 4);
                    const $ = P.substring(0, N),
                        O = P.substring(N),
                        W = window.atob($),
                        K = new Uint8Array(W.length);
                    for (let H = 0; H < K.length; H++) K[H] = W.charCodeAt(H);
                    const z = A === "image/png" ? h(K, S, F) : j(K, S),
                        ne = window.btoa(String.fromCharCode(...z));
                    T = [_, ",", ne, O].join("");
                }
                return (d.timeEnd("canvas to data url"), T);
            });
        }
        function Gt(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a),
                    { width: d, height: E, ownerDocument: A } = c,
                    S = yield Ue(c),
                    C = Ct(d, E, A),
                    T = C.ownerDocument.createElementNS(
                        C.namespaceURI,
                        "image",
                    );
                return (
                    T.setAttributeNS(null, "href", S),
                    T.setAttributeNS(null, "height", "100%"),
                    T.setAttributeNS(null, "width", "100%"),
                    C.appendChild(T),
                    St(C, c.isEnable("removeControlCharacter"))
                );
            });
        }
        function dr(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a),
                    {
                        ownerDocument: d,
                        width: E,
                        height: A,
                        scale: S,
                        type: C,
                    } = c,
                    T = C === "image/svg+xml" ? yield Gt(c) : yield Ue(c),
                    _ = Oe(T, d);
                return (
                    (_.width = Math.floor(E * S)),
                    (_.height = Math.floor(A * S)),
                    (_.style.width = `${E}px`),
                    (_.style.height = `${A}px`),
                    _
                );
            });
        }
        function hr(e, a) {
            return B(this, null, function* () {
                return Ue(yield Ce(e, w(f({}, a), { type: "image/jpeg" })));
            });
        }
        function gr(e, a) {
            return B(this, null, function* () {
                const c = yield Ce(e, a),
                    d = yield Ye(c);
                return d.getContext("2d").getImageData(0, 0, d.width, d.height)
                    .data;
            });
        }
        function wr(e, a) {
            return B(this, null, function* () {
                return Ue(yield Ce(e, w(f({}, a), { type: "image/png" })));
            });
        }
        function vr(e, a) {
            return B(this, null, function* () {
                return Ue(yield Ce(e, w(f({}, a), { type: "image/webp" })));
            });
        }
        ((r.createContext = Lt),
            (r.destroyContext = Ut),
            (r.domToBlob = fr),
            (r.domToCanvas = Ye),
            (r.domToDataUrl = Ue),
            (r.domToForeignObjectSvg = Kt),
            (r.domToImage = dr),
            (r.domToJpeg = hr),
            (r.domToPixel = gr),
            (r.domToPng = wr),
            (r.domToSvg = Gt),
            (r.domToWebp = vr),
            (r.loadMedia = $e),
            (r.waitUntilLoad = Tt),
            Object.defineProperty(r, Symbol.toStringTag, { value: "Module" }));
    });
})(bt, bt.exports);
var go = bt.exports;
const rt = function (n, t) {
    let s = n;
    const l = Ve[t];
    let u = null,
        i = 0,
        g = null;
    const x = [],
        y = {},
        f = function (m, v) {
            ((i = s * 4 + 17),
                (u = (function (h) {
                    const b = new Array(h);
                    for (let p = 0; p < h; p += 1) {
                        b[p] = new Array(h);
                        for (let k = 0; k < h; k += 1) b[p][k] = null;
                    }
                    return b;
                })(i)),
                w(0, 0),
                w(i - 7, 0),
                w(0, i - 7),
                R(),
                B(),
                X(m, v),
                s >= 7 && j(m),
                g == null && (g = Z(s, l, x)),
                J(g, v));
        },
        w = function (m, v) {
            for (let h = -1; h <= 7; h += 1)
                if (!(m + h <= -1 || i <= m + h))
                    for (let b = -1; b <= 7; b += 1)
                        v + b <= -1 ||
                            i <= v + b ||
                            ((0 <= h && h <= 6 && (b == 0 || b == 6)) ||
                            (0 <= b && b <= 6 && (h == 0 || h == 6)) ||
                            (2 <= h && h <= 4 && 2 <= b && b <= 4)
                                ? (u[m + h][v + b] = !0)
                                : (u[m + h][v + b] = !1));
        },
        L = function () {
            let m = 0,
                v = 0;
            for (let h = 0; h < 8; h += 1) {
                f(!0, h);
                const b = Le.getLostPoint(y);
                (h == 0 || m > b) && ((m = b), (v = h));
            }
            return v;
        },
        B = function () {
            for (let m = 8; m < i - 8; m += 1)
                u[m][6] == null && (u[m][6] = m % 2 == 0);
            for (let m = 8; m < i - 8; m += 1)
                u[6][m] == null && (u[6][m] = m % 2 == 0);
        },
        R = function () {
            const m = Le.getPatternPosition(s);
            for (let v = 0; v < m.length; v += 1)
                for (let h = 0; h < m.length; h += 1) {
                    const b = m[v],
                        p = m[h];
                    if (u[b][p] == null)
                        for (let k = -2; k <= 2; k += 1)
                            for (let D = -2; D <= 2; D += 1)
                                k == -2 ||
                                k == 2 ||
                                D == -2 ||
                                D == 2 ||
                                (k == 0 && D == 0)
                                    ? (u[b + k][p + D] = !0)
                                    : (u[b + k][p + D] = !1);
                }
        },
        j = function (m) {
            const v = Le.getBCHTypeNumber(s);
            for (let h = 0; h < 18; h += 1) {
                const b = !m && ((v >> h) & 1) == 1;
                u[Math.floor(h / 3)][(h % 3) + i - 8 - 3] = b;
            }
            for (let h = 0; h < 18; h += 1) {
                const b = !m && ((v >> h) & 1) == 1;
                u[(h % 3) + i - 8 - 3][Math.floor(h / 3)] = b;
            }
        },
        X = function (m, v) {
            const h = (l << 3) | v,
                b = Le.getBCHTypeInfo(h);
            for (let p = 0; p < 15; p += 1) {
                const k = !m && ((b >> p) & 1) == 1;
                p < 6
                    ? (u[p][8] = k)
                    : p < 8
                      ? (u[p + 1][8] = k)
                      : (u[i - 15 + p][8] = k);
            }
            for (let p = 0; p < 15; p += 1) {
                const k = !m && ((b >> p) & 1) == 1;
                p < 8
                    ? (u[8][i - p - 1] = k)
                    : p < 9
                      ? (u[8][15 - p - 1 + 1] = k)
                      : (u[8][15 - p - 1] = k);
            }
            u[i - 8][8] = !m;
        },
        J = function (m, v) {
            let h = -1,
                b = i - 1,
                p = 7,
                k = 0;
            const D = Le.getMaskFunction(v);
            for (let U = i - 1; U > 0; U -= 2)
                for (U == 6 && (U -= 1); ;) {
                    for (let I = 0; I < 2; I += 1)
                        if (u[b][U - I] == null) {
                            let q = !1;
                            (k < m.length && (q = ((m[k] >>> p) & 1) == 1),
                                D(b, U - I) && (q = !q),
                                (u[b][U - I] = q),
                                (p -= 1),
                                p == -1 && ((k += 1), (p = 7)));
                        }
                    if (((b += h), b < 0 || i <= b)) {
                        ((b -= h), (h = -h));
                        break;
                    }
                }
        },
        Y = function (m, v) {
            let h = 0,
                b = 0,
                p = 0;
            const k = new Array(v.length),
                D = new Array(v.length);
            for (let M = 0; M < v.length; M += 1) {
                const V = v[M].dataCount,
                    G = v[M].totalCount - V;
                ((b = Math.max(b, V)),
                    (p = Math.max(p, G)),
                    (k[M] = new Array(V)));
                for (let te = 0; te < k[M].length; te += 1)
                    k[M][te] = 255 & m.getBuffer()[te + h];
                h += V;
                const me = Le.getErrorCorrectPolynomial(G),
                    he = Ge(k[M], me.getLength() - 1).mod(me);
                D[M] = new Array(me.getLength() - 1);
                for (let te = 0; te < D[M].length; te += 1) {
                    const ue = te + he.getLength() - D[M].length;
                    D[M][te] = ue >= 0 ? he.getAt(ue) : 0;
                }
            }
            let U = 0;
            for (let M = 0; M < v.length; M += 1) U += v[M].totalCount;
            const I = new Array(U);
            let q = 0;
            for (let M = 0; M < b; M += 1)
                for (let V = 0; V < v.length; V += 1)
                    M < k[V].length && ((I[q] = k[V][M]), (q += 1));
            for (let M = 0; M < p; M += 1)
                for (let V = 0; V < v.length; V += 1)
                    M < D[V].length && ((I[q] = D[V][M]), (q += 1));
            return I;
        },
        Z = function (m, v, h) {
            const b = sn.getRSBlocks(m, v),
                p = ln();
            for (let D = 0; D < h.length; D += 1) {
                const U = h[D];
                (p.put(U.getMode(), 4),
                    p.put(U.getLength(), Le.getLengthInBits(U.getMode(), m)),
                    U.write(p));
            }
            let k = 0;
            for (let D = 0; D < b.length; D += 1) k += b[D].dataCount;
            if (p.getLengthInBits() > k * 8)
                throw (
                    "code length overflow. (" +
                    p.getLengthInBits() +
                    ">" +
                    k * 8 +
                    ")"
                );
            for (
                p.getLengthInBits() + 4 <= k * 8 && p.put(0, 4);
                p.getLengthInBits() % 8 != 0;
            )
                p.putBit(!1);
            for (
                ;
                !(
                    p.getLengthInBits() >= k * 8 ||
                    (p.put(236, 8), p.getLengthInBits() >= k * 8)
                );
            )
                p.put(17, 8);
            return Y(p, b);
        };
    ((y.addData = function (m, v) {
        v = v || "Byte";
        let h = null;
        switch (v) {
            case "Numeric":
                h = Yr(m);
                break;
            case "Alphanumeric":
                h = Zr(m);
                break;
            case "Byte":
                h = eo(m);
                break;
            case "Kanji":
                h = to(m);
                break;
            default:
                throw "mode:" + v;
        }
        (x.push(h), (g = null));
    }),
        (y.isDark = function (m, v) {
            if (m < 0 || i <= m || v < 0 || i <= v) throw m + "," + v;
            return u[m][v];
        }),
        (y.getModuleCount = function () {
            return i;
        }),
        (y.make = function () {
            if (s < 1) {
                let m = 1;
                for (; m < 40; m++) {
                    const v = sn.getRSBlocks(m, l),
                        h = ln();
                    for (let p = 0; p < x.length; p++) {
                        const k = x[p];
                        (h.put(k.getMode(), 4),
                            h.put(
                                k.getLength(),
                                Le.getLengthInBits(k.getMode(), m),
                            ),
                            k.write(h));
                    }
                    let b = 0;
                    for (let p = 0; p < v.length; p++) b += v[p].dataCount;
                    if (h.getLengthInBits() <= b * 8) break;
                }
                s = m;
            }
            f(!1, L());
        }),
        (y.createTableTag = function (m, v) {
            ((m = m || 2), (v = typeof v > "u" ? m * 4 : v));
            let h = "";
            ((h += '<table style="'),
                (h += " border-width: 0px; border-style: none;"),
                (h += " border-collapse: collapse;"),
                (h += " padding: 0px; margin: " + v + "px;"),
                (h += '">'),
                (h += "<tbody>"));
            for (let b = 0; b < y.getModuleCount(); b += 1) {
                h += "<tr>";
                for (let p = 0; p < y.getModuleCount(); p += 1)
                    ((h += '<td style="'),
                        (h += " border-width: 0px; border-style: none;"),
                        (h += " border-collapse: collapse;"),
                        (h += " padding: 0px; margin: 0px;"),
                        (h += " width: " + m + "px;"),
                        (h += " height: " + m + "px;"),
                        (h += " background-color: "),
                        (h += y.isDark(b, p) ? "#000000" : "#ffffff"),
                        (h += ";"),
                        (h += '"/>'));
                h += "</tr>";
            }
            return ((h += "</tbody>"), (h += "</table>"), h);
        }),
        (y.createSvgTag = function (m, v, h, b) {
            let p = {};
            (typeof arguments[0] == "object" &&
                ((p = arguments[0]),
                (m = p.cellSize),
                (v = p.margin),
                (h = p.alt),
                (b = p.title)),
                (m = m || 2),
                (v = typeof v > "u" ? m * 4 : v),
                (h = typeof h == "string" ? { text: h } : h || {}),
                (h.text = h.text || null),
                (h.id = h.text ? h.id || "qrcode-description" : null),
                (b = typeof b == "string" ? { text: b } : b || {}),
                (b.text = b.text || null),
                (b.id = b.text ? b.id || "qrcode-title" : null));
            const k = y.getModuleCount() * m + v * 2;
            let D,
                U,
                I,
                q,
                M = "",
                V;
            for (
                V = "l" + m + ",0 0," + m + " -" + m + ",0 0,-" + m + "z ",
                    M +=
                        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',
                    M += p.scalable
                        ? ""
                        : ' width="' + k + 'px" height="' + k + 'px"',
                    M += ' viewBox="0 0 ' + k + " " + k + '" ',
                    M += ' preserveAspectRatio="xMinYMin meet"',
                    M +=
                        b.text || h.text
                            ? ' role="img" aria-labelledby="' +
                              Q([b.id, h.id].join(" ").trim()) +
                              '"'
                            : "",
                    M += ">",
                    M += b.text
                        ? '<title id="' +
                          Q(b.id) +
                          '">' +
                          Q(b.text) +
                          "</title>"
                        : "",
                    M += h.text
                        ? '<description id="' +
                          Q(h.id) +
                          '">' +
                          Q(h.text) +
                          "</description>"
                        : "",
                    M +=
                        '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',
                    M += '<path d="',
                    I = 0;
                I < y.getModuleCount();
                I += 1
            )
                for (q = I * m + v, D = 0; D < y.getModuleCount(); D += 1)
                    y.isDark(I, D) &&
                        ((U = D * m + v), (M += "M" + U + "," + q + V));
            return (
                (M += '" stroke="transparent" fill="black"/>'),
                (M += "</svg>"),
                M
            );
        }),
        (y.createDataURL = function (m, v) {
            ((m = m || 2), (v = typeof v > "u" ? m * 4 : v));
            const h = y.getModuleCount() * m + v * 2,
                b = v,
                p = h - v;
            return io(h, h, function (k, D) {
                if (b <= k && k < p && b <= D && D < p) {
                    const U = Math.floor((k - b) / m),
                        I = Math.floor((D - b) / m);
                    return y.isDark(I, U) ? 0 : 1;
                } else return 1;
            });
        }),
        (y.createImgTag = function (m, v, h) {
            ((m = m || 2), (v = typeof v > "u" ? m * 4 : v));
            const b = y.getModuleCount() * m + v * 2;
            let p = "";
            return (
                (p += "<img"),
                (p += ' src="'),
                (p += y.createDataURL(m, v)),
                (p += '"'),
                (p += ' width="'),
                (p += b),
                (p += '"'),
                (p += ' height="'),
                (p += b),
                (p += '"'),
                h && ((p += ' alt="'), (p += Q(h)), (p += '"')),
                (p += "/>"),
                p
            );
        }));
    const Q = function (m) {
            let v = "";
            for (let h = 0; h < m.length; h += 1) {
                const b = m.charAt(h);
                switch (b) {
                    case "<":
                        v += "&lt;";
                        break;
                    case ">":
                        v += "&gt;";
                        break;
                    case "&":
                        v += "&amp;";
                        break;
                    case '"':
                        v += "&quot;";
                        break;
                    default:
                        v += b;
                        break;
                }
            }
            return v;
        },
        se = function (m) {
            m = typeof m > "u" ? 1 * 2 : m;
            const h = y.getModuleCount() * 1 + m * 2,
                b = m,
                p = h - m;
            let k, D, U, I, q;
            const M = { "██": "█", "█ ": "▀", " █": "▄", "  ": " " },
                V = { "██": "▀", "█ ": "▀", " █": " ", "  ": " " };
            let G = "";
            for (k = 0; k < h; k += 2) {
                for (
                    U = Math.floor((k - b) / 1),
                        I = Math.floor((k + 1 - b) / 1),
                        D = 0;
                    D < h;
                    D += 1
                )
                    ((q = "█"),
                        b <= D &&
                            D < p &&
                            b <= k &&
                            k < p &&
                            y.isDark(U, Math.floor((D - b) / 1)) &&
                            (q = " "),
                        b <= D &&
                        D < p &&
                        b <= k + 1 &&
                        k + 1 < p &&
                        y.isDark(I, Math.floor((D - b) / 1))
                            ? (q += " ")
                            : (q += "█"),
                        (G += m < 1 && k + 1 >= p ? V[q] : M[q]));
                G += `
`;
            }
            return h % 2 && m > 0
                ? G.substring(0, G.length - h - 1) + Array(h + 1).join("▀")
                : G.substring(0, G.length - 1);
        };
    return (
        (y.createASCII = function (m, v) {
            if (((m = m || 1), m < 2)) return se(v);
            ((m -= 1), (v = typeof v > "u" ? m * 2 : v));
            const h = y.getModuleCount() * m + v * 2,
                b = v,
                p = h - v;
            let k, D, U, I;
            const q = Array(m + 1).join("██"),
                M = Array(m + 1).join("  ");
            let V = "",
                G = "";
            for (k = 0; k < h; k += 1) {
                for (U = Math.floor((k - b) / m), G = "", D = 0; D < h; D += 1)
                    ((I = 1),
                        b <= D &&
                            D < p &&
                            b <= k &&
                            k < p &&
                            y.isDark(U, Math.floor((D - b) / m)) &&
                            (I = 0),
                        (G += I ? q : M));
                for (U = 0; U < m; U += 1)
                    V +=
                        G +
                        `
`;
            }
            return V.substring(0, V.length - 1);
        }),
        (y.renderTo2dContext = function (m, v) {
            v = v || 2;
            const h = y.getModuleCount();
            for (let b = 0; b < h; b++)
                for (let p = 0; p < h; p++)
                    ((m.fillStyle = y.isDark(b, p) ? "black" : "white"),
                        m.fillRect(p * v, b * v, v, v));
        }),
        y
    );
};
rt.stringToBytes = function (n) {
    const t = [];
    for (let r = 0; r < n.length; r += 1) {
        const o = n.charCodeAt(r);
        t.push(o & 255);
    }
    return t;
};
rt.createStringToBytes = function (n, t) {
    const r = (function () {
            const s = ro(n),
                l = function () {
                    const g = s.read();
                    if (g == -1) throw "eof";
                    return g;
                };
            let u = 0;
            const i = {};
            for (;;) {
                const g = s.read();
                if (g == -1) break;
                const x = l(),
                    y = l(),
                    f = l(),
                    w = String.fromCharCode((g << 8) | x),
                    L = (y << 8) | f;
                ((i[w] = L), (u += 1));
            }
            if (u != t) throw u + " != " + t;
            return i;
        })(),
        o = "?".charCodeAt(0);
    return function (s) {
        const l = [];
        for (let u = 0; u < s.length; u += 1) {
            const i = s.charCodeAt(u);
            if (i < 128) l.push(i);
            else {
                const g = r[s.charAt(u)];
                typeof g == "number"
                    ? (g & 255) == g
                        ? l.push(g)
                        : (l.push(g >>> 8), l.push(g & 255))
                    : l.push(o);
            }
        }
        return l;
    };
};
const ge = {
        MODE_NUMBER: 1,
        MODE_ALPHA_NUM: 2,
        MODE_8BIT_BYTE: 4,
        MODE_KANJI: 8,
    },
    Ve = { L: 1, M: 0, Q: 3, H: 2 },
    Be = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7,
    },
    Le = (function () {
        const n = [
                [],
                [6, 18],
                [6, 22],
                [6, 26],
                [6, 30],
                [6, 34],
                [6, 22, 38],
                [6, 24, 42],
                [6, 26, 46],
                [6, 28, 50],
                [6, 30, 54],
                [6, 32, 58],
                [6, 34, 62],
                [6, 26, 46, 66],
                [6, 26, 48, 70],
                [6, 26, 50, 74],
                [6, 30, 54, 78],
                [6, 30, 56, 82],
                [6, 30, 58, 86],
                [6, 34, 62, 90],
                [6, 28, 50, 72, 94],
                [6, 26, 50, 74, 98],
                [6, 30, 54, 78, 102],
                [6, 28, 54, 80, 106],
                [6, 32, 58, 84, 110],
                [6, 30, 58, 86, 114],
                [6, 34, 62, 90, 118],
                [6, 26, 50, 74, 98, 122],
                [6, 30, 54, 78, 102, 126],
                [6, 26, 52, 78, 104, 130],
                [6, 30, 56, 82, 108, 134],
                [6, 34, 60, 86, 112, 138],
                [6, 30, 58, 86, 114, 142],
                [6, 34, 62, 90, 118, 146],
                [6, 30, 54, 78, 102, 126, 150],
                [6, 24, 50, 76, 102, 128, 154],
                [6, 28, 54, 80, 106, 132, 158],
                [6, 32, 58, 84, 110, 136, 162],
                [6, 26, 54, 82, 110, 138, 166],
                [6, 30, 58, 86, 114, 142, 170],
            ],
            t = 1335,
            r = 7973,
            o = 21522,
            s = {},
            l = function (u) {
                let i = 0;
                for (; u != 0;) ((i += 1), (u >>>= 1));
                return i;
            };
        return (
            (s.getBCHTypeInfo = function (u) {
                let i = u << 10;
                for (; l(i) - l(t) >= 0;) i ^= t << (l(i) - l(t));
                return ((u << 10) | i) ^ o;
            }),
            (s.getBCHTypeNumber = function (u) {
                let i = u << 12;
                for (; l(i) - l(r) >= 0;) i ^= r << (l(i) - l(r));
                return (u << 12) | i;
            }),
            (s.getPatternPosition = function (u) {
                return n[u - 1];
            }),
            (s.getMaskFunction = function (u) {
                switch (u) {
                    case Be.PATTERN000:
                        return function (i, g) {
                            return (i + g) % 2 == 0;
                        };
                    case Be.PATTERN001:
                        return function (i, g) {
                            return i % 2 == 0;
                        };
                    case Be.PATTERN010:
                        return function (i, g) {
                            return g % 3 == 0;
                        };
                    case Be.PATTERN011:
                        return function (i, g) {
                            return (i + g) % 3 == 0;
                        };
                    case Be.PATTERN100:
                        return function (i, g) {
                            return (
                                (Math.floor(i / 2) + Math.floor(g / 3)) % 2 == 0
                            );
                        };
                    case Be.PATTERN101:
                        return function (i, g) {
                            return ((i * g) % 2) + ((i * g) % 3) == 0;
                        };
                    case Be.PATTERN110:
                        return function (i, g) {
                            return (((i * g) % 2) + ((i * g) % 3)) % 2 == 0;
                        };
                    case Be.PATTERN111:
                        return function (i, g) {
                            return (((i * g) % 3) + ((i + g) % 2)) % 2 == 0;
                        };
                    default:
                        throw "bad maskPattern:" + u;
                }
            }),
            (s.getErrorCorrectPolynomial = function (u) {
                let i = Ge([1], 0);
                for (let g = 0; g < u; g += 1)
                    i = i.multiply(Ge([1, Me.gexp(g)], 0));
                return i;
            }),
            (s.getLengthInBits = function (u, i) {
                if (1 <= i && i < 10)
                    switch (u) {
                        case ge.MODE_NUMBER:
                            return 10;
                        case ge.MODE_ALPHA_NUM:
                            return 9;
                        case ge.MODE_8BIT_BYTE:
                            return 8;
                        case ge.MODE_KANJI:
                            return 8;
                        default:
                            throw "mode:" + u;
                    }
                else if (i < 27)
                    switch (u) {
                        case ge.MODE_NUMBER:
                            return 12;
                        case ge.MODE_ALPHA_NUM:
                            return 11;
                        case ge.MODE_8BIT_BYTE:
                            return 16;
                        case ge.MODE_KANJI:
                            return 10;
                        default:
                            throw "mode:" + u;
                    }
                else if (i < 41)
                    switch (u) {
                        case ge.MODE_NUMBER:
                            return 14;
                        case ge.MODE_ALPHA_NUM:
                            return 13;
                        case ge.MODE_8BIT_BYTE:
                            return 16;
                        case ge.MODE_KANJI:
                            return 12;
                        default:
                            throw "mode:" + u;
                    }
                else throw "type:" + i;
            }),
            (s.getLostPoint = function (u) {
                const i = u.getModuleCount();
                let g = 0;
                for (let f = 0; f < i; f += 1)
                    for (let w = 0; w < i; w += 1) {
                        let L = 0;
                        const B = u.isDark(f, w);
                        for (let R = -1; R <= 1; R += 1)
                            if (!(f + R < 0 || i <= f + R))
                                for (let j = -1; j <= 1; j += 1)
                                    w + j < 0 ||
                                        i <= w + j ||
                                        (R == 0 && j == 0) ||
                                        (B == u.isDark(f + R, w + j) &&
                                            (L += 1));
                        L > 5 && (g += 3 + L - 5);
                    }
                for (let f = 0; f < i - 1; f += 1)
                    for (let w = 0; w < i - 1; w += 1) {
                        let L = 0;
                        (u.isDark(f, w) && (L += 1),
                            u.isDark(f + 1, w) && (L += 1),
                            u.isDark(f, w + 1) && (L += 1),
                            u.isDark(f + 1, w + 1) && (L += 1),
                            (L == 0 || L == 4) && (g += 3));
                    }
                for (let f = 0; f < i; f += 1)
                    for (let w = 0; w < i - 6; w += 1)
                        u.isDark(f, w) &&
                            !u.isDark(f, w + 1) &&
                            u.isDark(f, w + 2) &&
                            u.isDark(f, w + 3) &&
                            u.isDark(f, w + 4) &&
                            !u.isDark(f, w + 5) &&
                            u.isDark(f, w + 6) &&
                            (g += 40);
                for (let f = 0; f < i; f += 1)
                    for (let w = 0; w < i - 6; w += 1)
                        u.isDark(w, f) &&
                            !u.isDark(w + 1, f) &&
                            u.isDark(w + 2, f) &&
                            u.isDark(w + 3, f) &&
                            u.isDark(w + 4, f) &&
                            !u.isDark(w + 5, f) &&
                            u.isDark(w + 6, f) &&
                            (g += 40);
                let x = 0;
                for (let f = 0; f < i; f += 1)
                    for (let w = 0; w < i; w += 1) u.isDark(w, f) && (x += 1);
                const y = Math.abs((100 * x) / i / i - 50) / 5;
                return ((g += y * 10), g);
            }),
            s
        );
    })(),
    Me = (function () {
        const n = new Array(256),
            t = new Array(256);
        for (let o = 0; o < 8; o += 1) n[o] = 1 << o;
        for (let o = 8; o < 256; o += 1)
            n[o] = n[o - 4] ^ n[o - 5] ^ n[o - 6] ^ n[o - 8];
        for (let o = 0; o < 255; o += 1) t[n[o]] = o;
        const r = {};
        return (
            (r.glog = function (o) {
                if (o < 1) throw "glog(" + o + ")";
                return t[o];
            }),
            (r.gexp = function (o) {
                for (; o < 0;) o += 255;
                for (; o >= 256;) o -= 255;
                return n[o];
            }),
            r
        );
    })(),
    Ge = function (n, t) {
        if (typeof n.length > "u") throw n.length + "/" + t;
        const r = (function () {
                let s = 0;
                for (; s < n.length && n[s] == 0;) s += 1;
                const l = new Array(n.length - s + t);
                for (let u = 0; u < n.length - s; u += 1) l[u] = n[u + s];
                return l;
            })(),
            o = {};
        return (
            (o.getAt = function (s) {
                return r[s];
            }),
            (o.getLength = function () {
                return r.length;
            }),
            (o.multiply = function (s) {
                const l = new Array(o.getLength() + s.getLength() - 1);
                for (let u = 0; u < o.getLength(); u += 1)
                    for (let i = 0; i < s.getLength(); i += 1)
                        l[u + i] ^= Me.gexp(
                            Me.glog(o.getAt(u)) + Me.glog(s.getAt(i)),
                        );
                return Ge(l, 0);
            }),
            (o.mod = function (s) {
                if (o.getLength() - s.getLength() < 0) return o;
                const l = Me.glog(o.getAt(0)) - Me.glog(s.getAt(0)),
                    u = new Array(o.getLength());
                for (let i = 0; i < o.getLength(); i += 1) u[i] = o.getAt(i);
                for (let i = 0; i < s.getLength(); i += 1)
                    u[i] ^= Me.gexp(Me.glog(s.getAt(i)) + l);
                return Ge(u, 0).mod(s);
            }),
            o
        );
    },
    sn = (function () {
        const n = [
                [1, 26, 19],
                [1, 26, 16],
                [1, 26, 13],
                [1, 26, 9],
                [1, 44, 34],
                [1, 44, 28],
                [1, 44, 22],
                [1, 44, 16],
                [1, 70, 55],
                [1, 70, 44],
                [2, 35, 17],
                [2, 35, 13],
                [1, 100, 80],
                [2, 50, 32],
                [2, 50, 24],
                [4, 25, 9],
                [1, 134, 108],
                [2, 67, 43],
                [2, 33, 15, 2, 34, 16],
                [2, 33, 11, 2, 34, 12],
                [2, 86, 68],
                [4, 43, 27],
                [4, 43, 19],
                [4, 43, 15],
                [2, 98, 78],
                [4, 49, 31],
                [2, 32, 14, 4, 33, 15],
                [4, 39, 13, 1, 40, 14],
                [2, 121, 97],
                [2, 60, 38, 2, 61, 39],
                [4, 40, 18, 2, 41, 19],
                [4, 40, 14, 2, 41, 15],
                [2, 146, 116],
                [3, 58, 36, 2, 59, 37],
                [4, 36, 16, 4, 37, 17],
                [4, 36, 12, 4, 37, 13],
                [2, 86, 68, 2, 87, 69],
                [4, 69, 43, 1, 70, 44],
                [6, 43, 19, 2, 44, 20],
                [6, 43, 15, 2, 44, 16],
                [4, 101, 81],
                [1, 80, 50, 4, 81, 51],
                [4, 50, 22, 4, 51, 23],
                [3, 36, 12, 8, 37, 13],
                [2, 116, 92, 2, 117, 93],
                [6, 58, 36, 2, 59, 37],
                [4, 46, 20, 6, 47, 21],
                [7, 42, 14, 4, 43, 15],
                [4, 133, 107],
                [8, 59, 37, 1, 60, 38],
                [8, 44, 20, 4, 45, 21],
                [12, 33, 11, 4, 34, 12],
                [3, 145, 115, 1, 146, 116],
                [4, 64, 40, 5, 65, 41],
                [11, 36, 16, 5, 37, 17],
                [11, 36, 12, 5, 37, 13],
                [5, 109, 87, 1, 110, 88],
                [5, 65, 41, 5, 66, 42],
                [5, 54, 24, 7, 55, 25],
                [11, 36, 12, 7, 37, 13],
                [5, 122, 98, 1, 123, 99],
                [7, 73, 45, 3, 74, 46],
                [15, 43, 19, 2, 44, 20],
                [3, 45, 15, 13, 46, 16],
                [1, 135, 107, 5, 136, 108],
                [10, 74, 46, 1, 75, 47],
                [1, 50, 22, 15, 51, 23],
                [2, 42, 14, 17, 43, 15],
                [5, 150, 120, 1, 151, 121],
                [9, 69, 43, 4, 70, 44],
                [17, 50, 22, 1, 51, 23],
                [2, 42, 14, 19, 43, 15],
                [3, 141, 113, 4, 142, 114],
                [3, 70, 44, 11, 71, 45],
                [17, 47, 21, 4, 48, 22],
                [9, 39, 13, 16, 40, 14],
                [3, 135, 107, 5, 136, 108],
                [3, 67, 41, 13, 68, 42],
                [15, 54, 24, 5, 55, 25],
                [15, 43, 15, 10, 44, 16],
                [4, 144, 116, 4, 145, 117],
                [17, 68, 42],
                [17, 50, 22, 6, 51, 23],
                [19, 46, 16, 6, 47, 17],
                [2, 139, 111, 7, 140, 112],
                [17, 74, 46],
                [7, 54, 24, 16, 55, 25],
                [34, 37, 13],
                [4, 151, 121, 5, 152, 122],
                [4, 75, 47, 14, 76, 48],
                [11, 54, 24, 14, 55, 25],
                [16, 45, 15, 14, 46, 16],
                [6, 147, 117, 4, 148, 118],
                [6, 73, 45, 14, 74, 46],
                [11, 54, 24, 16, 55, 25],
                [30, 46, 16, 2, 47, 17],
                [8, 132, 106, 4, 133, 107],
                [8, 75, 47, 13, 76, 48],
                [7, 54, 24, 22, 55, 25],
                [22, 45, 15, 13, 46, 16],
                [10, 142, 114, 2, 143, 115],
                [19, 74, 46, 4, 75, 47],
                [28, 50, 22, 6, 51, 23],
                [33, 46, 16, 4, 47, 17],
                [8, 152, 122, 4, 153, 123],
                [22, 73, 45, 3, 74, 46],
                [8, 53, 23, 26, 54, 24],
                [12, 45, 15, 28, 46, 16],
                [3, 147, 117, 10, 148, 118],
                [3, 73, 45, 23, 74, 46],
                [4, 54, 24, 31, 55, 25],
                [11, 45, 15, 31, 46, 16],
                [7, 146, 116, 7, 147, 117],
                [21, 73, 45, 7, 74, 46],
                [1, 53, 23, 37, 54, 24],
                [19, 45, 15, 26, 46, 16],
                [5, 145, 115, 10, 146, 116],
                [19, 75, 47, 10, 76, 48],
                [15, 54, 24, 25, 55, 25],
                [23, 45, 15, 25, 46, 16],
                [13, 145, 115, 3, 146, 116],
                [2, 74, 46, 29, 75, 47],
                [42, 54, 24, 1, 55, 25],
                [23, 45, 15, 28, 46, 16],
                [17, 145, 115],
                [10, 74, 46, 23, 75, 47],
                [10, 54, 24, 35, 55, 25],
                [19, 45, 15, 35, 46, 16],
                [17, 145, 115, 1, 146, 116],
                [14, 74, 46, 21, 75, 47],
                [29, 54, 24, 19, 55, 25],
                [11, 45, 15, 46, 46, 16],
                [13, 145, 115, 6, 146, 116],
                [14, 74, 46, 23, 75, 47],
                [44, 54, 24, 7, 55, 25],
                [59, 46, 16, 1, 47, 17],
                [12, 151, 121, 7, 152, 122],
                [12, 75, 47, 26, 76, 48],
                [39, 54, 24, 14, 55, 25],
                [22, 45, 15, 41, 46, 16],
                [6, 151, 121, 14, 152, 122],
                [6, 75, 47, 34, 76, 48],
                [46, 54, 24, 10, 55, 25],
                [2, 45, 15, 64, 46, 16],
                [17, 152, 122, 4, 153, 123],
                [29, 74, 46, 14, 75, 47],
                [49, 54, 24, 10, 55, 25],
                [24, 45, 15, 46, 46, 16],
                [4, 152, 122, 18, 153, 123],
                [13, 74, 46, 32, 75, 47],
                [48, 54, 24, 14, 55, 25],
                [42, 45, 15, 32, 46, 16],
                [20, 147, 117, 4, 148, 118],
                [40, 75, 47, 7, 76, 48],
                [43, 54, 24, 22, 55, 25],
                [10, 45, 15, 67, 46, 16],
                [19, 148, 118, 6, 149, 119],
                [18, 75, 47, 31, 76, 48],
                [34, 54, 24, 34, 55, 25],
                [20, 45, 15, 61, 46, 16],
            ],
            t = function (s, l) {
                const u = {};
                return ((u.totalCount = s), (u.dataCount = l), u);
            },
            r = {},
            o = function (s, l) {
                switch (l) {
                    case Ve.L:
                        return n[(s - 1) * 4 + 0];
                    case Ve.M:
                        return n[(s - 1) * 4 + 1];
                    case Ve.Q:
                        return n[(s - 1) * 4 + 2];
                    case Ve.H:
                        return n[(s - 1) * 4 + 3];
                    default:
                        return;
                }
            };
        return (
            (r.getRSBlocks = function (s, l) {
                const u = o(s, l);
                if (typeof u > "u")
                    throw (
                        "bad rs block @ typeNumber:" +
                        s +
                        "/errorCorrectionLevel:" +
                        l
                    );
                const i = u.length / 3,
                    g = [];
                for (let x = 0; x < i; x += 1) {
                    const y = u[x * 3 + 0],
                        f = u[x * 3 + 1],
                        w = u[x * 3 + 2];
                    for (let L = 0; L < y; L += 1) g.push(t(f, w));
                }
                return g;
            }),
            r
        );
    })(),
    ln = function () {
        const n = [];
        let t = 0;
        const r = {};
        return (
            (r.getBuffer = function () {
                return n;
            }),
            (r.getAt = function (o) {
                const s = Math.floor(o / 8);
                return ((n[s] >>> (7 - (o % 8))) & 1) == 1;
            }),
            (r.put = function (o, s) {
                for (let l = 0; l < s; l += 1)
                    r.putBit(((o >>> (s - l - 1)) & 1) == 1);
            }),
            (r.getLengthInBits = function () {
                return t;
            }),
            (r.putBit = function (o) {
                const s = Math.floor(t / 8);
                (n.length <= s && n.push(0),
                    o && (n[s] |= 128 >>> (t % 8)),
                    (t += 1));
            }),
            r
        );
    },
    Yr = function (n) {
        const t = ge.MODE_NUMBER,
            r = n,
            o = {};
        ((o.getMode = function () {
            return t;
        }),
            (o.getLength = function (u) {
                return r.length;
            }),
            (o.write = function (u) {
                const i = r;
                let g = 0;
                for (; g + 2 < i.length;)
                    (u.put(s(i.substring(g, g + 3)), 10), (g += 3));
                g < i.length &&
                    (i.length - g == 1
                        ? u.put(s(i.substring(g, g + 1)), 4)
                        : i.length - g == 2 &&
                          u.put(s(i.substring(g, g + 2)), 7));
            }));
        const s = function (u) {
                let i = 0;
                for (let g = 0; g < u.length; g += 1)
                    i = i * 10 + l(u.charAt(g));
                return i;
            },
            l = function (u) {
                if ("0" <= u && u <= "9")
                    return u.charCodeAt(0) - "0".charCodeAt(0);
                throw "illegal char :" + u;
            };
        return o;
    },
    Zr = function (n) {
        const t = ge.MODE_ALPHA_NUM,
            r = n,
            o = {};
        ((o.getMode = function () {
            return t;
        }),
            (o.getLength = function (l) {
                return r.length;
            }),
            (o.write = function (l) {
                const u = r;
                let i = 0;
                for (; i + 1 < u.length;)
                    (l.put(s(u.charAt(i)) * 45 + s(u.charAt(i + 1)), 11),
                        (i += 2));
                i < u.length && l.put(s(u.charAt(i)), 6);
            }));
        const s = function (l) {
            if ("0" <= l && l <= "9")
                return l.charCodeAt(0) - "0".charCodeAt(0);
            if ("A" <= l && l <= "Z")
                return l.charCodeAt(0) - "A".charCodeAt(0) + 10;
            switch (l) {
                case " ":
                    return 36;
                case "$":
                    return 37;
                case "%":
                    return 38;
                case "*":
                    return 39;
                case "+":
                    return 40;
                case "-":
                    return 41;
                case ".":
                    return 42;
                case "/":
                    return 43;
                case ":":
                    return 44;
                default:
                    throw "illegal char :" + l;
            }
        };
        return o;
    },
    eo = function (n) {
        const t = ge.MODE_8BIT_BYTE,
            r = rt.stringToBytes(n),
            o = {};
        return (
            (o.getMode = function () {
                return t;
            }),
            (o.getLength = function (s) {
                return r.length;
            }),
            (o.write = function (s) {
                for (let l = 0; l < r.length; l += 1) s.put(r[l], 8);
            }),
            o
        );
    },
    to = function (n) {
        const t = ge.MODE_KANJI,
            r = rt.stringToBytes;
        (function (l, u) {
            const i = r(l);
            if (i.length != 2 || ((i[0] << 8) | i[1]) != u)
                throw "sjis not supported.";
        })("友", 38726);
        const o = r(n),
            s = {};
        return (
            (s.getMode = function () {
                return t;
            }),
            (s.getLength = function (l) {
                return ~~(o.length / 2);
            }),
            (s.write = function (l) {
                const u = o;
                let i = 0;
                for (; i + 1 < u.length;) {
                    let g = ((255 & u[i]) << 8) | (255 & u[i + 1]);
                    if (33088 <= g && g <= 40956) g -= 33088;
                    else if (57408 <= g && g <= 60351) g -= 49472;
                    else throw "illegal char at " + (i + 1) + "/" + g;
                    ((g = ((g >>> 8) & 255) * 192 + (g & 255)),
                        l.put(g, 13),
                        (i += 2));
                }
                if (i < u.length) throw "illegal char at " + (i + 1);
            }),
            s
        );
    },
    mn = function () {
        const n = [],
            t = {};
        return (
            (t.writeByte = function (r) {
                n.push(r & 255);
            }),
            (t.writeShort = function (r) {
                (t.writeByte(r), t.writeByte(r >>> 8));
            }),
            (t.writeBytes = function (r, o, s) {
                ((o = o || 0), (s = s || r.length));
                for (let l = 0; l < s; l += 1) t.writeByte(r[l + o]);
            }),
            (t.writeString = function (r) {
                for (let o = 0; o < r.length; o += 1)
                    t.writeByte(r.charCodeAt(o));
            }),
            (t.toByteArray = function () {
                return n;
            }),
            (t.toString = function () {
                let r = "";
                r += "[";
                for (let o = 0; o < n.length; o += 1)
                    (o > 0 && (r += ","), (r += n[o]));
                return ((r += "]"), r);
            }),
            t
        );
    },
    no = function () {
        let n = 0,
            t = 0,
            r = 0,
            o = "";
        const s = {},
            l = function (i) {
                o += String.fromCharCode(u(i & 63));
            },
            u = function (i) {
                if (i < 0) throw "n:" + i;
                if (i < 26) return 65 + i;
                if (i < 52) return 97 + (i - 26);
                if (i < 62) return 48 + (i - 52);
                if (i == 62) return 43;
                if (i == 63) return 47;
                throw "n:" + i;
            };
        return (
            (s.writeByte = function (i) {
                for (n = (n << 8) | (i & 255), t += 8, r += 1; t >= 6;)
                    (l(n >>> (t - 6)), (t -= 6));
            }),
            (s.flush = function () {
                if (
                    (t > 0 && (l(n << (6 - t)), (n = 0), (t = 0)), r % 3 != 0)
                ) {
                    const i = 3 - (r % 3);
                    for (let g = 0; g < i; g += 1) o += "=";
                }
            }),
            (s.toString = function () {
                return o;
            }),
            s
        );
    },
    ro = function (n) {
        const t = n;
        let r = 0,
            o = 0,
            s = 0;
        const l = {};
        l.read = function () {
            for (; s < 8;) {
                if (r >= t.length) {
                    if (s == 0) return -1;
                    throw "unexpected end of file./" + s;
                }
                const g = t.charAt(r);
                if (((r += 1), g == "=")) return ((s = 0), -1);
                if (g.match(/^\s$/)) continue;
                ((o = (o << 6) | u(g.charCodeAt(0))), (s += 6));
            }
            const i = (o >>> (s - 8)) & 255;
            return ((s -= 8), i);
        };
        const u = function (i) {
            if (65 <= i && i <= 90) return i - 65;
            if (97 <= i && i <= 122) return i - 97 + 26;
            if (48 <= i && i <= 57) return i - 48 + 52;
            if (i == 43) return 62;
            if (i == 47) return 63;
            throw "c:" + i;
        };
        return l;
    },
    oo = function (n, t) {
        const r = n,
            o = t,
            s = new Array(n * t),
            l = {};
        ((l.setPixel = function (x, y, f) {
            s[y * r + x] = f;
        }),
            (l.write = function (x) {
                (x.writeString("GIF87a"),
                    x.writeShort(r),
                    x.writeShort(o),
                    x.writeByte(128),
                    x.writeByte(0),
                    x.writeByte(0),
                    x.writeByte(0),
                    x.writeByte(0),
                    x.writeByte(0),
                    x.writeByte(255),
                    x.writeByte(255),
                    x.writeByte(255),
                    x.writeString(","),
                    x.writeShort(0),
                    x.writeShort(0),
                    x.writeShort(r),
                    x.writeShort(o),
                    x.writeByte(0));
                const y = 2,
                    f = i(y);
                x.writeByte(y);
                let w = 0;
                for (; f.length - w > 255;)
                    (x.writeByte(255), x.writeBytes(f, w, 255), (w += 255));
                (x.writeByte(f.length - w),
                    x.writeBytes(f, w, f.length - w),
                    x.writeByte(0),
                    x.writeString(";"));
            }));
        const u = function (x) {
                const y = x;
                let f = 0,
                    w = 0;
                const L = {};
                return (
                    (L.write = function (B, R) {
                        if (B >>> R) throw "length over";
                        for (; f + R >= 8;)
                            (y.writeByte(255 & ((B << f) | w)),
                                (R -= 8 - f),
                                (B >>>= 8 - f),
                                (w = 0),
                                (f = 0));
                        ((w = (B << f) | w), (f = f + R));
                    }),
                    (L.flush = function () {
                        f > 0 && y.writeByte(w);
                    }),
                    L
                );
            },
            i = function (x) {
                const y = 1 << x,
                    f = (1 << x) + 1;
                let w = x + 1;
                const L = g();
                for (let J = 0; J < y; J += 1) L.add(String.fromCharCode(J));
                (L.add(String.fromCharCode(y)), L.add(String.fromCharCode(f)));
                const B = mn(),
                    R = u(B);
                R.write(y, w);
                let j = 0,
                    X = String.fromCharCode(s[j]);
                for (j += 1; j < s.length;) {
                    const J = String.fromCharCode(s[j]);
                    ((j += 1),
                        L.contains(X + J)
                            ? (X = X + J)
                            : (R.write(L.indexOf(X), w),
                              L.size() < 4095 &&
                                  (L.size() == 1 << w && (w += 1),
                                  L.add(X + J)),
                              (X = J)));
                }
                return (
                    R.write(L.indexOf(X), w),
                    R.write(f, w),
                    R.flush(),
                    B.toByteArray()
                );
            },
            g = function () {
                const x = {};
                let y = 0;
                const f = {};
                return (
                    (f.add = function (w) {
                        if (f.contains(w)) throw "dup key:" + w;
                        ((x[w] = y), (y += 1));
                    }),
                    (f.size = function () {
                        return y;
                    }),
                    (f.indexOf = function (w) {
                        return x[w];
                    }),
                    (f.contains = function (w) {
                        return typeof x[w] < "u";
                    }),
                    f
                );
            };
        return l;
    },
    io = function (n, t, r) {
        const o = oo(n, t);
        for (let i = 0; i < t; i += 1)
            for (let g = 0; g < n; g += 1) o.setPixel(g, i, r(g, i));
        const s = mn();
        o.write(s);
        const l = no(),
            u = s.toByteArray();
        for (let i = 0; i < u.length; i += 1) l.writeByte(u[i]);
        return (l.flush(), "data:image/gif;base64," + l);
    },
    ao = tt("App", {
        web: () =>
            br(() => Promise.resolve().then(() => lo), void 0).then(
                (n) => new n.AppWeb(),
            ),
    }),
    wo = Object.freeze(
        Object.defineProperty(
            { __proto__: null, App: ao },
            Symbol.toStringTag,
            { value: "Module" },
        ),
    );
class so extends nt {
    constructor() {
        (super(),
            (this.handleVisibilityChange = () => {
                const t = { isActive: document.hidden !== !0 };
                (this.notifyListeners("appStateChange", t),
                    document.hidden
                        ? this.notifyListeners("pause", null)
                        : this.notifyListeners("resume", null));
            }),
            document.addEventListener(
                "visibilitychange",
                this.handleVisibilityChange,
                !1,
            ));
    }
    exitApp() {
        throw this.unimplemented("Not implemented on web.");
    }
    async getInfo() {
        throw this.unimplemented("Not implemented on web.");
    }
    async getLaunchUrl() {
        return { url: "" };
    }
    async getState() {
        return { isActive: document.hidden !== !0 };
    }
    async minimizeApp() {
        throw this.unimplemented("Not implemented on web.");
    }
    async toggleBackButtonHandler() {
        throw this.unimplemented("Not implemented on web.");
    }
    async getAppLanguage() {
        return { value: navigator.language.split("-")[0].toLowerCase() };
    }
}
const lo = Object.freeze(
    Object.defineProperty({ __proto__: null, AppWeb: so }, Symbol.toStringTag, {
        value: "Module",
    }),
);
export {
    pt as C,
    br as _,
    Ir as a,
    go as b,
    mr as c,
    _r as d,
    ho as e,
    wo as f,
    co as g,
    Nr as i,
    rt as q,
    tt as r,
    en as s,
    fo as u,
    uo as z,
};
