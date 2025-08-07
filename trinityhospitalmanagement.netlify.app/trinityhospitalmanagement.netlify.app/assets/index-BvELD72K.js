(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
    new MutationObserver(l => {
        for (const i of l)
            if (i.type === "childList")
                for (const a of i.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && r(a)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(l) {
        const i = {};
        return l.integrity && (i.integrity = l.integrity), l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy), l.crossOrigin === "use-credentials" ? i.credentials = "include" : l.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i
    }

    function r(l) {
        if (l.ep) return;
        l.ep = !0;
        const i = n(l);
        fetch(l.href, i)
    }
})();
var qo = {
        exports: {}
    },
    Il = {},
    eu = {
        exports: {}
    },
    T = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wr = Symbol.for("react.element"),
    Td = Symbol.for("react.portal"),
    zd = Symbol.for("react.fragment"),
    Dd = Symbol.for("react.strict_mode"),
    Ad = Symbol.for("react.profiler"),
    Id = Symbol.for("react.provider"),
    Od = Symbol.for("react.context"),
    Fd = Symbol.for("react.forward_ref"),
    $d = Symbol.for("react.suspense"),
    Ud = Symbol.for("react.memo"),
    Hd = Symbol.for("react.lazy"),
    _a = Symbol.iterator;

function Bd(e) {
    return e === null || typeof e != "object" ? null : (e = _a && e[_a] || e["@@iterator"], typeof e == "function" ? e : null)
}
var tu = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    nu = Object.assign,
    ru = {};

function kn(e, t, n) {
    this.props = e, this.context = t, this.refs = ru, this.updater = n || tu
}
kn.prototype.isReactComponent = {};
kn.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
kn.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function lu() {}
lu.prototype = kn.prototype;

function Ri(e, t, n) {
    this.props = e, this.context = t, this.refs = ru, this.updater = n || tu
}
var Mi = Ri.prototype = new lu;
Mi.constructor = Ri;
nu(Mi, kn.prototype);
Mi.isPureReactComponent = !0;
var Ta = Array.isArray,
    su = Object.prototype.hasOwnProperty,
    Li = {
        current: null
    },
    iu = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function au(e, t, n) {
    var r, l = {},
        i = null,
        a = null;
    if (t != null)
        for (r in t.ref !== void 0 && (a = t.ref), t.key !== void 0 && (i = "" + t.key), t) su.call(t, r) && !iu.hasOwnProperty(r) && (l[r] = t[r]);
    var o = arguments.length - 2;
    if (o === 1) l.children = n;
    else if (1 < o) {
        for (var u = Array(o), c = 0; c < o; c++) u[c] = arguments[c + 2];
        l.children = u
    }
    if (e && e.defaultProps)
        for (r in o = e.defaultProps, o) l[r] === void 0 && (l[r] = o[r]);
    return {
        $$typeof: wr,
        type: e,
        key: i,
        ref: a,
        props: l,
        _owner: Li.current
    }
}

function Vd(e, t) {
    return {
        $$typeof: wr,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function _i(e) {
    return typeof e == "object" && e !== null && e.$$typeof === wr
}

function Wd(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var za = /\/+/g;

function ss(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Wd("" + e.key) : t.toString(36)
}

function Gr(e, t, n, r, l) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var a = !1;
    if (e === null) a = !0;
    else switch (i) {
        case "string":
        case "number":
            a = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case wr:
                case Td:
                    a = !0
            }
    }
    if (a) return a = e, l = l(a), e = r === "" ? "." + ss(a, 0) : r, Ta(l) ? (n = "", e != null && (n = e.replace(za, "$&/") + "/"), Gr(l, t, n, "", function(c) {
        return c
    })) : l != null && (_i(l) && (l = Vd(l, n + (!l.key || a && a.key === l.key ? "" : ("" + l.key).replace(za, "$&/") + "/") + e)), t.push(l)), 1;
    if (a = 0, r = r === "" ? "." : r + ":", Ta(e))
        for (var o = 0; o < e.length; o++) {
            i = e[o];
            var u = r + ss(i, o);
            a += Gr(i, t, n, u, l)
        } else if (u = Bd(e), typeof u == "function")
            for (e = u.call(e), o = 0; !(i = e.next()).done;) i = i.value, u = r + ss(i, o++), a += Gr(i, t, n, u, l);
        else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return a
}

function Lr(e, t, n) {
    if (e == null) return e;
    var r = [],
        l = 0;
    return Gr(e, r, "", "", function(i) {
        return t.call(n, i, l++)
    }), r
}

function Qd(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var de = {
        current: null
    },
    Xr = {
        transition: null
    },
    Kd = {
        ReactCurrentDispatcher: de,
        ReactCurrentBatchConfig: Xr,
        ReactCurrentOwner: Li
    };

function ou() {
    throw Error("act(...) is not supported in production builds of React.")
}
T.Children = {
    map: Lr,
    forEach: function(e, t, n) {
        Lr(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return Lr(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return Lr(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!_i(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
T.Component = kn;
T.Fragment = zd;
T.Profiler = Ad;
T.PureComponent = Ri;
T.StrictMode = Dd;
T.Suspense = $d;
T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kd;
T.act = ou;
T.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = nu({}, e.props),
        l = e.key,
        i = e.ref,
        a = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref, a = Li.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var o = e.type.defaultProps;
        for (u in t) su.call(t, u) && !iu.hasOwnProperty(u) && (r[u] = t[u] === void 0 && o !== void 0 ? o[u] : t[u])
    }
    var u = arguments.length - 2;
    if (u === 1) r.children = n;
    else if (1 < u) {
        o = Array(u);
        for (var c = 0; c < u; c++) o[c] = arguments[c + 2];
        r.children = o
    }
    return {
        $$typeof: wr,
        type: e.type,
        key: l,
        ref: i,
        props: r,
        _owner: a
    }
};
T.createContext = function(e) {
    return e = {
        $$typeof: Od,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: Id,
        _context: e
    }, e.Consumer = e
};
T.createElement = au;
T.createFactory = function(e) {
    var t = au.bind(null, e);
    return t.type = e, t
};
T.createRef = function() {
    return {
        current: null
    }
};
T.forwardRef = function(e) {
    return {
        $$typeof: Fd,
        render: e
    }
};
T.isValidElement = _i;
T.lazy = function(e) {
    return {
        $$typeof: Hd,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Qd
    }
};
T.memo = function(e, t) {
    return {
        $$typeof: Ud,
        type: e,
        compare: t === void 0 ? null : t
    }
};
T.startTransition = function(e) {
    var t = Xr.transition;
    Xr.transition = {};
    try {
        e()
    } finally {
        Xr.transition = t
    }
};
T.unstable_act = ou;
T.useCallback = function(e, t) {
    return de.current.useCallback(e, t)
};
T.useContext = function(e) {
    return de.current.useContext(e)
};
T.useDebugValue = function() {};
T.useDeferredValue = function(e) {
    return de.current.useDeferredValue(e)
};
T.useEffect = function(e, t) {
    return de.current.useEffect(e, t)
};
T.useId = function() {
    return de.current.useId()
};
T.useImperativeHandle = function(e, t, n) {
    return de.current.useImperativeHandle(e, t, n)
};
T.useInsertionEffect = function(e, t) {
    return de.current.useInsertionEffect(e, t)
};
T.useLayoutEffect = function(e, t) {
    return de.current.useLayoutEffect(e, t)
};
T.useMemo = function(e, t) {
    return de.current.useMemo(e, t)
};
T.useReducer = function(e, t, n) {
    return de.current.useReducer(e, t, n)
};
T.useRef = function(e) {
    return de.current.useRef(e)
};
T.useState = function(e) {
    return de.current.useState(e)
};
T.useSyncExternalStore = function(e, t, n) {
    return de.current.useSyncExternalStore(e, t, n)
};
T.useTransition = function() {
    return de.current.useTransition()
};
T.version = "18.3.1";
eu.exports = T;
var y = eu.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yd = y,
    Gd = Symbol.for("react.element"),
    Xd = Symbol.for("react.fragment"),
    Jd = Object.prototype.hasOwnProperty,
    Zd = Yd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    qd = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function uu(e, t, n) {
    var r, l = {},
        i = null,
        a = null;
    n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (a = t.ref);
    for (r in t) Jd.call(t, r) && !qd.hasOwnProperty(r) && (l[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
    return {
        $$typeof: Gd,
        type: e,
        key: i,
        ref: a,
        props: l,
        _owner: Zd.current
    }
}
Il.Fragment = Xd;
Il.jsx = uu;
Il.jsxs = uu;
qo.exports = Il;
var s = qo.exports,
    cu = {
        exports: {}
    },
    ke = {},
    du = {
        exports: {}
    },
    mu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(C, L) {
        var _ = C.length;
        C.push(L);
        e: for (; 0 < _;) {
            var Y = _ - 1 >>> 1,
                q = C[Y];
            if (0 < l(q, L)) C[Y] = L, C[_] = q, _ = Y;
            else break e
        }
    }

    function n(C) {
        return C.length === 0 ? null : C[0]
    }

    function r(C) {
        if (C.length === 0) return null;
        var L = C[0],
            _ = C.pop();
        if (_ !== L) {
            C[0] = _;
            e: for (var Y = 0, q = C.length, Rr = q >>> 1; Y < Rr;) {
                var Rt = 2 * (Y + 1) - 1,
                    ls = C[Rt],
                    Mt = Rt + 1,
                    Mr = C[Mt];
                if (0 > l(ls, _)) Mt < q && 0 > l(Mr, ls) ? (C[Y] = Mr, C[Mt] = _, Y = Mt) : (C[Y] = ls, C[Rt] = _, Y = Rt);
                else if (Mt < q && 0 > l(Mr, _)) C[Y] = Mr, C[Mt] = _, Y = Mt;
                else break e
            }
        }
        return L
    }

    function l(C, L) {
        var _ = C.sortIndex - L.sortIndex;
        return _ !== 0 ? _ : C.id - L.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var a = Date,
            o = a.now();
        e.unstable_now = function() {
            return a.now() - o
        }
    }
    var u = [],
        c = [],
        p = 1,
        h = null,
        f = 3,
        v = !1,
        g = !1,
        w = !1,
        b = typeof setTimeout == "function" ? setTimeout : null,
        m = typeof clearTimeout == "function" ? clearTimeout : null,
        d = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function x(C) {
        for (var L = n(c); L !== null;) {
            if (L.callback === null) r(c);
            else if (L.startTime <= C) r(c), L.sortIndex = L.expirationTime, t(u, L);
            else break;
            L = n(c)
        }
    }

    function j(C) {
        if (w = !1, x(C), !g)
            if (n(u) !== null) g = !0, ns(k);
            else {
                var L = n(c);
                L !== null && rs(j, L.startTime - C)
            }
    }

    function k(C, L) {
        g = !1, w && (w = !1, m(R), R = -1), v = !0;
        var _ = f;
        try {
            for (x(L), h = n(u); h !== null && (!(h.expirationTime > L) || C && !fe());) {
                var Y = h.callback;
                if (typeof Y == "function") {
                    h.callback = null, f = h.priorityLevel;
                    var q = Y(h.expirationTime <= L);
                    L = e.unstable_now(), typeof q == "function" ? h.callback = q : h === n(u) && r(u), x(L)
                } else r(u);
                h = n(u)
            }
            if (h !== null) var Rr = !0;
            else {
                var Rt = n(c);
                Rt !== null && rs(j, Rt.startTime - L), Rr = !1
            }
            return Rr
        } finally {
            h = null, f = _, v = !1
        }
    }
    var P = !1,
        E = null,
        R = -1,
        D = 5,
        M = -1;

    function fe() {
        return !(e.unstable_now() - M < D)
    }

    function Rn() {
        if (E !== null) {
            var C = e.unstable_now();
            M = C;
            var L = !0;
            try {
                L = E(!0, C)
            } finally {
                L ? Mn() : (P = !1, E = null)
            }
        } else P = !1
    }
    var Mn;
    if (typeof d == "function") Mn = function() {
        d(Rn)
    };
    else if (typeof MessageChannel < "u") {
        var La = new MessageChannel,
            _d = La.port2;
        La.port1.onmessage = Rn, Mn = function() {
            _d.postMessage(null)
        }
    } else Mn = function() {
        b(Rn, 0)
    };

    function ns(C) {
        E = C, P || (P = !0, Mn())
    }

    function rs(C, L) {
        R = b(function() {
            C(e.unstable_now())
        }, L)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(C) {
        C.callback = null
    }, e.unstable_continueExecution = function() {
        g || v || (g = !0, ns(k))
    }, e.unstable_forceFrameRate = function(C) {
        0 > C || 125 < C ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : D = 0 < C ? Math.floor(1e3 / C) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return f
    }, e.unstable_getFirstCallbackNode = function() {
        return n(u)
    }, e.unstable_next = function(C) {
        switch (f) {
            case 1:
            case 2:
            case 3:
                var L = 3;
                break;
            default:
                L = f
        }
        var _ = f;
        f = L;
        try {
            return C()
        } finally {
            f = _
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(C, L) {
        switch (C) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                C = 3
        }
        var _ = f;
        f = C;
        try {
            return L()
        } finally {
            f = _
        }
    }, e.unstable_scheduleCallback = function(C, L, _) {
        var Y = e.unstable_now();
        switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? Y + _ : Y) : _ = Y, C) {
            case 1:
                var q = -1;
                break;
            case 2:
                q = 250;
                break;
            case 5:
                q = 1073741823;
                break;
            case 4:
                q = 1e4;
                break;
            default:
                q = 5e3
        }
        return q = _ + q, C = {
            id: p++,
            callback: L,
            priorityLevel: C,
            startTime: _,
            expirationTime: q,
            sortIndex: -1
        }, _ > Y ? (C.sortIndex = _, t(c, C), n(u) === null && C === n(c) && (w ? (m(R), R = -1) : w = !0, rs(j, _ - Y))) : (C.sortIndex = q, t(u, C), g || v || (g = !0, ns(k))), C
    }, e.unstable_shouldYield = fe, e.unstable_wrapCallback = function(C) {
        var L = f;
        return function() {
            var _ = f;
            f = L;
            try {
                return C.apply(this, arguments)
            } finally {
                f = _
            }
        }
    }
})(mu);
du.exports = mu;
var em = du.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tm = y,
    Ne = em;

function N(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var fu = new Set,
    er = {};

function Qt(e, t) {
    xn(e, t), xn(e + "Capture", t)
}

function xn(e, t) {
    for (er[e] = t, e = 0; e < t.length; e++) fu.add(t[e])
}
var et = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Ts = Object.prototype.hasOwnProperty,
    nm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    Da = {},
    Aa = {};

function rm(e) {
    return Ts.call(Aa, e) ? !0 : Ts.call(Da, e) ? !1 : nm.test(e) ? Aa[e] = !0 : (Da[e] = !0, !1)
}

function lm(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function sm(e, t, n, r) {
    if (t === null || typeof t > "u" || lm(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function me(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a
}
var le = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    le[e] = new me(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    le[t] = new me(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    le[e] = new me(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    le[e] = new me(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    le[e] = new me(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    le[e] = new me(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    le[e] = new me(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    le[e] = new me(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    le[e] = new me(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var Ti = /[\-:]([a-z])/g;

function zi(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Ti, zi);
    le[t] = new me(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Ti, zi);
    le[t] = new me(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Ti, zi);
    le[t] = new me(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    le[e] = new me(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
le.xlinkHref = new me("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    le[e] = new me(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function Di(e, t, n, r) {
    var l = le.hasOwnProperty(t) ? le[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (sm(t, n, l, r) && (n = null), r || l === null ? rm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var st = tm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    _r = Symbol.for("react.element"),
    Xt = Symbol.for("react.portal"),
    Jt = Symbol.for("react.fragment"),
    Ai = Symbol.for("react.strict_mode"),
    zs = Symbol.for("react.profiler"),
    pu = Symbol.for("react.provider"),
    hu = Symbol.for("react.context"),
    Ii = Symbol.for("react.forward_ref"),
    Ds = Symbol.for("react.suspense"),
    As = Symbol.for("react.suspense_list"),
    Oi = Symbol.for("react.memo"),
    at = Symbol.for("react.lazy"),
    xu = Symbol.for("react.offscreen"),
    Ia = Symbol.iterator;

function Ln(e) {
    return e === null || typeof e != "object" ? null : (e = Ia && e[Ia] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Q = Object.assign,
    is;

function $n(e) {
    if (is === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        is = t && t[1] || ""
    }
    return `
` + is + e
}
var as = !1;

function os(e, t) {
    if (!e || as) return "";
    as = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (c) {
                    var r = c
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (c) {
                    r = c
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (c) {
                r = c
            }
            e()
        }
    } catch (c) {
        if (c && r && typeof c.stack == "string") {
            for (var l = c.stack.split(`
`), i = r.stack.split(`
`), a = l.length - 1, o = i.length - 1; 1 <= a && 0 <= o && l[a] !== i[o];) o--;
            for (; 1 <= a && 0 <= o; a--, o--)
                if (l[a] !== i[o]) {
                    if (a !== 1 || o !== 1)
                        do
                            if (a--, o--, 0 > o || l[a] !== i[o]) {
                                var u = `
` + l[a].replace(" at new ", " at ");
                                return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u
                            }
                    while (1 <= a && 0 <= o);
                    break
                }
        }
    } finally {
        as = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? $n(e) : ""
}

function im(e) {
    switch (e.tag) {
        case 5:
            return $n(e.type);
        case 16:
            return $n("Lazy");
        case 13:
            return $n("Suspense");
        case 19:
            return $n("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = os(e.type, !1), e;
        case 11:
            return e = os(e.type.render, !1), e;
        case 1:
            return e = os(e.type, !0), e;
        default:
            return ""
    }
}

function Is(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case Jt:
            return "Fragment";
        case Xt:
            return "Portal";
        case zs:
            return "Profiler";
        case Ai:
            return "StrictMode";
        case Ds:
            return "Suspense";
        case As:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case hu:
            return (e.displayName || "Context") + ".Consumer";
        case pu:
            return (e._context.displayName || "Context") + ".Provider";
        case Ii:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Oi:
            return t = e.displayName || null, t !== null ? t : Is(e.type) || "Memo";
        case at:
            t = e._payload, e = e._init;
            try {
                return Is(e(t))
            } catch {}
    }
    return null
}

function am(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Is(t);
        case 8:
            return t === Ai ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function jt(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function gu(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function om(e) {
    var t = gu(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var l = n.get,
            i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return l.call(this)
            },
            set: function(a) {
                r = "" + a, i.call(this, a)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(a) {
                r = "" + a
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function Tr(e) {
    e._valueTracker || (e._valueTracker = om(e))
}

function yu(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = gu(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function ul(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function Os(e, t) {
    var n = t.checked;
    return Q({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function Oa(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = jt(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function vu(e, t) {
    t = t.checked, t != null && Di(e, "checked", t, !1)
}

function Fs(e, t) {
    vu(e, t);
    var n = jt(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? $s(e, t.type, n) : t.hasOwnProperty("defaultValue") && $s(e, t.type, jt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function Fa(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function $s(e, t, n) {
    (t !== "number" || ul(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Un = Array.isArray;

function un(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
        for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + jt(n), t = null, l = 0; l < e.length; l++) {
            if (e[l].value === n) {
                e[l].selected = !0, r && (e[l].defaultSelected = !0);
                return
            }
            t !== null || e[l].disabled || (t = e[l])
        }
        t !== null && (t.selected = !0)
    }
}

function Us(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
    return Q({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function $a(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(N(92));
            if (Un(n)) {
                if (1 < n.length) throw Error(N(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: jt(n)
    }
}

function wu(e, t) {
    var n = jt(t.value),
        r = jt(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function Ua(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function ju(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function Hs(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ju(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var zr, Nu = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, l)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (zr = zr || document.createElement("div"), zr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = zr.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function tr(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Vn = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    um = ["Webkit", "ms", "Moz", "O"];
Object.keys(Vn).forEach(function(e) {
    um.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), Vn[t] = Vn[e]
    })
});

function ku(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Vn.hasOwnProperty(e) && Vn[e] ? ("" + t).trim() : t + "px"
}

function bu(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                l = ku(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l
        }
}
var cm = Q({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function Bs(e, t) {
    if (t) {
        if (cm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(N(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(N(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(N(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(N(62))
    }
}

function Vs(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
    }
}
var Ws = null;

function Fi(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var Qs = null,
    cn = null,
    dn = null;

function Ha(e) {
    if (e = kr(e)) {
        if (typeof Qs != "function") throw Error(N(280));
        var t = e.stateNode;
        t && (t = Hl(t), Qs(e.stateNode, e.type, t))
    }
}

function Su(e) {
    cn ? dn ? dn.push(e) : dn = [e] : cn = e
}

function Cu() {
    if (cn) {
        var e = cn,
            t = dn;
        if (dn = cn = null, Ha(e), t)
            for (e = 0; e < t.length; e++) Ha(t[e])
    }
}

function Eu(e, t) {
    return e(t)
}

function Pu() {}
var us = !1;

function Ru(e, t, n) {
    if (us) return e(t, n);
    us = !0;
    try {
        return Eu(e, t, n)
    } finally {
        us = !1, (cn !== null || dn !== null) && (Pu(), Cu())
    }
}

function nr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Hl(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(N(231, t, typeof n));
    return n
}
var Ks = !1;
if (et) try {
    var _n = {};
    Object.defineProperty(_n, "passive", {
        get: function() {
            Ks = !0
        }
    }), window.addEventListener("test", _n, _n), window.removeEventListener("test", _n, _n)
} catch {
    Ks = !1
}

function dm(e, t, n, r, l, i, a, o, u) {
    var c = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, c)
    } catch (p) {
        this.onError(p)
    }
}
var Wn = !1,
    cl = null,
    dl = !1,
    Ys = null,
    mm = {
        onError: function(e) {
            Wn = !0, cl = e
        }
    };

function fm(e, t, n, r, l, i, a, o, u) {
    Wn = !1, cl = null, dm.apply(mm, arguments)
}

function pm(e, t, n, r, l, i, a, o, u) {
    if (fm.apply(this, arguments), Wn) {
        if (Wn) {
            var c = cl;
            Wn = !1, cl = null
        } else throw Error(N(198));
        dl || (dl = !0, Ys = c)
    }
}

function Kt(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function Mu(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function Ba(e) {
    if (Kt(e) !== e) throw Error(N(188))
}

function hm(e) {
    var t = e.alternate;
    if (!t) {
        if (t = Kt(e), t === null) throw Error(N(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var l = n.return;
        if (l === null) break;
        var i = l.alternate;
        if (i === null) {
            if (r = l.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (l.child === i.child) {
            for (i = l.child; i;) {
                if (i === n) return Ba(l), e;
                if (i === r) return Ba(l), t;
                i = i.sibling
            }
            throw Error(N(188))
        }
        if (n.return !== r.return) n = l, r = i;
        else {
            for (var a = !1, o = l.child; o;) {
                if (o === n) {
                    a = !0, n = l, r = i;
                    break
                }
                if (o === r) {
                    a = !0, r = l, n = i;
                    break
                }
                o = o.sibling
            }
            if (!a) {
                for (o = i.child; o;) {
                    if (o === n) {
                        a = !0, n = i, r = l;
                        break
                    }
                    if (o === r) {
                        a = !0, r = i, n = l;
                        break
                    }
                    o = o.sibling
                }
                if (!a) throw Error(N(189))
            }
        }
        if (n.alternate !== r) throw Error(N(190))
    }
    if (n.tag !== 3) throw Error(N(188));
    return n.stateNode.current === n ? e : t
}

function Lu(e) {
    return e = hm(e), e !== null ? _u(e) : null
}

function _u(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = _u(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var Tu = Ne.unstable_scheduleCallback,
    Va = Ne.unstable_cancelCallback,
    xm = Ne.unstable_shouldYield,
    gm = Ne.unstable_requestPaint,
    G = Ne.unstable_now,
    ym = Ne.unstable_getCurrentPriorityLevel,
    $i = Ne.unstable_ImmediatePriority,
    zu = Ne.unstable_UserBlockingPriority,
    ml = Ne.unstable_NormalPriority,
    vm = Ne.unstable_LowPriority,
    Du = Ne.unstable_IdlePriority,
    Ol = null,
    Ve = null;

function wm(e) {
    if (Ve && typeof Ve.onCommitFiberRoot == "function") try {
        Ve.onCommitFiberRoot(Ol, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var Ae = Math.clz32 ? Math.clz32 : km,
    jm = Math.log,
    Nm = Math.LN2;

function km(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (jm(e) / Nm | 0) | 0
}
var Dr = 64,
    Ar = 4194304;

function Hn(e) {
    switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function fl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        l = e.suspendedLanes,
        i = e.pingedLanes,
        a = n & 268435455;
    if (a !== 0) {
        var o = a & ~l;
        o !== 0 ? r = Hn(o) : (i &= a, i !== 0 && (r = Hn(i)))
    } else a = n & ~l, a !== 0 ? r = Hn(a) : i !== 0 && (r = Hn(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & l) && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Ae(t), l = 1 << n, r |= e[n], t &= ~l;
    return r
}

function bm(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function Sm(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
        var a = 31 - Ae(i),
            o = 1 << a,
            u = l[a];
        u === -1 ? (!(o & n) || o & r) && (l[a] = bm(o, t)) : u <= t && (e.expiredLanes |= o), i &= ~o
    }
}

function Gs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function Au() {
    var e = Dr;
    return Dr <<= 1, !(Dr & 4194240) && (Dr = 64), e
}

function cs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function jr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ae(t), e[t] = n
}

function Cm(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var l = 31 - Ae(n),
            i = 1 << l;
        t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i
    }
}

function Ui(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - Ae(n),
            l = 1 << r;
        l & t | e[r] & t && (e[r] |= t), n &= ~l
    }
}
var I = 0;

function Iu(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Ou, Hi, Fu, $u, Uu, Xs = !1,
    Ir = [],
    ft = null,
    pt = null,
    ht = null,
    rr = new Map,
    lr = new Map,
    ut = [],
    Em = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function Wa(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            ft = null;
            break;
        case "dragenter":
        case "dragleave":
            pt = null;
            break;
        case "mouseover":
        case "mouseout":
            ht = null;
            break;
        case "pointerover":
        case "pointerout":
            rr.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            lr.delete(t.pointerId)
    }
}

function Tn(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [l]
    }, t !== null && (t = kr(t), t !== null && Hi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e)
}

function Pm(e, t, n, r, l) {
    switch (t) {
        case "focusin":
            return ft = Tn(ft, e, t, n, r, l), !0;
        case "dragenter":
            return pt = Tn(pt, e, t, n, r, l), !0;
        case "mouseover":
            return ht = Tn(ht, e, t, n, r, l), !0;
        case "pointerover":
            var i = l.pointerId;
            return rr.set(i, Tn(rr.get(i) || null, e, t, n, r, l)), !0;
        case "gotpointercapture":
            return i = l.pointerId, lr.set(i, Tn(lr.get(i) || null, e, t, n, r, l)), !0
    }
    return !1
}

function Hu(e) {
    var t = zt(e.target);
    if (t !== null) {
        var n = Kt(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = Mu(n), t !== null) {
                    e.blockedOn = t, Uu(e.priority, function() {
                        Fu(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Jr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = Js(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            Ws = r, n.target.dispatchEvent(r), Ws = null
        } else return t = kr(n), t !== null && Hi(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function Qa(e, t, n) {
    Jr(e) && n.delete(t)
}

function Rm() {
    Xs = !1, ft !== null && Jr(ft) && (ft = null), pt !== null && Jr(pt) && (pt = null), ht !== null && Jr(ht) && (ht = null), rr.forEach(Qa), lr.forEach(Qa)
}

function zn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Xs || (Xs = !0, Ne.unstable_scheduleCallback(Ne.unstable_NormalPriority, Rm)))
}

function sr(e) {
    function t(l) {
        return zn(l, e)
    }
    if (0 < Ir.length) {
        zn(Ir[0], e);
        for (var n = 1; n < Ir.length; n++) {
            var r = Ir[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (ft !== null && zn(ft, e), pt !== null && zn(pt, e), ht !== null && zn(ht, e), rr.forEach(t), lr.forEach(t), n = 0; n < ut.length; n++) r = ut[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < ut.length && (n = ut[0], n.blockedOn === null);) Hu(n), n.blockedOn === null && ut.shift()
}
var mn = st.ReactCurrentBatchConfig,
    pl = !0;

function Mm(e, t, n, r) {
    var l = I,
        i = mn.transition;
    mn.transition = null;
    try {
        I = 1, Bi(e, t, n, r)
    } finally {
        I = l, mn.transition = i
    }
}

function Lm(e, t, n, r) {
    var l = I,
        i = mn.transition;
    mn.transition = null;
    try {
        I = 4, Bi(e, t, n, r)
    } finally {
        I = l, mn.transition = i
    }
}

function Bi(e, t, n, r) {
    if (pl) {
        var l = Js(e, t, n, r);
        if (l === null) ws(e, t, r, hl, n), Wa(e, r);
        else if (Pm(l, e, t, n, r)) r.stopPropagation();
        else if (Wa(e, r), t & 4 && -1 < Em.indexOf(e)) {
            for (; l !== null;) {
                var i = kr(l);
                if (i !== null && Ou(i), i = Js(e, t, n, r), i === null && ws(e, t, r, hl, n), i === l) break;
                l = i
            }
            l !== null && r.stopPropagation()
        } else ws(e, t, r, null, n)
    }
}
var hl = null;

function Js(e, t, n, r) {
    if (hl = null, e = Fi(r), e = zt(e), e !== null)
        if (t = Kt(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = Mu(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return hl = e, null
}

function Bu(e) {
    switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (ym()) {
                case $i:
                    return 1;
                case zu:
                    return 4;
                case ml:
                case vm:
                    return 16;
                case Du:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var dt = null,
    Vi = null,
    Zr = null;

function Vu() {
    if (Zr) return Zr;
    var e, t = Vi,
        n = t.length,
        r, l = "value" in dt ? dt.value : dt.textContent,
        i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++);
    return Zr = l.slice(e, 1 < r ? 1 - r : void 0)
}

function qr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function Or() {
    return !0
}

function Ka() {
    return !1
}

function be(e) {
    function t(n, r, l, i, a) {
        this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
        for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(i) : i[o]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Or : Ka, this.isPropagationStopped = Ka, this
    }
    return Q(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Or)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Or)
        },
        persist: function() {},
        isPersistent: Or
    }), t
}
var bn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    Wi = be(bn),
    Nr = Q({}, bn, {
        view: 0,
        detail: 0
    }),
    _m = be(Nr),
    ds, ms, Dn, Fl = Q({}, Nr, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Qi,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== Dn && (Dn && e.type === "mousemove" ? (ds = e.screenX - Dn.screenX, ms = e.screenY - Dn.screenY) : ms = ds = 0, Dn = e), ds)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : ms
        }
    }),
    Ya = be(Fl),
    Tm = Q({}, Fl, {
        dataTransfer: 0
    }),
    zm = be(Tm),
    Dm = Q({}, Nr, {
        relatedTarget: 0
    }),
    fs = be(Dm),
    Am = Q({}, bn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    Im = be(Am),
    Om = Q({}, bn, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    Fm = be(Om),
    $m = Q({}, bn, {
        data: 0
    }),
    Ga = be($m),
    Um = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    },
    Hm = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    },
    Bm = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function Vm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Bm[e]) ? !!t[e] : !1
}

function Qi() {
    return Vm
}
var Wm = Q({}, Nr, {
        key: function(e) {
            if (e.key) {
                var t = Um[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = qr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hm[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Qi,
        charCode: function(e) {
            return e.type === "keypress" ? qr(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? qr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    Qm = be(Wm),
    Km = Q({}, Fl, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }),
    Xa = be(Km),
    Ym = Q({}, Nr, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Qi
    }),
    Gm = be(Ym),
    Xm = Q({}, bn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    Jm = be(Xm),
    Zm = Q({}, Fl, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    qm = be(Zm),
    ef = [9, 13, 27, 32],
    Ki = et && "CompositionEvent" in window,
    Qn = null;
et && "documentMode" in document && (Qn = document.documentMode);
var tf = et && "TextEvent" in window && !Qn,
    Wu = et && (!Ki || Qn && 8 < Qn && 11 >= Qn),
    Ja = " ",
    Za = !1;

function Qu(e, t) {
    switch (e) {
        case "keyup":
            return ef.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function Ku(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var Zt = !1;

function nf(e, t) {
    switch (e) {
        case "compositionend":
            return Ku(t);
        case "keypress":
            return t.which !== 32 ? null : (Za = !0, Ja);
        case "textInput":
            return e = t.data, e === Ja && Za ? null : e;
        default:
            return null
    }
}

function rf(e, t) {
    if (Zt) return e === "compositionend" || !Ki && Qu(e, t) ? (e = Vu(), Zr = Vi = dt = null, Zt = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Wu && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var lf = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};

function qa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lf[e.type] : t === "textarea"
}

function Yu(e, t, n, r) {
    Su(r), t = xl(t, "onChange"), 0 < t.length && (n = new Wi("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var Kn = null,
    ir = null;

function sf(e) {
    sc(e, 0)
}

function $l(e) {
    var t = tn(e);
    if (yu(t)) return e
}

function af(e, t) {
    if (e === "change") return t
}
var Gu = !1;
if (et) {
    var ps;
    if (et) {
        var hs = "oninput" in document;
        if (!hs) {
            var eo = document.createElement("div");
            eo.setAttribute("oninput", "return;"), hs = typeof eo.oninput == "function"
        }
        ps = hs
    } else ps = !1;
    Gu = ps && (!document.documentMode || 9 < document.documentMode)
}

function to() {
    Kn && (Kn.detachEvent("onpropertychange", Xu), ir = Kn = null)
}

function Xu(e) {
    if (e.propertyName === "value" && $l(ir)) {
        var t = [];
        Yu(t, ir, e, Fi(e)), Ru(sf, t)
    }
}

function of (e, t, n) {
    e === "focusin" ? (to(), Kn = t, ir = n, Kn.attachEvent("onpropertychange", Xu)) : e === "focusout" && to()
}

function uf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $l(ir)
}

function cf(e, t) {
    if (e === "click") return $l(t)
}

function df(e, t) {
    if (e === "input" || e === "change") return $l(t)
}

function mf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Oe = typeof Object.is == "function" ? Object.is : mf;

function ar(e, t) {
    if (Oe(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var l = n[r];
        if (!Ts.call(t, l) || !Oe(e[l], t[l])) return !1
    }
    return !0
}

function no(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function ro(e, t) {
    var n = no(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = no(n)
    }
}

function Ju(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ju(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Zu() {
    for (var e = window, t = ul(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = ul(e.document)
    }
    return t
}

function Yi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function ff(e) {
    var t = Zu(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ju(n.ownerDocument.documentElement, n)) {
        if (r !== null && Yi(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var l = n.textContent.length,
                    i = Math.min(r.start, l);
                r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ro(n, i);
                var a = ro(n, r);
                l && a && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var pf = et && "documentMode" in document && 11 >= document.documentMode,
    qt = null,
    Zs = null,
    Yn = null,
    qs = !1;

function lo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    qs || qt == null || qt !== ul(r) || (r = qt, "selectionStart" in r && Yi(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), Yn && ar(Yn, r) || (Yn = r, r = xl(Zs, "onSelect"), 0 < r.length && (t = new Wi("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = qt)))
}

function Fr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var en = {
        animationend: Fr("Animation", "AnimationEnd"),
        animationiteration: Fr("Animation", "AnimationIteration"),
        animationstart: Fr("Animation", "AnimationStart"),
        transitionend: Fr("Transition", "TransitionEnd")
    },
    xs = {},
    qu = {};
et && (qu = document.createElement("div").style, "AnimationEvent" in window || (delete en.animationend.animation, delete en.animationiteration.animation, delete en.animationstart.animation), "TransitionEvent" in window || delete en.transitionend.transition);

function Ul(e) {
    if (xs[e]) return xs[e];
    if (!en[e]) return e;
    var t = en[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in qu) return xs[e] = t[n];
    return e
}
var ec = Ul("animationend"),
    tc = Ul("animationiteration"),
    nc = Ul("animationstart"),
    rc = Ul("transitionend"),
    lc = new Map,
    so = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function bt(e, t) {
    lc.set(e, t), Qt(t, [e])
}
for (var gs = 0; gs < so.length; gs++) {
    var ys = so[gs],
        hf = ys.toLowerCase(),
        xf = ys[0].toUpperCase() + ys.slice(1);
    bt(hf, "on" + xf)
}
bt(ec, "onAnimationEnd");
bt(tc, "onAnimationIteration");
bt(nc, "onAnimationStart");
bt("dblclick", "onDoubleClick");
bt("focusin", "onFocus");
bt("focusout", "onBlur");
bt(rc, "onTransitionEnd");
xn("onMouseEnter", ["mouseout", "mouseover"]);
xn("onMouseLeave", ["mouseout", "mouseover"]);
xn("onPointerEnter", ["pointerout", "pointerover"]);
xn("onPointerLeave", ["pointerout", "pointerover"]);
Qt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Qt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Qt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Qt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Qt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Qt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Bn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    gf = new Set("cancel close invalid load scroll toggle".split(" ").concat(Bn));

function io(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, pm(r, t, void 0, e), e.currentTarget = null
}

function sc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            l = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var a = r.length - 1; 0 <= a; a--) {
                    var o = r[a],
                        u = o.instance,
                        c = o.currentTarget;
                    if (o = o.listener, u !== i && l.isPropagationStopped()) break e;
                    io(l, o, c), i = u
                } else
                    for (a = 0; a < r.length; a++) {
                        if (o = r[a], u = o.instance, c = o.currentTarget, o = o.listener, u !== i && l.isPropagationStopped()) break e;
                        io(l, o, c), i = u
                    }
        }
    }
    if (dl) throw e = Ys, dl = !1, Ys = null, e
}

function F(e, t) {
    var n = t[li];
    n === void 0 && (n = t[li] = new Set);
    var r = e + "__bubble";
    n.has(r) || (ic(t, e, 2, !1), n.add(r))
}

function vs(e, t, n) {
    var r = 0;
    t && (r |= 4), ic(n, e, r, t)
}
var $r = "_reactListening" + Math.random().toString(36).slice(2);

function or(e) {
    if (!e[$r]) {
        e[$r] = !0, fu.forEach(function(n) {
            n !== "selectionchange" && (gf.has(n) || vs(n, !1, e), vs(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[$r] || (t[$r] = !0, vs("selectionchange", !1, t))
    }
}

function ic(e, t, n, r) {
    switch (Bu(t)) {
        case 1:
            var l = Mm;
            break;
        case 4:
            l = Lm;
            break;
        default:
            l = Bi
    }
    n = l.bind(null, t, n, e), l = void 0, !Ks || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
        passive: l
    }) : e.addEventListener(t, n, !1)
}

function ws(e, t, n, r, l) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var a = r.tag;
        if (a === 3 || a === 4) {
            var o = r.stateNode.containerInfo;
            if (o === l || o.nodeType === 8 && o.parentNode === l) break;
            if (a === 4)
                for (a = r.return; a !== null;) {
                    var u = a.tag;
                    if ((u === 3 || u === 4) && (u = a.stateNode.containerInfo, u === l || u.nodeType === 8 && u.parentNode === l)) return;
                    a = a.return
                }
            for (; o !== null;) {
                if (a = zt(o), a === null) return;
                if (u = a.tag, u === 5 || u === 6) {
                    r = i = a;
                    continue e
                }
                o = o.parentNode
            }
        }
        r = r.return
    }
    Ru(function() {
        var c = i,
            p = Fi(n),
            h = [];
        e: {
            var f = lc.get(e);
            if (f !== void 0) {
                var v = Wi,
                    g = e;
                switch (e) {
                    case "keypress":
                        if (qr(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        v = Qm;
                        break;
                    case "focusin":
                        g = "focus", v = fs;
                        break;
                    case "focusout":
                        g = "blur", v = fs;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        v = fs;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        v = Ya;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        v = zm;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        v = Gm;
                        break;
                    case ec:
                    case tc:
                    case nc:
                        v = Im;
                        break;
                    case rc:
                        v = Jm;
                        break;
                    case "scroll":
                        v = _m;
                        break;
                    case "wheel":
                        v = qm;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        v = Fm;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        v = Xa
                }
                var w = (t & 4) !== 0,
                    b = !w && e === "scroll",
                    m = w ? f !== null ? f + "Capture" : null : f;
                w = [];
                for (var d = c, x; d !== null;) {
                    x = d;
                    var j = x.stateNode;
                    if (x.tag === 5 && j !== null && (x = j, m !== null && (j = nr(d, m), j != null && w.push(ur(d, j, x)))), b) break;
                    d = d.return
                }
                0 < w.length && (f = new v(f, g, null, n, p), h.push({
                    event: f,
                    listeners: w
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", f && n !== Ws && (g = n.relatedTarget || n.fromElement) && (zt(g) || g[tt])) break e;
                if ((v || f) && (f = p.window === p ? p : (f = p.ownerDocument) ? f.defaultView || f.parentWindow : window, v ? (g = n.relatedTarget || n.toElement, v = c, g = g ? zt(g) : null, g !== null && (b = Kt(g), g !== b || g.tag !== 5 && g.tag !== 6) && (g = null)) : (v = null, g = c), v !== g)) {
                    if (w = Ya, j = "onMouseLeave", m = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (w = Xa, j = "onPointerLeave", m = "onPointerEnter", d = "pointer"), b = v == null ? f : tn(v), x = g == null ? f : tn(g), f = new w(j, d + "leave", v, n, p), f.target = b, f.relatedTarget = x, j = null, zt(p) === c && (w = new w(m, d + "enter", g, n, p), w.target = x, w.relatedTarget = b, j = w), b = j, v && g) t: {
                        for (w = v, m = g, d = 0, x = w; x; x = Gt(x)) d++;
                        for (x = 0, j = m; j; j = Gt(j)) x++;
                        for (; 0 < d - x;) w = Gt(w),
                        d--;
                        for (; 0 < x - d;) m = Gt(m),
                        x--;
                        for (; d--;) {
                            if (w === m || m !== null && w === m.alternate) break t;
                            w = Gt(w), m = Gt(m)
                        }
                        w = null
                    }
                    else w = null;
                    v !== null && ao(h, f, v, w, !1), g !== null && b !== null && ao(h, b, g, w, !0)
                }
            }
            e: {
                if (f = c ? tn(c) : window, v = f.nodeName && f.nodeName.toLowerCase(), v === "select" || v === "input" && f.type === "file") var k = af;
                else if (qa(f))
                    if (Gu) k = df;
                    else {
                        k = uf;
                        var P = of
                    }
                else(v = f.nodeName) && v.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (k = cf);
                if (k && (k = k(e, c))) {
                    Yu(h, k, n, p);
                    break e
                }
                P && P(e, f, c),
                e === "focusout" && (P = f._wrapperState) && P.controlled && f.type === "number" && $s(f, "number", f.value)
            }
            switch (P = c ? tn(c) : window, e) {
                case "focusin":
                    (qa(P) || P.contentEditable === "true") && (qt = P, Zs = c, Yn = null);
                    break;
                case "focusout":
                    Yn = Zs = qt = null;
                    break;
                case "mousedown":
                    qs = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    qs = !1, lo(h, n, p);
                    break;
                case "selectionchange":
                    if (pf) break;
                case "keydown":
                case "keyup":
                    lo(h, n, p)
            }
            var E;
            if (Ki) e: {
                switch (e) {
                    case "compositionstart":
                        var R = "onCompositionStart";
                        break e;
                    case "compositionend":
                        R = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        R = "onCompositionUpdate";
                        break e
                }
                R = void 0
            }
            else Zt ? Qu(e, n) && (R = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (R = "onCompositionStart");R && (Wu && n.locale !== "ko" && (Zt || R !== "onCompositionStart" ? R === "onCompositionEnd" && Zt && (E = Vu()) : (dt = p, Vi = "value" in dt ? dt.value : dt.textContent, Zt = !0)), P = xl(c, R), 0 < P.length && (R = new Ga(R, e, null, n, p), h.push({
                event: R,
                listeners: P
            }), E ? R.data = E : (E = Ku(n), E !== null && (R.data = E)))),
            (E = tf ? nf(e, n) : rf(e, n)) && (c = xl(c, "onBeforeInput"), 0 < c.length && (p = new Ga("onBeforeInput", "beforeinput", null, n, p), h.push({
                event: p,
                listeners: c
            }), p.data = E))
        }
        sc(h, t)
    })
}

function ur(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function xl(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var l = e,
            i = l.stateNode;
        l.tag === 5 && i !== null && (l = i, i = nr(e, n), i != null && r.unshift(ur(e, i, l)), i = nr(e, t), i != null && r.push(ur(e, i, l))), e = e.return
    }
    return r
}

function Gt(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function ao(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r;) {
        var o = n,
            u = o.alternate,
            c = o.stateNode;
        if (u !== null && u === r) break;
        o.tag === 5 && c !== null && (o = c, l ? (u = nr(n, i), u != null && a.unshift(ur(n, u, o))) : l || (u = nr(n, i), u != null && a.push(ur(n, u, o)))), n = n.return
    }
    a.length !== 0 && e.push({
        event: t,
        listeners: a
    })
}
var yf = /\r\n?/g,
    vf = /\u0000|\uFFFD/g;

function oo(e) {
    return (typeof e == "string" ? e : "" + e).replace(yf, `
`).replace(vf, "")
}

function Ur(e, t, n) {
    if (t = oo(t), oo(e) !== t && n) throw Error(N(425))
}

function gl() {}
var ei = null,
    ti = null;

function ni(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var ri = typeof setTimeout == "function" ? setTimeout : void 0,
    wf = typeof clearTimeout == "function" ? clearTimeout : void 0,
    uo = typeof Promise == "function" ? Promise : void 0,
    jf = typeof queueMicrotask == "function" ? queueMicrotask : typeof uo < "u" ? function(e) {
        return uo.resolve(null).then(e).catch(Nf)
    } : ri;

function Nf(e) {
    setTimeout(function() {
        throw e
    })
}

function js(e, t) {
    var n = t,
        r = 0;
    do {
        var l = n.nextSibling;
        if (e.removeChild(n), l && l.nodeType === 8)
            if (n = l.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(l), sr(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = l
    } while (n);
    sr(t)
}

function xt(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function co(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Sn = Math.random().toString(36).slice(2),
    Be = "__reactFiber$" + Sn,
    cr = "__reactProps$" + Sn,
    tt = "__reactContainer$" + Sn,
    li = "__reactEvents$" + Sn,
    kf = "__reactListeners$" + Sn,
    bf = "__reactHandles$" + Sn;

function zt(e) {
    var t = e[Be];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[tt] || n[Be]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = co(e); e !== null;) {
                    if (n = e[Be]) return n;
                    e = co(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function kr(e) {
    return e = e[Be] || e[tt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function tn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(N(33))
}

function Hl(e) {
    return e[cr] || null
}
var si = [],
    nn = -1;

function St(e) {
    return {
        current: e
    }
}

function $(e) {
    0 > nn || (e.current = si[nn], si[nn] = null, nn--)
}

function O(e, t) {
    nn++, si[nn] = e.current, e.current = t
}
var Nt = {},
    oe = St(Nt),
    xe = St(!1),
    Ut = Nt;

function gn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Nt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
        i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l
}

function ge(e) {
    return e = e.childContextTypes, e != null
}

function yl() {
    $(xe), $(oe)
}

function mo(e, t, n) {
    if (oe.current !== Nt) throw Error(N(168));
    O(oe, t), O(xe, n)
}

function ac(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r)
        if (!(l in t)) throw Error(N(108, am(e) || "Unknown", l));
    return Q({}, n, r)
}

function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Nt, Ut = oe.current, O(oe, e), O(xe, xe.current), !0
}

function fo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(N(169));
    n ? (e = ac(e, t, Ut), r.__reactInternalMemoizedMergedChildContext = e, $(xe), $(oe), O(oe, e)) : $(xe), O(xe, n)
}
var Ye = null,
    Bl = !1,
    Ns = !1;

function oc(e) {
    Ye === null ? Ye = [e] : Ye.push(e)
}

function Sf(e) {
    Bl = !0, oc(e)
}

function Ct() {
    if (!Ns && Ye !== null) {
        Ns = !0;
        var e = 0,
            t = I;
        try {
            var n = Ye;
            for (I = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            Ye = null, Bl = !1
        } catch (l) {
            throw Ye !== null && (Ye = Ye.slice(e + 1)), Tu($i, Ct), l
        } finally {
            I = t, Ns = !1
        }
    }
    return null
}
var rn = [],
    ln = 0,
    wl = null,
    jl = 0,
    Ce = [],
    Ee = 0,
    Ht = null,
    Ge = 1,
    Xe = "";

function _t(e, t) {
    rn[ln++] = jl, rn[ln++] = wl, wl = e, jl = t
}

function uc(e, t, n) {
    Ce[Ee++] = Ge, Ce[Ee++] = Xe, Ce[Ee++] = Ht, Ht = e;
    var r = Ge;
    e = Xe;
    var l = 32 - Ae(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - Ae(t) + l;
    if (30 < i) {
        var a = l - l % 5;
        i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, Ge = 1 << 32 - Ae(t) + l | n << l | r, Xe = i + e
    } else Ge = 1 << i | n << l | r, Xe = e
}

function Gi(e) {
    e.return !== null && (_t(e, 1), uc(e, 1, 0))
}

function Xi(e) {
    for (; e === wl;) wl = rn[--ln], rn[ln] = null, jl = rn[--ln], rn[ln] = null;
    for (; e === Ht;) Ht = Ce[--Ee], Ce[Ee] = null, Xe = Ce[--Ee], Ce[Ee] = null, Ge = Ce[--Ee], Ce[Ee] = null
}
var je = null,
    we = null,
    U = !1,
    De = null;

function cc(e, t) {
    var n = Pe(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function po(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, je = e, we = xt(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, je = e, we = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ht !== null ? {
                id: Ge,
                overflow: Xe
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = Pe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, je = e, we = null, !0) : !1;
        default:
            return !1
    }
}

function ii(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function ai(e) {
    if (U) {
        var t = we;
        if (t) {
            var n = t;
            if (!po(e, t)) {
                if (ii(e)) throw Error(N(418));
                t = xt(n.nextSibling);
                var r = je;
                t && po(e, t) ? cc(r, n) : (e.flags = e.flags & -4097 | 2, U = !1, je = e)
            }
        } else {
            if (ii(e)) throw Error(N(418));
            e.flags = e.flags & -4097 | 2, U = !1, je = e
        }
    }
}

function ho(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    je = e
}

function Hr(e) {
    if (e !== je) return !1;
    if (!U) return ho(e), U = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ni(e.type, e.memoizedProps)), t && (t = we)) {
        if (ii(e)) throw dc(), Error(N(418));
        for (; t;) cc(e, t), t = xt(t.nextSibling)
    }
    if (ho(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(N(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            we = xt(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            we = null
        }
    } else we = je ? xt(e.stateNode.nextSibling) : null;
    return !0
}

function dc() {
    for (var e = we; e;) e = xt(e.nextSibling)
}

function yn() {
    we = je = null, U = !1
}

function Ji(e) {
    De === null ? De = [e] : De.push(e)
}
var Cf = st.ReactCurrentBatchConfig;

function An(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(N(309));
                var r = n.stateNode
            }
            if (!r) throw Error(N(147, e));
            var l = r,
                i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(a) {
                var o = l.refs;
                a === null ? delete o[i] : o[i] = a
            }, t._stringRef = i, t)
        }
        if (typeof e != "string") throw Error(N(284));
        if (!n._owner) throw Error(N(290, e))
    }
    return e
}

function Br(e, t) {
    throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function xo(e) {
    var t = e._init;
    return t(e._payload)
}

function mc(e) {
    function t(m, d) {
        if (e) {
            var x = m.deletions;
            x === null ? (m.deletions = [d], m.flags |= 16) : x.push(d)
        }
    }

    function n(m, d) {
        if (!e) return null;
        for (; d !== null;) t(m, d), d = d.sibling;
        return null
    }

    function r(m, d) {
        for (m = new Map; d !== null;) d.key !== null ? m.set(d.key, d) : m.set(d.index, d), d = d.sibling;
        return m
    }

    function l(m, d) {
        return m = wt(m, d), m.index = 0, m.sibling = null, m
    }

    function i(m, d, x) {
        return m.index = x, e ? (x = m.alternate, x !== null ? (x = x.index, x < d ? (m.flags |= 2, d) : x) : (m.flags |= 2, d)) : (m.flags |= 1048576, d)
    }

    function a(m) {
        return e && m.alternate === null && (m.flags |= 2), m
    }

    function o(m, d, x, j) {
        return d === null || d.tag !== 6 ? (d = Rs(x, m.mode, j), d.return = m, d) : (d = l(d, x), d.return = m, d)
    }

    function u(m, d, x, j) {
        var k = x.type;
        return k === Jt ? p(m, d, x.props.children, j, x.key) : d !== null && (d.elementType === k || typeof k == "object" && k !== null && k.$$typeof === at && xo(k) === d.type) ? (j = l(d, x.props), j.ref = An(m, d, x), j.return = m, j) : (j = il(x.type, x.key, x.props, null, m.mode, j), j.ref = An(m, d, x), j.return = m, j)
    }

    function c(m, d, x, j) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== x.containerInfo || d.stateNode.implementation !== x.implementation ? (d = Ms(x, m.mode, j), d.return = m, d) : (d = l(d, x.children || []), d.return = m, d)
    }

    function p(m, d, x, j, k) {
        return d === null || d.tag !== 7 ? (d = Ft(x, m.mode, j, k), d.return = m, d) : (d = l(d, x), d.return = m, d)
    }

    function h(m, d, x) {
        if (typeof d == "string" && d !== "" || typeof d == "number") return d = Rs("" + d, m.mode, x), d.return = m, d;
        if (typeof d == "object" && d !== null) {
            switch (d.$$typeof) {
                case _r:
                    return x = il(d.type, d.key, d.props, null, m.mode, x), x.ref = An(m, null, d), x.return = m, x;
                case Xt:
                    return d = Ms(d, m.mode, x), d.return = m, d;
                case at:
                    var j = d._init;
                    return h(m, j(d._payload), x)
            }
            if (Un(d) || Ln(d)) return d = Ft(d, m.mode, x, null), d.return = m, d;
            Br(m, d)
        }
        return null
    }

    function f(m, d, x, j) {
        var k = d !== null ? d.key : null;
        if (typeof x == "string" && x !== "" || typeof x == "number") return k !== null ? null : o(m, d, "" + x, j);
        if (typeof x == "object" && x !== null) {
            switch (x.$$typeof) {
                case _r:
                    return x.key === k ? u(m, d, x, j) : null;
                case Xt:
                    return x.key === k ? c(m, d, x, j) : null;
                case at:
                    return k = x._init, f(m, d, k(x._payload), j)
            }
            if (Un(x) || Ln(x)) return k !== null ? null : p(m, d, x, j, null);
            Br(m, x)
        }
        return null
    }

    function v(m, d, x, j, k) {
        if (typeof j == "string" && j !== "" || typeof j == "number") return m = m.get(x) || null, o(d, m, "" + j, k);
        if (typeof j == "object" && j !== null) {
            switch (j.$$typeof) {
                case _r:
                    return m = m.get(j.key === null ? x : j.key) || null, u(d, m, j, k);
                case Xt:
                    return m = m.get(j.key === null ? x : j.key) || null, c(d, m, j, k);
                case at:
                    var P = j._init;
                    return v(m, d, x, P(j._payload), k)
            }
            if (Un(j) || Ln(j)) return m = m.get(x) || null, p(d, m, j, k, null);
            Br(d, j)
        }
        return null
    }

    function g(m, d, x, j) {
        for (var k = null, P = null, E = d, R = d = 0, D = null; E !== null && R < x.length; R++) {
            E.index > R ? (D = E, E = null) : D = E.sibling;
            var M = f(m, E, x[R], j);
            if (M === null) {
                E === null && (E = D);
                break
            }
            e && E && M.alternate === null && t(m, E), d = i(M, d, R), P === null ? k = M : P.sibling = M, P = M, E = D
        }
        if (R === x.length) return n(m, E), U && _t(m, R), k;
        if (E === null) {
            for (; R < x.length; R++) E = h(m, x[R], j), E !== null && (d = i(E, d, R), P === null ? k = E : P.sibling = E, P = E);
            return U && _t(m, R), k
        }
        for (E = r(m, E); R < x.length; R++) D = v(E, m, R, x[R], j), D !== null && (e && D.alternate !== null && E.delete(D.key === null ? R : D.key), d = i(D, d, R), P === null ? k = D : P.sibling = D, P = D);
        return e && E.forEach(function(fe) {
            return t(m, fe)
        }), U && _t(m, R), k
    }

    function w(m, d, x, j) {
        var k = Ln(x);
        if (typeof k != "function") throw Error(N(150));
        if (x = k.call(x), x == null) throw Error(N(151));
        for (var P = k = null, E = d, R = d = 0, D = null, M = x.next(); E !== null && !M.done; R++, M = x.next()) {
            E.index > R ? (D = E, E = null) : D = E.sibling;
            var fe = f(m, E, M.value, j);
            if (fe === null) {
                E === null && (E = D);
                break
            }
            e && E && fe.alternate === null && t(m, E), d = i(fe, d, R), P === null ? k = fe : P.sibling = fe, P = fe, E = D
        }
        if (M.done) return n(m, E), U && _t(m, R), k;
        if (E === null) {
            for (; !M.done; R++, M = x.next()) M = h(m, M.value, j), M !== null && (d = i(M, d, R), P === null ? k = M : P.sibling = M, P = M);
            return U && _t(m, R), k
        }
        for (E = r(m, E); !M.done; R++, M = x.next()) M = v(E, m, R, M.value, j), M !== null && (e && M.alternate !== null && E.delete(M.key === null ? R : M.key), d = i(M, d, R), P === null ? k = M : P.sibling = M, P = M);
        return e && E.forEach(function(Rn) {
            return t(m, Rn)
        }), U && _t(m, R), k
    }

    function b(m, d, x, j) {
        if (typeof x == "object" && x !== null && x.type === Jt && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
            switch (x.$$typeof) {
                case _r:
                    e: {
                        for (var k = x.key, P = d; P !== null;) {
                            if (P.key === k) {
                                if (k = x.type, k === Jt) {
                                    if (P.tag === 7) {
                                        n(m, P.sibling), d = l(P, x.props.children), d.return = m, m = d;
                                        break e
                                    }
                                } else if (P.elementType === k || typeof k == "object" && k !== null && k.$$typeof === at && xo(k) === P.type) {
                                    n(m, P.sibling), d = l(P, x.props), d.ref = An(m, P, x), d.return = m, m = d;
                                    break e
                                }
                                n(m, P);
                                break
                            } else t(m, P);
                            P = P.sibling
                        }
                        x.type === Jt ? (d = Ft(x.props.children, m.mode, j, x.key), d.return = m, m = d) : (j = il(x.type, x.key, x.props, null, m.mode, j), j.ref = An(m, d, x), j.return = m, m = j)
                    }
                    return a(m);
                case Xt:
                    e: {
                        for (P = x.key; d !== null;) {
                            if (d.key === P)
                                if (d.tag === 4 && d.stateNode.containerInfo === x.containerInfo && d.stateNode.implementation === x.implementation) {
                                    n(m, d.sibling), d = l(d, x.children || []), d.return = m, m = d;
                                    break e
                                } else {
                                    n(m, d);
                                    break
                                }
                            else t(m, d);
                            d = d.sibling
                        }
                        d = Ms(x, m.mode, j),
                        d.return = m,
                        m = d
                    }
                    return a(m);
                case at:
                    return P = x._init, b(m, d, P(x._payload), j)
            }
            if (Un(x)) return g(m, d, x, j);
            if (Ln(x)) return w(m, d, x, j);
            Br(m, x)
        }
        return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, d !== null && d.tag === 6 ? (n(m, d.sibling), d = l(d, x), d.return = m, m = d) : (n(m, d), d = Rs(x, m.mode, j), d.return = m, m = d), a(m)) : n(m, d)
    }
    return b
}
var vn = mc(!0),
    fc = mc(!1),
    Nl = St(null),
    kl = null,
    sn = null,
    Zi = null;

function qi() {
    Zi = sn = kl = null
}

function ea(e) {
    var t = Nl.current;
    $(Nl), e._currentValue = t
}

function oi(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function fn(e, t) {
    kl = e, Zi = sn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (he = !0), e.firstContext = null)
}

function Me(e) {
    var t = e._currentValue;
    if (Zi !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, sn === null) {
            if (kl === null) throw Error(N(308));
            sn = e, kl.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else sn = sn.next = e;
    return t
}
var Dt = null;

function ta(e) {
    Dt === null ? Dt = [e] : Dt.push(e)
}

function pc(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, ta(t)) : (n.next = l.next, l.next = n), t.interleaved = n, nt(e, r)
}

function nt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var ot = !1;

function na(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function hc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function Je(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function gt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, A & 2) {
        var l = r.pending;
        return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, nt(e, n)
    }
    return l = r.interleaved, l === null ? (t.next = t, ta(r)) : (t.next = l.next, l.next = t), r.interleaved = t, nt(e, n)
}

function el(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Ui(e, n)
    }
}

function go(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var l = null,
            i = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var a = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? l = i = a : i = i.next = a, n = n.next
            } while (n !== null);
            i === null ? l = i = t : i = i.next = t
        } else l = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: l,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function bl(e, t, n, r) {
    var l = e.updateQueue;
    ot = !1;
    var i = l.firstBaseUpdate,
        a = l.lastBaseUpdate,
        o = l.shared.pending;
    if (o !== null) {
        l.shared.pending = null;
        var u = o,
            c = u.next;
        u.next = null, a === null ? i = c : a.next = c, a = u;
        var p = e.alternate;
        p !== null && (p = p.updateQueue, o = p.lastBaseUpdate, o !== a && (o === null ? p.firstBaseUpdate = c : o.next = c, p.lastBaseUpdate = u))
    }
    if (i !== null) {
        var h = l.baseState;
        a = 0, p = c = u = null, o = i;
        do {
            var f = o.lane,
                v = o.eventTime;
            if ((r & f) === f) {
                p !== null && (p = p.next = {
                    eventTime: v,
                    lane: 0,
                    tag: o.tag,
                    payload: o.payload,
                    callback: o.callback,
                    next: null
                });
                e: {
                    var g = e,
                        w = o;
                    switch (f = t, v = n, w.tag) {
                        case 1:
                            if (g = w.payload, typeof g == "function") {
                                h = g.call(v, h, f);
                                break e
                            }
                            h = g;
                            break e;
                        case 3:
                            g.flags = g.flags & -65537 | 128;
                        case 0:
                            if (g = w.payload, f = typeof g == "function" ? g.call(v, h, f) : g, f == null) break e;
                            h = Q({}, h, f);
                            break e;
                        case 2:
                            ot = !0
                    }
                }
                o.callback !== null && o.lane !== 0 && (e.flags |= 64, f = l.effects, f === null ? l.effects = [o] : f.push(o))
            } else v = {
                eventTime: v,
                lane: f,
                tag: o.tag,
                payload: o.payload,
                callback: o.callback,
                next: null
            }, p === null ? (c = p = v, u = h) : p = p.next = v, a |= f;
            if (o = o.next, o === null) {
                if (o = l.shared.pending, o === null) break;
                f = o, o = f.next, f.next = null, l.lastBaseUpdate = f, l.shared.pending = null
            }
        } while (!0);
        if (p === null && (u = h), l.baseState = u, l.firstBaseUpdate = c, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
            l = t;
            do a |= l.lane, l = l.next; while (l !== t)
        } else i === null && (l.shared.lanes = 0);
        Vt |= a, e.lanes = a, e.memoizedState = h
    }
}

function yo(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                l = r.callback;
            if (l !== null) {
                if (r.callback = null, r = n, typeof l != "function") throw Error(N(191, l));
                l.call(r)
            }
        }
}
var br = {},
    We = St(br),
    dr = St(br),
    mr = St(br);

function At(e) {
    if (e === br) throw Error(N(174));
    return e
}

function ra(e, t) {
    switch (O(mr, t), O(dr, e), O(We, br), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : Hs(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Hs(t, e)
    }
    $(We), O(We, t)
}

function wn() {
    $(We), $(dr), $(mr)
}

function xc(e) {
    At(mr.current);
    var t = At(We.current),
        n = Hs(t, e.type);
    t !== n && (O(dr, e), O(We, n))
}

function la(e) {
    dr.current === e && ($(We), $(dr))
}
var V = St(0);

function Sl(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var ks = [];

function sa() {
    for (var e = 0; e < ks.length; e++) ks[e]._workInProgressVersionPrimary = null;
    ks.length = 0
}
var tl = st.ReactCurrentDispatcher,
    bs = st.ReactCurrentBatchConfig,
    Bt = 0,
    W = null,
    J = null,
    ee = null,
    Cl = !1,
    Gn = !1,
    fr = 0,
    Ef = 0;

function se() {
    throw Error(N(321))
}

function ia(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Oe(e[n], t[n])) return !1;
    return !0
}

function aa(e, t, n, r, l, i) {
    if (Bt = i, W = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, tl.current = e === null || e.memoizedState === null ? Lf : _f, e = n(r, l), Gn) {
        i = 0;
        do {
            if (Gn = !1, fr = 0, 25 <= i) throw Error(N(301));
            i += 1, ee = J = null, t.updateQueue = null, tl.current = Tf, e = n(r, l)
        } while (Gn)
    }
    if (tl.current = El, t = J !== null && J.next !== null, Bt = 0, ee = J = W = null, Cl = !1, t) throw Error(N(300));
    return e
}

function oa() {
    var e = fr !== 0;
    return fr = 0, e
}

function He() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return ee === null ? W.memoizedState = ee = e : ee = ee.next = e, ee
}

function Le() {
    if (J === null) {
        var e = W.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = J.next;
    var t = ee === null ? W.memoizedState : ee.next;
    if (t !== null) ee = t, J = e;
    else {
        if (e === null) throw Error(N(310));
        J = e, e = {
            memoizedState: J.memoizedState,
            baseState: J.baseState,
            baseQueue: J.baseQueue,
            queue: J.queue,
            next: null
        }, ee === null ? W.memoizedState = ee = e : ee = ee.next = e
    }
    return ee
}

function pr(e, t) {
    return typeof t == "function" ? t(e) : t
}

function Ss(e) {
    var t = Le(),
        n = t.queue;
    if (n === null) throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = J,
        l = r.baseQueue,
        i = n.pending;
    if (i !== null) {
        if (l !== null) {
            var a = l.next;
            l.next = i.next, i.next = a
        }
        r.baseQueue = l = i, n.pending = null
    }
    if (l !== null) {
        i = l.next, r = r.baseState;
        var o = a = null,
            u = null,
            c = i;
        do {
            var p = c.lane;
            if ((Bt & p) === p) u !== null && (u = u.next = {
                lane: 0,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
            }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
            else {
                var h = {
                    lane: p,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                };
                u === null ? (o = u = h, a = r) : u = u.next = h, W.lanes |= p, Vt |= p
            }
            c = c.next
        } while (c !== null && c !== i);
        u === null ? a = r : u.next = o, Oe(r, t.memoizedState) || (he = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = u, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        l = e;
        do i = l.lane, W.lanes |= i, Vt |= i, l = l.next; while (l !== e)
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function Cs(e) {
    var t = Le(),
        n = t.queue;
    if (n === null) throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        l = n.pending,
        i = t.memoizedState;
    if (l !== null) {
        n.pending = null;
        var a = l = l.next;
        do i = e(i, a.action), a = a.next; while (a !== l);
        Oe(i, t.memoizedState) || (he = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i
    }
    return [i, r]
}

function gc() {}

function yc(e, t) {
    var n = W,
        r = Le(),
        l = t(),
        i = !Oe(r.memoizedState, l);
    if (i && (r.memoizedState = l, he = !0), r = r.queue, ua(jc.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || ee !== null && ee.memoizedState.tag & 1) {
        if (n.flags |= 2048, hr(9, wc.bind(null, n, r, l, t), void 0, null), te === null) throw Error(N(349));
        Bt & 30 || vc(n, t, l)
    }
    return l
}

function vc(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = W.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, W.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function wc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Nc(t) && kc(e)
}

function jc(e, t, n) {
    return n(function() {
        Nc(t) && kc(e)
    })
}

function Nc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Oe(e, n)
    } catch {
        return !0
    }
}

function kc(e) {
    var t = nt(e, 1);
    t !== null && Ie(t, e, 1, -1)
}

function vo(e) {
    var t = He();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pr,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = Mf.bind(null, W, e), [t.memoizedState, e]
}

function hr(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = W.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, W.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function bc() {
    return Le().memoizedState
}

function nl(e, t, n, r) {
    var l = He();
    W.flags |= e, l.memoizedState = hr(1 | t, n, void 0, r === void 0 ? null : r)
}

function Vl(e, t, n, r) {
    var l = Le();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (J !== null) {
        var a = J.memoizedState;
        if (i = a.destroy, r !== null && ia(r, a.deps)) {
            l.memoizedState = hr(t, n, i, r);
            return
        }
    }
    W.flags |= e, l.memoizedState = hr(1 | t, n, i, r)
}

function wo(e, t) {
    return nl(8390656, 8, e, t)
}

function ua(e, t) {
    return Vl(2048, 8, e, t)
}

function Sc(e, t) {
    return Vl(4, 2, e, t)
}

function Cc(e, t) {
    return Vl(4, 4, e, t)
}

function Ec(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function Pc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Vl(4, 4, Ec.bind(null, t, e), n)
}

function ca() {}

function Rc(e, t) {
    var n = Le();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ia(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function Mc(e, t) {
    var n = Le();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ia(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function Lc(e, t, n) {
    return Bt & 21 ? (Oe(n, t) || (n = Au(), W.lanes |= n, Vt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, he = !0), e.memoizedState = n)
}

function Pf(e, t) {
    var n = I;
    I = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = bs.transition;
    bs.transition = {};
    try {
        e(!1), t()
    } finally {
        I = n, bs.transition = r
    }
}

function _c() {
    return Le().memoizedState
}

function Rf(e, t, n) {
    var r = vt(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, Tc(e)) zc(t, n);
    else if (n = pc(e, t, n, r), n !== null) {
        var l = ce();
        Ie(n, e, r, l), Dc(n, t, r)
    }
}

function Mf(e, t, n) {
    var r = vt(e),
        l = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (Tc(e)) zc(t, l);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
            var a = t.lastRenderedState,
                o = i(a, n);
            if (l.hasEagerState = !0, l.eagerState = o, Oe(o, a)) {
                var u = t.interleaved;
                u === null ? (l.next = l, ta(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
                return
            }
        } catch {} finally {}
        n = pc(e, t, l, r), n !== null && (l = ce(), Ie(n, e, r, l), Dc(n, t, r))
    }
}

function Tc(e) {
    var t = e.alternate;
    return e === W || t !== null && t === W
}

function zc(e, t) {
    Gn = Cl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function Dc(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, Ui(e, n)
    }
}
var El = {
        readContext: Me,
        useCallback: se,
        useContext: se,
        useEffect: se,
        useImperativeHandle: se,
        useInsertionEffect: se,
        useLayoutEffect: se,
        useMemo: se,
        useReducer: se,
        useRef: se,
        useState: se,
        useDebugValue: se,
        useDeferredValue: se,
        useTransition: se,
        useMutableSource: se,
        useSyncExternalStore: se,
        useId: se,
        unstable_isNewReconciler: !1
    },
    Lf = {
        readContext: Me,
        useCallback: function(e, t) {
            return He().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: Me,
        useEffect: wo,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, nl(4194308, 4, Ec.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return nl(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return nl(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = He();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = He();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = Rf.bind(null, W, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = He();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: vo,
        useDebugValue: ca,
        useDeferredValue: function(e) {
            return He().memoizedState = e
        },
        useTransition: function() {
            var e = vo(!1),
                t = e[0];
            return e = Pf.bind(null, e[1]), He().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = W,
                l = He();
            if (U) {
                if (n === void 0) throw Error(N(407));
                n = n()
            } else {
                if (n = t(), te === null) throw Error(N(349));
                Bt & 30 || vc(r, t, n)
            }
            l.memoizedState = n;
            var i = {
                value: n,
                getSnapshot: t
            };
            return l.queue = i, wo(jc.bind(null, r, i, e), [e]), r.flags |= 2048, hr(9, wc.bind(null, r, i, n, t), void 0, null), n
        },
        useId: function() {
            var e = He(),
                t = te.identifierPrefix;
            if (U) {
                var n = Xe,
                    r = Ge;
                n = (r & ~(1 << 32 - Ae(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = fr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = Ef++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    _f = {
        readContext: Me,
        useCallback: Rc,
        useContext: Me,
        useEffect: ua,
        useImperativeHandle: Pc,
        useInsertionEffect: Sc,
        useLayoutEffect: Cc,
        useMemo: Mc,
        useReducer: Ss,
        useRef: bc,
        useState: function() {
            return Ss(pr)
        },
        useDebugValue: ca,
        useDeferredValue: function(e) {
            var t = Le();
            return Lc(t, J.memoizedState, e)
        },
        useTransition: function() {
            var e = Ss(pr)[0],
                t = Le().memoizedState;
            return [e, t]
        },
        useMutableSource: gc,
        useSyncExternalStore: yc,
        useId: _c,
        unstable_isNewReconciler: !1
    },
    Tf = {
        readContext: Me,
        useCallback: Rc,
        useContext: Me,
        useEffect: ua,
        useImperativeHandle: Pc,
        useInsertionEffect: Sc,
        useLayoutEffect: Cc,
        useMemo: Mc,
        useReducer: Cs,
        useRef: bc,
        useState: function() {
            return Cs(pr)
        },
        useDebugValue: ca,
        useDeferredValue: function(e) {
            var t = Le();
            return J === null ? t.memoizedState = e : Lc(t, J.memoizedState, e)
        },
        useTransition: function() {
            var e = Cs(pr)[0],
                t = Le().memoizedState;
            return [e, t]
        },
        useMutableSource: gc,
        useSyncExternalStore: yc,
        useId: _c,
        unstable_isNewReconciler: !1
    };

function Te(e, t) {
    if (e && e.defaultProps) {
        t = Q({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function ui(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : Q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Wl = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? Kt(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = ce(),
            l = vt(e),
            i = Je(r, l);
        i.payload = t, n != null && (i.callback = n), t = gt(e, i, l), t !== null && (Ie(t, e, l, r), el(t, e, l))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = ce(),
            l = vt(e),
            i = Je(r, l);
        i.tag = 1, i.payload = t, n != null && (i.callback = n), t = gt(e, i, l), t !== null && (Ie(t, e, l, r), el(t, e, l))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = ce(),
            r = vt(e),
            l = Je(n, r);
        l.tag = 2, t != null && (l.callback = t), t = gt(e, l, r), t !== null && (Ie(t, e, r, n), el(t, e, r))
    }
};

function jo(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !ar(n, r) || !ar(l, i) : !0
}

function Ac(e, t, n) {
    var r = !1,
        l = Nt,
        i = t.contextType;
    return typeof i == "object" && i !== null ? i = Me(i) : (l = ge(t) ? Ut : oe.current, r = t.contextTypes, i = (r = r != null) ? gn(e, l) : Nt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Wl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t
}

function No(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Wl.enqueueReplaceState(t, t.state, null)
}

function ci(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, na(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Me(i) : (i = ge(t) ? Ut : oe.current, l.context = gn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (ui(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Wl.enqueueReplaceState(l, l.state, null), bl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308)
}

function jn(e, t) {
    try {
        var n = "",
            r = t;
        do n += im(r), r = r.return; while (r);
        var l = n
    } catch (i) {
        l = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: l,
        digest: null
    }
}

function Es(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function di(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var zf = typeof WeakMap == "function" ? WeakMap : Map;

function Ic(e, t, n) {
    n = Je(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Rl || (Rl = !0, ji = r), di(e, t)
    }, n
}

function Oc(e, t, n) {
    n = Je(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var l = t.value;
        n.payload = function() {
            return r(l)
        }, n.callback = function() {
            di(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        di(e, t), typeof r != "function" && (yt === null ? yt = new Set([this]) : yt.add(this));
        var a = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: a !== null ? a : ""
        })
    }), n
}

function ko(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new zf;
        var l = new Set;
        r.set(t, l)
    } else l = r.get(t), l === void 0 && (l = new Set, r.set(t, l));
    l.has(n) || (l.add(n), e = Yf.bind(null, e, t, n), t.then(e, e))
}

function bo(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function So(e, t, n, r, l) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Je(-1, 1), t.tag = 2, gt(n, t, 1))), n.lanes |= 1), e)
}
var Df = st.ReactCurrentOwner,
    he = !1;

function ue(e, t, n, r) {
    t.child = e === null ? fc(t, null, n, r) : vn(t, e.child, n, r)
}

function Co(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return fn(t, l), r = aa(e, t, n, r, i, l), n = oa(), e !== null && !he ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (U && n && Gi(t), t.flags |= 1, ue(e, t, r, l), t.child)
}

function Eo(e, t, n, r, l) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !ya(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Fc(e, t, i, r, l)) : (e = il(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (i = e.child, !(e.lanes & l)) {
        var a = i.memoizedProps;
        if (n = n.compare, n = n !== null ? n : ar, n(a, r) && e.ref === t.ref) return rt(e, t, l)
    }
    return t.flags |= 1, e = wt(i, r), e.ref = t.ref, e.return = t, t.child = e
}

function Fc(e, t, n, r, l) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (ar(i, r) && e.ref === t.ref)
            if (he = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) e.flags & 131072 && (he = !0);
            else return t.lanes = e.lanes, rt(e, t, l)
    }
    return mi(e, t, n, r, l)
}

function $c(e, t, n) {
    var r = t.pendingProps,
        l = r.children,
        i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, O(on, ve), ve |= n;
        else {
            if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, O(on, ve), ve |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = i !== null ? i.baseLanes : n, O(on, ve), ve |= r
        }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, O(on, ve), ve |= r;
    return ue(e, t, l, n), t.child
}

function Uc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function mi(e, t, n, r, l) {
    var i = ge(n) ? Ut : oe.current;
    return i = gn(t, i), fn(t, l), n = aa(e, t, n, r, i, l), r = oa(), e !== null && !he ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (U && r && Gi(t), t.flags |= 1, ue(e, t, n, l), t.child)
}

function Po(e, t, n, r, l) {
    if (ge(n)) {
        var i = !0;
        vl(t)
    } else i = !1;
    if (fn(t, l), t.stateNode === null) rl(e, t), Ac(t, n, r), ci(t, n, r, l), r = !0;
    else if (e === null) {
        var a = t.stateNode,
            o = t.memoizedProps;
        a.props = o;
        var u = a.context,
            c = n.contextType;
        typeof c == "object" && c !== null ? c = Me(c) : (c = ge(n) ? Ut : oe.current, c = gn(t, c));
        var p = n.getDerivedStateFromProps,
            h = typeof p == "function" || typeof a.getSnapshotBeforeUpdate == "function";
        h || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== r || u !== c) && No(t, a, r, c), ot = !1;
        var f = t.memoizedState;
        a.state = f, bl(t, r, a, l), u = t.memoizedState, o !== r || f !== u || xe.current || ot ? (typeof p == "function" && (ui(t, n, p, r), u = t.memoizedState), (o = ot || jo(t, n, o, r, f, u, c)) ? (h || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), a.props = r, a.state = u, a.context = c, r = o) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        a = t.stateNode, hc(e, t), o = t.memoizedProps, c = t.type === t.elementType ? o : Te(t.type, o), a.props = c, h = t.pendingProps, f = a.context, u = n.contextType, typeof u == "object" && u !== null ? u = Me(u) : (u = ge(n) ? Ut : oe.current, u = gn(t, u));
        var v = n.getDerivedStateFromProps;
        (p = typeof v == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== h || f !== u) && No(t, a, r, u), ot = !1, f = t.memoizedState, a.state = f, bl(t, r, a, l);
        var g = t.memoizedState;
        o !== h || f !== g || xe.current || ot ? (typeof v == "function" && (ui(t, n, v, r), g = t.memoizedState), (c = ot || jo(t, n, c, r, f, g, u) || !1) ? (p || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, g, u), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, g, u)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), a.props = r, a.state = g, a.context = u, r = c) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return fi(e, t, n, r, i, l)
}

function fi(e, t, n, r, l, i) {
    Uc(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && fo(t, n, !1), rt(e, t, i);
    r = t.stateNode, Df.current = t;
    var o = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = vn(t, e.child, null, i), t.child = vn(t, null, o, i)) : ue(e, t, o, i), t.memoizedState = r.state, l && fo(t, n, !0), t.child
}

function Hc(e) {
    var t = e.stateNode;
    t.pendingContext ? mo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && mo(e, t.context, !1), ra(e, t.containerInfo)
}

function Ro(e, t, n, r, l) {
    return yn(), Ji(l), t.flags |= 256, ue(e, t, n, r), t.child
}
var pi = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function hi(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function Bc(e, t, n) {
    var r = t.pendingProps,
        l = V.current,
        i = !1,
        a = (t.flags & 128) !== 0,
        o;
    if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), o ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), O(V, l & 1), e === null) return ai(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = {
        mode: "hidden",
        children: a
    }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Yl(a, r, 0, null), e = Ft(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = hi(n), t.memoizedState = pi, e) : da(t, a));
    if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return Af(e, t, a, r, o, l, n);
    if (i) {
        i = r.fallback, a = t.mode, l = e.child, o = l.sibling;
        var u = {
            mode: "hidden",
            children: r.children
        };
        return !(a & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = wt(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? i = wt(o, i) : (i = Ft(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? hi(n) : {
            baseLanes: a.baseLanes | n,
            cachePool: null,
            transitions: a.transitions
        }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = pi, r
    }
    return i = e.child, e = i.sibling, r = wt(i, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function da(e, t) {
    return t = Yl({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function Vr(e, t, n, r) {
    return r !== null && Ji(r), vn(t, e.child, null, n), e = da(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function Af(e, t, n, r, l, i, a) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = Es(Error(N(422))), Vr(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Yl({
        mode: "visible",
        children: r.children
    }, l, 0, null), i = Ft(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && vn(t, e.child, null, a), t.child.memoizedState = hi(a), t.memoizedState = pi, i);
    if (!(t.mode & 1)) return Vr(e, t, a, null);
    if (l.data === "$!") {
        if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
        return r = o, i = Error(N(419)), r = Es(i, r, void 0), Vr(e, t, a, r)
    }
    if (o = (a & e.childLanes) !== 0, he || o) {
        if (r = te, r !== null) {
            switch (a & -a) {
                case 4:
                    l = 2;
                    break;
                case 16:
                    l = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    l = 32;
                    break;
                case 536870912:
                    l = 268435456;
                    break;
                default:
                    l = 0
            }
            l = l & (r.suspendedLanes | a) ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, nt(e, l), Ie(r, e, l, -1))
        }
        return ga(), r = Es(Error(N(421))), Vr(e, t, a, r)
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Gf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, we = xt(l.nextSibling), je = t, U = !0, De = null, e !== null && (Ce[Ee++] = Ge, Ce[Ee++] = Xe, Ce[Ee++] = Ht, Ge = e.id, Xe = e.overflow, Ht = t), t = da(t, r.children), t.flags |= 4096, t)
}

function Mo(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), oi(e.return, t, n)
}

function Ps(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l)
}

function Vc(e, t, n) {
    var r = t.pendingProps,
        l = r.revealOrder,
        i = r.tail;
    if (ue(e, t, r.children, n), r = V.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && Mo(e, n, t);
            else if (e.tag === 19) Mo(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (O(V, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (l) {
        case "forwards":
            for (n = t.child, l = null; n !== null;) e = n.alternate, e !== null && Sl(e) === null && (l = n), n = n.sibling;
            n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Ps(t, !1, l, n, i);
            break;
        case "backwards":
            for (n = null, l = t.child, t.child = null; l !== null;) {
                if (e = l.alternate, e !== null && Sl(e) === null) {
                    t.child = l;
                    break
                }
                e = l.sibling, l.sibling = n, n = l, l = e
            }
            Ps(t, !0, n, null, i);
            break;
        case "together":
            Ps(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function rl(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function rt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Vt |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(N(153));
    if (t.child !== null) {
        for (e = t.child, n = wt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = wt(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function If(e, t, n) {
    switch (t.tag) {
        case 3:
            Hc(t), yn();
            break;
        case 5:
            xc(t);
            break;
        case 1:
            ge(t.type) && vl(t);
            break;
        case 4:
            ra(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                l = t.memoizedProps.value;
            O(Nl, r._currentValue), r._currentValue = l;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (O(V, V.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Bc(e, t, n) : (O(V, V.current & 1), e = rt(e, t, n), e !== null ? e.sibling : null);
            O(V, V.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return Vc(e, t, n);
                t.flags |= 128
            }
            if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), O(V, V.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, $c(e, t, n)
    }
    return rt(e, t, n)
}
var Wc, xi, Qc, Kc;
Wc = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
xi = function() {};
Qc = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
        e = t.stateNode, At(We.current);
        var i = null;
        switch (n) {
            case "input":
                l = Os(e, l), r = Os(e, r), i = [];
                break;
            case "select":
                l = Q({}, l, {
                    value: void 0
                }), r = Q({}, r, {
                    value: void 0
                }), i = [];
                break;
            case "textarea":
                l = Us(e, l), r = Us(e, r), i = [];
                break;
            default:
                typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = gl)
        }
        Bs(n, r);
        var a;
        n = null;
        for (c in l)
            if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
                if (c === "style") {
                    var o = l[c];
                    for (a in o) o.hasOwnProperty(a) && (n || (n = {}), n[a] = "")
                } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (er.hasOwnProperty(c) ? i || (i = []) : (i = i || []).push(c, null));
        for (c in r) {
            var u = r[c];
            if (o = l != null ? l[c] : void 0, r.hasOwnProperty(c) && u !== o && (u != null || o != null))
                if (c === "style")
                    if (o) {
                        for (a in o) !o.hasOwnProperty(a) || u && u.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
                        for (a in u) u.hasOwnProperty(a) && o[a] !== u[a] && (n || (n = {}), n[a] = u[a])
                    } else n || (i || (i = []), i.push(c, n)), n = u;
            else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, o = o ? o.__html : void 0, u != null && o !== u && (i = i || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (i = i || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (er.hasOwnProperty(c) ? (u != null && c === "onScroll" && F("scroll", e), i || o === u || (i = [])) : (i = i || []).push(c, u))
        }
        n && (i = i || []).push("style", n);
        var c = i;
        (t.updateQueue = c) && (t.flags |= 4)
    }
};
Kc = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function In(e, t) {
    if (!U) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function ie(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else
        for (l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function Of(e, t, n) {
    var r = t.pendingProps;
    switch (Xi(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return ie(t), null;
        case 1:
            return ge(t.type) && yl(), ie(t), null;
        case 3:
            return r = t.stateNode, wn(), $(xe), $(oe), sa(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Hr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, De !== null && (bi(De), De = null))), xi(e, t), ie(t), null;
        case 5:
            la(t);
            var l = At(mr.current);
            if (n = t.type, e !== null && t.stateNode != null) Qc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(N(166));
                    return ie(t), null
                }
                if (e = At(We.current), Hr(t)) {
                    r = t.stateNode, n = t.type;
                    var i = t.memoizedProps;
                    switch (r[Be] = t, r[cr] = i, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            F("cancel", r), F("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            F("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (l = 0; l < Bn.length; l++) F(Bn[l], r);
                            break;
                        case "source":
                            F("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            F("error", r), F("load", r);
                            break;
                        case "details":
                            F("toggle", r);
                            break;
                        case "input":
                            Oa(r, i), F("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!i.multiple
                            }, F("invalid", r);
                            break;
                        case "textarea":
                            $a(r, i), F("invalid", r)
                    }
                    Bs(n, i), l = null;
                    for (var a in i)
                        if (i.hasOwnProperty(a)) {
                            var o = i[a];
                            a === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== !0 && Ur(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== !0 && Ur(r.textContent, o, e), l = ["children", "" + o]) : er.hasOwnProperty(a) && o != null && a === "onScroll" && F("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            Tr(r), Fa(r, i, !0);
                            break;
                        case "textarea":
                            Tr(r), Ua(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof i.onClick == "function" && (r.onclick = gl)
                    }
                    r = l, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ju(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, {
                        is: r.is
                    }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Be] = t, e[cr] = r, Wc(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (a = Vs(n, r), n) {
                            case "dialog":
                                F("cancel", e), F("close", e), l = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                F("load", e), l = r;
                                break;
                            case "video":
                            case "audio":
                                for (l = 0; l < Bn.length; l++) F(Bn[l], e);
                                l = r;
                                break;
                            case "source":
                                F("error", e), l = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                F("error", e), F("load", e), l = r;
                                break;
                            case "details":
                                F("toggle", e), l = r;
                                break;
                            case "input":
                                Oa(e, r), l = Os(e, r), F("invalid", e);
                                break;
                            case "option":
                                l = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, l = Q({}, r, {
                                    value: void 0
                                }), F("invalid", e);
                                break;
                            case "textarea":
                                $a(e, r), l = Us(e, r), F("invalid", e);
                                break;
                            default:
                                l = r
                        }
                        Bs(n, l),
                        o = l;
                        for (i in o)
                            if (o.hasOwnProperty(i)) {
                                var u = o[i];
                                i === "style" ? bu(e, u) : i === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && Nu(e, u)) : i === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && tr(e, u) : typeof u == "number" && tr(e, "" + u) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (er.hasOwnProperty(i) ? u != null && i === "onScroll" && F("scroll", e) : u != null && Di(e, i, u, a))
                            }
                        switch (n) {
                            case "input":
                                Tr(e), Fa(e, r, !1);
                                break;
                            case "textarea":
                                Tr(e), Ua(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + jt(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, i = r.value, i != null ? un(e, !!r.multiple, i, !1) : r.defaultValue != null && un(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof l.onClick == "function" && (e.onclick = gl)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return ie(t), null;
        case 6:
            if (e && t.stateNode != null) Kc(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
                if (n = At(mr.current), At(We.current), Hr(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[Be] = t, (i = r.nodeValue !== n) && (e = je, e !== null)) switch (e.tag) {
                        case 3:
                            Ur(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Ur(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    i && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Be] = t, t.stateNode = r
            }
            return ie(t), null;
        case 13:
            if ($(V), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (U && we !== null && t.mode & 1 && !(t.flags & 128)) dc(), yn(), t.flags |= 98560, i = !1;
                else if (i = Hr(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!i) throw Error(N(318));
                        if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(N(317));
                        i[Be] = t
                    } else yn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    ie(t), i = !1
                } else De !== null && (bi(De), De = null), i = !0;
                if (!i) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || V.current & 1 ? Z === 0 && (Z = 3) : ga())), t.updateQueue !== null && (t.flags |= 4), ie(t), null);
        case 4:
            return wn(), xi(e, t), e === null && or(t.stateNode.containerInfo), ie(t), null;
        case 10:
            return ea(t.type._context), ie(t), null;
        case 17:
            return ge(t.type) && yl(), ie(t), null;
        case 19:
            if ($(V), i = t.memoizedState, i === null) return ie(t), null;
            if (r = (t.flags & 128) !== 0, a = i.rendering, a === null)
                if (r) In(i, !1);
                else {
                    if (Z !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (a = Sl(e), a !== null) {
                                for (t.flags |= 128, In(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return O(V, V.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    i.tail !== null && G() > Nn && (t.flags |= 128, r = !0, In(i, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = Sl(a), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), In(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !U) return ie(t), null
                    } else 2 * G() - i.renderingStartTime > Nn && n !== 1073741824 && (t.flags |= 128, r = !0, In(i, !1), t.lanes = 4194304);
                i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a)
            }
            return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = G(), t.sibling = null, n = V.current, O(V, r ? n & 1 | 2 : n & 1), t) : (ie(t), null);
        case 22:
        case 23:
            return xa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ve & 1073741824 && (ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ie(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(N(156, t.tag))
}

function Ff(e, t) {
    switch (Xi(t), t.tag) {
        case 1:
            return ge(t.type) && yl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return wn(), $(xe), $(oe), sa(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return la(t), null;
        case 13:
            if ($(V), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(N(340));
                yn()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return $(V), null;
        case 4:
            return wn(), null;
        case 10:
            return ea(t.type._context), null;
        case 22:
        case 23:
            return xa(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var Wr = !1,
    ae = !1,
    $f = typeof WeakSet == "function" ? WeakSet : Set,
    S = null;

function an(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            K(e, t, r)
        } else n.current = null
}

function gi(e, t, n) {
    try {
        n()
    } catch (r) {
        K(e, t, r)
    }
}
var Lo = !1;

function Uf(e, t) {
    if (ei = pl, e = Zu(), Yi(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var l = r.anchorOffset,
                    i = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, i.nodeType
                } catch {
                    n = null;
                    break e
                }
                var a = 0,
                    o = -1,
                    u = -1,
                    c = 0,
                    p = 0,
                    h = e,
                    f = null;
                t: for (;;) {
                    for (var v; h !== n || l !== 0 && h.nodeType !== 3 || (o = a + l), h !== i || r !== 0 && h.nodeType !== 3 || (u = a + r), h.nodeType === 3 && (a += h.nodeValue.length), (v = h.firstChild) !== null;) f = h, h = v;
                    for (;;) {
                        if (h === e) break t;
                        if (f === n && ++c === l && (o = a), f === i && ++p === r && (u = a), (v = h.nextSibling) !== null) break;
                        h = f, f = h.parentNode
                    }
                    h = v
                }
                n = o === -1 || u === -1 ? null : {
                    start: o,
                    end: u
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (ti = {
            focusedElem: e,
            selectionRange: n
        }, pl = !1, S = t; S !== null;)
        if (t = S, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, S = e;
        else
            for (; S !== null;) {
                t = S;
                try {
                    var g = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (g !== null) {
                                var w = g.memoizedProps,
                                    b = g.memoizedState,
                                    m = t.stateNode,
                                    d = m.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Te(t.type, w), b);
                                m.__reactInternalSnapshotBeforeUpdate = d
                            }
                            break;
                        case 3:
                            var x = t.stateNode.containerInfo;
                            x.nodeType === 1 ? x.textContent = "" : x.nodeType === 9 && x.documentElement && x.removeChild(x.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(N(163))
                    }
                } catch (j) {
                    K(t, t.return, j)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, S = e;
                    break
                }
                S = t.return
            }
    return g = Lo, Lo = !1, g
}

function Xn(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var l = r = r.next;
        do {
            if ((l.tag & e) === e) {
                var i = l.destroy;
                l.destroy = void 0, i !== void 0 && gi(t, n, i)
            }
            l = l.next
        } while (l !== r)
    }
}

function Ql(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function yi(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function Yc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Yc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Be], delete t[cr], delete t[li], delete t[kf], delete t[bf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function Gc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function _o(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || Gc(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function vi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = gl));
    else if (r !== 4 && (e = e.child, e !== null))
        for (vi(e, t, n), e = e.sibling; e !== null;) vi(e, t, n), e = e.sibling
}

function wi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (wi(e, t, n), e = e.sibling; e !== null;) wi(e, t, n), e = e.sibling
}
var ne = null,
    ze = !1;

function it(e, t, n) {
    for (n = n.child; n !== null;) Xc(e, t, n), n = n.sibling
}

function Xc(e, t, n) {
    if (Ve && typeof Ve.onCommitFiberUnmount == "function") try {
        Ve.onCommitFiberUnmount(Ol, n)
    } catch {}
    switch (n.tag) {
        case 5:
            ae || an(n, t);
        case 6:
            var r = ne,
                l = ze;
            ne = null, it(e, t, n), ne = r, ze = l, ne !== null && (ze ? (e = ne, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ne.removeChild(n.stateNode));
            break;
        case 18:
            ne !== null && (ze ? (e = ne, n = n.stateNode, e.nodeType === 8 ? js(e.parentNode, n) : e.nodeType === 1 && js(e, n), sr(e)) : js(ne, n.stateNode));
            break;
        case 4:
            r = ne, l = ze, ne = n.stateNode.containerInfo, ze = !0, it(e, t, n), ne = r, ze = l;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!ae && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                l = r = r.next;
                do {
                    var i = l,
                        a = i.destroy;
                    i = i.tag, a !== void 0 && (i & 2 || i & 4) && gi(n, t, a), l = l.next
                } while (l !== r)
            }
            it(e, t, n);
            break;
        case 1:
            if (!ae && (an(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (o) {
                K(n, t, o)
            }
            it(e, t, n);
            break;
        case 21:
            it(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (ae = (r = ae) || n.memoizedState !== null, it(e, t, n), ae = r) : it(e, t, n);
            break;
        default:
            it(e, t, n)
    }
}

function To(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new $f), t.forEach(function(r) {
            var l = Xf.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(l, l))
        })
    }
}

function _e(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var l = n[r];
            try {
                var i = e,
                    a = t,
                    o = a;
                e: for (; o !== null;) {
                    switch (o.tag) {
                        case 5:
                            ne = o.stateNode, ze = !1;
                            break e;
                        case 3:
                            ne = o.stateNode.containerInfo, ze = !0;
                            break e;
                        case 4:
                            ne = o.stateNode.containerInfo, ze = !0;
                            break e
                    }
                    o = o.return
                }
                if (ne === null) throw Error(N(160));
                Xc(i, a, l), ne = null, ze = !1;
                var u = l.alternate;
                u !== null && (u.return = null), l.return = null
            } catch (c) {
                K(l, t, c)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) Jc(t, e), t = t.sibling
}

function Jc(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (_e(t, e), Ue(e), r & 4) {
                try {
                    Xn(3, e, e.return), Ql(3, e)
                } catch (w) {
                    K(e, e.return, w)
                }
                try {
                    Xn(5, e, e.return)
                } catch (w) {
                    K(e, e.return, w)
                }
            }
            break;
        case 1:
            _e(t, e), Ue(e), r & 512 && n !== null && an(n, n.return);
            break;
        case 5:
            if (_e(t, e), Ue(e), r & 512 && n !== null && an(n, n.return), e.flags & 32) {
                var l = e.stateNode;
                try {
                    tr(l, "")
                } catch (w) {
                    K(e, e.return, w)
                }
            }
            if (r & 4 && (l = e.stateNode, l != null)) {
                var i = e.memoizedProps,
                    a = n !== null ? n.memoizedProps : i,
                    o = e.type,
                    u = e.updateQueue;
                if (e.updateQueue = null, u !== null) try {
                    o === "input" && i.type === "radio" && i.name != null && vu(l, i), Vs(o, a);
                    var c = Vs(o, i);
                    for (a = 0; a < u.length; a += 2) {
                        var p = u[a],
                            h = u[a + 1];
                        p === "style" ? bu(l, h) : p === "dangerouslySetInnerHTML" ? Nu(l, h) : p === "children" ? tr(l, h) : Di(l, p, h, c)
                    }
                    switch (o) {
                        case "input":
                            Fs(l, i);
                            break;
                        case "textarea":
                            wu(l, i);
                            break;
                        case "select":
                            var f = l._wrapperState.wasMultiple;
                            l._wrapperState.wasMultiple = !!i.multiple;
                            var v = i.value;
                            v != null ? un(l, !!i.multiple, v, !1) : f !== !!i.multiple && (i.defaultValue != null ? un(l, !!i.multiple, i.defaultValue, !0) : un(l, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    l[cr] = i
                } catch (w) {
                    K(e, e.return, w)
                }
            }
            break;
        case 6:
            if (_e(t, e), Ue(e), r & 4) {
                if (e.stateNode === null) throw Error(N(162));
                l = e.stateNode, i = e.memoizedProps;
                try {
                    l.nodeValue = i
                } catch (w) {
                    K(e, e.return, w)
                }
            }
            break;
        case 3:
            if (_e(t, e), Ue(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                sr(t.containerInfo)
            } catch (w) {
                K(e, e.return, w)
            }
            break;
        case 4:
            _e(t, e), Ue(e);
            break;
        case 13:
            _e(t, e), Ue(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (pa = G())), r & 4 && To(e);
            break;
        case 22:
            if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (ae = (c = ae) || p, _e(t, e), ae = c) : _e(t, e), Ue(e), r & 8192) {
                if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !p && e.mode & 1)
                    for (S = e, p = e.child; p !== null;) {
                        for (h = S = p; S !== null;) {
                            switch (f = S, v = f.child, f.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    Xn(4, f, f.return);
                                    break;
                                case 1:
                                    an(f, f.return);
                                    var g = f.stateNode;
                                    if (typeof g.componentWillUnmount == "function") {
                                        r = f, n = f.return;
                                        try {
                                            t = r, g.props = t.memoizedProps, g.state = t.memoizedState, g.componentWillUnmount()
                                        } catch (w) {
                                            K(r, n, w)
                                        }
                                    }
                                    break;
                                case 5:
                                    an(f, f.return);
                                    break;
                                case 22:
                                    if (f.memoizedState !== null) {
                                        Do(h);
                                        continue
                                    }
                            }
                            v !== null ? (v.return = f, S = v) : Do(h)
                        }
                        p = p.sibling
                    }
                e: for (p = null, h = e;;) {
                    if (h.tag === 5) {
                        if (p === null) {
                            p = h;
                            try {
                                l = h.stateNode, c ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = h.stateNode, u = h.memoizedProps.style, a = u != null && u.hasOwnProperty("display") ? u.display : null, o.style.display = ku("display", a))
                            } catch (w) {
                                K(e, e.return, w)
                            }
                        }
                    } else if (h.tag === 6) {
                        if (p === null) try {
                            h.stateNode.nodeValue = c ? "" : h.memoizedProps
                        } catch (w) {
                            K(e, e.return, w)
                        }
                    } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
                        h.child.return = h, h = h.child;
                        continue
                    }
                    if (h === e) break e;
                    for (; h.sibling === null;) {
                        if (h.return === null || h.return === e) break e;
                        p === h && (p = null), h = h.return
                    }
                    p === h && (p = null), h.sibling.return = h.return, h = h.sibling
                }
            }
            break;
        case 19:
            _e(t, e), Ue(e), r & 4 && To(e);
            break;
        case 21:
            break;
        default:
            _e(t, e), Ue(e)
    }
}

function Ue(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (Gc(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(N(160))
            }
            switch (r.tag) {
                case 5:
                    var l = r.stateNode;
                    r.flags & 32 && (tr(l, ""), r.flags &= -33);
                    var i = _o(e);
                    wi(e, i, l);
                    break;
                case 3:
                case 4:
                    var a = r.stateNode.containerInfo,
                        o = _o(e);
                    vi(e, o, a);
                    break;
                default:
                    throw Error(N(161))
            }
        }
        catch (u) {
            K(e, e.return, u)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function Hf(e, t, n) {
    S = e, Zc(e)
}

function Zc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; S !== null;) {
        var l = S,
            i = l.child;
        if (l.tag === 22 && r) {
            var a = l.memoizedState !== null || Wr;
            if (!a) {
                var o = l.alternate,
                    u = o !== null && o.memoizedState !== null || ae;
                o = Wr;
                var c = ae;
                if (Wr = a, (ae = u) && !c)
                    for (S = l; S !== null;) a = S, u = a.child, a.tag === 22 && a.memoizedState !== null ? Ao(l) : u !== null ? (u.return = a, S = u) : Ao(l);
                for (; i !== null;) S = i, Zc(i), i = i.sibling;
                S = l, Wr = o, ae = c
            }
            zo(e)
        } else l.subtreeFlags & 8772 && i !== null ? (i.return = l, S = i) : zo(e)
    }
}

function zo(e) {
    for (; S !== null;) {
        var t = S;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        ae || Ql(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !ae)
                            if (n === null) r.componentDidMount();
                            else {
                                var l = t.elementType === t.type ? n.memoizedProps : Te(t.type, n.memoizedProps);
                                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && yo(t, i, r);
                        break;
                    case 3:
                        var a = t.updateQueue;
                        if (a !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            yo(t, a, n)
                        }
                        break;
                    case 5:
                        var o = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = o;
                            var u = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    u.autoFocus && n.focus();
                                    break;
                                case "img":
                                    u.src && (n.src = u.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var c = t.alternate;
                            if (c !== null) {
                                var p = c.memoizedState;
                                if (p !== null) {
                                    var h = p.dehydrated;
                                    h !== null && sr(h)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(N(163))
                }
                ae || t.flags & 512 && yi(t)
            } catch (f) {
                K(t, t.return, f)
            }
        }
        if (t === e) {
            S = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, S = n;
            break
        }
        S = t.return
    }
}

function Do(e) {
    for (; S !== null;) {
        var t = S;
        if (t === e) {
            S = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, S = n;
            break
        }
        S = t.return
    }
}

function Ao(e) {
    for (; S !== null;) {
        var t = S;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Ql(4, t)
                    } catch (u) {
                        K(t, n, u)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var l = t.return;
                        try {
                            r.componentDidMount()
                        } catch (u) {
                            K(t, l, u)
                        }
                    }
                    var i = t.return;
                    try {
                        yi(t)
                    } catch (u) {
                        K(t, i, u)
                    }
                    break;
                case 5:
                    var a = t.return;
                    try {
                        yi(t)
                    } catch (u) {
                        K(t, a, u)
                    }
            }
        } catch (u) {
            K(t, t.return, u)
        }
        if (t === e) {
            S = null;
            break
        }
        var o = t.sibling;
        if (o !== null) {
            o.return = t.return, S = o;
            break
        }
        S = t.return
    }
}
var Bf = Math.ceil,
    Pl = st.ReactCurrentDispatcher,
    ma = st.ReactCurrentOwner,
    Re = st.ReactCurrentBatchConfig,
    A = 0,
    te = null,
    X = null,
    re = 0,
    ve = 0,
    on = St(0),
    Z = 0,
    xr = null,
    Vt = 0,
    Kl = 0,
    fa = 0,
    Jn = null,
    pe = null,
    pa = 0,
    Nn = 1 / 0,
    Ke = null,
    Rl = !1,
    ji = null,
    yt = null,
    Qr = !1,
    mt = null,
    Ml = 0,
    Zn = 0,
    Ni = null,
    ll = -1,
    sl = 0;

function ce() {
    return A & 6 ? G() : ll !== -1 ? ll : ll = G()
}

function vt(e) {
    return e.mode & 1 ? A & 2 && re !== 0 ? re & -re : Cf.transition !== null ? (sl === 0 && (sl = Au()), sl) : (e = I, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Bu(e.type)), e) : 1
}

function Ie(e, t, n, r) {
    if (50 < Zn) throw Zn = 0, Ni = null, Error(N(185));
    jr(e, n, r), (!(A & 2) || e !== te) && (e === te && (!(A & 2) && (Kl |= n), Z === 4 && ct(e, re)), ye(e, r), n === 1 && A === 0 && !(t.mode & 1) && (Nn = G() + 500, Bl && Ct()))
}

function ye(e, t) {
    var n = e.callbackNode;
    Sm(e, t);
    var r = fl(e, e === te ? re : 0);
    if (r === 0) n !== null && Va(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && Va(n), t === 1) e.tag === 0 ? Sf(Io.bind(null, e)) : oc(Io.bind(null, e)), jf(function() {
            !(A & 6) && Ct()
        }), n = null;
        else {
            switch (Iu(r)) {
                case 1:
                    n = $i;
                    break;
                case 4:
                    n = zu;
                    break;
                case 16:
                    n = ml;
                    break;
                case 536870912:
                    n = Du;
                    break;
                default:
                    n = ml
            }
            n = id(n, qc.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function qc(e, t) {
    if (ll = -1, sl = 0, A & 6) throw Error(N(327));
    var n = e.callbackNode;
    if (pn() && e.callbackNode !== n) return null;
    var r = fl(e, e === te ? re : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = Ll(e, r);
    else {
        t = r;
        var l = A;
        A |= 2;
        var i = td();
        (te !== e || re !== t) && (Ke = null, Nn = G() + 500, Ot(e, t));
        do try {
            Qf();
            break
        } catch (o) {
            ed(e, o)
        }
        while (!0);
        qi(), Pl.current = i, A = l, X !== null ? t = 0 : (te = null, re = 0, t = Z)
    }
    if (t !== 0) {
        if (t === 2 && (l = Gs(e), l !== 0 && (r = l, t = ki(e, l))), t === 1) throw n = xr, Ot(e, 0), ct(e, r), ye(e, G()), n;
        if (t === 6) ct(e, r);
        else {
            if (l = e.current.alternate, !(r & 30) && !Vf(l) && (t = Ll(e, r), t === 2 && (i = Gs(e), i !== 0 && (r = i, t = ki(e, i))), t === 1)) throw n = xr, Ot(e, 0), ct(e, r), ye(e, G()), n;
            switch (e.finishedWork = l, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(N(345));
                case 2:
                    Tt(e, pe, Ke);
                    break;
                case 3:
                    if (ct(e, r), (r & 130023424) === r && (t = pa + 500 - G(), 10 < t)) {
                        if (fl(e, 0) !== 0) break;
                        if (l = e.suspendedLanes, (l & r) !== r) {
                            ce(), e.pingedLanes |= e.suspendedLanes & l;
                            break
                        }
                        e.timeoutHandle = ri(Tt.bind(null, e, pe, Ke), t);
                        break
                    }
                    Tt(e, pe, Ke);
                    break;
                case 4:
                    if (ct(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, l = -1; 0 < r;) {
                        var a = 31 - Ae(r);
                        i = 1 << a, a = t[a], a > l && (l = a), r &= ~i
                    }
                    if (r = l, r = G() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Bf(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = ri(Tt.bind(null, e, pe, Ke), r);
                        break
                    }
                    Tt(e, pe, Ke);
                    break;
                case 5:
                    Tt(e, pe, Ke);
                    break;
                default:
                    throw Error(N(329))
            }
        }
    }
    return ye(e, G()), e.callbackNode === n ? qc.bind(null, e) : null
}

function ki(e, t) {
    var n = Jn;
    return e.current.memoizedState.isDehydrated && (Ot(e, t).flags |= 256), e = Ll(e, t), e !== 2 && (t = pe, pe = n, t !== null && bi(t)), e
}

function bi(e) {
    pe === null ? pe = e : pe.push.apply(pe, e)
}

function Vf(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var l = n[r],
                        i = l.getSnapshot;
                    l = l.value;
                    try {
                        if (!Oe(i(), l)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function ct(e, t) {
    for (t &= ~fa, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - Ae(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function Io(e) {
    if (A & 6) throw Error(N(327));
    pn();
    var t = fl(e, 0);
    if (!(t & 1)) return ye(e, G()), null;
    var n = Ll(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Gs(e);
        r !== 0 && (t = r, n = ki(e, r))
    }
    if (n === 1) throw n = xr, Ot(e, 0), ct(e, t), ye(e, G()), n;
    if (n === 6) throw Error(N(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Tt(e, pe, Ke), ye(e, G()), null
}

function ha(e, t) {
    var n = A;
    A |= 1;
    try {
        return e(t)
    } finally {
        A = n, A === 0 && (Nn = G() + 500, Bl && Ct())
    }
}

function Wt(e) {
    mt !== null && mt.tag === 0 && !(A & 6) && pn();
    var t = A;
    A |= 1;
    var n = Re.transition,
        r = I;
    try {
        if (Re.transition = null, I = 1, e) return e()
    } finally {
        I = r, Re.transition = n, A = t, !(A & 6) && Ct()
    }
}

function xa() {
    ve = on.current, $(on)
}

function Ot(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, wf(n)), X !== null)
        for (n = X.return; n !== null;) {
            var r = n;
            switch (Xi(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && yl();
                    break;
                case 3:
                    wn(), $(xe), $(oe), sa();
                    break;
                case 5:
                    la(r);
                    break;
                case 4:
                    wn();
                    break;
                case 13:
                    $(V);
                    break;
                case 19:
                    $(V);
                    break;
                case 10:
                    ea(r.type._context);
                    break;
                case 22:
                case 23:
                    xa()
            }
            n = n.return
        }
    if (te = e, X = e = wt(e.current, null), re = ve = t, Z = 0, xr = null, fa = Kl = Vt = 0, pe = Jn = null, Dt !== null) {
        for (t = 0; t < Dt.length; t++)
            if (n = Dt[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var l = r.next,
                    i = n.pending;
                if (i !== null) {
                    var a = i.next;
                    i.next = l, r.next = a
                }
                n.pending = r
            }
        Dt = null
    }
    return e
}

function ed(e, t) {
    do {
        var n = X;
        try {
            if (qi(), tl.current = El, Cl) {
                for (var r = W.memoizedState; r !== null;) {
                    var l = r.queue;
                    l !== null && (l.pending = null), r = r.next
                }
                Cl = !1
            }
            if (Bt = 0, ee = J = W = null, Gn = !1, fr = 0, ma.current = null, n === null || n.return === null) {
                Z = 1, xr = t, X = null;
                break
            }
            e: {
                var i = e,
                    a = n.return,
                    o = n,
                    u = t;
                if (t = re, o.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
                    var c = u,
                        p = o,
                        h = p.tag;
                    if (!(p.mode & 1) && (h === 0 || h === 11 || h === 15)) {
                        var f = p.alternate;
                        f ? (p.updateQueue = f.updateQueue, p.memoizedState = f.memoizedState, p.lanes = f.lanes) : (p.updateQueue = null, p.memoizedState = null)
                    }
                    var v = bo(a);
                    if (v !== null) {
                        v.flags &= -257, So(v, a, o, i, t), v.mode & 1 && ko(i, c, t), t = v, u = c;
                        var g = t.updateQueue;
                        if (g === null) {
                            var w = new Set;
                            w.add(u), t.updateQueue = w
                        } else g.add(u);
                        break e
                    } else {
                        if (!(t & 1)) {
                            ko(i, c, t), ga();
                            break e
                        }
                        u = Error(N(426))
                    }
                } else if (U && o.mode & 1) {
                    var b = bo(a);
                    if (b !== null) {
                        !(b.flags & 65536) && (b.flags |= 256), So(b, a, o, i, t), Ji(jn(u, o));
                        break e
                    }
                }
                i = u = jn(u, o),
                Z !== 4 && (Z = 2),
                Jn === null ? Jn = [i] : Jn.push(i),
                i = a;do {
                    switch (i.tag) {
                        case 3:
                            i.flags |= 65536, t &= -t, i.lanes |= t;
                            var m = Ic(i, u, t);
                            go(i, m);
                            break e;
                        case 1:
                            o = u;
                            var d = i.type,
                                x = i.stateNode;
                            if (!(i.flags & 128) && (typeof d.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (yt === null || !yt.has(x)))) {
                                i.flags |= 65536, t &= -t, i.lanes |= t;
                                var j = Oc(i, o, t);
                                go(i, j);
                                break e
                            }
                    }
                    i = i.return
                } while (i !== null)
            }
            rd(n)
        } catch (k) {
            t = k, X === n && n !== null && (X = n = n.return);
            continue
        }
        break
    } while (!0)
}

function td() {
    var e = Pl.current;
    return Pl.current = El, e === null ? El : e
}

function ga() {
    (Z === 0 || Z === 3 || Z === 2) && (Z = 4), te === null || !(Vt & 268435455) && !(Kl & 268435455) || ct(te, re)
}

function Ll(e, t) {
    var n = A;
    A |= 2;
    var r = td();
    (te !== e || re !== t) && (Ke = null, Ot(e, t));
    do try {
        Wf();
        break
    } catch (l) {
        ed(e, l)
    }
    while (!0);
    if (qi(), A = n, Pl.current = r, X !== null) throw Error(N(261));
    return te = null, re = 0, Z
}

function Wf() {
    for (; X !== null;) nd(X)
}

function Qf() {
    for (; X !== null && !xm();) nd(X)
}

function nd(e) {
    var t = sd(e.alternate, e, ve);
    e.memoizedProps = e.pendingProps, t === null ? rd(e) : X = t, ma.current = null
}

function rd(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = Ff(n, t), n !== null) {
                n.flags &= 32767, X = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                Z = 6, X = null;
                return
            }
        } else if (n = Of(n, t, ve), n !== null) {
            X = n;
            return
        }
        if (t = t.sibling, t !== null) {
            X = t;
            return
        }
        X = t = e
    } while (t !== null);
    Z === 0 && (Z = 5)
}

function Tt(e, t, n) {
    var r = I,
        l = Re.transition;
    try {
        Re.transition = null, I = 1, Kf(e, t, n, r)
    } finally {
        Re.transition = l, I = r
    }
    return null
}

function Kf(e, t, n, r) {
    do pn(); while (mt !== null);
    if (A & 6) throw Error(N(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(N(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Cm(e, i), e === te && (X = te = null, re = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Qr || (Qr = !0, id(ml, function() {
            return pn(), null
        })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
        i = Re.transition, Re.transition = null;
        var a = I;
        I = 1;
        var o = A;
        A |= 4, ma.current = null, Uf(e, n), Jc(n, e), ff(ti), pl = !!ei, ti = ei = null, e.current = n, Hf(n), gm(), A = o, I = a, Re.transition = i
    } else e.current = n;
    if (Qr && (Qr = !1, mt = e, Ml = l), i = e.pendingLanes, i === 0 && (yt = null), wm(n.stateNode), ye(e, G()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, {
            componentStack: l.stack,
            digest: l.digest
        });
    if (Rl) throw Rl = !1, e = ji, ji = null, e;
    return Ml & 1 && e.tag !== 0 && pn(), i = e.pendingLanes, i & 1 ? e === Ni ? Zn++ : (Zn = 0, Ni = e) : Zn = 0, Ct(), null
}

function pn() {
    if (mt !== null) {
        var e = Iu(Ml),
            t = Re.transition,
            n = I;
        try {
            if (Re.transition = null, I = 16 > e ? 16 : e, mt === null) var r = !1;
            else {
                if (e = mt, mt = null, Ml = 0, A & 6) throw Error(N(331));
                var l = A;
                for (A |= 4, S = e.current; S !== null;) {
                    var i = S,
                        a = i.child;
                    if (S.flags & 16) {
                        var o = i.deletions;
                        if (o !== null) {
                            for (var u = 0; u < o.length; u++) {
                                var c = o[u];
                                for (S = c; S !== null;) {
                                    var p = S;
                                    switch (p.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Xn(8, p, i)
                                    }
                                    var h = p.child;
                                    if (h !== null) h.return = p, S = h;
                                    else
                                        for (; S !== null;) {
                                            p = S;
                                            var f = p.sibling,
                                                v = p.return;
                                            if (Yc(p), p === c) {
                                                S = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = v, S = f;
                                                break
                                            }
                                            S = v
                                        }
                                }
                            }
                            var g = i.alternate;
                            if (g !== null) {
                                var w = g.child;
                                if (w !== null) {
                                    g.child = null;
                                    do {
                                        var b = w.sibling;
                                        w.sibling = null, w = b
                                    } while (w !== null)
                                }
                            }
                            S = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && a !== null) a.return = i, S = a;
                    else e: for (; S !== null;) {
                        if (i = S, i.flags & 2048) switch (i.tag) {
                            case 0:
                            case 11:
                            case 15:
                                Xn(9, i, i.return)
                        }
                        var m = i.sibling;
                        if (m !== null) {
                            m.return = i.return, S = m;
                            break e
                        }
                        S = i.return
                    }
                }
                var d = e.current;
                for (S = d; S !== null;) {
                    a = S;
                    var x = a.child;
                    if (a.subtreeFlags & 2064 && x !== null) x.return = a, S = x;
                    else e: for (a = d; S !== null;) {
                        if (o = S, o.flags & 2048) try {
                            switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Ql(9, o)
                            }
                        } catch (k) {
                            K(o, o.return, k)
                        }
                        if (o === a) {
                            S = null;
                            break e
                        }
                        var j = o.sibling;
                        if (j !== null) {
                            j.return = o.return, S = j;
                            break e
                        }
                        S = o.return
                    }
                }
                if (A = l, Ct(), Ve && typeof Ve.onPostCommitFiberRoot == "function") try {
                    Ve.onPostCommitFiberRoot(Ol, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            I = n, Re.transition = t
        }
    }
    return !1
}

function Oo(e, t, n) {
    t = jn(n, t), t = Ic(e, t, 1), e = gt(e, t, 1), t = ce(), e !== null && (jr(e, 1, t), ye(e, t))
}

function K(e, t, n) {
    if (e.tag === 3) Oo(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                Oo(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yt === null || !yt.has(r))) {
                    e = jn(n, e), e = Oc(t, e, 1), t = gt(t, e, 1), e = ce(), t !== null && (jr(t, 1, e), ye(t, e));
                    break
                }
            }
            t = t.return
        }
}

function Yf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = ce(), e.pingedLanes |= e.suspendedLanes & n, te === e && (re & n) === n && (Z === 4 || Z === 3 && (re & 130023424) === re && 500 > G() - pa ? Ot(e, 0) : fa |= n), ye(e, t)
}

function ld(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ar, Ar <<= 1, !(Ar & 130023424) && (Ar = 4194304)) : t = 1);
    var n = ce();
    e = nt(e, t), e !== null && (jr(e, t, n), ye(e, n))
}

function Gf(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), ld(e, n)
}

function Xf(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                l = e.memoizedState;
            l !== null && (n = l.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(N(314))
    }
    r !== null && r.delete(t), ld(e, n)
}
var sd;
sd = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || xe.current) he = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return he = !1, If(e, t, n);
            he = !!(e.flags & 131072)
        }
    else he = !1, U && t.flags & 1048576 && uc(t, jl, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            rl(e, t), e = t.pendingProps;
            var l = gn(t, oe.current);
            fn(t, n), l = aa(null, t, r, e, l, n);
            var i = oa();
            return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ge(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, na(t), l.updater = Wl, t.stateNode = l, l._reactInternals = t, ci(t, r, e, n), t = fi(null, t, r, !0, i, n)) : (t.tag = 0, U && i && Gi(t), ue(null, t, l, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (rl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Zf(r), e = Te(r, e), l) {
                    case 0:
                        t = mi(null, t, r, e, n);
                        break e;
                    case 1:
                        t = Po(null, t, r, e, n);
                        break e;
                    case 11:
                        t = Co(null, t, r, e, n);
                        break e;
                    case 14:
                        t = Eo(null, t, r, Te(r.type, e), n);
                        break e
                }
                throw Error(N(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Te(r, l), mi(e, t, r, l, n);
        case 1:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Te(r, l), Po(e, t, r, l, n);
        case 3:
            e: {
                if (Hc(t), e === null) throw Error(N(387));r = t.pendingProps,
                i = t.memoizedState,
                l = i.element,
                hc(e, t),
                bl(t, r, null, n);
                var a = t.memoizedState;
                if (r = a.element, i.isDehydrated)
                    if (i = {
                            element: r,
                            isDehydrated: !1,
                            cache: a.cache,
                            pendingSuspenseBoundaries: a.pendingSuspenseBoundaries,
                            transitions: a.transitions
                        }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
                        l = jn(Error(N(423)), t), t = Ro(e, t, r, n, l);
                        break e
                    } else if (r !== l) {
                    l = jn(Error(N(424)), t), t = Ro(e, t, r, n, l);
                    break e
                } else
                    for (we = xt(t.stateNode.containerInfo.firstChild), je = t, U = !0, De = null, n = fc(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (yn(), r === l) {
                        t = rt(e, t, n);
                        break e
                    }
                    ue(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return xc(t), e === null && ai(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, ni(r, l) ? a = null : i !== null && ni(r, i) && (t.flags |= 32), Uc(e, t), ue(e, t, a, n), t.child;
        case 6:
            return e === null && ai(t), null;
        case 13:
            return Bc(e, t, n);
        case 4:
            return ra(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = vn(t, null, r, n) : ue(e, t, r, n), t.child;
        case 11:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Te(r, l), Co(e, t, r, l, n);
        case 7:
            return ue(e, t, t.pendingProps, n), t.child;
        case 8:
            return ue(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return ue(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, O(Nl, r._currentValue), r._currentValue = a, i !== null)
                    if (Oe(i.value, a)) {
                        if (i.children === l.children && !xe.current) {
                            t = rt(e, t, n);
                            break e
                        }
                    } else
                        for (i = t.child, i !== null && (i.return = t); i !== null;) {
                            var o = i.dependencies;
                            if (o !== null) {
                                a = i.child;
                                for (var u = o.firstContext; u !== null;) {
                                    if (u.context === r) {
                                        if (i.tag === 1) {
                                            u = Je(-1, n & -n), u.tag = 2;
                                            var c = i.updateQueue;
                                            if (c !== null) {
                                                c = c.shared;
                                                var p = c.pending;
                                                p === null ? u.next = u : (u.next = p.next, p.next = u), c.pending = u
                                            }
                                        }
                                        i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), oi(i.return, n, t), o.lanes |= n;
                                        break
                                    }
                                    u = u.next
                                }
                            } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
                            else if (i.tag === 18) {
                                if (a = i.return, a === null) throw Error(N(341));
                                a.lanes |= n, o = a.alternate, o !== null && (o.lanes |= n), oi(a, n, t), a = i.sibling
                            } else a = i.child;
                            if (a !== null) a.return = i;
                            else
                                for (a = i; a !== null;) {
                                    if (a === t) {
                                        a = null;
                                        break
                                    }
                                    if (i = a.sibling, i !== null) {
                                        i.return = a.return, a = i;
                                        break
                                    }
                                    a = a.return
                                }
                            i = a
                        }
                ue(e, t, l.children, n),
                t = t.child
            }
            return t;
        case 9:
            return l = t.type, r = t.pendingProps.children, fn(t, n), l = Me(l), r = r(l), t.flags |= 1, ue(e, t, r, n), t.child;
        case 14:
            return r = t.type, l = Te(r, t.pendingProps), l = Te(r.type, l), Eo(e, t, r, l, n);
        case 15:
            return Fc(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Te(r, l), rl(e, t), t.tag = 1, ge(r) ? (e = !0, vl(t)) : e = !1, fn(t, n), Ac(t, r, l), ci(t, r, l, n), fi(null, t, r, !0, e, n);
        case 19:
            return Vc(e, t, n);
        case 22:
            return $c(e, t, n)
    }
    throw Error(N(156, t.tag))
};

function id(e, t) {
    return Tu(e, t)
}

function Jf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function Pe(e, t, n, r) {
    return new Jf(e, t, n, r)
}

function ya(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function Zf(e) {
    if (typeof e == "function") return ya(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === Ii) return 11;
        if (e === Oi) return 14
    }
    return 2
}

function wt(e, t) {
    var n = e.alternate;
    return n === null ? (n = Pe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function il(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") ya(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
        case Jt:
            return Ft(n.children, l, i, t);
        case Ai:
            a = 8, l |= 8;
            break;
        case zs:
            return e = Pe(12, n, t, l | 2), e.elementType = zs, e.lanes = i, e;
        case Ds:
            return e = Pe(13, n, t, l), e.elementType = Ds, e.lanes = i, e;
        case As:
            return e = Pe(19, n, t, l), e.elementType = As, e.lanes = i, e;
        case xu:
            return Yl(n, l, i, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case pu:
                    a = 10;
                    break e;
                case hu:
                    a = 9;
                    break e;
                case Ii:
                    a = 11;
                    break e;
                case Oi:
                    a = 14;
                    break e;
                case at:
                    a = 16, r = null;
                    break e
            }
            throw Error(N(130, e == null ? e : typeof e, ""))
    }
    return t = Pe(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t
}

function Ft(e, t, n, r) {
    return e = Pe(7, e, r, t), e.lanes = n, e
}

function Yl(e, t, n, r) {
    return e = Pe(22, e, r, t), e.elementType = xu, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function Rs(e, t, n) {
    return e = Pe(6, e, null, t), e.lanes = n, e
}

function Ms(e, t, n) {
    return t = Pe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function qf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = cs(0), this.expirationTimes = cs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cs(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null
}

function va(e, t, n, r, l, i, a, o, u) {
    return e = new qf(e, t, n, o, u), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Pe(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, na(i), e
}

function ep(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Xt,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function ad(e) {
    if (!e) return Nt;
    e = e._reactInternals;
    e: {
        if (Kt(e) !== e || e.tag !== 1) throw Error(N(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (ge(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(N(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (ge(n)) return ac(e, n, t)
    }
    return t
}

function od(e, t, n, r, l, i, a, o, u) {
    return e = va(n, r, !0, e, l, i, a, o, u), e.context = ad(null), n = e.current, r = ce(), l = vt(n), i = Je(r, l), i.callback = t ? ? null, gt(n, i, l), e.current.lanes = l, jr(e, l, r), ye(e, r), e
}

function Gl(e, t, n, r) {
    var l = t.current,
        i = ce(),
        a = vt(l);
    return n = ad(n), t.context === null ? t.context = n : t.pendingContext = n, t = Je(i, a), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = gt(l, t, a), e !== null && (Ie(e, l, a, i), el(e, l, a)), a
}

function _l(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Fo(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function wa(e, t) {
    Fo(e, t), (e = e.alternate) && Fo(e, t)
}

function tp() {
    return null
}
var ud = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function ja(e) {
    this._internalRoot = e
}
Xl.prototype.render = ja.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(N(409));
    Gl(e, t, null, null)
};
Xl.prototype.unmount = ja.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Wt(function() {
            Gl(null, e, null, null)
        }), t[tt] = null
    }
};

function Xl(e) {
    this._internalRoot = e
}
Xl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = $u();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < ut.length && t !== 0 && t < ut[n].priority; n++);
        ut.splice(n, 0, e), n === 0 && Hu(e)
    }
};

function Na(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function Jl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function $o() {}

function np(e, t, n, r, l) {
    if (l) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var c = _l(a);
                i.call(c)
            }
        }
        var a = od(t, r, e, 0, null, !1, !1, "", $o);
        return e._reactRootContainer = a, e[tt] = a.current, or(e.nodeType === 8 ? e.parentNode : e), Wt(), a
    }
    for (; l = e.lastChild;) e.removeChild(l);
    if (typeof r == "function") {
        var o = r;
        r = function() {
            var c = _l(u);
            o.call(c)
        }
    }
    var u = va(e, 0, !1, null, null, !1, !1, "", $o);
    return e._reactRootContainer = u, e[tt] = u.current, or(e.nodeType === 8 ? e.parentNode : e), Wt(function() {
        Gl(t, u, n, r)
    }), u
}

function Zl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
        var a = i;
        if (typeof l == "function") {
            var o = l;
            l = function() {
                var u = _l(a);
                o.call(u)
            }
        }
        Gl(t, a, e, l)
    } else a = np(n, t, e, l, r);
    return _l(a)
}
Ou = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = Hn(t.pendingLanes);
                n !== 0 && (Ui(t, n | 1), ye(t, G()), !(A & 6) && (Nn = G() + 500, Ct()))
            }
            break;
        case 13:
            Wt(function() {
                var r = nt(e, 1);
                if (r !== null) {
                    var l = ce();
                    Ie(r, e, 1, l)
                }
            }), wa(e, 1)
    }
};
Hi = function(e) {
    if (e.tag === 13) {
        var t = nt(e, 134217728);
        if (t !== null) {
            var n = ce();
            Ie(t, e, 134217728, n)
        }
        wa(e, 134217728)
    }
};
Fu = function(e) {
    if (e.tag === 13) {
        var t = vt(e),
            n = nt(e, t);
        if (n !== null) {
            var r = ce();
            Ie(n, e, t, r)
        }
        wa(e, t)
    }
};
$u = function() {
    return I
};
Uu = function(e, t) {
    var n = I;
    try {
        return I = e, t()
    } finally {
        I = n
    }
};
Qs = function(e, t, n) {
    switch (t) {
        case "input":
            if (Fs(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var l = Hl(r);
                        if (!l) throw Error(N(90));
                        yu(r), Fs(r, l)
                    }
                }
            }
            break;
        case "textarea":
            wu(e, n);
            break;
        case "select":
            t = n.value, t != null && un(e, !!n.multiple, t, !1)
    }
};
Eu = ha;
Pu = Wt;
var rp = {
        usingClientEntryPoint: !1,
        Events: [kr, tn, Hl, Su, Cu, ha]
    },
    On = {
        findFiberByHostInstance: zt,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    lp = {
        bundleType: On.bundleType,
        version: On.version,
        rendererPackageName: On.rendererPackageName,
        rendererConfig: On.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: st.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = Lu(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: On.findFiberByHostInstance || tp,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Kr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Kr.isDisabled && Kr.supportsFiber) try {
        Ol = Kr.inject(lp), Ve = Kr
    } catch {}
}
ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = rp;
ke.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Na(t)) throw Error(N(200));
    return ep(e, t, null, n)
};
ke.createRoot = function(e, t) {
    if (!Na(e)) throw Error(N(299));
    var n = !1,
        r = "",
        l = ud;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = va(e, 1, !1, null, null, n, !1, r, l), e[tt] = t.current, or(e.nodeType === 8 ? e.parentNode : e), new ja(t)
};
ke.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
    return e = Lu(t), e = e === null ? null : e.stateNode, e
};
ke.flushSync = function(e) {
    return Wt(e)
};
ke.hydrate = function(e, t, n) {
    if (!Jl(t)) throw Error(N(200));
    return Zl(null, e, t, !0, n)
};
ke.hydrateRoot = function(e, t, n) {
    if (!Na(e)) throw Error(N(405));
    var r = n != null && n.hydratedSources || null,
        l = !1,
        i = "",
        a = ud;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = od(t, null, e, 1, n ? ? null, l, !1, i, a), e[tt] = t.current, or(e), r)
        for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
    return new Xl(t)
};
ke.render = function(e, t, n) {
    if (!Jl(t)) throw Error(N(200));
    return Zl(null, e, t, !1, n)
};
ke.unmountComponentAtNode = function(e) {
    if (!Jl(e)) throw Error(N(40));
    return e._reactRootContainer ? (Wt(function() {
        Zl(null, null, e, !1, function() {
            e._reactRootContainer = null, e[tt] = null
        })
    }), !0) : !1
};
ke.unstable_batchedUpdates = ha;
ke.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Jl(n)) throw Error(N(200));
    if (e == null || e._reactInternals === void 0) throw Error(N(38));
    return Zl(e, t, n, !1, r)
};
ke.version = "18.3.1-next-f1338f8080-20240426";

function cd() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cd)
    } catch (e) {
        console.error(e)
    }
}
cd(), cu.exports = ke;
var sp = cu.exports,
    dd, Uo = sp;
dd = Uo.createRoot, Uo.hydrateRoot;
/**
 * react-router v7.7.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Ho = "popstate";

function ip(e = {}) {
    function t(r, l) {
        let {
            pathname: i,
            search: a,
            hash: o
        } = r.location;
        return Si("", {
            pathname: i,
            search: a,
            hash: o
        }, l.state && l.state.usr || null, l.state && l.state.key || "default")
    }

    function n(r, l) {
        return typeof l == "string" ? l : gr(l)
    }
    return op(t, n, null, e)
}

function H(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function Fe(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function ap() {
    return Math.random().toString(36).substring(2, 10)
}

function Bo(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function Si(e, t, n = null, r) {
    return {
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: "",
        ...typeof t == "string" ? Cn(t) : t,
        state: n,
        key: t && t.key || r || ap()
    }
}

function gr({
    pathname: e = "/",
    search: t = "",
    hash: n = ""
}) {
    return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e
}

function Cn(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e)
    }
    return t
}

function op(e, t, n, r = {}) {
    let {
        window: l = document.defaultView,
        v5Compat: i = !1
    } = r, a = l.history, o = "POP", u = null, c = p();
    c == null && (c = 0, a.replaceState({ ...a.state,
        idx: c
    }, ""));

    function p() {
        return (a.state || {
            idx: null
        }).idx
    }

    function h() {
        o = "POP";
        let b = p(),
            m = b == null ? null : b - c;
        c = b, u && u({
            action: o,
            location: w.location,
            delta: m
        })
    }

    function f(b, m) {
        o = "PUSH";
        let d = Si(w.location, b, m);
        c = p() + 1;
        let x = Bo(d, c),
            j = w.createHref(d);
        try {
            a.pushState(x, "", j)
        } catch (k) {
            if (k instanceof DOMException && k.name === "DataCloneError") throw k;
            l.location.assign(j)
        }
        i && u && u({
            action: o,
            location: w.location,
            delta: 1
        })
    }

    function v(b, m) {
        o = "REPLACE";
        let d = Si(w.location, b, m);
        c = p();
        let x = Bo(d, c),
            j = w.createHref(d);
        a.replaceState(x, "", j), i && u && u({
            action: o,
            location: w.location,
            delta: 0
        })
    }

    function g(b) {
        return up(b)
    }
    let w = {
        get action() {
            return o
        },
        get location() {
            return e(l, a)
        },
        listen(b) {
            if (u) throw new Error("A history only accepts one active listener");
            return l.addEventListener(Ho, h), u = b, () => {
                l.removeEventListener(Ho, h), u = null
            }
        },
        createHref(b) {
            return t(l, b)
        },
        createURL: g,
        encodeLocation(b) {
            let m = g(b);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: v,
        go(b) {
            return a.go(b)
        }
    };
    return w
}

function up(e, t = !1) {
    let n = "http://localhost";
    typeof window < "u" && (n = window.location.origin !== "null" ? window.location.origin : window.location.href), H(n, "No window.location.(origin|href) available to create URL");
    let r = typeof e == "string" ? e : gr(e);
    return r = r.replace(/ $/, "%20"), !t && r.startsWith("//") && (r = n + r), new URL(r, n)
}

function md(e, t, n = "/") {
    return cp(e, t, n, !1)
}

function cp(e, t, n, r) {
    let l = typeof t == "string" ? Cn(t) : t,
        i = lt(l.pathname || "/", n);
    if (i == null) return null;
    let a = fd(e);
    dp(a);
    let o = null;
    for (let u = 0; o == null && u < a.length; ++u) {
        let c = Np(i);
        o = wp(a[u], c, r)
    }
    return o
}

function fd(e, t = [], n = [], r = "") {
    let l = (i, a, o) => {
        let u = {
            relativePath: o === void 0 ? i.path || "" : o,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: a,
            route: i
        };
        u.relativePath.startsWith("/") && (H(u.relativePath.startsWith(r), `Absolute route path "${u.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), u.relativePath = u.relativePath.slice(r.length));
        let c = Ze([r, u.relativePath]),
            p = n.concat(u);
        i.children && i.children.length > 0 && (H(i.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${c}".`), fd(i.children, t, p, c)), !(i.path == null && !i.index) && t.push({
            path: c,
            score: yp(c, i.index),
            routesMeta: p
        })
    };
    return e.forEach((i, a) => {
        var o;
        if (i.path === "" || !((o = i.path) != null && o.includes("?"))) l(i, a);
        else
            for (let u of pd(i.path)) l(i, a, u)
    }), t
}

function pd(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t, l = n.endsWith("?"), i = n.replace(/\?$/, "");
    if (r.length === 0) return l ? [i, ""] : [i];
    let a = pd(r.join("/")),
        o = [];
    return o.push(...a.map(u => u === "" ? i : [i, u].join("/"))), l && o.push(...a), o.map(u => e.startsWith("/") && u === "" ? "/" : u)
}

function dp(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : vp(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
var mp = /^:[\w-]+$/,
    fp = 3,
    pp = 2,
    hp = 1,
    xp = 10,
    gp = -2,
    Vo = e => e === "*";

function yp(e, t) {
    let n = e.split("/"),
        r = n.length;
    return n.some(Vo) && (r += gp), t && (r += pp), n.filter(l => !Vo(l)).reduce((l, i) => l + (mp.test(i) ? fp : i === "" ? hp : xp), r)
}

function vp(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function wp(e, t, n = !1) {
    let {
        routesMeta: r
    } = e, l = {}, i = "/", a = [];
    for (let o = 0; o < r.length; ++o) {
        let u = r[o],
            c = o === r.length - 1,
            p = i === "/" ? t : t.slice(i.length) || "/",
            h = Tl({
                path: u.relativePath,
                caseSensitive: u.caseSensitive,
                end: c
            }, p),
            f = u.route;
        if (!h && c && n && !r[r.length - 1].route.index && (h = Tl({
                path: u.relativePath,
                caseSensitive: u.caseSensitive,
                end: !1
            }, p)), !h) return null;
        Object.assign(l, h.params), a.push({
            params: l,
            pathname: Ze([i, h.pathname]),
            pathnameBase: Cp(Ze([i, h.pathnameBase])),
            route: f
        }), h.pathnameBase !== "/" && (i = Ze([i, h.pathnameBase]))
    }
    return a
}

function Tl(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, r] = jp(e.path, e.caseSensitive, e.end), l = t.match(n);
    if (!l) return null;
    let i = l[0],
        a = i.replace(/(.)\/+$/, "$1"),
        o = l.slice(1);
    return {
        params: r.reduce((c, {
            paramName: p,
            isOptional: h
        }, f) => {
            if (p === "*") {
                let g = o[f] || "";
                a = i.slice(0, i.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const v = o[f];
            return h && !v ? c[p] = void 0 : c[p] = (v || "").replace(/%2F/g, "/"), c
        }, {}),
        pathname: i,
        pathnameBase: a,
        pattern: e
    }
}

function jp(e, t = !1, n = !0) {
    Fe(e === "*" || !e.endsWith("*") || e.endsWith("/*"), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);
    let r = [],
        l = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (a, o, u) => (r.push({
            paramName: o,
            isOptional: u != null
        }), u ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }), l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? l += "\\/*$" : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"), [new RegExp(l, t ? void 0 : "i"), r]
}

function Np(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Fe(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e
    }
}

function lt(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}

function kp(e, t = "/") {
    let {
        pathname: n,
        search: r = "",
        hash: l = ""
    } = typeof e == "string" ? Cn(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : bp(n, t) : t,
        search: Ep(r),
        hash: Pp(l)
    }
}

function bp(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(l => {
        l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l)
    }), n.length > 1 ? n.join("/") : "/"
}

function Ls(e, t, n, r) {
    return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}

function Sp(e) {
    return e.filter((t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}

function ka(e) {
    let t = Sp(e);
    return t.map((n, r) => r === t.length - 1 ? n.pathname : n.pathnameBase)
}

function ba(e, t, n, r = !1) {
    let l;
    typeof e == "string" ? l = Cn(e) : (l = { ...e
    }, H(!l.pathname || !l.pathname.includes("?"), Ls("?", "pathname", "search", l)), H(!l.pathname || !l.pathname.includes("#"), Ls("#", "pathname", "hash", l)), H(!l.search || !l.search.includes("#"), Ls("#", "search", "hash", l)));
    let i = e === "" || l.pathname === "",
        a = i ? "/" : l.pathname,
        o;
    if (a == null) o = n;
    else {
        let h = t.length - 1;
        if (!r && a.startsWith("..")) {
            let f = a.split("/");
            for (; f[0] === "..";) f.shift(), h -= 1;
            l.pathname = f.join("/")
        }
        o = h >= 0 ? t[h] : "/"
    }
    let u = kp(l, o),
        c = a && a !== "/" && a.endsWith("/"),
        p = (i || a === ".") && n.endsWith("/");
    return !u.pathname.endsWith("/") && (c || p) && (u.pathname += "/"), u
}
var Ze = e => e.join("/").replace(/\/\/+/g, "/"),
    Cp = e => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
    Ep = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e,
    Pp = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;

function Rp(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
var hd = ["POST", "PUT", "PATCH", "DELETE"];
new Set(hd);
var Mp = ["GET", ...hd];
new Set(Mp);
var En = y.createContext(null);
En.displayName = "DataRouter";
var ql = y.createContext(null);
ql.displayName = "DataRouterState";
y.createContext(!1);
var xd = y.createContext({
    isTransitioning: !1
});
xd.displayName = "ViewTransition";
var Lp = y.createContext(new Map);
Lp.displayName = "Fetchers";
var _p = y.createContext(null);
_p.displayName = "Await";
var $e = y.createContext(null);
$e.displayName = "Navigation";
var Sr = y.createContext(null);
Sr.displayName = "Location";
var Qe = y.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
Qe.displayName = "Route";
var Sa = y.createContext(null);
Sa.displayName = "RouteError";

function Tp(e, {
    relative: t
} = {}) {
    H(Pn(), "useHref() may be used only in the context of a <Router> component.");
    let {
        basename: n,
        navigator: r
    } = y.useContext($e), {
        hash: l,
        pathname: i,
        search: a
    } = Er(e, {
        relative: t
    }), o = i;
    return n !== "/" && (o = i === "/" ? n : Ze([n, i])), r.createHref({
        pathname: o,
        search: a,
        hash: l
    })
}

function Pn() {
    return y.useContext(Sr) != null
}

function Et() {
    return H(Pn(), "useLocation() may be used only in the context of a <Router> component."), y.useContext(Sr).location
}
var gd = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";

function yd(e) {
    y.useContext($e).static || y.useLayoutEffect(e)
}

function Cr() {
    let {
        isDataRoute: e
    } = y.useContext(Qe);
    return e ? Qp() : zp()
}

function zp() {
    H(Pn(), "useNavigate() may be used only in the context of a <Router> component.");
    let e = y.useContext(En),
        {
            basename: t,
            navigator: n
        } = y.useContext($e),
        {
            matches: r
        } = y.useContext(Qe),
        {
            pathname: l
        } = Et(),
        i = JSON.stringify(ka(r)),
        a = y.useRef(!1);
    return yd(() => {
        a.current = !0
    }), y.useCallback((u, c = {}) => {
        if (Fe(a.current, gd), !a.current) return;
        if (typeof u == "number") {
            n.go(u);
            return
        }
        let p = ba(u, JSON.parse(i), l, c.relative === "path");
        e == null && t !== "/" && (p.pathname = p.pathname === "/" ? t : Ze([t, p.pathname])), (c.replace ? n.replace : n.push)(p, c.state, c)
    }, [t, n, i, l, e])
}
y.createContext(null);

function Er(e, {
    relative: t
} = {}) {
    let {
        matches: n
    } = y.useContext(Qe), {
        pathname: r
    } = Et(), l = JSON.stringify(ka(n));
    return y.useMemo(() => ba(e, JSON.parse(l), r, t === "path"), [e, l, r, t])
}

function Dp(e, t) {
    return vd(e, t)
}

function vd(e, t, n, r) {
    var m;
    H(Pn(), "useRoutes() may be used only in the context of a <Router> component.");
    let {
        navigator: l
    } = y.useContext($e), {
        matches: i
    } = y.useContext(Qe), a = i[i.length - 1], o = a ? a.params : {}, u = a ? a.pathname : "/", c = a ? a.pathnameBase : "/", p = a && a.route; {
        let d = p && p.path || "";
        wd(u, !p || d.endsWith("*") || d.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${u}" (under <Route path="${d}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${d}"> to <Route path="${d==="/"?"*":`${d}/*`}">.`)
    }
    let h = Et(),
        f;
    if (t) {
        let d = typeof t == "string" ? Cn(t) : t;
        H(c === "/" || ((m = d.pathname) == null ? void 0 : m.startsWith(c)), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${d.pathname}" was given in the \`location\` prop.`), f = d
    } else f = h;
    let v = f.pathname || "/",
        g = v;
    if (c !== "/") {
        let d = c.replace(/^\//, "").split("/");
        g = "/" + v.replace(/^\//, "").split("/").slice(d.length).join("/")
    }
    let w = md(e, {
        pathname: g
    });
    Fe(p || w != null, `No routes matched location "${f.pathname}${f.search}${f.hash}" `), Fe(w == null || w[w.length - 1].route.element !== void 0 || w[w.length - 1].route.Component !== void 0 || w[w.length - 1].route.lazy !== void 0, `Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
    let b = $p(w && w.map(d => Object.assign({}, d, {
        params: Object.assign({}, o, d.params),
        pathname: Ze([c, l.encodeLocation ? l.encodeLocation(d.pathname).pathname : d.pathname]),
        pathnameBase: d.pathnameBase === "/" ? c : Ze([c, l.encodeLocation ? l.encodeLocation(d.pathnameBase).pathname : d.pathnameBase])
    })), i, n, r);
    return t && b ? y.createElement(Sr.Provider, {
        value: {
            location: {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
                ...f
            },
            navigationType: "POP"
        }
    }, b) : b
}

function Ap() {
    let e = Wp(),
        t = Rp(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        r = "rgba(200,200,200, 0.5)",
        l = {
            padding: "0.5rem",
            backgroundColor: r
        },
        i = {
            padding: "2px 4px",
            backgroundColor: r
        },
        a = null;
    return console.error("Error handled by React Router default ErrorBoundary:", e), a = y.createElement(y.Fragment, null, y.createElement("p", null, "💿 Hey developer 👋"), y.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", y.createElement("code", {
        style: i
    }, "ErrorBoundary"), " or", " ", y.createElement("code", {
        style: i
    }, "errorElement"), " prop on your route.")), y.createElement(y.Fragment, null, y.createElement("h2", null, "Unexpected Application Error!"), y.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? y.createElement("pre", {
        style: l
    }, n) : null, a)
}
var Ip = y.createElement(Ap, null),
    Op = class extends y.Component {
        constructor(e) {
            super(e), this.state = {
                location: e.location,
                revalidation: e.revalidation,
                error: e.error
            }
        }
        static getDerivedStateFromError(e) {
            return {
                error: e
            }
        }
        static getDerivedStateFromProps(e, t) {
            return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
                error: e.error,
                location: e.location,
                revalidation: e.revalidation
            } : {
                error: e.error !== void 0 ? e.error : t.error,
                location: t.location,
                revalidation: e.revalidation || t.revalidation
            }
        }
        componentDidCatch(e, t) {
            console.error("React Router caught the following error during render", e, t)
        }
        render() {
            return this.state.error !== void 0 ? y.createElement(Qe.Provider, {
                value: this.props.routeContext
            }, y.createElement(Sa.Provider, {
                value: this.state.error,
                children: this.props.component
            })) : this.props.children
        }
    };

function Fp({
    routeContext: e,
    match: t,
    children: n
}) {
    let r = y.useContext(En);
    return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id), y.createElement(Qe.Provider, {
        value: e
    }, n)
}

function $p(e, t = [], n = null, r = null) {
    if (e == null) {
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if (t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let l = e,
        i = n == null ? void 0 : n.errors;
    if (i != null) {
        let u = l.findIndex(c => c.route.id && (i == null ? void 0 : i[c.route.id]) !== void 0);
        H(u >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`), l = l.slice(0, Math.min(l.length, u + 1))
    }
    let a = !1,
        o = -1;
    if (n)
        for (let u = 0; u < l.length; u++) {
            let c = l[u];
            if ((c.route.HydrateFallback || c.route.hydrateFallbackElement) && (o = u), c.route.id) {
                let {
                    loaderData: p,
                    errors: h
                } = n, f = c.route.loader && !p.hasOwnProperty(c.route.id) && (!h || h[c.route.id] === void 0);
                if (c.route.lazy || f) {
                    a = !0, o >= 0 ? l = l.slice(0, o + 1) : l = [l[0]];
                    break
                }
            }
        }
    return l.reduceRight((u, c, p) => {
        let h, f = !1,
            v = null,
            g = null;
        n && (h = i && c.route.id ? i[c.route.id] : void 0, v = c.route.errorElement || Ip, a && (o < 0 && p === 0 ? (wd("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), f = !0, g = null) : o === p && (f = !0, g = c.route.hydrateFallbackElement || null)));
        let w = t.concat(l.slice(0, p + 1)),
            b = () => {
                let m;
                return h ? m = v : f ? m = g : c.route.Component ? m = y.createElement(c.route.Component, null) : c.route.element ? m = c.route.element : m = u, y.createElement(Fp, {
                    match: c,
                    routeContext: {
                        outlet: u,
                        matches: w,
                        isDataRoute: n != null
                    },
                    children: m
                })
            };
        return n && (c.route.ErrorBoundary || c.route.errorElement || p === 0) ? y.createElement(Op, {
            location: n.location,
            revalidation: n.revalidation,
            component: v,
            error: h,
            children: b(),
            routeContext: {
                outlet: null,
                matches: w,
                isDataRoute: !0
            }
        }) : b()
    }, null)
}

function Ca(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function Up(e) {
    let t = y.useContext(En);
    return H(t, Ca(e)), t
}

function Hp(e) {
    let t = y.useContext(ql);
    return H(t, Ca(e)), t
}

function Bp(e) {
    let t = y.useContext(Qe);
    return H(t, Ca(e)), t
}

function Ea(e) {
    let t = Bp(e),
        n = t.matches[t.matches.length - 1];
    return H(n.route.id, `${e} can only be used on routes that contain a unique "id"`), n.route.id
}

function Vp() {
    return Ea("useRouteId")
}

function Wp() {
    var r;
    let e = y.useContext(Sa),
        t = Hp("useRouteError"),
        n = Ea("useRouteError");
    return e !== void 0 ? e : (r = t.errors) == null ? void 0 : r[n]
}

function Qp() {
    let {
        router: e
    } = Up("useNavigate"), t = Ea("useNavigate"), n = y.useRef(!1);
    return yd(() => {
        n.current = !0
    }), y.useCallback(async (l, i = {}) => {
        Fe(n.current, gd), n.current && (typeof l == "number" ? e.navigate(l) : await e.navigate(l, {
            fromRouteId: t,
            ...i
        }))
    }, [e, t])
}
var Wo = {};

function wd(e, t, n) {
    !t && !Wo[e] && (Wo[e] = !0, Fe(!1, n))
}
y.memo(Kp);

function Kp({
    routes: e,
    future: t,
    state: n
}) {
    return vd(e, void 0, n, t)
}

function zl({
    to: e,
    replace: t,
    state: n,
    relative: r
}) {
    H(Pn(), "<Navigate> may be used only in the context of a <Router> component.");
    let {
        static: l
    } = y.useContext($e);
    Fe(!l, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");
    let {
        matches: i
    } = y.useContext(Qe), {
        pathname: a
    } = Et(), o = Cr(), u = ba(e, ka(i), a, r === "path"), c = JSON.stringify(u);
    return y.useEffect(() => {
        o(JSON.parse(c), {
            replace: t,
            state: n,
            relative: r
        })
    }, [o, c, r, t, n]), null
}

function Se(e) {
    H(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")
}

function Yp({
    basename: e = "/",
    children: t = null,
    location: n,
    navigationType: r = "POP",
    navigator: l,
    static: i = !1
}) {
    H(!Pn(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let a = e.replace(/^\/*/, "/"),
        o = y.useMemo(() => ({
            basename: a,
            navigator: l,
            static: i,
            future: {}
        }), [a, l, i]);
    typeof n == "string" && (n = Cn(n));
    let {
        pathname: u = "/",
        search: c = "",
        hash: p = "",
        state: h = null,
        key: f = "default"
    } = n, v = y.useMemo(() => {
        let g = lt(u, a);
        return g == null ? null : {
            location: {
                pathname: g,
                search: c,
                hash: p,
                state: h,
                key: f
            },
            navigationType: r
        }
    }, [a, u, c, p, h, f, r]);
    return Fe(v != null, `<Router basename="${a}"> is not able to match the URL "${u}${c}${p}" because it does not start with the basename, so the <Router> won't render anything.`), v == null ? null : y.createElement($e.Provider, {
        value: o
    }, y.createElement(Sr.Provider, {
        children: t,
        value: v
    }))
}

function Gp({
    children: e,
    location: t
}) {
    return Dp(Ci(e), t)
}

function Ci(e, t = []) {
    let n = [];
    return y.Children.forEach(e, (r, l) => {
        if (!y.isValidElement(r)) return;
        let i = [...t, l];
        if (r.type === y.Fragment) {
            n.push.apply(n, Ci(r.props.children, i));
            return
        }
        H(r.type === Se, `[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), H(!r.props.index || !r.props.children, "An index route cannot have child routes.");
        let a = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            hydrateFallbackElement: r.props.hydrateFallbackElement,
            HydrateFallback: r.props.HydrateFallback,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.hasErrorBoundary === !0 || r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (a.children = Ci(r.props.children, i)), n.push(a)
    }), n
}
var al = "get",
    ol = "application/x-www-form-urlencoded";

function es(e) {
    return e != null && typeof e.tagName == "string"
}

function Xp(e) {
    return es(e) && e.tagName.toLowerCase() === "button"
}

function Jp(e) {
    return es(e) && e.tagName.toLowerCase() === "form"
}

function Zp(e) {
    return es(e) && e.tagName.toLowerCase() === "input"
}

function qp(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}

function eh(e, t) {
    return e.button === 0 && (!t || t === "_self") && !qp(e)
}
var Yr = null;

function th() {
    if (Yr === null) try {
        new FormData(document.createElement("form"), 0), Yr = !1
    } catch {
        Yr = !0
    }
    return Yr
}
var nh = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);

function _s(e) {
    return e != null && !nh.has(e) ? (Fe(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ol}"`), null) : e
}

function rh(e, t) {
    let n, r, l, i, a;
    if (Jp(e)) {
        let o = e.getAttribute("action");
        r = o ? lt(o, t) : null, n = e.getAttribute("method") || al, l = _s(e.getAttribute("enctype")) || ol, i = new FormData(e)
    } else if (Xp(e) || Zp(e) && (e.type === "submit" || e.type === "image")) {
        let o = e.form;
        if (o == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let u = e.getAttribute("formaction") || o.getAttribute("action");
        if (r = u ? lt(u, t) : null, n = e.getAttribute("formmethod") || o.getAttribute("method") || al, l = _s(e.getAttribute("formenctype")) || _s(o.getAttribute("enctype")) || ol, i = new FormData(o, e), !th()) {
            let {
                name: c,
                type: p,
                value: h
            } = e;
            if (p === "image") {
                let f = c ? `${c}.` : "";
                i.append(`${f}x`, "0"), i.append(`${f}y`, "0")
            } else c && i.append(c, h)
        }
    } else {
        if (es(e)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        n = al, r = null, l = ol, a = e
    }
    return i && l === "text/plain" && (a = i, i = void 0), {
        action: r,
        method: n.toLowerCase(),
        encType: l,
        formData: i,
        body: a
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");

function Pa(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function lh(e, t, n) {
    let r = typeof e == "string" ? new URL(e, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
    return r.pathname === "/" ? r.pathname = `_root.${n}` : t && lt(r.pathname, t) === "/" ? r.pathname = `${t.replace(/\/$/,"")}/_root.${n}` : r.pathname = `${r.pathname.replace(/\/$/,"")}.${n}`, r
}
async function sh(e, t) {
    if (e.id in t) return t[e.id];
    try {
        let n = await
        import (e.module);
        return t[e.id] = n, n
    } catch (n) {
        return console.error(`Error loading route module \`${e.module}\`, reloading page...`), console.error(n), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {})
    }
}

function ih(e) {
    return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string"
}
async function ah(e, t, n) {
    let r = await Promise.all(e.map(async l => {
        let i = t.routes[l.route.id];
        if (i) {
            let a = await sh(i, n);
            return a.links ? a.links() : []
        }
        return []
    }));
    return dh(r.flat(1).filter(ih).filter(l => l.rel === "stylesheet" || l.rel === "preload").map(l => l.rel === "stylesheet" ? { ...l,
        rel: "prefetch",
        as: "style"
    } : { ...l,
        rel: "prefetch"
    }))
}

function Qo(e, t, n, r, l, i) {
    let a = (u, c) => n[c] ? u.route.id !== n[c].route.id : !0,
        o = (u, c) => {
            var p;
            return n[c].pathname !== u.pathname || ((p = n[c].route.path) == null ? void 0 : p.endsWith("*")) && n[c].params["*"] !== u.params["*"]
        };
    return i === "assets" ? t.filter((u, c) => a(u, c) || o(u, c)) : i === "data" ? t.filter((u, c) => {
        var h;
        let p = r.routes[u.route.id];
        if (!p || !p.hasLoader) return !1;
        if (a(u, c) || o(u, c)) return !0;
        if (u.route.shouldRevalidate) {
            let f = u.route.shouldRevalidate({
                currentUrl: new URL(l.pathname + l.search + l.hash, window.origin),
                currentParams: ((h = n[0]) == null ? void 0 : h.params) || {},
                nextUrl: new URL(e, window.origin),
                nextParams: u.params,
                defaultShouldRevalidate: !0
            });
            if (typeof f == "boolean") return f
        }
        return !0
    }) : []
}

function oh(e, t, {
    includeHydrateFallback: n
} = {}) {
    return uh(e.map(r => {
        let l = t.routes[r.route.id];
        if (!l) return [];
        let i = [l.module];
        return l.clientActionModule && (i = i.concat(l.clientActionModule)), l.clientLoaderModule && (i = i.concat(l.clientLoaderModule)), n && l.hydrateFallbackModule && (i = i.concat(l.hydrateFallbackModule)), l.imports && (i = i.concat(l.imports)), i
    }).flat(1))
}

function uh(e) {
    return [...new Set(e)]
}

function ch(e) {
    let t = {},
        n = Object.keys(e).sort();
    for (let r of n) t[r] = e[r];
    return t
}

function dh(e, t) {
    let n = new Set;
    return new Set(t), e.reduce((r, l) => {
        let i = JSON.stringify(ch(l));
        return n.has(i) || (n.add(i), r.push({
            key: i,
            link: l
        })), r
    }, [])
}

function jd() {
    let e = y.useContext(En);
    return Pa(e, "You must render this element inside a <DataRouterContext.Provider> element"), e
}

function mh() {
    let e = y.useContext(ql);
    return Pa(e, "You must render this element inside a <DataRouterStateContext.Provider> element"), e
}
var Ra = y.createContext(void 0);
Ra.displayName = "FrameworkContext";

function Nd() {
    let e = y.useContext(Ra);
    return Pa(e, "You must render this element inside a <HydratedRouter> element"), e
}

function fh(e, t) {
    let n = y.useContext(Ra),
        [r, l] = y.useState(!1),
        [i, a] = y.useState(!1),
        {
            onFocus: o,
            onBlur: u,
            onMouseEnter: c,
            onMouseLeave: p,
            onTouchStart: h
        } = t,
        f = y.useRef(null);
    y.useEffect(() => {
        if (e === "render" && a(!0), e === "viewport") {
            let w = m => {
                    m.forEach(d => {
                        a(d.isIntersecting)
                    })
                },
                b = new IntersectionObserver(w, {
                    threshold: .5
                });
            return f.current && b.observe(f.current), () => {
                b.disconnect()
            }
        }
    }, [e]), y.useEffect(() => {
        if (r) {
            let w = setTimeout(() => {
                a(!0)
            }, 100);
            return () => {
                clearTimeout(w)
            }
        }
    }, [r]);
    let v = () => {
            l(!0)
        },
        g = () => {
            l(!1), a(!1)
        };
    return n ? e !== "intent" ? [i, f, {}] : [i, f, {
        onFocus: Fn(o, v),
        onBlur: Fn(u, g),
        onMouseEnter: Fn(c, v),
        onMouseLeave: Fn(p, g),
        onTouchStart: Fn(h, v)
    }] : [!1, f, {}]
}

function Fn(e, t) {
    return n => {
        e && e(n), n.defaultPrevented || t(n)
    }
}

function ph({
    page: e,
    ...t
}) {
    let {
        router: n
    } = jd(), r = y.useMemo(() => md(n.routes, e, n.basename), [n.routes, e, n.basename]);
    return r ? y.createElement(xh, {
        page: e,
        matches: r,
        ...t
    }) : null
}

function hh(e) {
    let {
        manifest: t,
        routeModules: n
    } = Nd(), [r, l] = y.useState([]);
    return y.useEffect(() => {
        let i = !1;
        return ah(e, t, n).then(a => {
            i || l(a)
        }), () => {
            i = !0
        }
    }, [e, t, n]), r
}

function xh({
    page: e,
    matches: t,
    ...n
}) {
    let r = Et(),
        {
            manifest: l,
            routeModules: i
        } = Nd(),
        {
            basename: a
        } = jd(),
        {
            loaderData: o,
            matches: u
        } = mh(),
        c = y.useMemo(() => Qo(e, t, u, l, r, "data"), [e, t, u, l, r]),
        p = y.useMemo(() => Qo(e, t, u, l, r, "assets"), [e, t, u, l, r]),
        h = y.useMemo(() => {
            if (e === r.pathname + r.search + r.hash) return [];
            let g = new Set,
                w = !1;
            if (t.forEach(m => {
                    var x;
                    let d = l.routes[m.route.id];
                    !d || !d.hasLoader || (!c.some(j => j.route.id === m.route.id) && m.route.id in o && ((x = i[m.route.id]) != null && x.shouldRevalidate) || d.hasClientLoader ? w = !0 : g.add(m.route.id))
                }), g.size === 0) return [];
            let b = lh(e, a, "data");
            return w && g.size > 0 && b.searchParams.set("_routes", t.filter(m => g.has(m.route.id)).map(m => m.route.id).join(",")), [b.pathname + b.search]
        }, [a, o, r, l, c, t, e, i]),
        f = y.useMemo(() => oh(p, l), [p, l]),
        v = hh(p);
    return y.createElement(y.Fragment, null, h.map(g => y.createElement("link", {
        key: g,
        rel: "prefetch",
        as: "fetch",
        href: g,
        ...n
    })), f.map(g => y.createElement("link", {
        key: g,
        rel: "modulepreload",
        href: g,
        ...n
    })), v.map(({
        key: g,
        link: w
    }) => y.createElement("link", {
        key: g,
        ...w
    })))
}

function gh(...e) {
    return t => {
        e.forEach(n => {
            typeof n == "function" ? n(t) : n != null && (n.current = t)
        })
    }
}
var kd = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    kd && (window.__reactRouterVersion = "7.7.1")
} catch {}

function yh({
    basename: e,
    children: t,
    window: n
}) {
    let r = y.useRef();
    r.current == null && (r.current = ip({
        window: n,
        v5Compat: !0
    }));
    let l = r.current,
        [i, a] = y.useState({
            action: l.action,
            location: l.location
        }),
        o = y.useCallback(u => {
            y.startTransition(() => a(u))
        }, [a]);
    return y.useLayoutEffect(() => l.listen(o), [l, o]), y.createElement(Yp, {
        basename: e,
        children: t,
        location: i.location,
        navigationType: i.action,
        navigator: l
    })
}
var bd = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    B = y.forwardRef(function({
        onClick: t,
        discover: n = "render",
        prefetch: r = "none",
        relative: l,
        reloadDocument: i,
        replace: a,
        state: o,
        target: u,
        to: c,
        preventScrollReset: p,
        viewTransition: h,
        ...f
    }, v) {
        let {
            basename: g
        } = y.useContext($e), w = typeof c == "string" && bd.test(c), b, m = !1;
        if (typeof c == "string" && w && (b = c, kd)) try {
            let D = new URL(window.location.href),
                M = c.startsWith("//") ? new URL(D.protocol + c) : new URL(c),
                fe = lt(M.pathname, g);
            M.origin === D.origin && fe != null ? c = fe + M.search + M.hash : m = !0
        } catch {
            Fe(!1, `<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
        let d = Tp(c, {
                relative: l
            }),
            [x, j, k] = fh(r, f),
            P = Nh(c, {
                replace: a,
                state: o,
                target: u,
                preventScrollReset: p,
                relative: l,
                viewTransition: h
            });

        function E(D) {
            t && t(D), D.defaultPrevented || P(D)
        }
        let R = y.createElement("a", { ...f,
            ...k,
            href: b || d,
            onClick: m || i ? t : E,
            ref: gh(v, j),
            target: u,
            "data-discover": !w && n === "render" ? "true" : void 0
        });
        return x && !w ? y.createElement(y.Fragment, null, R, y.createElement(ph, {
            page: d
        })) : R
    });
B.displayName = "Link";
var vh = y.forwardRef(function({
    "aria-current": t = "page",
    caseSensitive: n = !1,
    className: r = "",
    end: l = !1,
    style: i,
    to: a,
    viewTransition: o,
    children: u,
    ...c
}, p) {
    let h = Er(a, {
            relative: c.relative
        }),
        f = Et(),
        v = y.useContext(ql),
        {
            navigator: g,
            basename: w
        } = y.useContext($e),
        b = v != null && Eh(h) && o === !0,
        m = g.encodeLocation ? g.encodeLocation(h).pathname : h.pathname,
        d = f.pathname,
        x = v && v.navigation && v.navigation.location ? v.navigation.location.pathname : null;
    n || (d = d.toLowerCase(), x = x ? x.toLowerCase() : null, m = m.toLowerCase()), x && w && (x = lt(x, w) || x);
    const j = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length;
    let k = d === m || !l && d.startsWith(m) && d.charAt(j) === "/",
        P = x != null && (x === m || !l && x.startsWith(m) && x.charAt(m.length) === "/"),
        E = {
            isActive: k,
            isPending: P,
            isTransitioning: b
        },
        R = k ? t : void 0,
        D;
    typeof r == "function" ? D = r(E) : D = [r, k ? "active" : null, P ? "pending" : null, b ? "transitioning" : null].filter(Boolean).join(" ");
    let M = typeof i == "function" ? i(E) : i;
    return y.createElement(B, { ...c,
        "aria-current": R,
        className: D,
        ref: p,
        style: M,
        to: a,
        viewTransition: o
    }, typeof u == "function" ? u(E) : u)
});
vh.displayName = "NavLink";
var wh = y.forwardRef(({
    discover: e = "render",
    fetcherKey: t,
    navigate: n,
    reloadDocument: r,
    replace: l,
    state: i,
    method: a = al,
    action: o,
    onSubmit: u,
    relative: c,
    preventScrollReset: p,
    viewTransition: h,
    ...f
}, v) => {
    let g = Sh(),
        w = Ch(o, {
            relative: c
        }),
        b = a.toLowerCase() === "get" ? "get" : "post",
        m = typeof o == "string" && bd.test(o),
        d = x => {
            if (u && u(x), x.defaultPrevented) return;
            x.preventDefault();
            let j = x.nativeEvent.submitter,
                k = (j == null ? void 0 : j.getAttribute("formmethod")) || a;
            g(j || x.currentTarget, {
                fetcherKey: t,
                method: k,
                navigate: n,
                replace: l,
                state: i,
                relative: c,
                preventScrollReset: p,
                viewTransition: h
            })
        };
    return y.createElement("form", {
        ref: v,
        method: b,
        action: w,
        onSubmit: r ? u : d,
        ...f,
        "data-discover": !m && e === "render" ? "true" : void 0
    })
});
wh.displayName = "Form";

function jh(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function Sd(e) {
    let t = y.useContext(En);
    return H(t, jh(e)), t
}

function Nh(e, {
    target: t,
    replace: n,
    state: r,
    preventScrollReset: l,
    relative: i,
    viewTransition: a
} = {}) {
    let o = Cr(),
        u = Et(),
        c = Er(e, {
            relative: i
        });
    return y.useCallback(p => {
        if (eh(p, t)) {
            p.preventDefault();
            let h = n !== void 0 ? n : gr(u) === gr(c);
            o(e, {
                replace: h,
                state: r,
                preventScrollReset: l,
                relative: i,
                viewTransition: a
            })
        }
    }, [u, o, c, n, r, t, e, l, i, a])
}
var kh = 0,
    bh = () => `__${String(++kh)}__`;

function Sh() {
    let {
        router: e
    } = Sd("useSubmit"), {
        basename: t
    } = y.useContext($e), n = Vp();
    return y.useCallback(async (r, l = {}) => {
        let {
            action: i,
            method: a,
            encType: o,
            formData: u,
            body: c
        } = rh(r, t);
        if (l.navigate === !1) {
            let p = l.fetcherKey || bh();
            await e.fetch(p, n, l.action || i, {
                preventScrollReset: l.preventScrollReset,
                formData: u,
                body: c,
                formMethod: l.method || a,
                formEncType: l.encType || o,
                flushSync: l.flushSync
            })
        } else await e.navigate(l.action || i, {
            preventScrollReset: l.preventScrollReset,
            formData: u,
            body: c,
            formMethod: l.method || a,
            formEncType: l.encType || o,
            replace: l.replace,
            state: l.state,
            fromRouteId: n,
            flushSync: l.flushSync,
            viewTransition: l.viewTransition
        })
    }, [e, t, n])
}

function Ch(e, {
    relative: t
} = {}) {
    let {
        basename: n
    } = y.useContext($e), r = y.useContext(Qe);
    H(r, "useFormAction must be used inside a RouteContext");
    let [l] = r.matches.slice(-1), i = { ...Er(e || ".", {
            relative: t
        })
    }, a = Et();
    if (e == null) {
        i.search = a.search;
        let o = new URLSearchParams(i.search),
            u = o.getAll("index");
        if (u.some(p => p === "")) {
            o.delete("index"), u.filter(h => h).forEach(h => o.append("index", h));
            let p = o.toString();
            i.search = p ? `?${p}` : ""
        }
    }
    return (!e || e === ".") && l.route.index && (i.search = i.search ? i.search.replace(/^\?/, "?index&") : "?index"), n !== "/" && (i.pathname = i.pathname === "/" ? n : Ze([n, i.pathname])), gr(i)
}

function Eh(e, {
    relative: t
} = {}) {
    let n = y.useContext(xd);
    H(n != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {
        basename: r
    } = Sd("useViewTransitionState"), l = Er(e, {
        relative: t
    });
    if (!n.isTransitioning) return !1;
    let i = lt(n.currentLocation.pathname, r) || n.currentLocation.pathname,
        a = lt(n.nextLocation.pathname, r) || n.nextLocation.pathname;
    return Tl(l.pathname, a) != null || Tl(l.pathname, i) != null
}
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ph = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rh = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(),
    z = (e, t) => {
        const n = y.forwardRef(({
            color: r = "currentColor",
            size: l = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: a,
            className: o = "",
            children: u,
            ...c
        }, p) => y.createElement("svg", {
            ref: p,
            ...Ph,
            width: l,
            height: l,
            stroke: r,
            strokeWidth: a ? Number(i) * 24 / Number(l) : i,
            className: ["lucide", `lucide-${Rh(e)}`, o].join(" "),
            ...c
        }, [...t.map(([h, f]) => y.createElement(h, f)), ...Array.isArray(u) ? u : [u]]));
        return n.displayName = `${e}`, n
    };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pr = z("Activity", [
    ["path", {
        d: "M22 12h-4l-3 9L9 3l-3 9H2",
        key: "d5dnw9"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yr = z("AlertTriangle", [
    ["path", {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
        key: "c3ski4"
    }],
    ["path", {
        d: "M12 9v4",
        key: "juzpu7"
    }],
    ["path", {
        d: "M12 17h.01",
        key: "p32p05"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qn = z("Ambulance", [
    ["path", {
        d: "M10 10H6",
        key: "1bsnug"
    }],
    ["path", {
        d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
        key: "wrbu53"
    }],
    ["path", {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14",
        key: "lrkjwd"
    }],
    ["path", {
        d: "M8 8v4",
        key: "1fwk8c"
    }],
    ["path", {
        d: "M9 18h6",
        key: "x1upvd"
    }],
    ["circle", {
        cx: "17",
        cy: "18",
        r: "2",
        key: "332jqn"
    }],
    ["circle", {
        cx: "7",
        cy: "18",
        r: "2",
        key: "19iecd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ko = z("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mh = z("Award", [
    ["circle", {
        cx: "12",
        cy: "8",
        r: "6",
        key: "1vp47v"
    }],
    ["path", {
        d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",
        key: "em7aur"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lh = z("Bed", [
    ["path", {
        d: "M2 4v16",
        key: "vw9hq8"
    }],
    ["path", {
        d: "M2 8h18a2 2 0 0 1 2 2v10",
        key: "1dgv2r"
    }],
    ["path", {
        d: "M2 17h20",
        key: "18nfp3"
    }],
    ["path", {
        d: "M6 8v9",
        key: "1yriud"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = z("Bell", [
    ["path", {
        d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
        key: "1qo2s2"
    }],
    ["path", {
        d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
        key: "qgo35s"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ma = z("Brain", [
    ["path", {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja"
    }],
    ["path", {
        d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
        key: "ep3f8r"
    }],
    ["path", {
        d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",
        key: "1p4c4q"
    }],
    ["path", {
        d: "M17.599 6.5a3 3 0 0 0 .399-1.375",
        key: "tmeiqw"
    }],
    ["path", {
        d: "M6.003 5.125A3 3 0 0 0 6.401 6.5",
        key: "105sqy"
    }],
    ["path", {
        d: "M3.477 10.896a4 4 0 0 1 .585-.396",
        key: "ql3yin"
    }],
    ["path", {
        d: "M19.938 10.5a4 4 0 0 1 .585.396",
        key: "1qfode"
    }],
    ["path", {
        d: "M6 18a4 4 0 0 1-1.967-.516",
        key: "2e4loj"
    }],
    ["path", {
        d: "M19.967 17.484A4 4 0 0 1 18 18",
        key: "159ez6"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _h = z("Building", [
    ["rect", {
        width: "16",
        height: "20",
        x: "4",
        y: "2",
        rx: "2",
        ry: "2",
        key: "76otgf"
    }],
    ["path", {
        d: "M9 22v-4h6v4",
        key: "r93iot"
    }],
    ["path", {
        d: "M8 6h.01",
        key: "1dz90k"
    }],
    ["path", {
        d: "M16 6h.01",
        key: "1x0f13"
    }],
    ["path", {
        d: "M12 6h.01",
        key: "1vi96p"
    }],
    ["path", {
        d: "M12 10h.01",
        key: "1nrarc"
    }],
    ["path", {
        d: "M12 14h.01",
        key: "1etili"
    }],
    ["path", {
        d: "M16 10h.01",
        key: "1m94wz"
    }],
    ["path", {
        d: "M16 14h.01",
        key: "1gbofw"
    }],
    ["path", {
        d: "M8 10h.01",
        key: "19clt8"
    }],
    ["path", {
        d: "M8 14h.01",
        key: "6423bh"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kt = z("Calendar", [
    ["path", {
        d: "M8 2v4",
        key: "1cmpym"
    }],
    ["path", {
        d: "M16 2v4",
        key: "4m81vk"
    }],
    ["rect", {
        width: "18",
        height: "18",
        x: "3",
        y: "4",
        rx: "2",
        key: "1hopcy"
    }],
    ["path", {
        d: "M3 10h18",
        key: "8toen8"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cd = z("CheckCircle", [
    ["path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14",
        key: "g774vq"
    }],
    ["path", {
        d: "m9 11 3 3L22 4",
        key: "1pflzl"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $t = z("Clock", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["polyline", {
        points: "12 6 12 12 16 14",
        key: "68esgv"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yo = z("Download", [
    ["path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
        key: "ih7n3h"
    }],
    ["polyline", {
        points: "7 10 12 15 17 10",
        key: "2ggqvy"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "15",
        y2: "3",
        key: "1vk2je"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ei = z("EyeOff", [
    ["path", {
        d: "M9.88 9.88a3 3 0 1 0 4.24 4.24",
        key: "1jxqfv"
    }],
    ["path", {
        d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",
        key: "9wicm4"
    }],
    ["path", {
        d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",
        key: "1jreej"
    }],
    ["line", {
        x1: "2",
        x2: "22",
        y1: "2",
        y2: "22",
        key: "a6p6uj"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dl = z("Eye", [
    ["path", {
        d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",
        key: "rwhkz3"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Al = z("FileText", [
    ["path", {
        d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
        key: "1rqfz7"
    }],
    ["path", {
        d: "M14 2v4a2 2 0 0 0 2 2h4",
        key: "tnqrlb"
    }],
    ["path", {
        d: "M10 9H8",
        key: "b1mrlr"
    }],
    ["path", {
        d: "M16 13H8",
        key: "t4e002"
    }],
    ["path", {
        d: "M16 17H8",
        key: "z1uh3a"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yt = z("Heart", [
    ["path", {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Th = z("Info", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["path", {
        d: "M12 16v-4",
        key: "1dtifu"
    }],
    ["path", {
        d: "M12 8h.01",
        key: "e9boi3"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zh = z("LogIn", [
    ["path", {
        d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
        key: "u53s6r"
    }],
    ["polyline", {
        points: "10 17 15 12 10 7",
        key: "1ail0h"
    }],
    ["line", {
        x1: "15",
        x2: "3",
        y1: "12",
        y2: "12",
        key: "v6grx8"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dh = z("LogOut", [
    ["path", {
        d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
        key: "1uf3rs"
    }],
    ["polyline", {
        points: "16 17 21 12 16 7",
        key: "1gabdz"
    }],
    ["line", {
        x1: "21",
        x2: "9",
        y1: "12",
        y2: "12",
        key: "1uyos4"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ed = z("Mail", [
    ["rect", {
        width: "20",
        height: "16",
        x: "2",
        y: "4",
        rx: "2",
        key: "18n3k1"
    }],
    ["path", {
        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        key: "1ocrg3"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pi = z("MapPin", [
    ["path", {
        d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
        key: "2oe9fu"
    }],
    ["circle", {
        cx: "12",
        cy: "10",
        r: "3",
        key: "ilqhr7"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ah = z("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ih = z("MicOff", [
    ["line", {
        x1: "2",
        x2: "22",
        y1: "2",
        y2: "22",
        key: "a6p6uj"
    }],
    ["path", {
        d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2",
        key: "80xlxr"
    }],
    ["path", {
        d: "M5 10v2a7 7 0 0 0 12 5",
        key: "p2k8kg"
    }],
    ["path", {
        d: "M15 9.34V5a3 3 0 0 0-5.68-1.33",
        key: "1gzdoj"
    }],
    ["path", {
        d: "M9 9v3a3 3 0 0 0 5.12 2.12",
        key: "r2i35w"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "19",
        y2: "22",
        key: "x3vr5v"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Go = z("Mic", [
    ["path", {
        d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",
        key: "131961"
    }],
    ["path", {
        d: "M19 10v2a7 7 0 0 1-14 0v-2",
        key: "1vc78b"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "19",
        y2: "22",
        key: "x3vr5v"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oh = z("Navigation", [
    ["polygon", {
        points: "3 11 22 2 13 21 11 13 3 11",
        key: "1ltx0t"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = z("Phone", [
    ["path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xo = z("Settings", [
    ["path", {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fh = z("Shield", [
    ["path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pd = z("Stethoscope", [
    ["path", {
        d: "M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3",
        key: "1jd90r"
    }],
    ["path", {
        d: "M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4",
        key: "126ukv"
    }],
    ["circle", {
        cx: "20",
        cy: "10",
        r: "2",
        key: "ts1r5v"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jo = z("UserCheck", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["polyline", {
        points: "16 11 18 13 22 9",
        key: "1pwet4"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $h = z("UserPlus", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["line", {
        x1: "19",
        x2: "19",
        y1: "8",
        y2: "14",
        key: "1bvyxn"
    }],
    ["line", {
        x1: "22",
        x2: "16",
        y1: "11",
        y2: "11",
        key: "1shjgl"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vr = z("User", [
    ["path", {
        d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
        key: "975kel"
    }],
    ["circle", {
        cx: "12",
        cy: "7",
        r: "4",
        key: "17ys0d"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ts = z("Users", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87",
        key: "kshegd"
    }],
    ["path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75",
        key: "1da9ce"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zo = z("VideoOff", [
    ["path", {
        d: "M10.66 6H14a2 2 0 0 1 2 2v2.34l1 1L22 8v8",
        key: "ubwiq0"
    }],
    ["path", {
        d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2l10 10Z",
        key: "1l10zd"
    }],
    ["line", {
        x1: "2",
        x2: "22",
        y1: "2",
        y2: "22",
        key: "a6p6uj"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = z("Video", [
    ["path", {
        d: "m22 8-6 4 6 4V8Z",
        key: "50v9me"
    }],
    ["rect", {
        width: "14",
        height: "12",
        x: "2",
        y: "6",
        rx: "2",
        ry: "2",
        key: "1rqjg6"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uh = z("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    Rd = y.createContext(void 0),
    Pt = () => {
        const e = y.useContext(Rd);
        if (e === void 0) throw new Error("useAuth must be used within an AuthProvider");
        return e
    },
    Hh = ({
        children: e
    }) => {
        const [t, n] = y.useState(null), [r, l] = y.useState(!0), i = [{
            id: "1",
            name: "John Patient",
            email: "patient@trinity.com",
            role: "patient",
            phone: "+1234567890"
        }, {
            id: "2",
            name: "Dr. Sarah Wilson",
            email: "doctor@trinity.com",
            role: "doctor",
            phone: "+1234567891",
            specialization: "Cardiology",
            department: "Cardiology"
        }, {
            id: "3",
            name: "Admin Trinity",
            email: "admin@trinity.com",
            role: "admin",
            phone: "+1234567892",
            department: "Administration"
        }];
        y.useEffect(() => {
            const p = localStorage.getItem("trinityUser");
            p && n(JSON.parse(p)), l(!1)
        }, []);
        const c = {
            user: t,
            login: async (p, h) => {
                try {
                    const f = i.find(v => v.email === p);
                    return f && (h === "password" || h === "123456") ? (n(f), localStorage.setItem("trinityUser", JSON.stringify(f)), !0) : !1
                } catch (f) {
                    return console.error("Login error:", f), !1
                }
            },
            register: async p => {
                try {
                    const h = {
                        id: Date.now().toString(),
                        name: p.name,
                        email: p.email,
                        role: p.role || "patient",
                        phone: p.phone
                    };
                    return p.role === "doctor" && (h.specialization = p.specialization, h.department = p.department), n(h), localStorage.setItem("trinityUser", JSON.stringify(h)), !0
                } catch (h) {
                    return console.error("Registration error:", h), !1
                }
            },
            logout: () => {
                n(null), localStorage.removeItem("trinityUser")
            },
            loading: r
        };
        return s.jsx(Rd.Provider, {
            value: c,
            children: e
        })
    },
    Bh = () => {
        const [e, t] = y.useState(!1), [n, r] = y.useState(!1), {
            user: l,
            logout: i
        } = Pt(), a = Cr(), o = () => {
            i(), a("/"), r(!1)
        }, u = [{
            to: "/",
            label: "Home"
        }, {
            to: "/emergency",
            label: "Emergency",
            className: "text-red-600 font-semibold"
        }];
        if (l) switch (l.role) {
            case "patient":
                u.push({
                    to: "/patient-dashboard",
                    label: "Dashboard"
                }, {
                    to: "/book-appointment",
                    label: "Book Appointment"
                }, {
                    to: "/symptom-checker",
                    label: "Symptom Checker"
                });
                break;
            case "doctor":
                u.push({
                    to: "/doctor-dashboard",
                    label: "Dashboard"
                });
                break;
            case "admin":
                u.push({
                    to: "/admin-dashboard",
                    label: "Dashboard"
                });
                break
        }
        return s.jsx("header", {
            className: "bg-white shadow-lg sticky top-0 z-50",
            children: s.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsxs("div", {
                    className: "flex justify-between items-center h-16",
                    children: [s.jsxs(B, {
                        to: "/",
                        className: "flex items-center space-x-2",
                        children: [s.jsx("div", {
                            className: "bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg",
                            children: s.jsx(Yt, {
                                className: "h-6 w-6 text-white"
                            })
                        }), s.jsxs("div", {
                            children: [s.jsx("span", {
                                className: "text-xl font-bold text-gray-900",
                                children: "Trinity"
                            }), s.jsx("span", {
                                className: "text-xl font-bold text-blue-600",
                                children: " Hospital"
                            })]
                        })]
                    }), s.jsx("nav", {
                        className: "hidden md:flex items-center space-x-8",
                        children: u.map(c => s.jsx(B, {
                            to: c.to,
                            className: `hover:text-blue-600 transition-colors ${c.className||"text-gray-700"}`,
                            children: c.label
                        }, c.to))
                    }), s.jsxs("div", {
                        className: "hidden md:flex items-center space-x-4",
                        children: [s.jsxs(B, {
                            to: "/emergency",
                            className: "bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2",
                            children: [s.jsx(qe, {
                                className: "h-4 w-4"
                            }), s.jsx("span", {
                                children: "Emergency"
                            })]
                        }), l ? s.jsxs("div", {
                            className: "relative",
                            children: [s.jsxs("button", {
                                onClick: () => r(!n),
                                className: "flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors",
                                children: [s.jsx(vr, {
                                    className: "h-5 w-5"
                                }), s.jsx("span", {
                                    children: l.name
                                })]
                            }), n && s.jsxs("div", {
                                className: "absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50",
                                children: [s.jsx("div", {
                                    className: "px-4 py-2 text-sm text-gray-500 border-b",
                                    children: l.role.charAt(0).toUpperCase() + l.role.slice(1)
                                }), s.jsx(B, {
                                    to: `/${l.role}-dashboard`,
                                    className: "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                                    onClick: () => r(!1),
                                    children: "Dashboard"
                                }), s.jsxs("button", {
                                    onClick: o,
                                    className: "block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2",
                                    children: [s.jsx(Dh, {
                                        className: "h-4 w-4"
                                    }), s.jsx("span", {
                                        children: "Logout"
                                    })]
                                })]
                            })]
                        }) : s.jsxs("div", {
                            className: "space-x-2",
                            children: [s.jsx(B, {
                                to: "/login",
                                className: "text-blue-600 hover:text-blue-700 font-medium",
                                children: "Login"
                            }), s.jsx(B, {
                                to: "/register",
                                className: "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors",
                                children: "Register"
                            })]
                        })]
                    }), s.jsx("button", {
                        onClick: () => t(!e),
                        className: "md:hidden p-2",
                        children: e ? s.jsx(Uh, {
                            className: "h-6 w-6 text-gray-600"
                        }) : s.jsx(Ah, {
                            className: "h-6 w-6 text-gray-600"
                        })
                    })]
                }), e && s.jsx("div", {
                    className: "md:hidden py-4 border-t",
                    children: s.jsxs("div", {
                        className: "flex flex-col space-y-4",
                        children: [u.map(c => s.jsx(B, {
                            to: c.to,
                            className: `hover:text-blue-600 transition-colors ${c.className||"text-gray-700"}`,
                            onClick: () => t(!1),
                            children: c.label
                        }, c.to)), l ? s.jsxs("div", {
                            className: "pt-4 border-t space-y-2",
                            children: [s.jsxs("div", {
                                className: "text-sm text-gray-500",
                                children: [l.name, " (", l.role, ")"]
                            }), s.jsx(B, {
                                to: `/${l.role}-dashboard`,
                                className: "block text-gray-700 hover:text-blue-600",
                                onClick: () => t(!1),
                                children: "Dashboard"
                            }), s.jsx("button", {
                                onClick: o,
                                className: "block text-left text-gray-700 hover:text-blue-600",
                                children: "Logout"
                            })]
                        }) : s.jsxs("div", {
                            className: "pt-4 border-t space-y-2",
                            children: [s.jsx(B, {
                                to: "/login",
                                className: "block text-blue-600 hover:text-blue-700 font-medium",
                                onClick: () => t(!1),
                                children: "Login"
                            }), s.jsx(B, {
                                to: "/register",
                                className: "block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-center",
                                onClick: () => t(!1),
                                children: "Register"
                            })]
                        })]
                    })
                })]
            })
        })
    },
    Vh = () => s.jsx("footer", {
        className: "bg-gray-900 text-white",
        children: s.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
            children: [s.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-8",
                children: [s.jsxs("div", {
                    className: "col-span-1 md:col-span-2",
                    children: [s.jsxs("div", {
                        className: "flex items-center space-x-2 mb-4",
                        children: [s.jsx("div", {
                            className: "bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg",
                            children: s.jsx(Yt, {
                                className: "h-6 w-6 text-white"
                            })
                        }), s.jsxs("div", {
                            children: [s.jsx("span", {
                                className: "text-xl font-bold",
                                children: "Trinity"
                            }), s.jsx("span", {
                                className: "text-xl font-bold text-blue-400",
                                children: " Hospital"
                            })]
                        })]
                    }), s.jsx("p", {
                        className: "text-gray-300 mb-4 max-w-md",
                        children: "Committed to providing exceptional healthcare services with compassion, innovation, and excellence. Your health is our priority."
                    }), s.jsx("div", {
                        className: "flex space-x-4",
                        children: s.jsxs("div", {
                            className: "flex items-center text-sm text-gray-300",
                            children: [s.jsx($t, {
                                className: "h-4 w-4 mr-2"
                            }), "24/7 Emergency Services"]
                        })
                    })]
                }), s.jsxs("div", {
                    children: [s.jsx("h3", {
                        className: "text-lg font-semibold mb-4",
                        children: "Quick Links"
                    }), s.jsxs("ul", {
                        className: "space-y-2",
                        children: [s.jsx("li", {
                            children: s.jsx("a", {
                                href: "/emergency",
                                className: "text-gray-300 hover:text-white transition-colors",
                                children: "Emergency Services"
                            })
                        }), s.jsx("li", {
                            children: s.jsx("a", {
                                href: "/book-appointment",
                                className: "text-gray-300 hover:text-white transition-colors",
                                children: "Book Appointment"
                            })
                        }), s.jsx("li", {
                            children: s.jsx("a", {
                                href: "/symptom-checker",
                                className: "text-gray-300 hover:text-white transition-colors",
                                children: "Symptom Checker"
                            })
                        }), s.jsx("li", {
                            children: s.jsx("a", {
                                href: "/medical-records",
                                className: "text-gray-300 hover:text-white transition-colors",
                                children: "Medical Records"
                            })
                        })]
                    })]
                }), s.jsxs("div", {
                    children: [s.jsx("h3", {
                        className: "text-lg font-semibold mb-4",
                        children: "Contact Us"
                    }), s.jsxs("div", {
                        className: "space-y-2",
                        children: [s.jsxs("div", {
                            className: "flex items-center text-sm text-gray-300",
                            children: [s.jsx(qe, {
                                className: "h-4 w-4 mr-2 text-blue-400"
                            }), "Emergency: 911"]
                        }), s.jsxs("div", {
                            className: "flex items-center text-sm text-gray-300",
                            children: [s.jsx(qe, {
                                className: "h-4 w-4 mr-2 text-green-400"
                            }), "Main: (555) 123-4567"]
                        }), s.jsxs("div", {
                            className: "flex items-center text-sm text-gray-300",
                            children: [s.jsx(Ed, {
                                className: "h-4 w-4 mr-2 text-blue-400"
                            }), "info@trinityhospital.com"]
                        }), s.jsxs("div", {
                            className: "flex items-start text-sm text-gray-300",
                            children: [s.jsx(Pi, {
                                className: "h-4 w-4 mr-2 mt-0.5 text-green-400"
                            }), "123 Healthcare Ave", s.jsx("br", {}), "Medical District, MD 12345"]
                        })]
                    })]
                })]
            }), s.jsxs("div", {
                className: "border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center",
                children: [s.jsx("p", {
                    className: "text-sm text-gray-400",
                    children: "© 2025 Trinity Hospital. All rights reserved."
                }), s.jsxs("div", {
                    className: "flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0",
                    children: [s.jsx("a", {
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "Privacy Policy"
                    }), s.jsx("a", {
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "Terms of Service"
                    }), s.jsx("a", {
                        href: "#",
                        className: "hover:text-white transition-colors",
                        children: "HIPAA Compliance"
                    })]
                })]
            })]
        })
    }),
    Wh = () => {
        const e = [{
                icon: kt,
                title: "Online Appointments",
                description: "Book appointments with our specialists instantly",
                link: "/book-appointment"
            }, {
                icon: Ma,
                title: "AI Symptom Checker",
                description: "Get instant health insights with our AI-powered tool",
                link: "/symptom-checker"
            }, {
                icon: It,
                title: "Video Consultations",
                description: "Consult with doctors from the comfort of your home",
                link: "/video-consultation"
            }, {
                icon: qn,
                title: "Emergency Services",
                description: "24/7 emergency care with ambulance dispatch",
                link: "/emergency"
            }],
            t = [{
                number: "50K+",
                label: "Patients Served"
            }, {
                number: "200+",
                label: "Medical Professionals"
            }, {
                number: "15",
                label: "Departments"
            }, {
                number: "24/7",
                label: "Emergency Care"
            }],
            n = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Oncology", "Emergency Medicine", "Radiology", "Surgery"];
        return s.jsxs("div", {
            className: "min-h-screen",
            children: [s.jsx("section", {
                className: "bg-gradient-to-br from-blue-50 via-white to-green-50 py-20",
                children: s.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [s.jsxs("div", {
                        className: "text-center mb-16",
                        children: [s.jsx("div", {
                            className: "flex justify-center mb-6",
                            children: s.jsx("div", {
                                className: "bg-gradient-to-r from-blue-600 to-green-600 p-4 rounded-full",
                                children: s.jsx(Yt, {
                                    className: "h-12 w-12 text-white"
                                })
                            })
                        }), s.jsxs("h1", {
                            className: "text-5xl md:text-6xl font-bold text-gray-900 mb-6",
                            children: ["Welcome to ", s.jsx("span", {
                                className: "text-blue-600",
                                children: "Trinity"
                            }), s.jsx("span", {
                                className: "text-green-600",
                                children: " Hospital"
                            })]
                        }), s.jsx("p", {
                            className: "text-xl text-gray-600 mb-8 max-w-3xl mx-auto",
                            children: "Advanced healthcare technology meets compassionate care. Experience the future of medicine with our comprehensive digital health platform."
                        }), s.jsxs("div", {
                            className: "flex flex-col sm:flex-row gap-4 justify-center",
                            children: [s.jsxs(B, {
                                to: "/register",
                                className: "bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2",
                                children: [s.jsx("span", {
                                    children: "Get Started"
                                }), s.jsx(Ko, {
                                    className: "h-5 w-5"
                                })]
                            }), s.jsxs(B, {
                                to: "/emergency",
                                className: "bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2",
                                children: [s.jsx(qn, {
                                    className: "h-5 w-5"
                                }), s.jsx("span", {
                                    children: "Emergency"
                                })]
                            })]
                        })]
                    }), s.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-8 mb-16",
                        children: t.map((r, l) => s.jsxs("div", {
                            className: "text-center",
                            children: [s.jsx("div", {
                                className: "text-3xl md:text-4xl font-bold text-blue-600 mb-2",
                                children: r.number
                            }), s.jsx("div", {
                                className: "text-gray-600",
                                children: r.label
                            })]
                        }, l))
                    })]
                })
            }), s.jsx("section", {
                className: "py-20 bg-white",
                children: s.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [s.jsxs("div", {
                        className: "text-center mb-16",
                        children: [s.jsx("h2", {
                            className: "text-4xl font-bold text-gray-900 mb-4",
                            children: "Comprehensive Healthcare Solutions"
                        }), s.jsx("p", {
                            className: "text-xl text-gray-600 max-w-3xl mx-auto",
                            children: "Our integrated platform provides everything you need for modern healthcare management"
                        })]
                    }), s.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                        children: e.map((r, l) => s.jsxs(B, {
                            to: r.link,
                            className: "bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group",
                            children: [s.jsx("div", {
                                className: "bg-gradient-to-r from-blue-100 to-green-100 p-4 rounded-lg w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
                                children: s.jsx(r.icon, {
                                    className: "h-8 w-8 text-blue-600"
                                })
                            }), s.jsx("h3", {
                                className: "text-xl font-semibold text-gray-900 mb-3",
                                children: r.title
                            }), s.jsx("p", {
                                className: "text-gray-600 mb-4",
                                children: r.description
                            }), s.jsxs("div", {
                                className: "flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform",
                                children: ["Learn More ", s.jsx(Ko, {
                                    className: "h-4 w-4 ml-1"
                                })]
                            })]
                        }, l))
                    })]
                })
            }), s.jsx("section", {
                className: "py-20 bg-gray-50",
                children: s.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [s.jsxs("div", {
                        className: "text-center mb-16",
                        children: [s.jsx("h2", {
                            className: "text-4xl font-bold text-gray-900 mb-4",
                            children: "Medical Departments"
                        }), s.jsx("p", {
                            className: "text-xl text-gray-600",
                            children: "Expert care across all medical specialties"
                        })]
                    }), s.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                        children: n.map((r, l) => s.jsxs("div", {
                            className: "bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center",
                            children: [s.jsx(Pd, {
                                className: "h-8 w-8 text-blue-600 mx-auto mb-3"
                            }), s.jsx("h3", {
                                className: "font-semibold text-gray-900",
                                children: r
                            })]
                        }, l))
                    })]
                })
            }), s.jsx("section", {
                className: "py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white",
                children: s.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: s.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                        children: [s.jsxs("div", {
                            children: [s.jsx("h2", {
                                className: "text-4xl font-bold mb-6",
                                children: "Our Mission"
                            }), s.jsx("p", {
                                className: "text-xl mb-8",
                                children: "To provide exceptional healthcare services through innovative technology, compassionate care, and unwavering commitment to patient wellbeing. We believe in making quality healthcare accessible to everyone."
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: ["Patient-centered care approach", "Advanced medical technology", "Experienced healthcare professionals", "Comprehensive health services"].map((r, l) => s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(Cd, {
                                        className: "h-6 w-6 text-green-300"
                                    }), s.jsx("span", {
                                        className: "text-lg",
                                        children: r
                                    })]
                                }, l))
                            })]
                        }), s.jsxs("div", {
                            className: "grid grid-cols-2 gap-6",
                            children: [s.jsxs("div", {
                                className: "bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center",
                                children: [s.jsx($t, {
                                    className: "h-12 w-12 mx-auto mb-4 text-blue-200"
                                }), s.jsx("h3", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "24/7 Care"
                                }), s.jsx("p", {
                                    className: "text-blue-100",
                                    children: "Always here when you need us"
                                })]
                            }), s.jsxs("div", {
                                className: "bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center",
                                children: [s.jsx(ts, {
                                    className: "h-12 w-12 mx-auto mb-4 text-green-200"
                                }), s.jsx("h3", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Expert Team"
                                }), s.jsx("p", {
                                    className: "text-green-100",
                                    children: "Qualified medical professionals"
                                })]
                            }), s.jsxs("div", {
                                className: "bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center",
                                children: [s.jsx(Fh, {
                                    className: "h-12 w-12 mx-auto mb-4 text-blue-200"
                                }), s.jsx("h3", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Secure & Private"
                                }), s.jsx("p", {
                                    className: "text-blue-100",
                                    children: "HIPAA compliant data protection"
                                })]
                            }), s.jsxs("div", {
                                className: "bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center",
                                children: [s.jsx(Mh, {
                                    className: "h-12 w-12 mx-auto mb-4 text-green-200"
                                }), s.jsx("h3", {
                                    className: "text-xl font-semibold mb-2",
                                    children: "Award Winning"
                                }), s.jsx("p", {
                                    className: "text-green-100",
                                    children: "Excellence in healthcare delivery"
                                })]
                            })]
                        })]
                    })
                })
            }), s.jsx("section", {
                className: "py-20 bg-white",
                children: s.jsxs("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [s.jsx("h2", {
                        className: "text-4xl font-bold text-gray-900 mb-6",
                        children: "Ready to Experience Better Healthcare?"
                    }), s.jsx("p", {
                        className: "text-xl text-gray-600 mb-8",
                        children: "Join thousands of patients who trust Trinity Hospital for their healthcare needs"
                    }), s.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                        children: [s.jsx(B, {
                            to: "/register",
                            className: "bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors",
                            children: "Register as Patient"
                        }), s.jsx(B, {
                            to: "/login",
                            className: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors",
                            children: "Healthcare Professional Login"
                        })]
                    })]
                })
            })]
        })
    },
    Md = y.createContext(void 0),
    Ld = () => {
        const e = y.useContext(Md);
        if (e === void 0) throw new Error("useNotification must be used within a NotificationProvider");
        return e
    },
    Qh = ({
        children: e
    }) => {
        const [t, n] = y.useState([]), r = (o, u) => {
            const c = {
                id: Date.now().toString(),
                type: o,
                message: u,
                timestamp: new Date
            };
            n(p => [...p, c]), setTimeout(() => {
                l(c.id)
            }, 5e3)
        }, l = o => {
            n(u => u.filter(c => c.id !== o))
        }, a = {
            notifications: t,
            addNotification: r,
            removeNotification: l,
            clearNotifications: () => {
                n([])
            }
        };
        return s.jsx(Md.Provider, {
            value: a,
            children: e
        })
    },
    Kh = () => {
        const [e, t] = y.useState({
            email: "",
            password: ""
        }), [n, r] = y.useState(!1), [l, i] = y.useState(!1), {
            login: a
        } = Pt(), {
            addNotification: o
        } = Ld();
        Cr();
        const u = f => {
                t({ ...e,
                    [f.target.name]: f.target.value
                })
            },
            c = async f => {
                f.preventDefault(), i(!0);
                try {
                    await a(e.email, e.password) ? o("success", "Login successful! Welcome back.") : o("error", "Invalid email or password. Please try again.")
                } catch {
                    o("error", "An error occurred during login. Please try again.")
                } finally {
                    i(!1)
                }
            },
            p = [{
                email: "patient@trinity.com",
                role: "Patient",
                password: "password"
            }, {
                email: "doctor@trinity.com",
                role: "Doctor",
                password: "password"
            }, {
                email: "admin@trinity.com",
                role: "Admin",
                password: "password"
            }],
            h = (f, v) => {
                t({
                    email: f,
                    password: v
                })
            };
        return s.jsx("div", {
            className: "min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
                className: "max-w-md w-full space-y-8",
                children: [s.jsxs("div", {
                    className: "text-center",
                    children: [s.jsx("div", {
                        className: "flex justify-center mb-6",
                        children: s.jsx("div", {
                            className: "bg-gradient-to-r from-blue-600 to-green-600 p-3 rounded-full",
                            children: s.jsx(Yt, {
                                className: "h-8 w-8 text-white"
                            })
                        })
                    }), s.jsx("h2", {
                        className: "text-3xl font-bold text-gray-900 mb-2",
                        children: "Welcome Back"
                    }), s.jsx("p", {
                        className: "text-gray-600",
                        children: "Sign in to your Trinity Hospital account"
                    })]
                }), s.jsxs("div", {
                    className: "bg-blue-50 border border-blue-200 rounded-lg p-4",
                    children: [s.jsx("h3", {
                        className: "text-sm font-medium text-blue-800 mb-3",
                        children: "Demo Accounts:"
                    }), s.jsx("div", {
                        className: "space-y-2",
                        children: p.map((f, v) => s.jsxs("button", {
                            onClick: () => h(f.email, f.password),
                            className: "w-full text-left text-xs bg-white p-2 rounded border hover:bg-blue-50 transition-colors",
                            children: [s.jsx("div", {
                                className: "font-medium text-blue-700",
                                children: f.role
                            }), s.jsx("div", {
                                className: "text-gray-600",
                                children: f.email
                            })]
                        }, v))
                    })]
                }), s.jsxs("form", {
                    className: "mt-8 space-y-6",
                    onSubmit: c,
                    children: [s.jsxs("div", {
                        className: "space-y-4",
                        children: [s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "email",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Email Address"
                            }), s.jsx("input", {
                                id: "email",
                                name: "email",
                                type: "email",
                                required: !0,
                                value: e.email,
                                onChange: u,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Enter your email"
                            })]
                        }), s.jsxs("div", {
                            className: "relative",
                            children: [s.jsx("label", {
                                htmlFor: "password",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Password"
                            }), s.jsx("input", {
                                id: "password",
                                name: "password",
                                type: n ? "text" : "password",
                                required: !0,
                                value: e.password,
                                onChange: u,
                                className: "appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Enter your password"
                            }), s.jsx("button", {
                                type: "button",
                                className: "absolute inset-y-0 right-0 top-6 pr-3 flex items-center",
                                onClick: () => r(!n),
                                children: n ? s.jsx(Ei, {
                                    className: "h-5 w-5 text-gray-400"
                                }) : s.jsx(Dl, {
                                    className: "h-5 w-5 text-gray-400"
                                })
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [s.jsxs("div", {
                            className: "flex items-center",
                            children: [s.jsx("input", {
                                id: "remember-me",
                                name: "remember-me",
                                type: "checkbox",
                                className: "h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            }), s.jsx("label", {
                                htmlFor: "remember-me",
                                className: "ml-2 block text-sm text-gray-900",
                                children: "Remember me"
                            })]
                        }), s.jsx("div", {
                            className: "text-sm",
                            children: s.jsx("a", {
                                href: "#",
                                className: "font-medium text-blue-600 hover:text-blue-500",
                                children: "Forgot password?"
                            })
                        })]
                    }), s.jsx("button", {
                        type: "submit",
                        disabled: l,
                        className: "group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                        children: l ? s.jsx("div", {
                            className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white"
                        }) : s.jsxs(s.Fragment, {
                            children: [s.jsx(zh, {
                                className: "h-5 w-5 mr-2"
                            }), "Sign In"]
                        })
                    }), s.jsxs("div", {
                        className: "text-center",
                        children: [s.jsx("span", {
                            className: "text-gray-600",
                            children: "Don't have an account? "
                        }), s.jsx(B, {
                            to: "/register",
                            className: "font-medium text-blue-600 hover:text-blue-500",
                            children: "Register here"
                        })]
                    })]
                })]
            })
        })
    },
    Yh = () => {
        const [e, t] = y.useState({
            name: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
            role: "patient",
            specialization: "",
            department: ""
        }), [n, r] = y.useState(!1), [l, i] = y.useState(!1), [a, o] = y.useState(!1), {
            register: u
        } = Pt(), {
            addNotification: c
        } = Ld();
        Cr();
        const p = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Oncology", "Emergency Medicine", "Radiology", "Surgery"],
            h = ["Administration", "IT Department", "Human Resources", "Finance", "Medical Records", "Pharmacy", "Laboratory", "Nursing"],
            f = g => {
                t({ ...e,
                    [g.target.name]: g.target.value
                })
            },
            v = async g => {
                if (g.preventDefault(), o(!0), e.password !== e.confirmPassword) {
                    c("error", "Passwords do not match."), o(!1);
                    return
                }
                if (e.password.length < 6) {
                    c("error", "Password must be at least 6 characters long."), o(!1);
                    return
                }
                try {
                    await u(e) ? c("success", "Registration successful! Welcome to Trinity Hospital.") : c("error", "Registration failed. Please try again.")
                } catch {
                    c("error", "An error occurred during registration. Please try again.")
                } finally {
                    o(!1)
                }
            };
        return s.jsx("div", {
            className: "min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8",
            children: s.jsxs("div", {
                className: "max-w-md w-full space-y-8",
                children: [s.jsxs("div", {
                    className: "text-center",
                    children: [s.jsx("div", {
                        className: "flex justify-center mb-6",
                        children: s.jsx("div", {
                            className: "bg-gradient-to-r from-blue-600 to-green-600 p-3 rounded-full",
                            children: s.jsx(Yt, {
                                className: "h-8 w-8 text-white"
                            })
                        })
                    }), s.jsx("h2", {
                        className: "text-3xl font-bold text-gray-900 mb-2",
                        children: "Join Trinity Hospital"
                    }), s.jsx("p", {
                        className: "text-gray-600",
                        children: "Create your account to access our healthcare platform"
                    })]
                }), s.jsxs("form", {
                    className: "mt-8 space-y-6",
                    onSubmit: v,
                    children: [s.jsxs("div", {
                        className: "space-y-4",
                        children: [s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "name",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Full Name"
                            }), s.jsx("input", {
                                id: "name",
                                name: "name",
                                type: "text",
                                required: !0,
                                value: e.name,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Enter your full name"
                            })]
                        }), s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "email",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Email Address"
                            }), s.jsx("input", {
                                id: "email",
                                name: "email",
                                type: "email",
                                required: !0,
                                value: e.email,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Enter your email"
                            })]
                        }), s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "phone",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Phone Number"
                            }), s.jsx("input", {
                                id: "phone",
                                name: "phone",
                                type: "tel",
                                required: !0,
                                value: e.phone,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Enter your phone number"
                            })]
                        }), s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "role",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Account Type"
                            }), s.jsxs("select", {
                                id: "role",
                                name: "role",
                                value: e.role,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                children: [s.jsx("option", {
                                    value: "patient",
                                    children: "Patient"
                                }), s.jsx("option", {
                                    value: "doctor",
                                    children: "Doctor"
                                }), s.jsx("option", {
                                    value: "admin",
                                    children: "Hospital Staff"
                                })]
                            })]
                        }), e.role === "doctor" && s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "specialization",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Specialization"
                            }), s.jsxs("select", {
                                id: "specialization",
                                name: "specialization",
                                value: e.specialization,
                                onChange: f,
                                required: !0,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                children: [s.jsx("option", {
                                    value: "",
                                    children: "Select Specialization"
                                }), p.map(g => s.jsx("option", {
                                    value: g,
                                    children: g
                                }, g))]
                            })]
                        }), e.role === "admin" && s.jsxs("div", {
                            children: [s.jsx("label", {
                                htmlFor: "department",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Department"
                            }), s.jsxs("select", {
                                id: "department",
                                name: "department",
                                value: e.department,
                                onChange: f,
                                required: !0,
                                className: "appearance-none relative block w-full px-3 py-3 border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                children: [s.jsx("option", {
                                    value: "",
                                    children: "Select Department"
                                }), h.map(g => s.jsx("option", {
                                    value: g,
                                    children: g
                                }, g))]
                            })]
                        }), s.jsxs("div", {
                            className: "relative",
                            children: [s.jsx("label", {
                                htmlFor: "password",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Password"
                            }), s.jsx("input", {
                                id: "password",
                                name: "password",
                                type: n ? "text" : "password",
                                required: !0,
                                value: e.password,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Create a password"
                            }), s.jsx("button", {
                                type: "button",
                                className: "absolute inset-y-0 right-0 top-6 pr-3 flex items-center",
                                onClick: () => r(!n),
                                children: n ? s.jsx(Ei, {
                                    className: "h-5 w-5 text-gray-400"
                                }) : s.jsx(Dl, {
                                    className: "h-5 w-5 text-gray-400"
                                })
                            })]
                        }), s.jsxs("div", {
                            className: "relative",
                            children: [s.jsx("label", {
                                htmlFor: "confirmPassword",
                                className: "block text-sm font-medium text-gray-700 mb-1",
                                children: "Confirm Password"
                            }), s.jsx("input", {
                                id: "confirmPassword",
                                name: "confirmPassword",
                                type: l ? "text" : "password",
                                required: !0,
                                value: e.confirmPassword,
                                onChange: f,
                                className: "appearance-none relative block w-full px-3 py-3 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm",
                                placeholder: "Confirm your password"
                            }), s.jsx("button", {
                                type: "button",
                                className: "absolute inset-y-0 right-0 top-6 pr-3 flex items-center",
                                onClick: () => i(!l),
                                children: l ? s.jsx(Ei, {
                                    className: "h-5 w-5 text-gray-400"
                                }) : s.jsx(Dl, {
                                    className: "h-5 w-5 text-gray-400"
                                })
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "flex items-center",
                        children: [s.jsx("input", {
                            id: "terms",
                            name: "terms",
                            type: "checkbox",
                            required: !0,
                            className: "h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        }), s.jsxs("label", {
                            htmlFor: "terms",
                            className: "ml-2 block text-sm text-gray-900",
                            children: ["I agree to the", " ", s.jsx("a", {
                                href: "#",
                                className: "text-blue-600 hover:text-blue-500",
                                children: "Terms of Service"
                            }), " ", "and", " ", s.jsx("a", {
                                href: "#",
                                className: "text-blue-600 hover:text-blue-500",
                                children: "Privacy Policy"
                            })]
                        })]
                    }), s.jsx("button", {
                        type: "submit",
                        disabled: a,
                        className: "group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                        children: a ? s.jsx("div", {
                            className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white"
                        }) : s.jsxs(s.Fragment, {
                            children: [s.jsx($h, {
                                className: "h-5 w-5 mr-2"
                            }), "Create Account"]
                        })
                    }), s.jsxs("div", {
                        className: "text-center",
                        children: [s.jsx("span", {
                            className: "text-gray-600",
                            children: "Already have an account? "
                        }), s.jsx(B, {
                            to: "/login",
                            className: "font-medium text-blue-600 hover:text-blue-500",
                            children: "Sign in here"
                        })]
                    })]
                })]
            })
        })
    },
    Gh = () => {
        const {
            user: e
        } = Pt(), t = [{
            icon: kt,
            title: "Book Appointment",
            description: "Schedule with our specialists",
            link: "/book-appointment",
            color: "bg-blue-500"
        }, {
            icon: Ma,
            title: "Symptom Checker",
            description: "AI-powered health assessment",
            link: "/symptom-checker",
            color: "bg-green-500"
        }, {
            icon: It,
            title: "Video Consultation",
            description: "Connect with doctors online",
            link: "/video-consultation",
            color: "bg-purple-500"
        }, {
            icon: Al,
            title: "Medical Records",
            description: "View your health history",
            link: "/medical-records",
            color: "bg-orange-500"
        }], n = [{
            id: 1,
            doctor: "Dr. Sarah Wilson",
            specialty: "Cardiology",
            date: "2025-01-15",
            time: "10:00 AM",
            type: "In-person"
        }, {
            id: 2,
            doctor: "Dr. Michael Chen",
            specialty: "Neurology",
            date: "2025-01-18",
            time: "2:30 PM",
            type: "Video Call"
        }], r = [{
            label: "Blood Pressure",
            value: "120/80",
            status: "normal",
            color: "text-green-600"
        }, {
            label: "Heart Rate",
            value: "72 bpm",
            status: "normal",
            color: "text-green-600"
        }, {
            label: "Weight",
            value: "70 kg",
            status: "stable",
            color: "text-blue-600"
        }, {
            label: "BMI",
            value: "22.5",
            status: "healthy",
            color: "text-green-600"
        }];
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsx("div", {
                    className: "bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-8 text-white mb-8",
                    children: s.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [s.jsxs("div", {
                            children: [s.jsxs("h1", {
                                className: "text-3xl font-bold mb-2",
                                children: ["Welcome back, ", e == null ? void 0 : e.name, "!"]
                            }), s.jsx("p", {
                                className: "text-blue-100",
                                children: "Your health dashboard is ready. Take control of your wellness journey."
                            })]
                        }), s.jsx("div", {
                            className: "hidden md:block",
                            children: s.jsx(Yt, {
                                className: "h-16 w-16 text-white/20"
                            })
                        })]
                    })
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [s.jsxs("div", {
                        className: "lg:col-span-2 space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Quick Actions"
                            }), s.jsx("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: t.map((l, i) => s.jsx(B, {
                                    to: l.link,
                                    className: "p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow group",
                                    children: s.jsxs("div", {
                                        className: "flex items-center space-x-4",
                                        children: [s.jsx("div", {
                                            className: `${l.color} p-3 rounded-lg text-white group-hover:scale-110 transition-transform`,
                                            children: s.jsx(l.icon, {
                                                className: "h-6 w-6"
                                            })
                                        }), s.jsxs("div", {
                                            children: [s.jsx("h3", {
                                                className: "font-semibold text-gray-900",
                                                children: l.title
                                            }), s.jsx("p", {
                                                className: "text-sm text-gray-600",
                                                children: l.description
                                            })]
                                        })]
                                    })
                                }, i))
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsxs("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [s.jsx("h2", {
                                    className: "text-xl font-semibold text-gray-900",
                                    children: "Upcoming Appointments"
                                }), s.jsx(B, {
                                    to: "/book-appointment",
                                    className: "text-blue-600 hover:text-blue-700 font-medium",
                                    children: "Book New"
                                })]
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: n.map(l => s.jsxs("div", {
                                    className: "border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow",
                                    children: [s.jsxs("div", {
                                        className: "flex items-center justify-between",
                                        children: [s.jsxs("div", {
                                            className: "flex items-center space-x-4",
                                            children: [s.jsx("div", {
                                                className: "bg-blue-100 p-3 rounded-lg",
                                                children: s.jsx(vr, {
                                                    className: "h-6 w-6 text-blue-600"
                                                })
                                            }), s.jsxs("div", {
                                                children: [s.jsx("h3", {
                                                    className: "font-semibold text-gray-900",
                                                    children: l.doctor
                                                }), s.jsx("p", {
                                                    className: "text-sm text-gray-600",
                                                    children: l.specialty
                                                })]
                                            })]
                                        }), s.jsxs("div", {
                                            className: "text-right",
                                            children: [s.jsxs("div", {
                                                className: "flex items-center text-sm text-gray-600 mb-1",
                                                children: [s.jsx(kt, {
                                                    className: "h-4 w-4 mr-1"
                                                }), l.date]
                                            }), s.jsxs("div", {
                                                className: "flex items-center text-sm text-gray-600",
                                                children: [s.jsx($t, {
                                                    className: "h-4 w-4 mr-1"
                                                }), l.time]
                                            })]
                                        })]
                                    }), s.jsxs("div", {
                                        className: "mt-3 flex items-center justify-between",
                                        children: [s.jsx("span", {
                                            className: `px-2 py-1 rounded-full text-xs font-medium ${l.type==="Video Call"?"bg-purple-100 text-purple-800":"bg-green-100 text-green-800"}`,
                                            children: l.type
                                        }), s.jsxs("div", {
                                            className: "space-x-2",
                                            children: [s.jsx("button", {
                                                className: "text-blue-600 hover:text-blue-700 text-sm font-medium",
                                                children: "Reschedule"
                                            }), s.jsx("button", {
                                                className: "text-red-600 hover:text-red-700 text-sm font-medium",
                                                children: "Cancel"
                                            })]
                                        })]
                                    })]
                                }, l.id))
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Health Metrics"
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: r.map((l, i) => s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm text-gray-600",
                                            children: l.label
                                        }), s.jsx("p", {
                                            className: `font-semibold ${l.color}`,
                                            children: l.value
                                        })]
                                    }), s.jsx(Pr, {
                                        className: "h-5 w-5 text-gray-400"
                                    })]
                                }, i))
                            }), s.jsx(B, {
                                to: "/medical-records",
                                className: "block mt-4 text-center bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors",
                                children: "View Full Report"
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Emergency Contacts"
                            }), s.jsxs("div", {
                                className: "space-y-4",
                                children: [s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(qe, {
                                        className: "h-5 w-5 text-red-600"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "font-medium text-gray-900",
                                            children: "Emergency"
                                        }), s.jsx("p", {
                                            className: "text-sm text-gray-600",
                                            children: "911"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(qe, {
                                        className: "h-5 w-5 text-blue-600"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "font-medium text-gray-900",
                                            children: "Hospital Main"
                                        }), s.jsx("p", {
                                            className: "text-sm text-gray-600",
                                            children: "(555) 123-4567"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(Ed, {
                                        className: "h-5 w-5 text-green-600"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "font-medium text-gray-900",
                                            children: "Support"
                                        }), s.jsx("p", {
                                            className: "text-sm text-gray-600",
                                            children: "help@trinity.com"
                                        })]
                                    })]
                                })]
                            }), s.jsx(B, {
                                to: "/emergency",
                                className: "block mt-4 text-center bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors",
                                children: "Emergency Services"
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Recent Notifications"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-blue-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Appointment Reminder"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Tomorrow at 10:00 AM"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-green-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Lab Results Ready"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "2 hours ago"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-orange-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Prescription Refill"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Due in 3 days"
                                        })]
                                    })]
                                })]
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    Xh = () => {
        const {
            user: e
        } = Pt(), t = [{
            label: "Today's Appointments",
            value: "12",
            icon: kt,
            color: "text-blue-600"
        }, {
            label: "Patients Seen",
            value: "8",
            icon: ts,
            color: "text-green-600"
        }, {
            label: "Pending Reviews",
            value: "4",
            icon: Al,
            color: "text-orange-600"
        }, {
            label: "Video Calls",
            value: "3",
            icon: It,
            color: "text-purple-600"
        }], n = [{
            id: 1,
            patient: "John Smith",
            time: "10:00 AM",
            type: "Follow-up",
            status: "confirmed"
        }, {
            id: 2,
            patient: "Sarah Johnson",
            time: "10:30 AM",
            type: "Consultation",
            status: "waiting"
        }, {
            id: 3,
            patient: "Michael Brown",
            time: "11:00 AM",
            type: "Video Call",
            status: "confirmed"
        }], r = [{
            id: 1,
            name: "Emma Wilson",
            lastVisit: "2025-01-10",
            condition: "Hypertension",
            status: "stable"
        }, {
            id: 2,
            name: "David Lee",
            lastVisit: "2025-01-09",
            condition: "Diabetes",
            status: "monitoring"
        }, {
            id: 3,
            name: "Lisa Chen",
            lastVisit: "2025-01-08",
            condition: "Migraine",
            status: "improved"
        }];
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsx("div", {
                    className: "bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-8 text-white mb-8",
                    children: s.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [s.jsxs("div", {
                            children: [s.jsxs("h1", {
                                className: "text-3xl font-bold mb-2",
                                children: ["Good morning, ", e == null ? void 0 : e.name, "!"]
                            }), s.jsxs("p", {
                                className: "text-blue-100",
                                children: [e == null ? void 0 : e.specialization, " • ", e == null ? void 0 : e.department, " Department"]
                            }), s.jsx("p", {
                                className: "text-blue-100 mt-1",
                                children: "You have 12 appointments scheduled for today"
                            })]
                        }), s.jsx("div", {
                            className: "hidden md:block",
                            children: s.jsx(Pr, {
                                className: "h-16 w-16 text-white/20"
                            })
                        })]
                    })
                }), s.jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                    children: t.map((l, i) => s.jsx("div", {
                        className: "bg-white rounded-lg shadow-md p-6",
                        children: s.jsxs("div", {
                            className: "flex items-center justify-between",
                            children: [s.jsxs("div", {
                                children: [s.jsx("p", {
                                    className: "text-sm text-gray-600",
                                    children: l.label
                                }), s.jsx("p", {
                                    className: `text-3xl font-bold ${l.color}`,
                                    children: l.value
                                })]
                            }), s.jsx(l.icon, {
                                className: `h-8 w-8 ${l.color}`
                            })]
                        })
                    }, i))
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [s.jsxs("div", {
                        className: "lg:col-span-2 space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsxs("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [s.jsx("h2", {
                                    className: "text-xl font-semibold text-gray-900",
                                    children: "Today's Schedule"
                                }), s.jsx("button", {
                                    className: "text-blue-600 hover:text-blue-700 font-medium",
                                    children: "View All"
                                })]
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: n.map(l => s.jsxs("div", {
                                    className: "border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow",
                                    children: [s.jsxs("div", {
                                        className: "flex items-center justify-between",
                                        children: [s.jsxs("div", {
                                            className: "flex items-center space-x-4",
                                            children: [s.jsx("div", {
                                                className: "bg-blue-100 p-3 rounded-lg",
                                                children: s.jsx(vr, {
                                                    className: "h-6 w-6 text-blue-600"
                                                })
                                            }), s.jsxs("div", {
                                                children: [s.jsx("h3", {
                                                    className: "font-semibold text-gray-900",
                                                    children: l.patient
                                                }), s.jsx("p", {
                                                    className: "text-sm text-gray-600",
                                                    children: l.type
                                                })]
                                            })]
                                        }), s.jsxs("div", {
                                            className: "text-right",
                                            children: [s.jsxs("div", {
                                                className: "flex items-center text-sm text-gray-600 mb-1",
                                                children: [s.jsx($t, {
                                                    className: "h-4 w-4 mr-1"
                                                }), l.time]
                                            }), s.jsx("span", {
                                                className: `px-2 py-1 rounded-full text-xs font-medium ${l.status==="confirmed"?"bg-green-100 text-green-800":"bg-yellow-100 text-yellow-800"}`,
                                                children: l.status
                                            })]
                                        })]
                                    }), s.jsxs("div", {
                                        className: "mt-3 flex space-x-2",
                                        children: [s.jsx("button", {
                                            className: "bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700",
                                            children: "Start Consultation"
                                        }), s.jsx("button", {
                                            className: "border border-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-50",
                                            children: "View History"
                                        })]
                                    })]
                                }, l.id))
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Recent Patients"
                            }), s.jsx("div", {
                                className: "overflow-x-auto",
                                children: s.jsxs("table", {
                                    className: "w-full",
                                    children: [s.jsx("thead", {
                                        children: s.jsxs("tr", {
                                            className: "border-b border-gray-200",
                                            children: [s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Patient"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Last Visit"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Condition"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Status"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Actions"
                                            })]
                                        })
                                    }), s.jsx("tbody", {
                                        children: r.map(l => s.jsxs("tr", {
                                            className: "border-b border-gray-100 hover:bg-gray-50",
                                            children: [s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsxs("div", {
                                                    className: "flex items-center space-x-3",
                                                    children: [s.jsx("div", {
                                                        className: "bg-gray-200 p-2 rounded-full",
                                                        children: s.jsx(vr, {
                                                            className: "h-4 w-4 text-gray-600"
                                                        })
                                                    }), s.jsx("span", {
                                                        className: "font-medium text-gray-900",
                                                        children: l.name
                                                    })]
                                                })
                                            }), s.jsx("td", {
                                                className: "py-3 px-4 text-gray-600",
                                                children: l.lastVisit
                                            }), s.jsx("td", {
                                                className: "py-3 px-4 text-gray-600",
                                                children: l.condition
                                            }), s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsx("span", {
                                                    className: `px-2 py-1 rounded-full text-xs font-medium ${l.status==="stable"?"bg-green-100 text-green-800":l.status==="monitoring"?"bg-yellow-100 text-yellow-800":"bg-blue-100 text-blue-800"}`,
                                                    children: l.status
                                                })
                                            }), s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsx("button", {
                                                    className: "text-blue-600 hover:text-blue-700 text-sm font-medium",
                                                    children: "View Records"
                                                })
                                            })]
                                        }, l.id))
                                    })]
                                })
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Quick Actions"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsx("button", {
                                    className: "w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors",
                                    children: "Add New Patient"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "Schedule Appointment"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "Write Prescription"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "View Lab Results"
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "This Month"
                            }), s.jsxs("div", {
                                className: "space-y-4",
                                children: [s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Patients Treated"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-gray-900",
                                        children: "156"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Avg. Rating"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-green-600",
                                        children: "4.8/5"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Response Time"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-blue-600",
                                        children: "12 min"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Success Rate"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-green-600",
                                        children: "94%"
                                    })]
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Notifications"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-red-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Emergency Patient"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Room 204 - Immediate attention"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-blue-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Lab Results"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "3 new results available"
                                        })]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-start space-x-3",
                                    children: [s.jsx(hn, {
                                        className: "h-5 w-5 text-green-600 mt-0.5"
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: "Schedule Update"
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Tomorrow's schedule confirmed"
                                        })]
                                    })]
                                })]
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    Jh = () => {
        const {
            user: e
        } = Pt(), t = [{
            label: "Total Patients",
            value: "2,847",
            change: "+12%",
            icon: ts,
            color: "text-blue-600"
        }, {
            label: "Active Doctors",
            value: "156",
            change: "+3%",
            icon: Jo,
            color: "text-green-600"
        }, {
            label: "Appointments Today",
            value: "342",
            change: "+8%",
            icon: kt,
            color: "text-purple-600"
        }, {
            label: "Bed Occupancy",
            value: "87%",
            change: "+5%",
            icon: Lh,
            color: "text-orange-600"
        }], n = [{
            name: "Emergency",
            patients: 45,
            doctors: 12,
            occupancy: "95%"
        }, {
            name: "Cardiology",
            patients: 23,
            doctors: 8,
            occupancy: "78%"
        }, {
            name: "Neurology",
            patients: 18,
            doctors: 6,
            occupancy: "82%"
        }, {
            name: "Pediatrics",
            patients: 31,
            doctors: 10,
            occupancy: "65%"
        }, {
            name: "Orthopedics",
            patients: 27,
            doctors: 9,
            occupancy: "73%"
        }], r = [{
            id: 1,
            type: "appointment",
            message: "New appointment scheduled in Cardiology",
            time: "5 minutes ago",
            icon: kt,
            color: "text-blue-600"
        }, {
            id: 2,
            type: "emergency",
            message: "Emergency patient admitted to ICU",
            time: "12 minutes ago",
            icon: yr,
            color: "text-red-600"
        }, {
            id: 3,
            type: "staff",
            message: "Dr. Sarah Wilson completed 8 consultations",
            time: "1 hour ago",
            icon: Jo,
            color: "text-green-600"
        }, {
            id: 4,
            type: "system",
            message: "Daily backup completed successfully",
            time: "2 hours ago",
            icon: Pr,
            color: "text-purple-600"
        }], l = [{
            id: 1,
            type: "critical",
            message: "ICU bed capacity at 95%",
            department: "Emergency",
            priority: "high"
        }, {
            id: 2,
            type: "warning",
            message: "Medicine inventory low: Insulin",
            department: "Pharmacy",
            priority: "medium"
        }, {
            id: 3,
            type: "info",
            message: "Scheduled maintenance tonight",
            department: "IT",
            priority: "low"
        }];
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsx("div", {
                    className: "bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-8 text-white mb-8",
                    children: s.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [s.jsxs("div", {
                            children: [s.jsx("h1", {
                                className: "text-3xl font-bold mb-2",
                                children: "Hospital Administration"
                            }), s.jsxs("p", {
                                className: "text-blue-100",
                                children: ["Welcome, ", e == null ? void 0 : e.name, " • ", e == null ? void 0 : e.department]
                            }), s.jsx("p", {
                                className: "text-blue-100 mt-1",
                                children: "Trinity Hospital Management Dashboard"
                            })]
                        }), s.jsx("div", {
                            className: "hidden md:block",
                            children: s.jsx(_h, {
                                className: "h-16 w-16 text-white/20"
                            })
                        })]
                    })
                }), s.jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                    children: t.map((i, a) => s.jsxs("div", {
                        className: "bg-white rounded-lg shadow-md p-6",
                        children: [s.jsxs("div", {
                            className: "flex items-center justify-between mb-4",
                            children: [s.jsx(i.icon, {
                                className: `h-8 w-8 ${i.color}`
                            }), s.jsx("span", {
                                className: "text-sm font-medium text-green-600",
                                children: i.change
                            })]
                        }), s.jsxs("div", {
                            children: [s.jsx("p", {
                                className: "text-sm text-gray-600",
                                children: i.label
                            }), s.jsx("p", {
                                className: `text-3xl font-bold ${i.color}`,
                                children: i.value
                            })]
                        })]
                    }, a))
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [s.jsxs("div", {
                        className: "lg:col-span-2 space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Department Overview"
                            }), s.jsx("div", {
                                className: "overflow-x-auto",
                                children: s.jsxs("table", {
                                    className: "w-full",
                                    children: [s.jsx("thead", {
                                        children: s.jsxs("tr", {
                                            className: "border-b border-gray-200",
                                            children: [s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Department"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Patients"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Doctors"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Occupancy"
                                            }), s.jsx("th", {
                                                className: "text-left py-3 px-4 font-medium text-gray-900",
                                                children: "Status"
                                            })]
                                        })
                                    }), s.jsx("tbody", {
                                        children: n.map((i, a) => s.jsxs("tr", {
                                            className: "border-b border-gray-100 hover:bg-gray-50",
                                            children: [s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsxs("div", {
                                                    className: "flex items-center space-x-3",
                                                    children: [s.jsx(Pd, {
                                                        className: "h-5 w-5 text-blue-600"
                                                    }), s.jsx("span", {
                                                        className: "font-medium text-gray-900",
                                                        children: i.name
                                                    })]
                                                })
                                            }), s.jsx("td", {
                                                className: "py-3 px-4 text-gray-600",
                                                children: i.patients
                                            }), s.jsx("td", {
                                                className: "py-3 px-4 text-gray-600",
                                                children: i.doctors
                                            }), s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsxs("div", {
                                                    className: "flex items-center space-x-2",
                                                    children: [s.jsx("div", {
                                                        className: "w-16 bg-gray-200 rounded-full h-2",
                                                        children: s.jsx("div", {
                                                            className: `h-2 rounded-full ${parseInt(i.occupancy)>90?"bg-red-500":parseInt(i.occupancy)>75?"bg-yellow-500":"bg-green-500"}`,
                                                            style: {
                                                                width: i.occupancy
                                                            }
                                                        })
                                                    }), s.jsx("span", {
                                                        className: "text-sm text-gray-600",
                                                        children: i.occupancy
                                                    })]
                                                })
                                            }), s.jsx("td", {
                                                className: "py-3 px-4",
                                                children: s.jsx("span", {
                                                    className: `px-2 py-1 rounded-full text-xs font-medium ${parseInt(i.occupancy)>90?"bg-red-100 text-red-800":parseInt(i.occupancy)>75?"bg-yellow-100 text-yellow-800":"bg-green-100 text-green-800"}`,
                                                    children: parseInt(i.occupancy) > 90 ? "Critical" : parseInt(i.occupancy) > 75 ? "Busy" : "Normal"
                                                })
                                            })]
                                        }, a))
                                    })]
                                })
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Recent Activities"
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: r.map(i => s.jsxs("div", {
                                    className: "flex items-start space-x-4 p-3 hover:bg-gray-50 rounded-lg",
                                    children: [s.jsx("div", {
                                        className: "p-2 rounded-lg bg-gray-100",
                                        children: s.jsx(i.icon, {
                                            className: `h-5 w-5 ${i.color}`
                                        })
                                    }), s.jsxs("div", {
                                        className: "flex-1",
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-900",
                                            children: i.message
                                        }), s.jsx("p", {
                                            className: "text-xs text-gray-500",
                                            children: i.time
                                        })]
                                    })]
                                }, i.id))
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "space-y-8",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Quick Actions"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsx("button", {
                                    className: "w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors",
                                    children: "Add New Doctor"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "Manage Departments"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "View Reports"
                                }), s.jsx("button", {
                                    className: "w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                    children: "System Settings"
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "System Alerts"
                            }), s.jsx("div", {
                                className: "space-y-3",
                                children: l.map(i => s.jsx("div", {
                                    className: `p-3 rounded-lg border-l-4 ${i.priority==="high"?"border-red-500 bg-red-50":i.priority==="medium"?"border-yellow-500 bg-yellow-50":"border-blue-500 bg-blue-50"}`,
                                    children: s.jsxs("div", {
                                        className: "flex items-start justify-between",
                                        children: [s.jsxs("div", {
                                            children: [s.jsx("p", {
                                                className: `text-sm font-medium ${i.priority==="high"?"text-red-800":i.priority==="medium"?"text-yellow-800":"text-blue-800"}`,
                                                children: i.message
                                            }), s.jsx("p", {
                                                className: "text-xs text-gray-600 mt-1",
                                                children: i.department
                                            })]
                                        }), s.jsx("span", {
                                            className: `px-2 py-1 rounded text-xs font-medium ${i.priority==="high"?"bg-red-100 text-red-800":i.priority==="medium"?"bg-yellow-100 text-yellow-800":"bg-blue-100 text-blue-800"}`,
                                            children: i.priority
                                        })]
                                    })
                                }, i.id))
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Financial Summary"
                            }), s.jsxs("div", {
                                className: "space-y-4",
                                children: [s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Today's Revenue"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-green-600",
                                        children: "$45,230"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Monthly Target"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-blue-600",
                                        children: "$1.2M"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Outstanding Bills"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-orange-600",
                                        children: "$23,450"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Insurance Claims"
                                    }), s.jsx("span", {
                                        className: "font-semibold text-purple-600",
                                        children: "$67,890"
                                    })]
                                })]
                            }), s.jsx("button", {
                                className: "w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors",
                                children: "View Full Report"
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    Zh = () => {
        const [e, t] = y.useState(""), [n, r] = y.useState(""), [l, i] = y.useState(""), [a, o] = y.useState(""), [u, c] = y.useState("in-person"), p = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Oncology", "Emergency Medicine", "Radiology", "Surgery"], h = [{
            id: 1,
            name: "Dr. Sarah Wilson",
            specialty: "Cardiology",
            rating: 4.9,
            experience: "15 years"
        }, {
            id: 2,
            name: "Dr. Michael Chen",
            specialty: "Neurology",
            rating: 4.8,
            experience: "12 years"
        }, {
            id: 3,
            name: "Dr. Emily Johnson",
            specialty: "Pediatrics",
            rating: 4.9,
            experience: "10 years"
        }, {
            id: 4,
            name: "Dr. David Brown",
            specialty: "Orthopedics",
            rating: 4.7,
            experience: "18 years"
        }], f = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"], v = () => {
            alert("Appointment booked successfully!")
        };
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsx("div", {
                className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
                children: s.jsxs("div", {
                    className: "bg-white rounded-lg shadow-md p-8",
                    children: [s.jsxs("div", {
                        className: "text-center mb-8",
                        children: [s.jsx("h1", {
                            className: "text-3xl font-bold text-gray-900 mb-2",
                            children: "Book an Appointment"
                        }), s.jsx("p", {
                            className: "text-gray-600",
                            children: "Schedule your consultation with our expert doctors"
                        })]
                    }), s.jsxs("div", {
                        className: "space-y-8",
                        children: [s.jsxs("div", {
                            children: [s.jsx("label", {
                                className: "block text-sm font-medium text-gray-700 mb-3",
                                children: "Select Department"
                            }), s.jsx("div", {
                                className: "grid grid-cols-2 md:grid-cols-4 gap-3",
                                children: p.map(g => s.jsx("button", {
                                    onClick: () => t(g),
                                    className: `p-3 text-sm font-medium rounded-lg border transition-colors ${e===g?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-700 border-gray-300 hover:bg-blue-50"}`,
                                    children: g
                                }, g))
                            })]
                        }), e && s.jsxs("div", {
                            children: [s.jsx("label", {
                                className: "block text-sm font-medium text-gray-700 mb-3",
                                children: "Choose Doctor"
                            }), s.jsx("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: h.filter(g => g.specialty === e).map(g => s.jsx("div", {
                                    onClick: () => r(g.name),
                                    className: `p-4 border rounded-lg cursor-pointer transition-colors ${n===g.name?"border-blue-600 bg-blue-50":"border-gray-300 hover:border-blue-300"}`,
                                    children: s.jsxs("div", {
                                        className: "flex items-center space-x-4",
                                        children: [s.jsx("div", {
                                            className: "bg-blue-100 p-3 rounded-full",
                                            children: s.jsx(vr, {
                                                className: "h-6 w-6 text-blue-600"
                                            })
                                        }), s.jsxs("div", {
                                            children: [s.jsx("h3", {
                                                className: "font-semibold text-gray-900",
                                                children: g.name
                                            }), s.jsx("p", {
                                                className: "text-sm text-gray-600",
                                                children: g.specialty
                                            }), s.jsxs("div", {
                                                className: "flex items-center space-x-2 mt-1",
                                                children: [s.jsxs("span", {
                                                    className: "text-sm text-yellow-600",
                                                    children: ["★ ", g.rating]
                                                }), s.jsxs("span", {
                                                    className: "text-sm text-gray-500",
                                                    children: ["• ", g.experience]
                                                })]
                                            })]
                                        })]
                                    })
                                }, g.id))
                            })]
                        }), n && s.jsxs("div", {
                            children: [s.jsx("label", {
                                className: "block text-sm font-medium text-gray-700 mb-3",
                                children: "Appointment Type"
                            }), s.jsxs("div", {
                                className: "flex space-x-4",
                                children: [s.jsx("button", {
                                    onClick: () => c("in-person"),
                                    className: `px-4 py-2 rounded-lg font-medium transition-colors ${u==="in-person"?"bg-blue-600 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`,
                                    children: "In-Person Visit"
                                }), s.jsx("button", {
                                    onClick: () => c("video"),
                                    className: `px-4 py-2 rounded-lg font-medium transition-colors ${u==="video"?"bg-blue-600 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`,
                                    children: "Video Consultation"
                                })]
                            })]
                        }), n && s.jsxs("div", {
                            children: [s.jsx("label", {
                                className: "block text-sm font-medium text-gray-700 mb-3",
                                children: "Select Date"
                            }), s.jsx("input", {
                                type: "date",
                                value: l,
                                onChange: g => i(g.target.value),
                                min: new Date().toISOString().split("T")[0],
                                className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            })]
                        }), l && s.jsxs("div", {
                            children: [s.jsx("label", {
                                className: "block text-sm font-medium text-gray-700 mb-3",
                                children: "Available Time Slots"
                            }), s.jsx("div", {
                                className: "grid grid-cols-3 md:grid-cols-6 gap-3",
                                children: f.map(g => s.jsx("button", {
                                    onClick: () => o(g),
                                    className: `p-2 text-sm font-medium rounded-lg border transition-colors ${a===g?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-700 border-gray-300 hover:bg-blue-50"}`,
                                    children: g
                                }, g))
                            })]
                        }), a && s.jsxs("div", {
                            className: "bg-gray-50 p-6 rounded-lg",
                            children: [s.jsx("h3", {
                                className: "text-lg font-semibold text-gray-900 mb-4",
                                children: "Appointment Summary"
                            }), s.jsxs("div", {
                                className: "space-y-2",
                                children: [s.jsxs("div", {
                                    className: "flex justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Department:"
                                    }), s.jsx("span", {
                                        className: "font-medium",
                                        children: e
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Doctor:"
                                    }), s.jsx("span", {
                                        className: "font-medium",
                                        children: n
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Type:"
                                    }), s.jsx("span", {
                                        className: "font-medium capitalize",
                                        children: u.replace("-", " ")
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Date:"
                                    }), s.jsx("span", {
                                        className: "font-medium",
                                        children: l
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex justify-between",
                                    children: [s.jsx("span", {
                                        className: "text-gray-600",
                                        children: "Time:"
                                    }), s.jsx("span", {
                                        className: "font-medium",
                                        children: a
                                    })]
                                })]
                            }), s.jsx("button", {
                                onClick: v,
                                className: "w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors",
                                children: "Confirm Appointment"
                            })]
                        })]
                    })]
                })
            })
        })
    },
    qh = () => {
        const [e, t] = y.useState(null), n = [{
            id: 1,
            date: "2025-01-10",
            doctor: "Dr. Sarah Wilson",
            department: "Cardiology",
            type: "Consultation",
            diagnosis: "Hypertension",
            prescription: "Lisinopril 10mg daily",
            notes: "Blood pressure well controlled. Continue current medication.",
            vitals: {
                bloodPressure: "120/80",
                heartRate: "72 bpm",
                temperature: "98.6°F",
                weight: "70 kg"
            }
        }, {
            id: 2,
            date: "2025-01-05",
            doctor: "Dr. Michael Chen",
            department: "Neurology",
            type: "Follow-up",
            diagnosis: "Migraine",
            prescription: "Sumatriptan 50mg as needed",
            notes: "Migraine frequency reduced. Patient responding well to treatment.",
            vitals: {
                bloodPressure: "118/78",
                heartRate: "68 bpm",
                temperature: "98.4°F",
                weight: "70 kg"
            }
        }, {
            id: 3,
            date: "2024-12-20",
            doctor: "Dr. Emily Johnson",
            department: "General Medicine",
            type: "Annual Checkup",
            diagnosis: "Healthy",
            prescription: "Multivitamin daily",
            notes: "Annual physical examination. All parameters normal.",
            vitals: {
                bloodPressure: "115/75",
                heartRate: "70 bpm",
                temperature: "98.5°F",
                weight: "69 kg"
            }
        }], r = [{
            id: 1,
            date: "2025-01-08",
            test: "Complete Blood Count",
            status: "Normal",
            doctor: "Dr. Sarah Wilson"
        }, {
            id: 2,
            date: "2025-01-08",
            test: "Lipid Panel",
            status: "Normal",
            doctor: "Dr. Sarah Wilson"
        }, {
            id: 3,
            date: "2024-12-20",
            test: "Thyroid Function",
            status: "Normal",
            doctor: "Dr. Emily Johnson"
        }];
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsxs("div", {
                    className: "mb-8",
                    children: [s.jsx("h1", {
                        className: "text-3xl font-bold text-gray-900 mb-2",
                        children: "Medical Records"
                    }), s.jsx("p", {
                        className: "text-gray-600",
                        children: "View and manage your complete health history"
                    })]
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [s.jsxs("div", {
                        className: "lg:col-span-2",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md",
                            children: [s.jsx("div", {
                                className: "p-6 border-b border-gray-200",
                                children: s.jsx("h2", {
                                    className: "text-xl font-semibold text-gray-900",
                                    children: "Consultation Records"
                                })
                            }), s.jsx("div", {
                                className: "divide-y divide-gray-200",
                                children: n.map(l => s.jsx("div", {
                                    className: "p-6 hover:bg-gray-50 cursor-pointer",
                                    onClick: () => t(l),
                                    children: s.jsxs("div", {
                                        className: "flex items-center justify-between",
                                        children: [s.jsxs("div", {
                                            className: "flex items-center space-x-4",
                                            children: [s.jsx("div", {
                                                className: "bg-blue-100 p-3 rounded-lg",
                                                children: s.jsx(Al, {
                                                    className: "h-6 w-6 text-blue-600"
                                                })
                                            }), s.jsxs("div", {
                                                children: [s.jsx("h3", {
                                                    className: "font-semibold text-gray-900",
                                                    children: l.type
                                                }), s.jsxs("p", {
                                                    className: "text-sm text-gray-600",
                                                    children: [l.doctor, " • ", l.department]
                                                }), s.jsx("p", {
                                                    className: "text-sm text-gray-500",
                                                    children: l.diagnosis
                                                })]
                                            })]
                                        }), s.jsxs("div", {
                                            className: "text-right",
                                            children: [s.jsxs("div", {
                                                className: "flex items-center text-sm text-gray-600 mb-1",
                                                children: [s.jsx(kt, {
                                                    className: "h-4 w-4 mr-1"
                                                }), l.date]
                                            }), s.jsxs("div", {
                                                className: "flex space-x-2",
                                                children: [s.jsx("button", {
                                                    className: "text-blue-600 hover:text-blue-700",
                                                    children: s.jsx(Dl, {
                                                        className: "h-4 w-4"
                                                    })
                                                }), s.jsx("button", {
                                                    className: "text-green-600 hover:text-green-700",
                                                    children: s.jsx(Yo, {
                                                        className: "h-4 w-4"
                                                    })
                                                })]
                                            })]
                                        })]
                                    })
                                }, l.id))
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md mt-8",
                            children: [s.jsx("div", {
                                className: "p-6 border-b border-gray-200",
                                children: s.jsx("h2", {
                                    className: "text-xl font-semibold text-gray-900",
                                    children: "Lab Results"
                                })
                            }), s.jsx("div", {
                                className: "divide-y divide-gray-200",
                                children: r.map(l => s.jsx("div", {
                                    className: "p-6 hover:bg-gray-50",
                                    children: s.jsxs("div", {
                                        className: "flex items-center justify-between",
                                        children: [s.jsxs("div", {
                                            className: "flex items-center space-x-4",
                                            children: [s.jsx("div", {
                                                className: "bg-green-100 p-3 rounded-lg",
                                                children: s.jsx(Pr, {
                                                    className: "h-6 w-6 text-green-600"
                                                })
                                            }), s.jsxs("div", {
                                                children: [s.jsx("h3", {
                                                    className: "font-semibold text-gray-900",
                                                    children: l.test
                                                }), s.jsx("p", {
                                                    className: "text-sm text-gray-600",
                                                    children: l.doctor
                                                })]
                                            })]
                                        }), s.jsxs("div", {
                                            className: "text-right",
                                            children: [s.jsxs("div", {
                                                className: "flex items-center text-sm text-gray-600 mb-1",
                                                children: [s.jsx(kt, {
                                                    className: "h-4 w-4 mr-1"
                                                }), l.date]
                                            }), s.jsx("span", {
                                                className: "px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full",
                                                children: l.status
                                            })]
                                        })]
                                    })
                                }, l.id))
                            })]
                        })]
                    }), s.jsx("div", {
                        className: "lg:col-span-1",
                        children: e ? s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-6",
                                children: "Record Details"
                            }), s.jsxs("div", {
                                className: "space-y-4",
                                children: [s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Date"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.date
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Doctor"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.doctor
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Department"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.department
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Type"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.type
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Diagnosis"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.diagnosis
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Prescription"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.prescription
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Notes"
                                    }), s.jsx("p", {
                                        className: "text-gray-900",
                                        children: e.notes
                                    })]
                                }), s.jsxs("div", {
                                    children: [s.jsx("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: "Vitals"
                                    }), s.jsxs("div", {
                                        className: "mt-2 space-y-2",
                                        children: [s.jsxs("div", {
                                            className: "flex justify-between",
                                            children: [s.jsx("span", {
                                                className: "text-gray-600",
                                                children: "Blood Pressure:"
                                            }), s.jsx("span", {
                                                className: "text-gray-900",
                                                children: e.vitals.bloodPressure
                                            })]
                                        }), s.jsxs("div", {
                                            className: "flex justify-between",
                                            children: [s.jsx("span", {
                                                className: "text-gray-600",
                                                children: "Heart Rate:"
                                            }), s.jsx("span", {
                                                className: "text-gray-900",
                                                children: e.vitals.heartRate
                                            })]
                                        }), s.jsxs("div", {
                                            className: "flex justify-between",
                                            children: [s.jsx("span", {
                                                className: "text-gray-600",
                                                children: "Temperature:"
                                            }), s.jsx("span", {
                                                className: "text-gray-900",
                                                children: e.vitals.temperature
                                            })]
                                        }), s.jsxs("div", {
                                            className: "flex justify-between",
                                            children: [s.jsx("span", {
                                                className: "text-gray-600",
                                                children: "Weight:"
                                            }), s.jsx("span", {
                                                className: "text-gray-900",
                                                children: e.vitals.weight
                                            })]
                                        })]
                                    })]
                                })]
                            }), s.jsxs("button", {
                                className: "w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2",
                                children: [s.jsx(Yo, {
                                    className: "h-4 w-4"
                                }), s.jsx("span", {
                                    children: "Download Record"
                                })]
                            })]
                        }) : s.jsx("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: s.jsxs("div", {
                                className: "text-center text-gray-500",
                                children: [s.jsx(Al, {
                                    className: "h-12 w-12 mx-auto mb-4 text-gray-300"
                                }), s.jsx("p", {
                                    children: "Select a record to view details"
                                })]
                            })
                        })
                    })]
                })]
            })
        })
    },
    e0 = () => {
        const [e, t] = y.useState([]), [n, r] = y.useState(""), [l, i] = y.useState(null), [a, o] = y.useState(!1), u = ["Headache", "Fever", "Cough", "Sore throat", "Fatigue", "Nausea", "Dizziness", "Chest pain", "Shortness of breath", "Abdominal pain", "Back pain", "Joint pain", "Skin rash"], c = g => {
            e.includes(g) || t([...e, g]), r("")
        }, p = g => {
            t(e.filter(w => w !== g))
        }, h = async () => {
            e.length !== 0 && (o(!0), setTimeout(() => {
                i({
                    possibleConditions: [{
                        name: "Common Cold",
                        probability: 75,
                        severity: "low",
                        description: "A viral infection of the upper respiratory tract",
                        recommendations: ["Rest and stay hydrated", "Use over-the-counter pain relievers", "Gargle with salt water for sore throat"]
                    }, {
                        name: "Seasonal Allergies",
                        probability: 60,
                        severity: "low",
                        description: "Allergic reaction to environmental allergens",
                        recommendations: ["Avoid known allergens", "Consider antihistamines", "Use air purifiers indoors"]
                    }, {
                        name: "Viral Infection",
                        probability: 45,
                        severity: "medium",
                        description: "General viral infection affecting multiple systems",
                        recommendations: ["Monitor symptoms closely", "Seek medical attention if symptoms worsen", "Maintain good hygiene"]
                    }],
                    urgency: "low",
                    disclaimer: "This is an AI-powered assessment and should not replace professional medical advice."
                }), o(!1)
            }, 2e3))
        }, f = g => {
            switch (g) {
                case "low":
                    return "text-green-600 bg-green-100";
                case "medium":
                    return "text-yellow-600 bg-yellow-100";
                case "high":
                    return "text-red-600 bg-red-100";
                default:
                    return "text-gray-600 bg-gray-100"
            }
        }, v = g => {
            switch (g) {
                case "low":
                    return "border-green-500 bg-green-50";
                case "medium":
                    return "border-yellow-500 bg-yellow-50";
                case "high":
                    return "border-red-500 bg-red-50";
                default:
                    return "border-gray-500 bg-gray-50"
            }
        };
        return s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsxs("div", {
                    className: "text-center mb-8",
                    children: [s.jsx("div", {
                        className: "flex justify-center mb-4",
                        children: s.jsx("div", {
                            className: "bg-gradient-to-r from-blue-600 to-green-600 p-4 rounded-full",
                            children: s.jsx(Ma, {
                                className: "h-8 w-8 text-white"
                            })
                        })
                    }), s.jsx("h1", {
                        className: "text-3xl font-bold text-gray-900 mb-2",
                        children: "AI Symptom Checker"
                    }), s.jsx("p", {
                        className: "text-gray-600",
                        children: "Get instant health insights powered by artificial intelligence"
                    })]
                }), s.jsxs("div", {
                    className: "bg-white rounded-lg shadow-md p-8",
                    children: [s.jsxs("div", {
                        className: "mb-8",
                        children: [s.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 mb-3",
                            children: "Add Your Symptoms"
                        }), s.jsxs("div", {
                            className: "flex space-x-2 mb-4",
                            children: [s.jsx("input", {
                                type: "text",
                                value: n,
                                onChange: g => r(g.target.value),
                                placeholder: "Type a symptom...",
                                className: "flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
                                onKeyPress: g => {
                                    g.key === "Enter" && n.trim() && c(n.trim())
                                }
                            }), s.jsx("button", {
                                onClick: () => n.trim() && c(n.trim()),
                                className: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors",
                                children: "Add"
                            })]
                        }), s.jsxs("div", {
                            className: "mb-4",
                            children: [s.jsx("p", {
                                className: "text-sm text-gray-600 mb-2",
                                children: "Common symptoms:"
                            }), s.jsx("div", {
                                className: "flex flex-wrap gap-2",
                                children: u.map(g => s.jsx("button", {
                                    onClick: () => c(g),
                                    className: "px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors",
                                    children: g
                                }, g))
                            })]
                        }), e.length > 0 && s.jsxs("div", {
                            children: [s.jsx("p", {
                                className: "text-sm font-medium text-gray-700 mb-2",
                                children: "Selected symptoms:"
                            }), s.jsx("div", {
                                className: "flex flex-wrap gap-2",
                                children: e.map(g => s.jsxs("span", {
                                    className: "inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm",
                                    children: [g, s.jsx("button", {
                                        onClick: () => p(g),
                                        className: "ml-2 text-blue-600 hover:text-blue-800",
                                        children: "×"
                                    })]
                                }, g))
                            })]
                        })]
                    }), s.jsx("div", {
                        className: "text-center mb-8",
                        children: s.jsx("button", {
                            onClick: h,
                            disabled: e.length === 0 || a,
                            className: "bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                            children: a ? s.jsxs("div", {
                                className: "flex items-center space-x-2",
                                children: [s.jsx("div", {
                                    className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white"
                                }), s.jsx("span", {
                                    children: "Analyzing..."
                                })]
                            }) : "Analyze Symptoms"
                        })
                    }), l && s.jsxs("div", {
                        className: "space-y-6",
                        children: [s.jsx("div", {
                            className: `p-4 border-l-4 rounded-lg ${v(l.urgency)}`,
                            children: s.jsxs("div", {
                                className: "flex items-center space-x-2",
                                children: [l.urgency === "high" ? s.jsx(yr, {
                                    className: "h-5 w-5 text-red-600"
                                }) : l.urgency === "medium" ? s.jsx(Th, {
                                    className: "h-5 w-5 text-yellow-600"
                                }) : s.jsx(Cd, {
                                    className: "h-5 w-5 text-green-600"
                                }), s.jsx("span", {
                                    className: "font-medium",
                                    children: l.urgency === "high" ? "Seek immediate medical attention" : l.urgency === "medium" ? "Consider consulting a doctor" : "Monitor symptoms and rest"
                                })]
                            })
                        }), s.jsxs("div", {
                            children: [s.jsx("h3", {
                                className: "text-lg font-semibold text-gray-900 mb-4",
                                children: "Possible Conditions"
                            }), s.jsx("div", {
                                className: "space-y-4",
                                children: l.possibleConditions.map((g, w) => s.jsxs("div", {
                                    className: "border border-gray-200 rounded-lg p-4",
                                    children: [s.jsxs("div", {
                                        className: "flex items-center justify-between mb-2",
                                        children: [s.jsx("h4", {
                                            className: "font-semibold text-gray-900",
                                            children: g.name
                                        }), s.jsxs("div", {
                                            className: "flex items-center space-x-2",
                                            children: [s.jsxs("span", {
                                                className: `px-2 py-1 rounded-full text-xs font-medium ${f(g.severity)}`,
                                                children: [g.severity, " severity"]
                                            }), s.jsxs("span", {
                                                className: "text-sm font-medium text-blue-600",
                                                children: [g.probability, "% match"]
                                            })]
                                        })]
                                    }), s.jsx("p", {
                                        className: "text-gray-600 mb-3",
                                        children: g.description
                                    }), s.jsxs("div", {
                                        children: [s.jsx("p", {
                                            className: "text-sm font-medium text-gray-700 mb-2",
                                            children: "Recommendations:"
                                        }), s.jsx("ul", {
                                            className: "text-sm text-gray-600 space-y-1",
                                            children: g.recommendations.map((b, m) => s.jsxs("li", {
                                                className: "flex items-start space-x-2",
                                                children: [s.jsx("span", {
                                                    className: "text-blue-600 mt-1",
                                                    children: "•"
                                                }), s.jsx("span", {
                                                    children: b
                                                })]
                                            }, m))
                                        })]
                                    })]
                                }, w))
                            })]
                        }), s.jsx("div", {
                            className: "bg-yellow-50 border border-yellow-200 rounded-lg p-4",
                            children: s.jsxs("div", {
                                className: "flex items-start space-x-2",
                                children: [s.jsx(yr, {
                                    className: "h-5 w-5 text-yellow-600 mt-0.5"
                                }), s.jsxs("div", {
                                    children: [s.jsx("p", {
                                        className: "text-sm font-medium text-yellow-800",
                                        children: "Important Disclaimer"
                                    }), s.jsx("p", {
                                        className: "text-sm text-yellow-700 mt-1",
                                        children: l.disclaimer
                                    })]
                                })]
                            })
                        }), s.jsxs("div", {
                            className: "flex space-x-4",
                            children: [s.jsx("button", {
                                className: "flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors",
                                children: "Book Appointment"
                            }), s.jsx("button", {
                                className: "flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors",
                                children: "Save Results"
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    t0 = () => {
        const [e, t] = y.useState(""), [n, r] = y.useState(""), [l, i] = y.useState(""), [a, o] = y.useState(!1), u = [{
            id: "cardiac",
            name: "Cardiac Emergency",
            icon: Yt,
            color: "text-red-600"
        }, {
            id: "trauma",
            name: "Trauma/Accident",
            icon: yr,
            color: "text-orange-600"
        }, {
            id: "respiratory",
            name: "Breathing Problems",
            icon: Pr,
            color: "text-blue-600"
        }, {
            id: "stroke",
            name: "Stroke",
            icon: Brain,
            color: "text-purple-600"
        }, {
            id: "other",
            name: "Other Emergency",
            icon: yr,
            color: "text-gray-600"
        }], c = () => {
            o(!0)
        }, p = () => {
            navigator.geolocation ? navigator.geolocation.getCurrentPosition(h => {
                r(`${h.coords.latitude}, ${h.coords.longitude}`)
            }, h => {
                console.error("Error getting location:", h), r("Location access denied")
            }) : r("Geolocation not supported")
        };
        return a ? s.jsx("div", {
            className: "min-h-screen bg-red-50 py-8",
            children: s.jsx("div", {
                className: "max-w-2xl mx-auto px-4 sm:px-6 lg:px-8",
                children: s.jsxs("div", {
                    className: "bg-white rounded-lg shadow-lg p-8 text-center",
                    children: [s.jsxs("div", {
                        className: "animate-pulse mb-6",
                        children: [s.jsx(qn, {
                            className: "h-16 w-16 text-red-600 mx-auto mb-4"
                        }), s.jsx("h1", {
                            className: "text-2xl font-bold text-red-600",
                            children: "Emergency Services Contacted"
                        })]
                    }), s.jsxs("div", {
                        className: "bg-red-100 border border-red-200 rounded-lg p-6 mb-6",
                        children: [s.jsx("h2", {
                            className: "text-lg font-semibold text-red-800 mb-4",
                            children: "Help is on the way!"
                        }), s.jsxs("div", {
                            className: "space-y-3 text-left",
                            children: [s.jsxs("div", {
                                className: "flex items-center space-x-3",
                                children: [s.jsx($t, {
                                    className: "h-5 w-5 text-red-600"
                                }), s.jsx("span", {
                                    className: "text-red-700",
                                    children: "Estimated arrival: 8-12 minutes"
                                })]
                            }), s.jsxs("div", {
                                className: "flex items-center space-x-3",
                                children: [s.jsx(Pi, {
                                    className: "h-5 w-5 text-red-600"
                                }), s.jsx("span", {
                                    className: "text-red-700",
                                    children: "Ambulance dispatched to your location"
                                })]
                            }), s.jsxs("div", {
                                className: "flex items-center space-x-3",
                                children: [s.jsx(qe, {
                                    className: "h-5 w-5 text-red-600"
                                }), s.jsx("span", {
                                    className: "text-red-700",
                                    children: "Emergency team notified"
                                })]
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6",
                        children: [s.jsx("h3", {
                            className: "font-semibold text-yellow-800 mb-2",
                            children: "While you wait:"
                        }), s.jsxs("ul", {
                            className: "text-sm text-yellow-700 text-left space-y-1",
                            children: [s.jsx("li", {
                                children: "• Stay calm and keep the patient comfortable"
                            }), s.jsx("li", {
                                children: "• Do not move the patient unless necessary"
                            }), s.jsx("li", {
                                children: "• Keep airways clear"
                            }), s.jsx("li", {
                                children: "• Apply pressure to any bleeding wounds"
                            }), s.jsx("li", {
                                children: "• Stay on the line with emergency services"
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "flex space-x-4",
                        children: [s.jsx("button", {
                            className: "flex-1 bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors",
                            children: "Call 911 Directly"
                        }), s.jsx("button", {
                            onClick: () => o(!1),
                            className: "flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors",
                            children: "Cancel Emergency"
                        })]
                    })]
                })
            })
        }) : s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsxs("div", {
                    className: "bg-red-600 text-white rounded-lg p-8 mb-8 text-center",
                    children: [s.jsx(qn, {
                        className: "h-12 w-12 mx-auto mb-4"
                    }), s.jsx("h1", {
                        className: "text-3xl font-bold mb-2",
                        children: "Emergency Services"
                    }), s.jsx("p", {
                        className: "text-red-100",
                        children: "24/7 Emergency Medical Response"
                    }), s.jsxs("div", {
                        className: "mt-4 flex justify-center space-x-4",
                        children: [s.jsxs("div", {
                            className: "flex items-center space-x-2",
                            children: [s.jsx(qe, {
                                className: "h-5 w-5"
                            }), s.jsx("span", {
                                className: "font-semibold",
                                children: "911"
                            })]
                        }), s.jsxs("div", {
                            className: "flex items-center space-x-2",
                            children: [s.jsx($t, {
                                className: "h-5 w-5"
                            }), s.jsx("span", {
                                children: "Available 24/7"
                            })]
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                    children: [s.jsxs("div", {
                        className: "bg-white rounded-lg shadow-md p-6",
                        children: [s.jsx("h2", {
                            className: "text-xl font-semibold text-gray-900 mb-6",
                            children: "Request Emergency Assistance"
                        }), s.jsxs("div", {
                            className: "space-y-6",
                            children: [s.jsxs("div", {
                                children: [s.jsx("label", {
                                    className: "block text-sm font-medium text-gray-700 mb-3",
                                    children: "Type of Emergency"
                                }), s.jsx("div", {
                                    className: "grid grid-cols-1 gap-3",
                                    children: u.map(h => s.jsx("button", {
                                        onClick: () => t(h.id),
                                        className: `p-3 border rounded-lg text-left transition-colors ${e===h.id?"border-red-500 bg-red-50":"border-gray-300 hover:border-red-300"}`,
                                        children: s.jsxs("div", {
                                            className: "flex items-center space-x-3",
                                            children: [s.jsx(h.icon, {
                                                className: `h-5 w-5 ${h.color}`
                                            }), s.jsx("span", {
                                                className: "font-medium text-gray-900",
                                                children: h.name
                                            })]
                                        })
                                    }, h.id))
                                })]
                            }), s.jsxs("div", {
                                children: [s.jsx("label", {
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Location"
                                }), s.jsxs("div", {
                                    className: "flex space-x-2",
                                    children: [s.jsx("input", {
                                        type: "text",
                                        value: n,
                                        onChange: h => r(h.target.value),
                                        placeholder: "Enter your location or address",
                                        className: "flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                                    }), s.jsx("button", {
                                        onClick: p,
                                        className: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors",
                                        children: s.jsx(Oh, {
                                            className: "h-4 w-4"
                                        })
                                    })]
                                })]
                            }), s.jsxs("div", {
                                children: [s.jsx("label", {
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Description of Emergency"
                                }), s.jsx("textarea", {
                                    value: l,
                                    onChange: h => i(h.target.value),
                                    rows: 4,
                                    placeholder: "Briefly describe the emergency situation...",
                                    className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                                })]
                            }), s.jsxs("button", {
                                onClick: c,
                                disabled: !e || !n,
                                className: "w-full bg-red-600 text-white py-4 px-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2",
                                children: [s.jsx(qn, {
                                    className: "h-6 w-6"
                                }), s.jsx("span", {
                                    children: "REQUEST EMERGENCY ASSISTANCE"
                                })]
                            })]
                        })]
                    }), s.jsxs("div", {
                        className: "space-y-6",
                        children: [s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-4",
                                children: "Quick Emergency Actions"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsx("a", {
                                    href: "tel:911",
                                    className: "block w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-red-700 transition-colors",
                                    children: "Call 911 Directly"
                                }), s.jsx("button", {
                                    className: "w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors",
                                    children: "Poison Control: 1-800-222-1222"
                                }), s.jsx("button", {
                                    className: "w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors",
                                    children: "Trinity Hospital Direct: (555) 123-4567"
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-4",
                                children: "Emergency First Aid Tips"
                            }), s.jsxs("div", {
                                className: "space-y-4",
                                children: [s.jsxs("div", {
                                    className: "border-l-4 border-red-500 pl-4",
                                    children: [s.jsx("h3", {
                                        className: "font-semibold text-red-700",
                                        children: "Cardiac Emergency"
                                    }), s.jsx("p", {
                                        className: "text-sm text-gray-600",
                                        children: "Call 911, start CPR if trained, use AED if available"
                                    })]
                                }), s.jsxs("div", {
                                    className: "border-l-4 border-orange-500 pl-4",
                                    children: [s.jsx("h3", {
                                        className: "font-semibold text-orange-700",
                                        children: "Severe Bleeding"
                                    }), s.jsx("p", {
                                        className: "text-sm text-gray-600",
                                        children: "Apply direct pressure, elevate if possible, don't remove objects"
                                    })]
                                }), s.jsxs("div", {
                                    className: "border-l-4 border-blue-500 pl-4",
                                    children: [s.jsx("h3", {
                                        className: "font-semibold text-blue-700",
                                        children: "Choking"
                                    }), s.jsx("p", {
                                        className: "text-sm text-gray-600",
                                        children: "Encourage coughing, perform Heimlich maneuver if trained"
                                    })]
                                }), s.jsxs("div", {
                                    className: "border-l-4 border-purple-500 pl-4",
                                    children: [s.jsx("h3", {
                                        className: "font-semibold text-purple-700",
                                        children: "Stroke Signs"
                                    }), s.jsx("p", {
                                        className: "text-sm text-gray-600",
                                        children: "Face drooping, arm weakness, speech difficulty - call 911 immediately"
                                    })]
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "bg-white rounded-lg shadow-md p-6",
                            children: [s.jsx("h2", {
                                className: "text-xl font-semibold text-gray-900 mb-4",
                                children: "Trinity Hospital Emergency"
                            }), s.jsxs("div", {
                                className: "space-y-3",
                                children: [s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(Pi, {
                                        className: "h-5 w-5 text-gray-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "123 Healthcare Ave, Medical District"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(qe, {
                                        className: "h-5 w-5 text-gray-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "(555) 123-4567"
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx($t, {
                                        className: "h-5 w-5 text-gray-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "24/7 Emergency Services"
                                    })]
                                })]
                            }), s.jsx("div", {
                                className: "mt-4 p-3 bg-green-50 rounded-lg",
                                children: s.jsxs("p", {
                                    className: "text-sm text-green-700",
                                    children: [s.jsx("strong", {
                                        children: "Current Wait Time:"
                                    }), " 15-20 minutes for non-critical cases"]
                                })
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    n0 = () => {
        const [e, t] = y.useState(!0), [n, r] = y.useState(!0), [l, i] = y.useState(!1), a = [{
            id: 1,
            doctor: "Dr. Sarah Wilson",
            specialty: "Cardiology",
            date: "2025-01-15",
            time: "10:00 AM",
            duration: "30 minutes",
            status: "scheduled"
        }, {
            id: 2,
            doctor: "Dr. Michael Chen",
            specialty: "Neurology",
            date: "2025-01-18",
            time: "2:30 PM",
            duration: "45 minutes",
            status: "confirmed"
        }], o = () => {
            i(!0)
        }, u = () => {
            i(!1)
        };
        return l ? s.jsxs("div", {
            className: "min-h-screen bg-gray-900 flex flex-col",
            children: [s.jsxs("div", {
                className: "flex-1 relative",
                children: [s.jsx("div", {
                    className: "w-full h-full bg-gray-800 flex items-center justify-center",
                    children: s.jsxs("div", {
                        className: "text-center text-white",
                        children: [s.jsx("div", {
                            className: "bg-blue-600 p-8 rounded-full mb-4 mx-auto w-32 h-32 flex items-center justify-center",
                            children: s.jsx(ts, {
                                className: "h-16 w-16"
                            })
                        }), s.jsx("h3", {
                            className: "text-2xl font-semibold mb-2",
                            children: "Dr. Sarah Wilson"
                        }), s.jsx("p", {
                            className: "text-gray-300",
                            children: "Cardiology Specialist"
                        })]
                    })
                }), s.jsx("div", {
                    className: "absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden",
                    children: s.jsx("div", {
                        className: "w-full h-full flex items-center justify-center text-white",
                        children: e ? s.jsxs("div", {
                            className: "text-center",
                            children: [s.jsx("div", {
                                className: "bg-green-600 p-4 rounded-full mb-2 mx-auto w-16 h-16 flex items-center justify-center",
                                children: s.jsx(It, {
                                    className: "h-8 w-8"
                                })
                            }), s.jsx("p", {
                                className: "text-sm",
                                children: "You"
                            })]
                        }) : s.jsxs("div", {
                            className: "text-center",
                            children: [s.jsx(Zo, {
                                className: "h-8 w-8 mb-2 mx-auto"
                            }), s.jsx("p", {
                                className: "text-sm",
                                children: "Camera Off"
                            })]
                        })
                    })
                }), s.jsx("div", {
                    className: "absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full",
                    children: s.jsx("span", {
                        className: "text-sm",
                        children: "05:23"
                    })
                })]
            }), s.jsx("div", {
                className: "bg-gray-800 p-6",
                children: s.jsxs("div", {
                    className: "flex justify-center space-x-4",
                    children: [s.jsx("button", {
                        onClick: () => r(!n),
                        className: `p-4 rounded-full transition-colors ${n?"bg-gray-600 hover:bg-gray-500":"bg-red-600 hover:bg-red-500"} text-white`,
                        children: n ? s.jsx(Go, {
                            className: "h-6 w-6"
                        }) : s.jsx(Ih, {
                            className: "h-6 w-6"
                        })
                    }), s.jsx("button", {
                        onClick: () => t(!e),
                        className: `p-4 rounded-full transition-colors ${e?"bg-gray-600 hover:bg-gray-500":"bg-red-600 hover:bg-red-500"} text-white`,
                        children: e ? s.jsx(It, {
                            className: "h-6 w-6"
                        }) : s.jsx(Zo, {
                            className: "h-6 w-6"
                        })
                    }), s.jsx("button", {
                        onClick: u,
                        className: "p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors",
                        children: s.jsx(qe, {
                            className: "h-6 w-6 transform rotate-135"
                        })
                    }), s.jsx("button", {
                        className: "p-4 rounded-full bg-gray-600 hover:bg-gray-500 text-white transition-colors",
                        children: s.jsx(Xo, {
                            className: "h-6 w-6"
                        })
                    })]
                })
            })]
        }) : s.jsx("div", {
            className: "min-h-screen bg-gray-50 py-8",
            children: s.jsxs("div", {
                className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [s.jsxs("div", {
                    className: "text-center mb-8",
                    children: [s.jsx("h1", {
                        className: "text-3xl font-bold text-gray-900 mb-2",
                        children: "Video Consultations"
                    }), s.jsx("p", {
                        className: "text-gray-600",
                        children: "Connect with doctors from the comfort of your home"
                    })]
                }), s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                    children: [s.jsxs("div", {
                        className: "bg-white rounded-lg shadow-md p-6",
                        children: [s.jsx("h2", {
                            className: "text-xl font-semibold text-gray-900 mb-6",
                            children: "Upcoming Consultations"
                        }), s.jsx("div", {
                            className: "space-y-4",
                            children: a.map(c => s.jsxs("div", {
                                className: "border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow",
                                children: [s.jsxs("div", {
                                    className: "flex items-center justify-between mb-3",
                                    children: [s.jsxs("div", {
                                        children: [s.jsx("h3", {
                                            className: "font-semibold text-gray-900",
                                            children: c.doctor
                                        }), s.jsx("p", {
                                            className: "text-sm text-gray-600",
                                            children: c.specialty
                                        })]
                                    }), s.jsx("span", {
                                        className: `px-2 py-1 rounded-full text-xs font-medium ${c.status==="confirmed"?"bg-green-100 text-green-800":"bg-blue-100 text-blue-800"}`,
                                        children: c.status
                                    })]
                                }), s.jsxs("div", {
                                    className: "text-sm text-gray-600 mb-3",
                                    children: [s.jsxs("p", {
                                        children: [c.date, " at ", c.time]
                                    }), s.jsxs("p", {
                                        children: ["Duration: ", c.duration]
                                    })]
                                }), s.jsxs("div", {
                                    className: "flex space-x-2",
                                    children: [s.jsxs("button", {
                                        onClick: o,
                                        className: "bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center space-x-2",
                                        children: [s.jsx(It, {
                                            className: "h-4 w-4"
                                        }), s.jsx("span", {
                                            children: "Join Call"
                                        })]
                                    }), s.jsx("button", {
                                        className: "border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors",
                                        children: "Reschedule"
                                    })]
                                })]
                            }, c.id))
                        }), s.jsx("button", {
                            className: "w-full mt-6 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors",
                            children: "Schedule New Consultation"
                        })]
                    }), s.jsxs("div", {
                        className: "bg-white rounded-lg shadow-md p-6",
                        children: [s.jsx("h2", {
                            className: "text-xl font-semibold text-gray-900 mb-6",
                            children: "System Check"
                        }), s.jsxs("div", {
                            className: "space-y-4",
                            children: [s.jsxs("div", {
                                className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg",
                                children: [s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(It, {
                                        className: "h-5 w-5 text-blue-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Camera"
                                    })]
                                }), s.jsx("span", {
                                    className: "text-green-600 font-medium",
                                    children: "Working"
                                })]
                            }), s.jsxs("div", {
                                className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg",
                                children: [s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(Go, {
                                        className: "h-5 w-5 text-blue-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Microphone"
                                    })]
                                }), s.jsx("span", {
                                    className: "text-green-600 font-medium",
                                    children: "Working"
                                })]
                            }), s.jsxs("div", {
                                className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg",
                                children: [s.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [s.jsx(Xo, {
                                        className: "h-5 w-5 text-blue-600"
                                    }), s.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Internet Connection"
                                    })]
                                }), s.jsx("span", {
                                    className: "text-green-600 font-medium",
                                    children: "Excellent"
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "mt-6 p-4 bg-blue-50 rounded-lg",
                            children: [s.jsx("h3", {
                                className: "font-medium text-blue-900 mb-2",
                                children: "Before Your Consultation"
                            }), s.jsxs("ul", {
                                className: "text-sm text-blue-800 space-y-1",
                                children: [s.jsx("li", {
                                    children: "• Ensure you're in a quiet, well-lit room"
                                }), s.jsx("li", {
                                    children: "• Test your camera and microphone"
                                }), s.jsx("li", {
                                    children: "• Have your medical records ready"
                                }), s.jsx("li", {
                                    children: "• Prepare a list of questions"
                                })]
                            })]
                        }), s.jsxs("div", {
                            className: "mt-6 p-4 bg-yellow-50 rounded-lg",
                            children: [s.jsx("h3", {
                                className: "font-medium text-yellow-900 mb-2",
                                children: "Technical Requirements"
                            }), s.jsxs("ul", {
                                className: "text-sm text-yellow-800 space-y-1",
                                children: [s.jsx("li", {
                                    children: "• Chrome, Firefox, or Safari browser"
                                }), s.jsx("li", {
                                    children: "• Stable internet connection (5+ Mbps)"
                                }), s.jsx("li", {
                                    children: "• Working camera and microphone"
                                }), s.jsx("li", {
                                    children: "• Allow browser permissions for media access"
                                })]
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    Lt = ({
        children: e,
        role: t
    }) => {
        const {
            user: n,
            loading: r
        } = Pt();
        return r ? s.jsx("div", {
            className: "min-h-screen flex items-center justify-center",
            children: s.jsx("div", {
                className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
            })
        }) : n ? t && n.role !== t ? s.jsx(zl, {
            to: `/${n.role}-dashboard`,
            replace: !0
        }) : s.jsx(s.Fragment, {
            children: e
        }) : s.jsx(zl, {
            to: "/login",
            replace: !0
        })
    };

function r0() {
    const {
        user: e,
        loading: t
    } = Pt();
    return t ? s.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50",
        children: s.jsxs("div", {
            className: "text-center",
            children: [s.jsx("div", {
                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
            }), s.jsx("p", {
                className: "text-gray-600",
                children: "Loading Trinity Hospital..."
            })]
        })
    }) : s.jsxs("div", {
        className: "min-h-screen bg-gray-50",
        children: [s.jsx(Bh, {}), s.jsx("main", {
            className: "flex-1",
            children: s.jsxs(Gp, {
                children: [s.jsx(Se, {
                    path: "/",
                    element: s.jsx(Wh, {})
                }), s.jsx(Se, {
                    path: "/login",
                    element: e ? s.jsx(zl, {
                        to: `/${e.role}-dashboard`
                    }) : s.jsx(Kh, {})
                }), s.jsx(Se, {
                    path: "/register",
                    element: e ? s.jsx(zl, {
                        to: `/${e.role}-dashboard`
                    }) : s.jsx(Yh, {})
                }), s.jsx(Se, {
                    path: "/emergency",
                    element: s.jsx(t0, {})
                }), s.jsx(Se, {
                    path: "/patient-dashboard",
                    element: s.jsx(Lt, {
                        role: "patient",
                        children: s.jsx(Gh, {})
                    })
                }), s.jsx(Se, {
                    path: "/book-appointment",
                    element: s.jsx(Lt, {
                        role: "patient",
                        children: s.jsx(Zh, {})
                    })
                }), s.jsx(Se, {
                    path: "/medical-records",
                    element: s.jsx(Lt, {
                        role: "patient",
                        children: s.jsx(qh, {})
                    })
                }), s.jsx(Se, {
                    path: "/symptom-checker",
                    element: s.jsx(Lt, {
                        role: "patient",
                        children: s.jsx(e0, {})
                    })
                }), s.jsx(Se, {
                    path: "/video-consultation",
                    element: s.jsx(Lt, {
                        role: "patient",
                        children: s.jsx(n0, {})
                    })
                }), s.jsx(Se, {
                    path: "/doctor-dashboard",
                    element: s.jsx(Lt, {
                        role: "doctor",
                        children: s.jsx(Xh, {})
                    })
                }), s.jsx(Se, {
                    path: "/admin-dashboard",
                    element: s.jsx(Lt, {
                        role: "admin",
                        children: s.jsx(Jh, {})
                    })
                })]
            })
        }), s.jsx(Vh, {})]
    })
}

function l0() {
    return s.jsx(yh, {
        children: s.jsx(Hh, {
            children: s.jsx(Qh, {
                children: s.jsx(r0, {})
            })
        })
    })
}
dd(document.getElementById("root")).render(s.jsx(y.StrictMode, {
    children: s.jsx(l0, {})
}));