import * as React from 'react'
import { showToast } from '../app/actions/toast'
import { generateAvatar } from '../domain/avatars'
import { kitBlocks, kitFrameworks, kitPages, kitThemes } from '../domain/developerKit/catalog'
import { buildKitInstallGuide } from '../domain/developerKit/installGuide'
import { renderKitPreview } from '../domain/developerKit/preview'
import { formatCompact, parseCompactUsd } from '../domain/formatting'
import { logos } from '../domain/logos'
import { perpMarkets, spotMarkets } from '../domain/markets/catalog'
import { perpVenueById, perpVenues, spotVenueById, spotVenues } from '../domain/venues'
import { padTwoDigits } from '../lib/calendar'
import { normalizeHexColor } from '../lib/color'
import { createSeededRandom, hashString } from '../lib/seededRandom'

const themeStorageKey = 'ultrafinance-theme'

// readStoredTheme returns the saved console theme, or dark when none is saved.
function readStoredTheme() {
  try {
    return (typeof localStorage < 'u' && localStorage.getItem(themeStorageKey)) || 'dark'
  } catch {
    return 'dark'
  }
}

// StatefulController holds state and notifies listeners whenever it changes.
class StatefulController {
  constructor(props) {
    this.props = props || {}
    this.state = {}
    this.stateListeners = new Set()
    this.setState = this.setState.bind(this)
  }
  setState(update) {
    const patch = typeof update == 'function' ? update(this.state) : update
    this.state = Object.assign({}, this.state, patch)
    this.requestRender && this.requestRender()
    this.stateListeners.forEach((listener) => listener())
  }
  subscribe(listener) {
    this.stateListeners.add(listener)
    return () => {
      this.stateListeners.delete(listener)
    }
  }
}
// PlatformController owns the console state and builds the view model the console page renders.
class PlatformController extends StatefulController {
  constructor(props) {
    super(props)
    this.state = {
      theme: props.initialTheme || readStoredTheme(),
      now: Date.now(),
      dvAuthed: !!props.initialPlatformAuth,
      auStep: props.initialAuthStep || 'start',
      auMode: props.initialAuthMode === 'up' ? 'up' : 'in',
    }
    props.initialState && Object.assign(this.state, props.initialState)
  }
  componentDidMount() {
    var s = this
    this.timer = setInterval(function () {
      s.setState({
        now: Date.now(),
      })
    }, 1e3)
    this.onResize = function () {
      s.setState({
        vw: window.innerWidth,
        vh: window.innerHeight,
      })
    }
    window.addEventListener('resize', this.onResize)
  }
  componentWillUnmount() {
    clearInterval(this.timer)
    window.removeEventListener('resize', this.onResize)
  }
  kitMount() {
    if (!(typeof document > 'u'))
      for (var s = document.querySelectorAll('[data-kit-mount]'), U = 0; U < s.length; U++) {
        var x = s[U],
          I = x.getAttribute('data-kit-mount'),
          w = !1
        if (x._ksig !== I) {
          var R = null
          try {
            R = JSON.parse(I)
          } catch {}
          if (!R) continue
          ;((x.innerHTML = renderKitPreview(R)), (x._ksig = I), (w = !0))
        }
        var ee = x.firstChild,
          C = x.getAttribute('data-fit')
        if (!(!ee || !ee.style || C === 'css')) {
          var te = x.clientWidth,
            $ = x.clientHeight,
            k = C + ':' + te + ':' + $
          if (!(!w && x._kfit === k)) {
            x._kfit = k
            var ie = +ee.getAttribute('data-w'),
              me = +ee.getAttribute('data-h'),
              De = 1
            if (C === 'w' && ie) De = te / ie
            else if (C === 'h' && me) De = $ / me
            else if (C === 'in') {
              ee.style.zoom = 1
              var pe = ee.offsetWidth || 1,
                Fe = ee.offsetHeight || 1
              De = Math.min(1, (te - 32) / pe, ($ - 24) / Fe)
            }
            De > 0 && isFinite(De) && (ee.style.zoom = De.toFixed(4))
          }
        }
      }
  }
  renderVals() {
    var s = this,
      U = this.state;
    var Ee = function (l) {
        showToast(s, l)
      };
    var Fh = {
        show: !!U.toast,
        text: U.toast ? U.toast.text : '',
      };
    var pc = 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
      Nh = 'M6 20V13M12 20V5M18 20v-9',
      yh = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      vc = {
        d: 'Daily',
        w: 'Weekly',
        m: 'Monthly',
      },
      Xp = function (l, o) {
        var B = new Date(l)
        return o === 'm'
          ? yh[B.getUTCMonth()] + ' ' + B.getUTCFullYear()
          : yh[B.getUTCMonth()] + ' ' + B.getUTCDate() + ', ' + B.getUTCFullYear()
      },
      Xv = function (l) {
        var o = Math.pow(10, Math.floor(Math.log10(l / 4 || 1))),
          B = l / 4 / o
        return (B < 1.5 ? 1 : B < 3 ? 2 : B < 7 ? 5 : 10) * o
      },
      rF = function (l, o, B, Q, p, c) {
        var v = U.ddOpen === l,
          j =
            Q.filter(function (b) {
              return b.v === p
            })[0] || Q[0]
        return {
          label: o,
          ic: B,
          cur: j.label,
          open: v,
          openStr: v ? 'true' : 'false',
          btnCls: 'dd-btn ac-btn' + (v ? ' is-open' : ''),
          toggle: function () {
            s.setState({
              ddOpen: v ? null : l,
            })
          },
          close: function () {
            s.setState({
              ddOpen: null,
            })
          },
          opts: Q.map(function (b) {
            var D = b.v === p
            return {
              label: b.label,
              cls: 'dd-opt' + (D ? ' is-on' : ''),
              sel: D ? 'true' : 'false',
              pick: function () {
                s.setState(
                  Object.assign(
                    {
                      ddOpen: null,
                    },
                    c(b.v),
                  ),
                )
              },
            }
          }),
        }
      },
      bh = function (l, o, B, Q) {
        return {
          label: l,
          items: o.map(function (p) {
            var c = p.v === B
            return {
              ic: p.ic || '',
              hasIc: !!p.ic,
              txt: p.txt || '',
              hasTxt: !!p.txt,
              aria: p.aria || p.txt || '',
              cls: c ? 'is-on' : '',
              pressed: c ? 'true' : 'false',
              pick: function () {
                s.setState(Q(p.v))
              },
            }
          }),
        }
      },
      Pp = function (l, o) {
        var B = [],
          Q = null
        if (o === 'w')
          for (var p = l.length - 1; p >= 0; p -= 7)
            B.unshift({
              i0: Math.max(0, p - 6),
              i1: p,
              ms: l[Math.max(0, p - 6)],
            })
        else
          o === 'm'
            ? l.forEach(function (c, v) {
                var j = new Date(c),
                  b = j.getUTCFullYear() * 12 + j.getUTCMonth()
                !Q || Q.k !== b
                  ? ((Q = {
                      k: b,
                      i0: v,
                      i1: v,
                      ms: Date.UTC(j.getUTCFullYear(), j.getUTCMonth(), 1),
                    }),
                    B.push(Q))
                  : (Q.i1 = v)
              })
            : l.forEach(function (c, v) {
                B.push({
                  i0: v,
                  i1: v,
                  ms: c,
                })
              })
        return (
          B.length > 1 && o === 'w' && B[0].i1 - B[0].i0 < 6 && B.shift(),
          B.length > 1 && o === 'm' && new Date(l[B[0].i0]).getUTCDate() > 1 && B.shift(),
          B
        )
      },
      Cn = function (l) {
        var o = l.id,
          B = l.kind === 'lines',
          Q = l.grans || ['d', 'w', 'm'],
          p = (U.acGran || {})[o] || l.defGran || Q[0]
        Q.indexOf(p) < 0 && (p = Q[0])
        var c =
            l.modes ||
            (B
              ? []
              : [
                  {
                    v: 'abs',
                    ic: Nh,
                    aria: 'Values',
                  },
                  {
                    v: 'pct',
                    txt: '%',
                    aria: 'Share of total',
                  },
                ]),
          v = (U.acMode || {})[o] || (c[0] ? c[0].v : ''),
          j = v === 'pct',
          b = (U.acOff || {})[o] || {},
          D = l.series.filter(function (ze) {
            return !b[ze.name]
          }),
          L = Pp(l.dates, p),
          T = L.length,
          W =
            l.fmt ||
            function (ze) {
              return String(ze)
            },
          S = l.fmtAxis || W
        l.fmtFor && ((W = l.fmtFor(v)), (S = l.fmtAxisFor ? l.fmtAxisFor(v) : W))
        var Y = function (ze) {
            return l.agg === 'sum'
              ? ze.reduce(function (Ft, Gt) {
                  return Ft + Gt
                }, 0)
              : l.agg === 'avg'
                ? ze.reduce(function (Ft, Gt) {
                    return Ft + Gt
                  }, 0) / (ze.length || 1)
                : ze[ze.length - 1]
          },
          de = D.map(function (ze) {
            return L.map(function (Ft) {
              var Gt = Y(ze.data.slice(Ft.i0, Ft.i1 + 1))
              return l.mapMode ? l.mapMode(Gt, v) : Gt
            })
          })
        if (j)
          for (var ue = 0; ue < T; ue++) {
            var J =
              de.reduce(function (ze, Ft) {
                return ze + Ft[ue]
              }, 0) || 1
            de.forEach(function (ze) {
              ze[ue] = (ze[ue] / J) * 100
            })
          }
        var Ne = 0,
          ce = 0
        if (B) {
          if (
            ((Ne = 1 / 0),
            (ce = -1 / 0),
            de.forEach(function (ze) {
              ze.forEach(function (Ft) {
                ;((Ne = Math.min(Ne, Ft)), (ce = Math.max(ce, Ft)))
              })
            }),
            isFinite(Ne) || ((Ne = 0), (ce = 1)),
            l.zeroBase === !1)
          ) {
            var Qe = (ce - Ne) * 0.12 || Math.abs(ce) * 0.1 || 1
            ;((Ne -= Qe), (ce += Qe))
          } else Ne = Math.min(Ne, 0)
        } else
          for (var ne = 0; ne < T; ne++)
            ce = Math.max(
              ce,
              de.reduce(function (ze, Ft) {
                return ze + Ft[ne]
              }, 0),
            )
        var We = j ? 25 : Xv(ce - Ne || 1),
          Nt = j ? 0 : Math.floor(Ne / We) * We,
          Re = j ? 100 : Math.ceil((ce * (B ? 1 : 1.04)) / We) * We || We,
          K = function (ze) {
            return 6 + ((Re - ze) / (Re - Nt || 1)) * 288
          },
          he = 1e3 / (T || 1),
          le = function (ze) {
            return B ? (T > 1 ? (ze / (T - 1)) * 1e3 : 500) : (ze + 0.5) * he
          },
          et = []
        if (B)
          de.forEach(function (ze, Ft) {
            var Gt = ''
            ;(ze.forEach(function (Te, Ze) {
              Gt += (Ze ? 'L' : 'M') + le(Ze).toFixed(1) + ' ' + K(Te).toFixed(1)
            }),
              et.push({
                d: Gt,
                fill: 'none',
                stroke: D[Ft].color,
                sw: '1.8',
                op: '1',
              }))
          })
        else {
          var ot = new Array(T).fill(0),
            Be = T > 120 ? 0.18 : T > 40 ? 0.22 : 0.3
          de.forEach(function (ze, Ft) {
            var Gt = ''
            ;(ze.forEach(function (Te, Ze) {
              if (Te > 0) {
                var $t = K(ot[Ze]),
                  q = K(ot[Ze] + Te)
                ;((Gt +=
                  'M' +
                  (Ze * he + (he * Be) / 2).toFixed(2) +
                  ' ' +
                  $t.toFixed(2) +
                  'V' +
                  q.toFixed(2) +
                  'H' +
                  ((Ze + 1) * he - (he * Be) / 2).toFixed(2) +
                  'V' +
                  $t.toFixed(2) +
                  'Z'),
                  (ot[Ze] += Te))
              }
            }),
              et.push({
                d: Gt || 'M0 0',
                fill: D[Ft].color,
                stroke: 'none',
                sw: '0',
                op: '0.92',
              }))
          })
        }
        for (var Je = [], jt = Nt; jt <= Re + We * 1e-6; jt += We)
          Je.push({
            y: (K(jt) / 3).toFixed(2),
            label: j
              ? Math.round(jt) + '%'
              : Math.abs(jt) < We * 1e-6
                ? B
                  ? S(0)
                  : '0'
                : String(S(jt))
                    .replace(/\.00(?=[KMBT])/, '')
                    .replace(/(\.\d)0(?=[KMBT])/, '$1'),
          })
        for (var Zt = [], He = T >= 9 ? 9 : T >= 5 ? 5 : T, Tt = 0; Tt < He; Tt++) {
          var Yt = He > 1 ? Math.round(((T - 1) * Tt) / (He - 1)) : 0
          Zt.push({
            x: (le(Yt) / 10).toFixed(2),
            label: Xp(L[Yt].ms, p),
            cls:
              (Tt === 0 ? 'first' : Tt === He - 1 ? 'last' : '') +
              (He === 9
                ? Tt % 4 === 0
                  ? ' t4'
                  : Tt % 2 === 0
                    ? ' t2'
                    : ' t1'
                : He === 5
                  ? Tt % 2 === 0
                    ? ' t4'
                    : ' t2'
                  : ' t4'),
          })
        }
        var Ht = U.acHov && U.acHov.id === o && U.acHov.i < T ? U.acHov.i : null,
          La = {
            show: !1,
          }
        if (Ht != null) {
          var Ga = D.map(function (ze, Ft) {
              return {
                name: ze.name,
                color: ze.color,
                raw: de[Ft][Ht],
                val: j ? de[Ft][Ht].toFixed(1) + '%' : W(de[Ft][Ht]),
              }
            }).sort(function (ze, Ft) {
              return Ft.raw - ze.raw
            }),
            bt = Ga.reduce(function (ze, Ft) {
              return ze + Ft.raw
            }, 0),
            Ja = le(Ht) / 10
          La = {
            show: !0,
            left: Ja.toFixed(2),
            side: Ja > 55 ? 'mwTip-l' : 'mwTip-r',
            date: (p === 'w' ? 'Week of ' : '') + Xp(L[Ht].ms, p),
            total: B ? '' : j ? '100%' : W(bt),
            rows: Ga,
          }
        }
        var mn = function (ze, Ft) {
          var Gt = Object.assign({}, U[ze])
          Gt[o] = Ft
          var Te = {
            acHov: null,
          }
          return ((Te[ze] = Gt), Te)
        }
        return {
          id: o,
          snap: l.snap || o,
          title: l.title,
          sub: l.sub,
          help: l.help || l.sub,
          isLines: B,
          paths: et,
          yTicks: Je,
          xTicks: Zt,
          tip: La,
          hasBand: Ht != null && !B,
          bandX: Ht == null ? '0' : (Ht * he).toFixed(2),
          bandW: he.toFixed(2),
          hasGran: Q.length > 1,
          gran: rF(
            'acg-' + o,
            'Granularity',
            pc,
            Q.map(function (ze) {
              return {
                v: ze,
                label: vc[ze],
              }
            }),
            p,
            function (ze) {
              return mn('acGran', ze)
            },
          ),
          hasModes: c.length > 1,
          modes: bh('Display', c, v, function (ze) {
            return mn('acMode', ze)
          }),
          legend: l.series.map(function (ze) {
            var Ft = !!b[ze.name]
            return {
              name: ze.name,
              color: ze.color,
              logo: ze.logo || '',
              hasLogo: !!ze.logo,
              noLogo: !ze.logo,
              cls: 'ac-lgi' + (Ft ? ' is-off' : ''),
              pressed: Ft ? 'false' : 'true',
              toggle: function () {
                var Gt = Object.assign({}, U.acOff),
                  Te = Object.assign({}, Gt[o])
                ;((Te[ze.name] = !Ft),
                  !l.series.every(function (Ze) {
                    return Te[Ze.name]
                  }) &&
                    ((Gt[o] = Te),
                    s.setState({
                      acOff: Gt,
                      acHov: null,
                    })))
              },
            }
          }),
          move: function (ze) {
            var Ft = ze.currentTarget.getBoundingClientRect(),
              Gt = Math.max(0, Math.min(0.9999, (ze.clientX - Ft.left) / Ft.width)),
              Te = B ? Math.round(Gt * (T - 1)) : Math.floor(Gt * T),
              Ze = s.state.acHov
            ;(!Ze || Ze.id !== o || Ze.i !== Te) &&
              s.setState({
                acHov: {
                  id: o,
                  i: Te,
                },
              })
          },
          leave: function (ze) {
            ;(ze && ze.pointerType === 'touch') ||
              (s.state.acHov &&
                s.setState({
                  acHov: null,
                }))
          },
        }
      },
      EB = 864e5,
      jc = Math.floor(U.now / EB) * EB;
    var kt = U.dvEnv === 'live' ? 'live' : 'test',
      Vt = kt === 'live',
      Mn = U.dvPage || 'overview',
      Yn = U.dvAppName || 'Halo Markets',
      Is = 'kai.trades',
      ht = Math.floor(U.now / 6e4) * 6e4,
      $s = 36e5,
      hn = 864e5,
      Bt = function (l) {
        return Math.round(l).toLocaleString('en-US')
      },
      Ei = function (l) {
        return l.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      },
      u0 = function (l, o) {
        return (l >= 0 ? '+' : '-') + Math.abs(l).toFixed(1) + '%'
      },
      sr = function (l) {
        var o = Math.max(0, (U.now - l) / 1e3)
        return o < 60
          ? 'Just now'
          : o < 3600
            ? Math.floor(o / 60) + 'm ago'
            : o < 86400
              ? Math.floor(o / 3600) + 'h ago'
              : Math.floor(o / 86400) + 'd ago'
      },
      qx = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      yr = function (l) {
        var o = new Date(l)
        return qx[o.getUTCMonth()] + ' ' + o.getUTCDate() + ', ' + o.getUTCFullYear()
      },
      Zc = function (l) {
        var o = new Date(l)
        return (
          qx[o.getUTCMonth()] +
          ' ' +
          o.getUTCDate() +
          ', ' +
          padTwoDigits(o.getUTCHours()) +
          ':' +
          padTwoDigits(o.getUTCMinutes())
        )
      },
      QM = function (l, o) {
        return [
          {
            id: 'a' + Date.now() + Math.floor(Math.random() * 1e4),
            actor: Is,
            action: l,
            target: o,
            at: Date.now(),
            env: kt,
          },
        ].concat(s.state.dvAudit || [])
      },
      wt = function (l, o, B, Q) {
        var p = Object.assign({}, l)
        ;(o && (p.dvAudit = QM(o, B)), s.setState(p), Q && Ee(Q))
      },
      Ms = function (l, o) {
        return function () {
          try {
            navigator.clipboard && navigator.clipboard.writeText(l)
          } catch {}
          Ee((o || 'Copied') + '.')
        }
      },
      cM = function () {
        s.setState({
          dvSheet: null,
          dvF: null,
          dvConfirm: null,
          ddOpen: null,
        })
      },
      Ot = U.dvF || {},
      lQ = function (l) {
        return function (o) {
          var B = Object.assign({}, s.state.dvF || {})
          ;((B[l] = o && o.target ? (o.target.type === 'checkbox' ? o.target.checked : o.target.value) : o),
            s.setState({
              dvF: B,
            }))
        }
      },
      Ph = function (l, o) {
        return function () {
          var B = Object.assign({}, s.state.dvF || {})
          ;((B[l] = o),
            s.setState({
              dvF: B,
            }))
        }
      },
      h0 = function (l, o) {
        return function () {
          s.setState({
            dvSheet: l,
            dvF: o || {},
            ddOpen: null,
          })
        }
      },
      el = function (l, o, B, Q, p) {
        var c = U.ddOpen === l,
          v =
            B.filter(function (j) {
              return j.v === Q
            })[0] || B[0]
        return {
          label: o,
          cur: v.label,
          open: c,
          openStr: c ? 'true' : 'false',
          btnCls: 'dd-btn dv-ddb' + (c ? ' is-open' : ''),
          toggle: function () {
            s.setState({
              ddOpen: c ? null : l,
            })
          },
          close: function () {
            s.setState({
              ddOpen: null,
            })
          },
          opts: B.map(function (j) {
            var b = j.v === Q
            return {
              label: j.label,
              img: j.img || '',
              hasImg: !!j.img,
              cls: 'dd-opt' + (b ? ' is-on' : ''),
              sel: b ? 'true' : 'false',
              pick: function () {
                ;(s.setState({
                  ddOpen: null,
                }),
                  p(j.v))
              },
            }
          }),
        }
      },
      br = function (l) {
        return {
          cls: 'dv-sw' + (l ? ' is-on' : ''),
          str: l ? 'true' : 'false',
        }
      },
      xU = function (l, o, B) {
        for (
          var Q = U.dvPg || {},
            p = o.length,
            c = Math.max(1, Math.ceil(p / B)),
            v = Math.min(Q[l] || 0, c - 1),
            j = v * B,
            b = function (W) {
              return function () {
                var S = Object.assign({}, s.state.dvPg || {})
                ;((S[l] = Math.max(0, Math.min(c - 1, W))),
                  s.setState({
                    dvPg: S,
                  }))
              }
            },
            D = [],
            L = 0;
          L < c;
          L++
        )
          (c <= 7 ||
            L === 0 ||
            L === c - 1 ||
            Math.abs(L - v) <= 1 ||
            (v <= 2 && L <= 3) ||
            (v >= c - 3 && L >= c - 4)) &&
            D.push(L)
        var T = []
        return (
          D.forEach(function (W, S) {
            ;(S > 0 &&
              W - D[S - 1] > 1 &&
              T.push({
                label: '…',
                cls: 'pgx-n pgx-gap',
                cur: 'false',
                go: function () {},
              }),
              T.push({
                label: String(W + 1),
                cls: 'pgx-n' + (W === v ? ' is-on' : ''),
                cur: W === v ? 'page' : 'false',
                go: b(W),
              }))
          }),
          {
            rows: o.slice(j, j + B),
            multi: c > 1,
            nums: T,
            text: p ? j + 1 + ' to ' + Math.min(p, j + B) + ' of ' + p : '0 results',
            prev: b(v - 1),
            next: b(v + 1),
            prevDis: v === 0,
            nextDis: v >= c - 1,
          }
        )
      },
      uM = (function () {
        var l = function (o) {
          return (
            'data:image/svg+xml;utf8,' +
            encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 18">' + o + '</svg>')
          )
        }
        return {
          'United States': l(
            '<rect width="24" height="18" fill="#ffffff"/><rect y="0.00" width="24" height="1.39" fill="#b22234"/><rect y="2.77" width="24" height="1.39" fill="#b22234"/><rect y="5.54" width="24" height="1.39" fill="#b22234"/><rect y="8.31" width="24" height="1.39" fill="#b22234"/><rect y="11.08" width="24" height="1.39" fill="#b22234"/><rect y="13.85" width="24" height="1.39" fill="#b22234"/><rect y="16.62" width="24" height="1.39" fill="#b22234"/><rect width="10.5" height="9.7" fill="#3c3b6e"/><circle cx="1.8" cy="2.0" r="0.52" fill="#ffffff"/><circle cx="4.2" cy="2.0" r="0.52" fill="#ffffff"/><circle cx="6.6" cy="2.0" r="0.52" fill="#ffffff"/><circle cx="9.0" cy="2.0" r="0.52" fill="#ffffff"/><circle cx="1.8" cy="4.4" r="0.52" fill="#ffffff"/><circle cx="4.2" cy="4.4" r="0.52" fill="#ffffff"/><circle cx="6.6" cy="4.4" r="0.52" fill="#ffffff"/><circle cx="9.0" cy="4.4" r="0.52" fill="#ffffff"/><circle cx="1.8" cy="6.8" r="0.52" fill="#ffffff"/><circle cx="4.2" cy="6.8" r="0.52" fill="#ffffff"/><circle cx="6.6" cy="6.8" r="0.52" fill="#ffffff"/><circle cx="9.0" cy="6.8" r="0.52" fill="#ffffff"/>',
          ),
          Cuba: l(
            '<rect y="0.00" width="24" height="3.62" fill="#002a8f"/><rect y="3.60" width="24" height="3.62" fill="#ffffff"/><rect y="7.20" width="24" height="3.62" fill="#002a8f"/><rect y="10.80" width="24" height="3.62" fill="#ffffff"/><rect y="14.40" width="24" height="3.62" fill="#002a8f"/><polygon points="0,0 10.4,9 0,18" fill="#cf142b"/><polygon points="3.40,6.50 3.99,8.19 5.78,8.23 4.35,9.31 4.87,11.02 3.40,10.00 1.93,11.02 2.45,9.31 1.02,8.23 2.81,8.19" fill="#ffffff"/>',
          ),
          Iran: l(
            '<rect y="0.00" width="24" height="6.02" fill="#239f40"/><rect y="6.00" width="24" height="6.02" fill="#ffffff"/><rect y="12.00" width="24" height="6.02" fill="#da0000"/><circle cx="12" cy="9" r="1.5" fill="none" stroke="#da0000" stroke-width="0.9"/>',
          ),
          'North Korea': l(
            '<rect width="24" height="18" fill="#024fa2"/><rect y="3.1" width="24" height="11.8" fill="#ffffff"/><rect y="4.3" width="24" height="9.4" fill="#ed1c27"/><circle cx="8.4" cy="9" r="3.1" fill="#ffffff"/><polygon points="8.40,6.70 8.94,8.26 10.59,8.29 9.27,9.28 9.75,10.86 8.40,9.92 7.05,10.86 7.53,9.28 6.21,8.29 7.86,8.26" fill="#ed1c27"/>',
          ),
          Syria: l(
            '<rect y="0.00" width="24" height="6.02" fill="#ce1126"/><rect y="6.00" width="24" height="6.02" fill="#ffffff"/><rect y="12.00" width="24" height="6.02" fill="#000000"/><polygon points="9.20,7.10 9.65,8.39 11.01,8.41 9.92,9.23 10.32,10.54 9.20,9.76 8.08,10.54 8.48,9.23 7.39,8.41 8.75,8.39" fill="#007a3d"/><polygon points="14.80,7.10 15.25,8.39 16.61,8.41 15.52,9.23 15.92,10.54 14.80,9.76 13.68,10.54 14.08,9.23 12.99,8.41 14.35,8.39" fill="#007a3d"/>',
          ),
          Canada: l(
            '<rect width="24" height="18" fill="#ffffff"/><rect width="6" height="18" fill="#d52b1e"/><rect x="18" width="6" height="18" fill="#d52b1e"/><path d="M12 4.2l.95 2.1 2-.5-.6 2.1 1.5.5-1.9 1.6.45 1.1-2.1-.35-.1 2.45h-.4l-.1-2.45-2.1.35.45-1.1L8.1 8.4l1.5-.5-.6-2.1 2 .5z" fill="#d52b1e"/>',
          ),
          'United Kingdom': l(
            '<rect width="24" height="18" fill="#012169"/><path d="M0 0L24 18M24 0L0 18" stroke="#ffffff" stroke-width="3.6"/><path d="M0 0L24 18M24 0L0 18" stroke="#c8102e" stroke-width="1.6"/><path d="M12 0v18M0 9h24" stroke="#ffffff" stroke-width="6"/><path d="M12 0v18M0 9h24" stroke="#c8102e" stroke-width="3.4"/>',
          ),
          Singapore: l(
            '<rect width="24" height="18" fill="#ffffff"/><rect width="24" height="9" fill="#ed2939"/><circle cx="6.2" cy="4.5" r="3" fill="#ffffff"/><circle cx="7.9" cy="4.5" r="2.7" fill="#ed2939"/><polygon points="10.00,2.05 10.20,2.62 10.81,2.64 10.32,3.01 10.50,3.59 10.00,3.24 9.50,3.59 9.68,3.01 9.19,2.64 9.80,2.62" fill="#ffffff"/><polygon points="12.00,3.15 12.20,3.72 12.81,3.74 12.32,4.11 12.50,4.69 12.00,4.34 11.50,4.69 11.68,4.11 11.19,3.74 11.80,3.72" fill="#ffffff"/><polygon points="11.30,5.35 11.50,5.92 12.11,5.94 11.62,6.31 11.80,6.89 11.30,6.54 10.80,6.89 10.98,6.31 10.49,5.94 11.10,5.92" fill="#ffffff"/><polygon points="8.70,5.35 8.90,5.92 9.51,5.94 9.02,6.31 9.20,6.89 8.70,6.54 8.20,6.89 8.38,6.31 7.89,5.94 8.50,5.92" fill="#ffffff"/><polygon points="8.00,3.15 8.20,3.72 8.81,3.74 8.32,4.11 8.50,4.69 8.00,4.34 7.50,4.69 7.68,4.11 7.19,3.74 7.80,3.72" fill="#ffffff"/>',
          ),
          Japan: l('<rect width="24" height="18" fill="#ffffff"/><circle cx="12" cy="9" r="5.2" fill="#bc002d"/>'),
          Russia: l(
            '<rect y="0.00" width="24" height="6.02" fill="#ffffff"/><rect y="6.00" width="24" height="6.02" fill="#0039a6"/><rect y="12.00" width="24" height="6.02" fill="#d52b1e"/>',
          ),
          Belarus: l(
            '<rect width="24" height="18" fill="#c8313e"/><rect y="12" width="24" height="6" fill="#4aa657"/><rect width="4.2" height="18" fill="#ffffff"/><polygon points="2.1,1.1 3.3,2.4 2.1,3.7 0.9,2.4" fill="#c8313e"/><polygon points="2.1,5.1 3.3,6.4 2.1,7.7 0.9,6.4" fill="#c8313e"/><polygon points="2.1,9.1 3.3,10.4 2.1,11.7 0.9,10.4" fill="#c8313e"/><polygon points="2.1,13.1 3.3,14.4 2.1,15.7 0.9,14.4" fill="#c8313e"/>',
          ),
          Myanmar: l(
            '<rect y="0.00" width="24" height="6.02" fill="#fecb00"/><rect y="6.00" width="24" height="6.02" fill="#34b233"/><rect y="12.00" width="24" height="6.02" fill="#ea2839"/><polygon points="12.00,4.40 13.08,7.51 16.37,7.58 13.75,9.57 14.70,12.72 12.00,10.84 9.30,12.72 10.25,9.57 7.63,7.58 10.92,7.51" fill="#ffffff"/>',
          ),
          Nigeria: l(
            '<rect x="0.00" width="8.02" height="18" fill="#008751"/><rect x="8.00" width="8.02" height="18" fill="#ffffff"/><rect x="16.00" width="8.02" height="18" fill="#008751"/>',
          ),
          Portugal: l(
            '<rect width="24" height="18" fill="#da291c"/><rect width="9.6" height="18" fill="#046a38"/><circle cx="9.6" cy="9" r="3.4" fill="#ffe900"/><circle cx="9.6" cy="9" r="2.3" fill="#da291c"/><circle cx="9.6" cy="9" r="1.1" fill="#ffffff"/>',
          ),
          Thailand: l(
            '<rect y="0.00" width="24" height="3.02" fill="#a51931"/><rect y="3.00" width="24" height="3.02" fill="#f4f5f8"/><rect y="6.00" width="24" height="6.02" fill="#2d2a4a"/><rect y="12.00" width="24" height="3.02" fill="#f4f5f8"/><rect y="15.00" width="24" height="3.02" fill="#a51931"/>',
          ),
          Germany: l(
            '<rect y="0.00" width="24" height="6.02" fill="#000000"/><rect y="6.00" width="24" height="6.02" fill="#dd0000"/><rect y="12.00" width="24" height="6.02" fill="#ffce00"/>',
          ),
          Brazil: l(
            '<rect width="24" height="18" fill="#009b3a"/><polygon points="12,1.8 22.4,9 12,16.2 1.6,9" fill="#fedf00"/><circle cx="12" cy="9" r="4.1" fill="#002776"/><path d="M8.1 7.6a9 9 0 0 1 7.9 1.6" fill="none" stroke="#ffffff" stroke-width="1.1"/>',
          ),
          'United Arab Emirates': l(
            '<rect width="24" height="18" fill="#ffffff"/><rect y="0" width="24" height="6" fill="#00732f"/><rect y="12" width="24" height="6" fill="#000000"/><rect width="6.4" height="18" fill="#ff0000"/>',
          ),
          Kenya: l(
            '<rect width="24" height="18" fill="#ffffff"/><rect width="24" height="5.2" fill="#000000"/><rect y="6" width="24" height="6" fill="#bb0000"/><rect y="12.8" width="24" height="5.2" fill="#006600"/><ellipse cx="12" cy="9" rx="2.5" ry="4.4" fill="#bb0000" stroke="#ffffff" stroke-width="0.8"/><ellipse cx="12" cy="9" rx="0.9" ry="2.6" fill="#ffffff"/>',
          ),
          France: l(
            '<rect x="0.00" width="8.02" height="18" fill="#002395"/><rect x="8.00" width="8.02" height="18" fill="#ffffff"/><rect x="16.00" width="8.02" height="18" fill="#ed2939"/>',
          ),
          Mexico: l(
            '<rect x="0.00" width="8.02" height="18" fill="#006847"/><rect x="8.00" width="8.02" height="18" fill="#ffffff"/><rect x="16.00" width="8.02" height="18" fill="#ce1126"/><circle cx="12" cy="9" r="2.1" fill="none" stroke="#9d6b3c" stroke-width="1.1"/>',
          ),
        }
      })(),
      m0 = function (l) {
        return (
          uM[l] ||
          'data:image/svg+xml;utf8,' +
            encodeURIComponent(
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 18"><rect width="24" height="18" fill="#6b6b69"/><text x="12" y="12.6" font-family="sans-serif" font-size="9" font-weight="600" fill="#ffffff" text-anchor="middle">' +
                String(l || '?')
                  .slice(0, 2)
                  .toUpperCase() +
                '</text></svg>',
            )
        )
      },
      cg = function (l) {
        if (l == null) return ''
        var o = String(l).trim()
        if (!o || o === '-' || /^never$/i.test(o)) return -1 / 0
        if (/^now$/i.test(o)) return 0
        var B = o.match(/^(\d+(?:\.\d+)?)\s*(s|m|h|d|w|mo|y)\s+ago$/i)
        if (B) {
          var Q = {
            s: 1,
            m: 60,
            h: 3600,
            d: 86400,
            w: 604800,
            mo: 2592e3,
            y: 31536e3,
          }
          return -parseFloat(B[1]) * Q[B[2].toLowerCase()]
        }
        var p = o.match(/^(?:in\s+)?(\d+(?:\.\d+)?)\s*(s|m|h|d)$/i)
        if (p) {
          var c = {
            s: 1,
            m: 60,
            h: 3600,
            d: 86400,
          }
          return parseFloat(p[1]) * c[p[2].toLowerCase()]
        }
        var v = o.replace(/[,$%\s]/g, '').replace(/^\+/, '')
        if (v && /^-?\d*\.?\d+$/.test(v)) return parseFloat(v)
        var j = Date.parse(o)
        return isNaN(j) ? o.toLowerCase() : j
      },
      p0 = function (l, o, B) {
        var Q = U.dvSort || {},
          p = Q[l] || null,
          c = o
        p &&
          p.k &&
          (c = o.slice().sort(function (j, b) {
            var D = cg(j[p.k]),
              L = cg(b[p.k]),
              T = typeof D == 'string',
              W = typeof L == 'string'
            return T !== W ? (T ? 1 : -1) * p.d : (D > L ? 1 : D < L ? -1 : 0) * p.d
          }))
        var v = function (j, b) {
          return function () {
            var D = (s.state.dvSort || {})[l],
              L = Object.assign({}, s.state.dvSort || {})
            D && D.k === j && D.d === b
              ? (L[l] = {
                  k: j,
                  d: -b,
                })
              : D && D.k === j
                ? delete L[l]
                : (L[l] = {
                    k: j,
                    d: b,
                  })
            var T = Object.assign({}, s.state.dvPg || {})
            ;((T[l] = 0),
              s.setState({
                dvSort: L,
                dvPg: T,
              }))
          }
        }
        return (
          O._h || (O._h = {}),
          (O._h[l] = B.map(function (j) {
            var b = !!(p && p.k === j[1]),
              D = j[2] || 1
            return {
              label: j[0],
              has: !!j[1],
              plain: !j[1],
              cls: 'dv-thb' + (b ? ' is-on' : ''),
              aria: b ? (p.d > 0 ? 'ascending' : 'descending') : 'none',
              arrow: b && p.d > 0 ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6',
              toggle: v(j[1], D),
            }
          })),
          c
        )
      },
      Cd = function (l, o, B, Q) {
        var p = U.dvSort || {},
          c = p[l] || Q || null,
          v = c
            ? B.filter(function (D) {
                return D[1] === c.k
              })[0]
            : null,
          j = o
        v &&
          v[2] &&
          (j = o.slice().sort(function (D, L) {
            var T = v[2](D),
              W = v[2](L)
            return (
              (typeof T == 'string' || typeof W == 'string') &&
                ((T = String(T).toLowerCase()), (W = String(W).toLowerCase())),
              (T > W ? 1 : T < W ? -1 : 0) * c.d
            )
          }))
        var b = function (D, L) {
          return function () {
            var T = (s.state.dvSort || {})[l],
              W = Object.assign({}, s.state.dvSort || {})
            T && T.k === D && T.d === L
              ? (W[l] = {
                  k: D,
                  d: -L,
                })
              : T && T.k === D
                ? delete W[l]
                : (W[l] = {
                    k: D,
                    d: L,
                  })
            var S = Object.assign({}, s.state.dvPg || {})
            ;((S[l] = 0),
              s.setState({
                dvSort: W,
                dvPg: S,
              }))
          }
        }
        return {
          rows: j,
          heads: B.map(function (D) {
            var L = !!(c && c.k === D[1]),
              T = D[3] || 1
            return {
              label: D[0],
              has: !!D[2],
              plain: !D[2],
              cls: 'dv-thb' + (L ? ' is-on' : ''),
              aria: L ? (c.d > 0 ? 'ascending' : 'descending') : 'none',
              arrow: L && c.d > 0 ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6',
              toggle: b(D[1], T),
            }
          }),
        }
      },
      Yc = function (l) {
        return (
          perpVenueById[l] ||
          spotVenueById[l] || {
            id: l,
            name: l,
            logo: '',
          }
        )
      },
      hM = {
        overview: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
        analytics: 'M4 20V11M10 20V5M16 20v-6M21 20H3M16 9l3-3',
        markets: 'M3 17l6-6 4 4 8-8M15 7h6v6',
        users:
          'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.65a3.5 3.5 0 0 1 0 6.7',
        treasury: 'M3 21h18M5 21v-9M10 21v-9M14 21v-9M19 21v-9M2 10l10-6 10 6z',
        policies: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
        keys: 'M14.5 9.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM13.4 12.4 21 20M18 17l2-2M16 15l2-2',
        agents: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
        mcp: 'M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5',
        webhooks: 'M9 7.5a3 3 0 1 1 4.5 2.6L16 15M6.8 13.2 4.4 17.4a3 3 0 1 0 5.1 3M11 18h6a3 3 0 1 0 0-.1',
        logs: 'M6 3h9l4 4v14H6zM9 10h7M9 14h7M9 18h4',
        reference: 'M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h4M9 13h4',
        team: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M16 4.5a3.5 3.5 0 0 1 0 6.5M22 20v-1a4 4 0 0 0-3-3.85',
        security: 'M6 10V8a6 6 0 0 1 12 0v2M5 10h14v11H5zM12 14v3',
        settings: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4',
        copy: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M18 8v6M15 11h6',
        kits: 'M4 5h10v8H4zM14 9h6v10H10v-6M7 16v3',
      },
      ug = [
        [
          'Build',
          [
            ['overview', 'Overview'],
            ['analytics', 'Analytics'],
            ['markets', 'Markets'],
            ['users', 'Users'],
            ['treasury', 'Treasury'],
            ['policies', 'Policies'],
            ['copy', 'Copy Trading'],
          ],
        ],
        [
          'Agents',
          [
            ['agents', 'Agents'],
            ['mcp', 'MCP Server'],
          ],
        ],
        [
          'Developers',
          [
            ['kits', 'UI Kits'],
            ['keys', 'API Keys'],
            ['webhooks', 'Webhooks'],
            ['logs', 'Logs'],
          ],
        ],
        [
          'Organization',
          [
            ['team', 'Team'],
            ['security', 'Security'],
            ['settings', 'Settings'],
          ],
        ],
      ],
      hg = {
        overview: 'How your app is doing today, what is left to set up, and the health of your API traffic.',
        analytics:
          'Deep dives into trading, revenue, traders and execution. Every card follows the range and product picked at the top.',
        markets: 'Choose a venue for each product, or keep Smart routing, then list the markets your users can trade.',
        users: 'Everyone using your app. Check KYC tiers and balances, and freeze an account when needed.',
        treasury:
          'Balances held for your app on each network, money moving in and out, and moves waiting for approval.',
        policies:
          'Rules for your users: what each KYC tier can trade, leverage caps, blocked regions and withdrawal limits.',
        keys: 'Publishable keys run in the browser or app. Secret and restricted keys stay on your server.',
        webhooks: 'Endpoints that get a signed POST whenever something happens in your app.',
        logs: 'Every API request and every change made in this console.',
        team: 'Who can work on this app, and what each role is allowed to do.',
        agents:
          'AI agents your company runs on this account. Each has its own keys, a sponsor and an allowance, and anything over it waits for a person to approve.',
        reference: 'Every endpoint, with your test key filled in. Send a request from here and it shows up in Logs.',
        mcp: 'Connect Claude, Cursor or your own agent to this account. Each connection acts as one agent, within its allowance.',
        security:
          'How members sign in: your own passkeys and codes, sign-in rules, single sign-on, verified domains and sessions.',
        settings: 'App details, going live, treasury approvals and app deletion.',
        copy: 'Let your customers copy each other across perps, spot and prediction markets. You set the fees, who can be copied and the limits.',
        kits: 'Five complete trading interfaces you can recolour and drop into your app, for six web libraries, Flutter and SwiftUI.',
      },
      mM = ug.reduce(function (l, o) {
        return (
          o[1].forEach(function (B) {
            B[0] === Mn && (l = B[1])
          }),
          l
        )
      }, 'Overview'),
      Gc = ['test', 'live'].reduce(function (l, o) {
        return l.concat([
          {
            id: o + 'k1',
            env: o,
            name: 'Order router',
            scopes: {
              markets: 'read',
              orders: 'write',
              users: 'read',
            },
            last4: o === 'live' ? '8d1e' : '3a7c',
            by: 'kai.trades',
            created: ht - 12 * hn,
            used: ht - 4 * 6e4,
            exp: 'Never',
            ips: '34.120.8.0/24',
          },
          {
            id: o + 'k2',
            env: o,
            name: 'KYC worker',
            scopes: {
              users: 'write',
              webhooks: 'read',
            },
            last4: o === 'live' ? '2b7c' : '91fd',
            by: 'mira.ops',
            created: ht - 30 * hn,
            used: ht - 2 * $s,
            exp: 'Feb 14, 2027',
            ips: '',
          },
          {
            id: o + 'k3',
            env: o,
            name: 'Treasury reporting',
            scopes: {
              treasury: 'read',
              wallets: 'read',
            },
            last4: o === 'live' ? 'f09a' : '6e22',
            by: 'tunde.fin',
            created: ht - 45 * hn,
            used: ht - hn,
            exp: 'Jan 8, 2027',
            ips: '10.0.0.0/16',
          },
        ])
      }, []),
      Tj = ['test', 'live'].reduce(function (l, o) {
        return l.concat([
          {
            id: o + 'h1',
            env: o,
            url: 'https://api.halomarkets.app/hooks/ultrafinance',
            events: [
              'order.filled',
              'order.canceled',
              'position.liquidated',
              'deposit.confirmed',
              'withdrawal.completed',
            ],
            status: 'enabled',
            ok: 99.8,
            last: ht - 4e4,
            sec: o === 'live' ? 'Qm4xT9' : 'Lp2rV8',
          },
          {
            id: o + 'h2',
            env: o,
            url: 'https://kyc.halomarkets.app/events',
            events: ['user.kyc_approved', 'user.frozen'],
            status: 'enabled',
            ok: 100,
            last: ht - 3 * $s,
            sec: o === 'live' ? 'Zx81Ka' : 'Hh3pW1',
          },
          {
            id: o + 'h3',
            env: o,
            url: 'https://ops.halomarkets.app/treasury-alerts',
            events: ['treasury.balance_low', 'approval.requested'],
            status: 'failing',
            ok: 62.5,
            last: ht - 6 * 6e4,
            sec: o === 'live' ? 'Tr7nB5' : 'Ue6mC4',
          },
        ])
      }, []),
      qh = [
        {
          id: 'm1',
          name: 'kai.trades',
          email: 'kai@halomarkets.app',
          role: 'Owner',
          tfa: !0,
          last: ht,
          you: !0,
        },
        {
          id: 'm2',
          name: 'mira.ops',
          email: 'mira@halomarkets.app',
          role: 'Admin',
          tfa: !0,
          last: ht - 2 * $s,
        },
        {
          id: 'm3',
          name: 'tunde.fin',
          email: 'tunde@halomarkets.app',
          role: 'Finance',
          tfa: !0,
          last: ht - hn,
        },
        {
          id: 'm4',
          name: 'leo.dev',
          email: 'leo@halomarkets.app',
          role: 'Developer',
          tfa: !1,
          last: ht - 20 * 6e4,
        },
        {
          id: 'm5',
          name: 'sana.support',
          email: 'sana@halomarkets.app',
          role: 'Operator',
          tfa: !0,
          last: ht - 3 * hn,
        },
        {
          id: 'm6',
          name: 'ivy.audit',
          email: 'ivy@halomarkets.app',
          role: 'Viewer',
          tfa: !1,
          last: ht - 9 * hn,
        },
      ],
      iQ = [
        {
          id: 'ap1',
          env: 'live',
          kind: 'Withdrawal',
          dest: '0x7a3f...91c2',
          net: 'Arbitrum',
          amt: 48e3,
          by: 'mira.ops',
          at: ht - 2 * $s,
          apv: ['mira.ops'],
        },
        {
          id: 'ap2',
          env: 'live',
          kind: 'Fee sweep',
          dest: 'Treasury wallet',
          net: 'Base',
          amt: 31250,
          by: 'kai.trades',
          at: ht - 5 * $s,
          apv: ['kai.trades'],
        },
        {
          id: 'ap3',
          env: 'live',
          kind: 'Rebalance',
          dest: 'Hyperliquid L1',
          net: 'Arbitrum',
          amt: 12e4,
          by: 'tunde.fin',
          at: ht - 26 * $s,
          apv: ['tunde.fin'],
        },
        {
          id: 'ap4',
          env: 'test',
          kind: 'Withdrawal',
          dest: '0x41c0...0b9e',
          net: 'Base',
          amt: 3e4,
          by: 'leo.dev',
          at: ht - 3 * $s,
          apv: ['leo.dev'],
        },
        {
          id: 'apg1',
          env: 'live',
          kind: 'Rebalance',
          dest: 'Lighter',
          net: 'Arbitrum',
          amt: 45e3,
          by: 'Treasury rebalancer',
          agent: 'ag1',
          sponsor: 'tunde.fin',
          cat: 'move',
          limit: 'Per day',
          at: ht - 36 * 6e4,
          apv: [],
        },
        {
          id: 'apg2',
          env: 'live',
          kind: 'Order',
          dest: 'Sell 30,000 USD BTC-PERP at 3x',
          net: 'Hyperliquid',
          amt: 3e4,
          by: 'BTC hedger',
          agent: 'ag3',
          sponsor: 'kai.trades',
          cat: 'trade',
          limit: 'Per action',
          at: ht - 6e4,
          apv: [],
        },
        {
          id: 'apg3',
          env: 'test',
          kind: 'Rebalance',
          dest: 'Lighter',
          net: 'Arbitrum',
          amt: 12e5,
          by: 'Treasury rebalancer',
          agent: 'ag1',
          sponsor: 'tunde.fin',
          cat: 'move',
          limit: 'Per day',
          at: ht - 36 * 6e4,
          apv: [],
        },
        {
          id: 'apg4',
          env: 'test',
          kind: 'Order',
          dest: 'Sell 8,000 USD ETH-PERP at 2x',
          net: 'Hyperliquid',
          amt: 8e5,
          by: 'BTC hedger',
          agent: 'ag3',
          sponsor: 'kai.trades',
          cat: 'trade',
          limit: 'Per action',
          at: ht - 6e4,
          apv: [],
        },
      ],
      _x = {
        tiers: [
          {
            t: 0,
            req: 'Email',
            spot: !1,
            perps: !1,
            wd: 0,
            lev: 1,
          },
          {
            t: 1,
            req: 'Government ID',
            spot: !0,
            perps: !1,
            wd: 2e3,
            lev: 1,
          },
          {
            t: 2,
            req: 'ID and proof of address',
            spot: !0,
            perps: !0,
            wd: 25e3,
            lev: 20,
          },
          {
            t: 3,
            req: 'Enhanced due diligence',
            spot: !0,
            perps: !0,
            wd: 25e4,
            lev: 50,
          },
        ],
        cap: 50,
        caps: {
          Crypto: 50,
          Stocks: 10,
          Indices: 20,
          Commodities: 20,
          Forex: 25,
        },
        regions: [
          ['United States', 'Perps'],
          ['Cuba', 'All products'],
          ['Iran', 'All products'],
          ['North Korea', 'All products'],
          ['Syria', 'All products'],
        ],
        cooldown: 24,
        allowlist: !0,
        review: 1e4,
      };
    var Kx = (U.dvHooks || Tj).filter(function (l) {
        return l.env === kt
      }),
      Aj = U.dvTeam || qh,
      $x = U.dvPol || _x,
      mg = U.dvPolD || $x,
      e1 = !!U.dvPolD && JSON.stringify(U.dvPolD) !== JSON.stringify($x),
      Dd = U.dvThr == null ? 25e3 : U.dvThr,
      _h = U.dvApvRoles || {
        Owner: !0,
        Admin: !1,
        Finance: !0,
      },
      t1 = (U.dvSk4 || {})[kt] || (Vt ? '4f2a' : 'c81b'),
      pg = 'pk_' + kt + '_51HqLm' + (Vt ? 'X7c9Tz' : 'Q2r8Vd') + 'Halo',
      v0 = 'sk_' + kt + '_51HqLm' + (Vt ? 'Ra93Kp' : 'Ty41Gs') + 'Nv0e' + t1,
      vg = 'sk_' + kt + '_••••••••••••' + t1,
      Ej = [
        'ada',
        'tunde',
        'mira',
        'leo',
        'sana',
        'kofi',
        'ivy',
        'nate',
        'zara',
        'omar',
        'lena',
        'yuki',
        'ravi',
        'eli',
        'noor',
        'theo',
        'maya',
        'femi',
        'jon',
        'aisha',
        'chidi',
        'pia',
        'rex',
        'uma',
      ],
      jg = [
        ['NG', 'Nigeria'],
        ['GB', 'United Kingdom'],
        ['PT', 'Portugal'],
        ['TH', 'Thailand'],
        ['DE', 'Germany'],
        ['BR', 'Brazil'],
        ['AE', 'United Arab Emirates'],
        ['SG', 'Singapore'],
        ['KE', 'Kenya'],
        ['FR', 'France'],
        ['MX', 'Mexico'],
        ['JP', 'Japan'],
      ],
      rQ = (function () {
        for (var l = createSeededRandom(hashString('dvu' + kt)), o = [], B = Vt ? 46 : 18, Q = 0; Q < B; Q++) {
          var p = Ej[Math.floor(l() * Ej.length)],
            c = jg[Math.floor(l() * jg.length)],
            v = l(),
            j = v < 0.1 ? 0 : v < 0.32 ? 1 : v < 0.86 ? 2 : 3,
            b = j === 0 ? 0 : Math.pow(l(), 2.4) * (Vt ? 14e4 : 8e3),
            D = b * (1.5 + l() * 28),
            L = Vt && Q === 3 ? 'frozen' : l() < 0.07 ? 'review' : 'active',
            T = p + '.' + (10 + Math.floor(l() * 89))
          o.push({
            id:
              'usr_' +
              hashString(T + Q + kt)
                .toString(36)
                .slice(0, 6),
            handle: T,
            cc: c[0],
            country: c[1],
            tier: j,
            bal: b,
            vol: D,
            st: L,
            joined: ht - Math.floor(l() * 220) * hn - Math.floor(l() * 20) * $s,
            last: ht - Math.floor(Math.pow(l(), 3) * 14 * hn),
          })
        }
        return o
      })();
    var Kh = [
        ['Arbitrum', 184e4],
        ['Hyperliquid L1', 125e4],
        ['Base', 92e4],
        ['Solana', 61e4],
        ['Ethereum', 38e4],
      ],
      ii = Vt ? 1 : 0.01,
      pM = (function () {
        for (
          var l = createSeededRandom(hashString('dvtx' + kt)),
            o = [],
            B = [
              ['Deposit', 0.5],
              ['Withdrawal', 0.3],
              ['Fee sweep', 0.12],
              ['Rebalance', 0.08],
            ],
            Q = 0;
          Q < 14;
          Q++
        ) {
          for (var p = l(), c = 0, v = B[0][0], j = 0; j < B.length; j++)
            if (((c += B[j][1]), p <= c)) {
              v = B[j][0]
              break
            }
          o.push({
            id: 'tx' + Q,
            kind: v,
            amt: (v === 'Rebalance' ? 6e4 : v === 'Fee sweep' ? 18e3 : 9e3) * (0.3 + l() * 2.2) * ii,
            net: Kh[Math.floor(l() * Kh.length)][0],
            st: Q === 1 ? 'Pending' : 'Completed',
            at: ht - (Q * 2.7 + l() * 2) * $s,
          })
        }
        return o
      })(),
      vM = (U.dvTx || [])
        .filter(function (l) {
          return l.env === kt
        })
        .concat(pM),
      a1 = (U.dvAppr || iQ).filter(function (l) {
        return l.env === kt && !l.done && l.cat !== 'trade'
      }),
      jM = (U.dvAppr || iQ).filter(function (l) {
        return l.env === kt && !l.done && l.agent
      }).length,
      Rj = a1.length,
      $h = Kx.filter(function (l) {
        return l.status === 'failing'
      }).length,
      O = {
        env: kt,
        isLive: Vt,
        isTest: !Vt,
        app: Yn,
        appInit: Yn.charAt(0).toUpperCase(),
        title: mM,
        help: hg[Mn] || '',
        page: Mn,
        shellCls: 'dv' + (Vt ? ' is-live' : ' is-test'),
        envTest: {
          cls: 'dv-env-o' + (Vt ? '' : ' is-on'),
          pressed: Vt ? 'false' : 'true',
          pick: function () {
            s.setState({
              dvEnv: 'test',
              ddOpen: null,
              dvHookOpen: null,
              dvRevealSk: !1,
            })
          },
        },
        envLive: {
          cls: 'dv-env-o' + (Vt ? ' is-on' : ''),
          pressed: Vt ? 'true' : 'false',
          pick: function () {
            s.setState({
              dvEnv: 'live',
              ddOpen: null,
              dvHookOpen: null,
              dvRevealSk: !1,
            })
          },
        },
        groups: ug.map(function (l) {
          return {
            title: l[0],
            items: l[1].map(function (o) {
              var B = o[0] === Mn,
                Q = o[0] === 'treasury' ? Rj : o[0] === 'webhooks' ? $h : o[0] === 'agents' ? jM : 0
              return {
                label: o[1],
                ic: hM[o[0]],
                cls: 'dv-nav-i' + (B ? ' is-on' : ''),
                cur: B ? 'page' : 'false',
                badge: Q ? String(Q) : '',
                hasBadge: !!Q,
                badgeCls: 'dv-badge' + (o[0] === 'webhooks' ? ' bad' : ''),
                go: function () {
                  if (
                    (s.setState({
                      dvPage: o[0],
                      ddOpen: null,
                      dvHookOpen: null,
                      dvEdit: null,
                      dvPolEdit: null,
                      dvPolD: null,
                      dvApvD: null,
                      dvNameDraft: null,
                      dvSecEdit: null,
                      dvSecD: null,
                      dvDomAdd: !1,
                      dvOrgMenu: !1,
                      dvAgent: null,
                      dvAgEdit: null,
                      dvAgD: null,
                      dvMcpEdit: !1,
                      dvMcpD: null,
                      dvKit: null,
                      kitHexD: null,
                      dvCpEdit: null,
                      dvCpD: null,
                    }),
                    typeof window < 'u')
                  ) {
                    var p = document.querySelector('.dv-main')
                    p && (p.scrollTop = 0)
                  }
                },
              }
            }),
          }
        }),
        pOverview: Mn === 'overview',
        pAnalytics: Mn === 'analytics',
        pMarkets: Mn === 'markets',
        pUsers: Mn === 'users',
        pTreasury: Mn === 'treasury',
        pPolicies: Mn === 'policies',
        pKeys: Mn === 'keys',
        pWebhooks: Mn === 'webhooks',
        pLogs: Mn === 'logs',
        openDocs: function () {
          try {
            window.open('https://docs.ultrafinance.xyz/api-reference', '_blank', 'noopener')
          } catch {}
          Ee('Opening docs.ultrafinance.xyz')
        },
        pAgents: Mn === 'agents',
        pMcp: Mn === 'mcp',
        pTeam: Mn === 'team',
        pSecurity: Mn === 'security',
        pSettings: Mn === 'settings',
        pCopy: Mn === 'copy',
        pKits: Mn === 'kits',
      };
    ;(O.flat = [].concat.apply(
      [],
      O.groups.map(function (l) {
        return l.items
      }),
    ));
    ;(O.cp = (function () {
        var l = {
            on: !0,
            perf: 20,
            leadShare: 70,
            sub: 0,
            mgmt: 0,
            settle: 'monthly',
            leaderSets: !0,
            perfMax: 30,
            tier: '2',
            age: 30,
            equity: 1e3,
            vol: 5e4,
            dd: 35,
            approve: 'manual',
            pPerps: !0,
            pSpot: !0,
            pPred: !1,
            mProp: !0,
            mRatio: !0,
            mFixed: !1,
            minCopy: 50,
            maxAlloc: 25,
            maxLeaders: 5,
            maxLev: 10,
            slip: 30,
            stop: 40,
            cap: 5e5,
          },
          o = Object.assign({}, l, U.dvCp || {}),
          B = U.dvCpD || o,
          Q = (Mn === 'copy' && U.dvCpEdit) || null,
          p = !!U.dvCpD && JSON.stringify(U.dvCpD) !== JSON.stringify(o),
          c = function (Qe) {
            var ne = parseFloat(String(Qe).replace(/[^0-9.]/g, ''))
            return isFinite(ne) ? ne : 0
          },
          v = function (Qe) {
            var ne = Object.assign({}, s.state.dvCpD || o)
            ;(Qe(ne),
              s.setState({
                dvCpD: ne,
              }))
          },
          j = function (Qe) {
            return Number(Qe).toLocaleString('en-US')
          },
          b = [
            [
              'fees',
              'Fees',
              'You decide what copying costs and who earns it. Fees are worked out per copier and move from their account to the trader and to your treasury.',
              [
                [
                  'perf',
                  'Performance fee (%)',
                  'A share of a copier’s profit, charged only above their previous peak.',
                  'num',
                ],
                ['leadShare', 'Trader share of the fee (%)', 'The rest stays with you.', 'num'],
                ['sub', 'Subscription (USD per month)', 'A flat price to follow one trader. 0 turns it off.', 'num'],
                [
                  'mgmt',
                  'Management fee (% per year)',
                  'Charged on the amount copying, whatever the result. 0 turns it off.',
                  'num',
                ],
                [
                  'settle',
                  'Settlement',
                  'When fees move.',
                  'dd',
                  [
                    ['weekly', 'Weekly'],
                    ['monthly', 'Monthly'],
                    ['close', 'When a copy ends'],
                  ],
                ],
                [
                  'leaderSets',
                  'Traders set their own fee',
                  'Each trader picks a performance fee up to your maximum.',
                  'sw',
                ],
                ['perfMax', 'Maximum a trader can set (%)', 'Applies when traders set their own fee.', 'num'],
              ],
            ],
            [
              'lead',
              'Who Can Be Copied',
              'A customer has to pass every line here before others can copy them. You can still pause anyone by hand.',
              [
                [
                  'tier',
                  'Minimum KYC tier',
                  'Set in Policies.',
                  'dd',
                  [
                    ['1', 'Tier 1'],
                    ['2', 'Tier 2'],
                    ['3', 'Tier 3'],
                  ],
                ],
                ['age', 'Account age (days)', 'How long they have traded with you.', 'num'],
                ['equity', 'Minimum equity (USD)', 'Their own money in the account.', 'num'],
                ['vol', '30d volume (USD)', 'Enough history to judge.', 'num'],
                [
                  'dd',
                  'Pause above drawdown (%)',
                  'A trader who falls this far from their peak is paused until you review them.',
                  'num',
                ],
                [
                  'approve',
                  'New traders',
                  'Whether someone who qualifies is listed straight away.',
                  'dd',
                  [
                    ['auto', 'Listed automatically'],
                    ['manual', 'Wait for review'],
                  ],
                ],
              ],
            ],
            [
              'guard',
              'Copier Protection',
              'Limits on every copy. A copier can set tighter limits for themselves, never looser.',
              [
                ['pPerps', 'Copy perps', 'Leverage is capped below.', 'sw'],
                ['pSpot', 'Copy spot', 'Buys and sells of the same asset.', 'sw'],
                ['pPred', 'Copy prediction markets', 'The copier buys the same side of the same question.', 'sw'],
                [
                  'mProp',
                  'Mode: share of equity',
                  'A trader risking 5% of their account risks 5% of the amount copying.',
                  'sw',
                ],
                ['mRatio', 'Mode: fixed ratio', 'Every order is copied at a set multiple of the trader’s size.', 'sw'],
                ['mFixed', 'Mode: fixed amount', 'Every order is copied at the same USD size.', 'sw'],
                ['minCopy', 'Minimum to start (USD)', 'The smallest amount a customer can put behind a trader.', 'num'],
                [
                  'maxAlloc',
                  'Most behind one trader (% of equity)',
                  'Keeps a customer from putting everything on one person.',
                  'num',
                ],
                ['maxLeaders', 'Traders one customer can copy', 'At the same time.', 'num'],
                ['maxLev', 'Highest leverage copied (x)', 'Orders above this are scaled down to it.', 'num'],
                [
                  'slip',
                  'Skip above slippage (bps)',
                  'If the copier would fill this much worse than the trader, the order is skipped and they are told why.',
                  'num',
                ],
                [
                  'stop',
                  'Stop copying at loss (%)',
                  'A copy ends itself when it has lost this much of the amount behind it.',
                  'num',
                ],
                ['cap', 'Most that can copy one trader (USD)', 'New copiers wait once a trader is full.', 'num'],
              ],
            ],
          ],
          D = [
            ['northwind', 'cus_8fK2pQ', 'Perps', 318, 842300, 42.8, 6.2, 18420, 'listed'],
            ['ayo.fx', 'cus_Zr41mN', 'Spot', 451, 611900, 27.9, 4.1, 9640, 'listed'],
            ['delta.nine', 'cus_c7Wd0a', 'Perps, Spot', 204, 498200, 31.4, 9.8, 12110, 'listed'],
            ['quietcarry', 'cus_Lm3x9T', 'Spot', 388, 402700, 12.8, 2.2, 3980, 'listed'],
            ['lumen', 'cus_Qe82hB', 'Predictions', 127, 96400, 19.6, 3.4, 1420, 'listed'],
            ['saito', 'cus_1yVb6K', 'Perps', 96, 188300, 16.2, 7.7, 2260, 'listed'],
            ['halcyon', 'cus_Tn55uE', 'Perps', 61, 74900, -4.6, 22.4, 310, 'paused'],
            ['m.okafor', 'cus_d0Pz7R', 'Spot, Predictions', 0, 0, 9.1, 5, 0, 'review'],
            ['kestrel', 'cus_Hs29wC', 'Perps', 0, 0, 14.7, 11.3, 0, 'review'],
            ['brightside', 'cus_a4Jq8M', 'Spot', 44, 51200, 6.3, 3.9, 480, 'listed'],
          ],
          L = U.dvCpLead || {},
          T = function (Qe, ne, We, Nt) {
            return function () {
              var Re = Object.assign({}, s.state.dvCpLead || {})
              ;((Re[Qe] = ne),
                wt(
                  {
                    dvCpLead: Re,
                  },
                  We,
                  Qe,
                  Nt,
                ))
            }
          },
          W = {
            listed: 'Listed',
            paused: 'Paused',
            review: 'In review',
          },
          S = D.map(function (Qe) {
            var ne = L[Qe[1]] || Qe[8],
              We = ne === 'review'
            return {
              alias: Qe[0],
              cid: Qe[1],
              products: Qe[2],
              copiers: j(Qe[3]),
              aum: j(Qe[4]),
              ret: (Qe[5] > 0 ? '+' : '') + Qe[5].toFixed(1),
              dd: Qe[6].toFixed(1),
              fees: j(Qe[7]),
              status: W[ne],
              stCls: ne === 'listed' ? '' : 'dv-muted',
              actLbl: We ? 'Approve' : ne === 'paused' ? 'Resume' : 'Pause',
              actCls: 'btn sm' + (We ? ' btn-primary' : ''),
              act: We
                ? T(Qe[1], 'listed', 'copy.trader_approved', Qe[0] + ' is listed.')
                : ne === 'paused'
                  ? T(Qe[1], 'listed', 'copy.trader_resumed', Qe[0] + ' is listed again.')
                  : T(Qe[1], 'paused', 'copy.trader_paused', Qe[0] + ' is paused. Copiers keep their positions.'),
            }
          }),
          Y = p0('cpl', S, [
            ['Trader', 'alias'],
            ['Copiers', 'copiers', -1],
            ['Copying (USD)', 'aum', -1],
            ['Return, 30d (%)', 'ret', -1],
            ['Drawdown (%)', 'dd', -1],
            ['Fees (USD)', 'fees', -1],
            ['Status', 'status'],
            ['', ''],
          ]),
          de = D.filter(function (Qe) {
            return (L[Qe[1]] || Qe[8]) === 'listed'
          }),
          ue = de.reduce(function (Qe, ne) {
            return Qe + ne[3]
          }, 0),
          J = de.reduce(function (Qe, ne) {
            return Qe + ne[4]
          }, 0),
          Ne = D.filter(function (Qe) {
            return (L[Qe[1]] || Qe[8]) === 'review'
          }).length,
          ce = function (Qe, ne) {
            return function (We) {
              var Nt = We[0],
                Re = We[3],
                K = B[Nt],
                he =
                  Re === 'sw'
                    ? K
                      ? 'On'
                      : 'Off'
                    : Re === 'dd'
                      ? (We[4].filter(function (le) {
                          return le[0] === K
                        })[0] || We[4][0])[1]
                      : j(K)
              return {
                label: We[1],
                help: We[2],
                txt: he,
                view: !ne,
                edNum: ne && Re === 'num',
                edSw: ne && Re === 'sw',
                edDd: ne && Re === 'dd',
                val: String(K),
                sw: br(!!K),
                onNum: function (le) {
                  var et = le.target.value
                  v(function (ot) {
                    ot[Nt] = c(et)
                  })
                },
                toggle: function () {
                  v(function (le) {
                    le[Nt] = !le[Nt]
                  })
                },
                dd:
                  Re === 'dd'
                    ? el(
                        'cp_' + Nt,
                        We[1],
                        We[4].map(function (le) {
                          return {
                            v: le[0],
                            label: le[1],
                          }
                        }),
                        K,
                        function (le) {
                          v(function (et) {
                            et[Nt] = le
                          })
                        },
                      )
                    : {
                        opts: [],
                      },
              }
            }
          }
        return {
          off: !o.on,
          canOff: Mn === 'copy' && o.on,
          turnOn: function () {
            wt(
              {
                dvCp: Object.assign({}, o, {
                  on: !0,
                }),
              },
              'copy.enabled',
              Yn,
              'Copy trading is on.',
            )
          },
          turnOff: function () {
            wt(
              {
                dvCp: Object.assign({}, o, {
                  on: !1,
                }),
                dvCpD: null,
                dvCpEdit: null,
              },
              'copy.disabled',
              Yn,
              'Copy trading is off. Open positions stay open.',
            )
          },
          kpis: [
            {
              label: 'Traders',
              help: 'Customers other customers can copy right now.',
              value: String(de.length),
              sub: Ne ? Ne + ' waiting for review' : 'None waiting for review',
            },
            {
              label: 'Copiers',
              help: 'Customers copying at least one trader.',
              value: j(ue),
              sub: '+86 in 7 days',
            },
            {
              label: 'Copying (USD)',
              help: 'Money customers have put behind traders. It stays in each copier’s own account.',
              value: formatCompact(J),
              sub: 'Across ' + de.length + ' traders',
            },
            {
              label: 'Copied Volume, 30d (USD)',
              help: 'Notional of orders placed for copiers. Counts toward your volume like any other order.',
              value: '48.60M',
              sub: '99.2% copied, 0.8% skipped',
            },
          ],
          pager: xU('cpl', Y, 8),
          secs: b.map(function (Qe) {
            var ne = Q === Qe[0]
            return {
              title: Qe[1],
              help: Qe[2],
              cls: 'dv-card cp-sec' + (ne ? ' is-editing' : ''),
              view: !ne,
              on: ne,
              dis: !!Q && !ne,
              edit: function () {
                s.setState({
                  dvCpEdit: Qe[0],
                  dvCpD: null,
                  ddOpen: null,
                })
              },
              rows: Qe[3].map(ce(Qe, ne)),
            }
          }),
          cancel: function () {
            s.setState({
              dvCpEdit: null,
              dvCpD: null,
              ddOpen: null,
            })
          },
          saveDis: !p,
          save: function () {
            wt(
              {
                dvCp: s.state.dvCpD || o,
                dvCpD: null,
                dvCpEdit: null,
                ddOpen: null,
              },
              'copy.settings_updated',
              Yn,
              'Saved. New orders follow these rules.',
            )
          },
          steps: [
            {
              n: '01',
              t: 'A trader’s order fills',
              d: 'On perps, spot or a prediction market. Nothing is copied before the fill is real.',
            },
            {
              n: '02',
              t: 'Each copy is sized',
              d: 'From the copier’s mode and amount, then checked against your limits and theirs. Anything over a limit is skipped with a reason.',
            },
            {
              n: '03',
              t: 'The copier’s own order',
              d: 'Placed from the copier’s own wallet with a key that can trade and cannot withdraw. Money never pools with the trader.',
            },
            {
              n: '04',
              t: 'Fees accrue',
              d: 'Profit is measured against each copier’s previous peak, and fees move on the schedule you set.',
            },
          ],
          api: [
            {
              m: 'POST',
              p: '/v1/copy/traders',
              d: 'List a customer as a trader others can copy, under a public name you choose.',
            },
            {
              m: 'GET',
              p: '/v1/copy/traders',
              d: 'Ranked traders with return, drawdown, win rate and copiers.',
            },
            {
              m: 'POST',
              p: '/v1/copy/follows',
              d: 'Start copying. Takes the mode, the amount and the copier’s own limits.',
            },
            {
              m: 'PATCH',
              p: '/v1/copy/follows/{id}',
              d: 'Change the amount or limits, or pause.',
            },
            {
              m: 'DELETE',
              p: '/v1/copy/follows/{id}',
              d: 'Stop copying, keeping or closing the open positions.',
            },
            {
              m: 'GET',
              p: '/v1/copy/follows/{id}/orders',
              d: 'Every copied order, with its fill and slippage against the trader.',
            },
            {
              m: 'WebSocket',
              p: 'copy.orders',
              d: 'Copied and skipped orders for one customer as they happen.',
            },
            {
              m: 'Webhook',
              p: 'copy.follow.started, copy.order.filled, copy.order.skipped, copy.follow.stopped, copy.fees.settled',
              d: 'Signed events to your endpoints.',
            },
          ],
        }
      })());
    ;(O.kit = (function () {
        var l = U.kitK || {},
          o = Mn === 'kits',
          B =
            o && U.dvKit
              ? kitThemes.filter(function (Be) {
                  return Be.id === U.dvKit
                })[0]
              : null,
          Q = U.kitGX || 'pro',
          p = U.kitGTab || 'kits',
          c = function (Be) {
            var Je = l[Be.id] || {}
            return {
              mode: Je.mode || Be.mode,
              accent: Je.accent || Be.accent,
              ud: Je.ud || Be.ud,
              r: Je.r == null ? Be.r : Je.r,
              den: Je.den || 'comfortable',
              chart: Je.chart || Be.chart,
              x: Je.x || Q,
              p: Je.p || 'perps',
              o: Je.o || Be.o,
            }
          },
          v = function (Be, Je, jt, Zt) {
            var He = Object.assign(c(Be), Zt || {})
            return JSON.stringify({
              k: Be.id,
              d: Je,
              v: jt,
              m: He.mode,
              a: He.accent,
              u: He.ud,
              r: He.r,
              n: He.den,
              c: He.chart,
              x: He.x,
              p: He.p,
              o: He.o,
            })
          },
          j = function (Be, Je) {
            var jt = Object.assign({}, s.state.kitK || {})
            ;((jt[Be] = Object.assign({}, jt[Be] || {}, Je)),
              s.setState({
                kitK: jt,
                ddOpen: null,
              }))
          },
          b = function (Be, Je, jt) {
            return Be.map(function (Zt) {
              var He = Zt[0] === Je
              return {
                label: Zt[1],
                n: Zt[2] || '',
                cls: He ? 'is-on' : '',
                pressed: He ? 'true' : 'false',
                pick: function () {
                  jt(Zt[0])
                },
              }
            })
          },
          D = function (Be, Je) {
            return function () {
              if (
                (s.setState({
                  dvKit: Be,
                  kitView: Je || 'trade',
                  kitDev: 'd',
                  kitTab: 'preview',
                  kitHexD: null,
                  ddOpen: null,
                }),
                typeof document < 'u')
              ) {
                var jt = document.querySelector('.dv-main')
                jt && (jt.scrollTop = 0)
              }
            }
          },
          L = {
            harbor: ['trade', 'trade'],
            citrus: ['trade', 'portfolio'],
            graphite: ['trade', 'trade'],
            signal: ['predict', 'predict'],
            paper: ['trade', 'copy'],
          },
          T = {
            'b-swap': 'harbor',
            'b-book': 'signal',
            'b-ticket': 'graphite',
            'b-lite': 'citrus',
            'b-event': 'harbor',
            'b-chart': 'paper',
            'b-pos': 'signal',
            'b-leader': 'graphite',
          },
          W = {
            isList: !B,
            isDetail: !!B,
            back: function () {
              s.setState({
                dvKit: null,
                ddOpen: null,
                kitHexD: null,
              })
            },
            gx: b(
              [
                ['pro', 'Pro'],
                ['lite', 'Lite'],
              ],
              Q,
              function (Be) {
                s.setState({
                  kitGX: Be,
                })
              },
            ),
            gtabs: b(
              [
                ['kits', 'Kits', String(kitThemes.length)],
                ['blocks', 'Blocks', String(kitBlocks.length)],
              ],
              p,
              function (Be) {
                s.setState({
                  kitGTab: Be,
                })
              },
            ),
            gKits: p === 'kits',
            gBlocks: p === 'blocks',
            tiles: kitThemes.map(function (Be) {
              var Je = L[Be.id]
              return {
                name: Be.name,
                tag: Be.tag,
                aria: 'Open the ' + Be.name + ' kit',
                dSig: v(Be, 'd', Je[0], {
                  x: Q,
                }),
                mSig: v(Be, 'm', Je[1], {
                  x: Q,
                  o: Be.id === 'graphite' ? 'mirror' : Be.o,
                }),
                open: D(Be.id, 'trade'),
              }
            }),
            blocks: kitBlocks.map(function (Be) {
              var Je = kitThemes.filter(function (jt) {
                return jt.id === T[Be[0]]
              })[0]
              return {
                name: Be[1],
                cls: 'kg-tile kg-b' + (Be[0] === 'b-chart' || Be[0] === 'b-pos' ? ' is-w' : ''),
                kit: 'Shown in ' + Je.name,
                aria: 'Open ' + Be[1] + ' in the ' + Je.name + ' kit',
                sig: v(Je, 'd', Be[0]),
                open: D(Je.id, Be[0]),
              }
            }),
            d: {
              knobs: [],
              view: {
                opts: [],
              },
              target: {
                opts: [],
              },
              devs: [],
              tabs: [],
              box: [],
              parts: [],
            },
          }
        if (!B) return W
        var S = B,
          Y = c(S),
          de = U.kitView || 'trade',
          ue = de.indexOf('b-') === 0,
          J = ue ? 'd' : U.kitDev || 'd',
          Ne = U.kitTab || 'preview',
          ce = U.kitTarget || 'shadcn',
          Qe = !U.kitPanelOff,
          ne = U.kitHexD != null ? U.kitHexD : Y.accent,
          We = ['#7c8cf0', '#2a43ff', '#3b9eea', '#7be38a', '#2f6b55', '#f5a524', '#ef5da8', '#f4f4f0'],
          Nt = de === 'trade' || de === 'b-ticket' || de === 'b-lite' || de === 'b-chart' || de === 'b-pos',
          Re = !ue && (de === 'trade' || de === 'predict'),
          K = [
            {
              label: 'Experience',
              isSeg: !0,
              opts: b(
                [
                  ['pro', 'Pro'],
                  ['lite', 'Lite'],
                ],
                Y.x,
                function (Be) {
                  j(S.id, {
                    x: Be,
                  })
                },
              ),
            },
          ]
        ;(Nt &&
          K.push({
            label: 'Product',
            isSeg: !0,
            opts: b(
              [
                ['perps', 'Perps'],
                ['spot', 'Spot'],
              ],
              Y.p,
              function (Be) {
                j(S.id, {
                  p: Be,
                })
              },
            ),
          }),
          Re &&
            K.push({
              label: 'Layout',
              isDd: !0,
              dd: el(
                'kitO',
                'Layout',
                J === 'm'
                  ? [
                      {
                        v: 'classic',
                        label: 'Chart, then book',
                      },
                      {
                        v: 'mirror',
                        label: 'Ticket beside book',
                      },
                      {
                        v: 'wide',
                        label: 'Chart first',
                      },
                    ]
                  : [
                      {
                        v: 'classic',
                        label: 'Ticket right',
                      },
                      {
                        v: 'mirror',
                        label: 'Ticket left',
                      },
                      {
                        v: 'wide',
                        label: 'Wide chart',
                      },
                    ],
                Y.o,
                function (Be) {
                  j(S.id, {
                    o: Be,
                  })
                },
              ),
            }),
          K.push({
            label: 'Mode',
            isSeg: !0,
            opts: b(
              [
                ['dark', 'Dark'],
                ['light', 'Light'],
              ],
              Y.mode,
              function (Be) {
                j(S.id, {
                  mode: Be,
                })
              },
            ),
          }),
          K.push({
            label: 'Accent',
            isColor: !0,
            hex: ne,
            onHex: function (Be) {
              var Je = Be.target.value,
                jt = normalizeHexColor(Je),
                Zt = {
                  kitHexD: Je,
                }
              if (jt) {
                var He = Object.assign({}, s.state.kitK || {})
                ;((He[S.id] = Object.assign({}, He[S.id] || {}, {
                  accent: jt,
                })),
                  (Zt.kitK = He))
              }
              s.setState(Zt)
            },
            sws: We.map(function (Be) {
              var Je = Be === Y.accent
              return {
                c: Be,
                cls: 'kn-s' + (Je ? ' is-on' : ''),
                pressed: Je ? 'true' : 'false',
                pick: function () {
                  ;(s.setState({
                    kitHexD: null,
                  }),
                    j(S.id, {
                      accent: Be,
                    }))
                },
              }
            }),
          }),
          K.push({
            label: 'Up and down',
            isDd: !0,
            dd: el(
              'kitUd',
              'Up and down colours',
              [
                {
                  v: 'gr',
                  label: 'Green and red',
                },
                {
                  v: 'br',
                  label: 'Blue and red',
                },
                {
                  v: 'to',
                  label: 'Teal and orange',
                },
                {
                  v: 'ag',
                  label: 'Accent and grey',
                },
              ],
              Y.ud,
              function (Be) {
                j(S.id, {
                  ud: Be,
                })
              },
            ),
          }),
          K.push({
            label: 'Chart',
            isSeg: !0,
            opts: b(
              [
                ['candles', 'Candles'],
                ['line', 'Line'],
              ],
              Y.chart,
              function (Be) {
                j(S.id, {
                  chart: Be,
                })
              },
            ),
          }),
          K.push({
            label: 'Corner',
            isRange: !0,
            val: String(Y.r),
            txt: Y.r + 'px',
            fill: ((Y.r / 28) * 100).toFixed(0),
            onRange: function (Be) {
              j(S.id, {
                r: Math.max(0, Math.min(28, parseInt(Be.target.value, 10) || 0)),
              })
            },
          }),
          K.push({
            label: 'Density',
            isSeg: !0,
            opts: b(
              [
                ['comfortable', 'Roomy'],
                ['compact', 'Compact'],
              ],
              Y.den,
              function (Be) {
                j(S.id, {
                  den: Be,
                })
              },
            ),
          }),
          K.forEach(function (Be) {
            ;((Be.cls = 'kn' + (Be.isColor ? ' kn-c' : Be.isRange ? ' kn-r' : '')),
              (Be.isSeg = !!Be.isSeg),
              (Be.isDd = !!Be.isDd),
              (Be.isRange = !!Be.isRange),
              (Be.isColor = !!Be.isColor),
              Be.dd ||
                (Be.dd = {
                  opts: [],
                }),
              Be.opts || (Be.opts = []),
              Be.sws || (Be.sws = []))
          }))
        var he = buildKitInstallGuide(S, Y, ce),
          le = (kitFrameworks.filter(function (Be) {
            return Be[0] === ce
          })[0] || kitFrameworks[0])[1],
          et = he.parts.map(function (Be) {
            return {
              t: Be.t,
              s: Be.s,
              c: Be.c,
              aria: 'Copy ' + Be.t.toLowerCase(),
              copy: Ms(Be.c, Be.t + ' copied'),
            }
          }),
          ot = he.install.replace(
            `
`,
            ' && ',
          )
        return (
          (W.d = {
            cls: 'kd' + (Qe ? '' : ' is-wide'),
            name: S.name,
            tag: S.tag,
            knobs: K,
            panelOn: Qe,
            panelLbl: Qe ? 'Hide controls' : 'Show controls',
            togglePanel: function () {
              s.setState({
                kitPanelOff: Qe,
                ddOpen: null,
              })
            },
            view: el(
              'kitView',
              'Screen',
              kitPages.concat(kitBlocks).map(function (Be) {
                return {
                  v: Be[0],
                  label: Be[0].indexOf('b-') === 0 ? 'Block: ' + Be[1] : Be[1],
                }
              }),
              de,
              function (Be) {
                s.setState({
                  kitView: Be,
                })
              },
            ),
            hasDev: !ue,
            devs: b(
              [
                ['d', 'Desktop'],
                ['m', 'Mobile'],
              ],
              J,
              function (Be) {
                s.setState({
                  kitDev: Be,
                })
              },
            ),
            tabs: b(
              [
                ['preview', 'Preview'],
                ['code', 'Code'],
              ],
              Ne,
              function (Be) {
                s.setState({
                  kitTab: Be,
                  ddOpen: null,
                })
              },
            ),
            isPreview: Ne === 'preview',
            isCode: Ne === 'code',
            sig: v(S, J, de),
            fit: ue ? 'in' : J === 'm' ? 'h' : 'w',
            mCls: 'kd-m' + (ue ? ' is-b' : J === 'm' ? ' is-m' : ''),
            parts: et,
            target: el(
              'kitTarget',
              'Install target',
              kitFrameworks.map(function (Be) {
                return {
                  v: Be[0],
                  label: Be[1],
                }
              }),
              ce,
              function (Be) {
                s.setState({
                  kitTarget: Be,
                })
              },
            ),
            copyInstall: Ms(ot, le + ' install command copied'),
            resetDis: !l[S.id] || !Object.keys(l[S.id]).length,
            reset: function () {
              var Be = Object.assign({}, s.state.kitK || {})
              ;(delete Be[S.id],
                s.setState({
                  kitK: Be,
                  kitHexD: null,
                  ddOpen: null,
                }),
                Ee(S.name + ' is back to its defaults.'))
            },
            box: [
              {
                k: 'Screens',
                v: 'Terminal, Predictions, Markets, Portfolio, Swap and Copy Trading, each for desktop and mobile',
              },
              {
                k: 'Products',
                v: 'Perps, spot and prediction markets',
              },
              {
                k: 'Experiences',
                v: 'Pro with an order book and order types, and Lite with an amount and one tap',
              },
              {
                k: 'Layouts',
                v: 'Ticket right, ticket left or wide chart on desktop, and three arrangements on mobile',
              },
              {
                k: 'Targets',
                v: kitFrameworks
                  .map(function (Be) {
                    return Be[1]
                  })
                  .join(', '),
              },
              {
                k: 'Data',
                v: 'REST and WebSockets with your publishable key. No SDK underneath.',
              },
            ],
          }),
          W
        )
      })());
    ;(O.kit.isDetail && ((O.title = O.kit.d.name), (O.help = O.kit.d.tag + ' ' + hg.kits)));
    ;((function () {
        for (
          var l = U.dvOvProd || 'all',
            o = l === 'perps',
            B = l === 'spot',
            Q = createSeededRandom(hashString('dvov' + kt)),
            p = [],
            c = 0,
            v = Vt ? 1 : 0.01,
            j = 0;
          j < 30;
          j++
        ) {
          var b = (9e6 + Q() * 7e6) * (0.6 + j / 45) * v,
            D = (2e6 + Q() * 3e6) * (0.6 + j / 60) * v
          ;(p.push([b, D]), (c = Math.max(c, b + D)))
        }
        var L = '',
          T = '',
          W = 1e3 / 30
        ;(o &&
          (c = p.reduce(function (Te, Ze) {
            return Math.max(Te, Ze[0])
          }, 0)),
          B &&
            (c = p.reduce(function (Te, Ze) {
              return Math.max(Te, Ze[1])
            }, 0)))
        var S = function (Te, Ze, $t, q, Ke) {
          if (q <= 0.2) return ''
          var Ta = $t - q,
            Ha = Ze - Te,
            Fs = Ke ? Math.min(4, Ha / 2, q) : 0
          return Fs
            ? 'M' +
                Te.toFixed(1) +
                ' ' +
                $t.toFixed(1) +
                'V' +
                (Ta + Fs).toFixed(1) +
                'Q' +
                Te.toFixed(1) +
                ' ' +
                Ta.toFixed(1) +
                ' ' +
                (Te + Fs).toFixed(1) +
                ' ' +
                Ta.toFixed(1) +
                'H' +
                (Ze - Fs).toFixed(1) +
                'Q' +
                Ze.toFixed(1) +
                ' ' +
                Ta.toFixed(1) +
                ' ' +
                Ze.toFixed(1) +
                ' ' +
                (Ta + Fs).toFixed(1) +
                'V' +
                $t.toFixed(1) +
                'Z'
            : 'M' +
                Te.toFixed(1) +
                ' ' +
                $t.toFixed(1) +
                'V' +
                Ta.toFixed(1) +
                'H' +
                Ze.toFixed(1) +
                'V' +
                $t.toFixed(1) +
                'Z'
        }
        p.forEach(function (Te, Ze) {
          var $t = Ze * W + 4,
            q = (Ze + 1) * W - 4,
            Ke = B ? 0 : (Te[0] / c) * 180,
            Ta = o ? 0 : (Te[1] / c) * 180
          ;((L += S($t, q, 200, Ke, Ta <= 0.2)), (T += S($t, q, 200 - Ke - 3, Ta, !0)))
        })
        var Y = p[29],
          de = Y[0],
          ue = Y[1],
          J = o ? de : B ? ue : de + ue,
          Ne = p[28],
          ce = o ? Ne[0] : B ? Ne[1] : Ne[0] + Ne[1],
          Qe =
            Kh.reduce(function (Te, Ze) {
              return Te + Ze[1]
            }, 0) * ii,
          ne = Qe * 0.58,
          We = Qe - ne,
          Nt = o ? We : B ? ne : Qe,
          Re = Vt ? 2841 : 38,
          K = Math.round(Re * 0.63),
          he = Re - K,
          le = o ? K : B ? he : Re,
          et = de * 42e-5,
          ot = ue * 3e-4,
          Be = o ? et : B ? ot : et + ot,
          Je = de + ue ? (de / (de + ue)) * 100 : 0,
          jt = 100 - Je,
          Zt = et + ot ? (et / (et + ot)) * 100 : 0
        p.reduce(function (Te, Ze) {
          return Te + Ze[0] * 42e-5 + Ze[1] * 3e-4
        }, 0)
        var He = U.dvOvHov,
          Tt = o ? ', on perps' : B ? ', on spot' : ', across perps and spot',
          Yt = !o && !B
        O.ov = {
          prod: [
            ['all', 'All'],
            ['perps', 'Perps'],
            ['spot', 'Spot'],
          ].map(function (Te) {
            var Ze = Te[0] === l
            return {
              label: Te[1],
              cls: 'dv-env-o' + (Ze ? ' is-on' : ''),
              pressed: Ze ? 'true' : 'false',
              pick: function () {
                s.setState({
                  dvOvProd: Te[0],
                })
              },
            }
          }),
          prodNote: o ? 'Perps only' : B ? 'Spot only' : 'Perps and spot',
          onlyP: o,
          onlyS: B,
          bothProd: Yt,
          kpis: [
            {
              label: 'Volume, 24h (USD)',
              help: 'Notional traded by your users in the last 24 hours' + Tt + '.',
              value: Bt(J),
              chg: u0((J / ce - 1) * 100),
              chgCls: J >= ce ? 'up' : 'down',
              sub: 'vs yesterday',
              hasSplit: Yt,
              pct: Je.toFixed(0),
              split: 'Perps ' + Je.toFixed(0) + '%, spot ' + jt.toFixed(0) + '%',
            },
            {
              label: 'Active Users, 24h',
              help: 'Users who placed an order or moved funds in the last 24 hours' + Tt + '.',
              value: Bt(le),
              chg: u0(Vt ? 3.1 : 5.6),
              chgCls: 'up',
              sub: 'vs yesterday',
              hasSplit: Yt,
              pct: ((K / Re) * 100).toFixed(0),
              split: Bt(K) + ' on perps, ' + Bt(he) + ' on spot',
            },
            {
              label: 'Fees, 24h (USD)',
              help: 'Your share of trading fees in the last 24 hours, before sweeps. Perps charge 4.2 bps, spot 3 bps.',
              value: Bt(Be),
              chg: u0((J / ce - 1) * 100),
              chgCls: J >= ce ? 'up' : 'down',
              sub: 'vs yesterday',
              hasSplit: Yt,
              pct: Zt.toFixed(0),
              split: 'Perps ' + Bt(et) + ', spot ' + Bt(ot),
            },
            {
              label: 'Treasury (USD)',
              help: 'Everything held for your app across networks, including user balances, right now.',
              value: Bt(Nt),
              chg: u0(0.4),
              chgCls: 'up',
              sub: 'vs 24h ago',
              hasSplit: Yt,
              pct: ((We / Qe) * 100).toFixed(0),
              split: 'Margin ' + Bt(We) + ', spot ' + Bt(ne),
            },
          ],
          barsP: L,
          barsS: T,
          yTop: '$' + formatCompact(c),
          yMid: '$' + formatCompact(c / 2),
          topVen: (function () {
            var Te = {},
              Ze = []
            ;(B ? spotVenues : o ? perpVenues : perpVenues.concat(spotVenues)).forEach(function (q) {
              Te[q.id] || ((Te[q.id] = 1), Ze.push(q))
            })
            var $t = [38, 29, 22]
            return Ze.slice(0, 3).map(function (q, Ke) {
              return {
                logo: q.logo,
                name: q.name,
                share: $t[Ke] + '%',
              }
            })
          })(),
          topVenMore: (function () {
            var Te = {},
              Ze = 0
            return (
              (B ? spotVenues : o ? perpVenues : perpVenues.concat(spotVenues)).forEach(function ($t) {
                Te[$t.id] || ((Te[$t.id] = 1), Ze++)
              }),
              '+' + (Ze - 3) + ' more'
            )
          })(),
          x: [0, 10, 20, 29].map(function (Te) {
            var Ze = new Date(ht - (29 - Te) * hn)
            return {
              t: qx[Ze.getUTCMonth()] + ' ' + Ze.getUTCDate(),
              x: ((Te / 29) * 100).toFixed(1),
            }
          }),
          total30:
            '$' +
            formatCompact(
              p.reduce(function (Te, Ze) {
                return Te + (B ? 0 : Ze[0]) + (o ? 0 : Ze[1])
              }, 0),
            ),
          lgP: 'dv-lgi' + (B ? ' is-off' : ''),
          lgS: 'dv-lgi' + (o ? ' is-off' : ''),
          hasTip: He != null && He >= 0 && He < 30,
          tipLeft: He != null ? (((He + 0.5) / 30) * 100).toFixed(2) : '0',
          tipSide: He != null && He > 18 ? 'tip-l' : 'tip-r',
          tipDate: He != null && He < 30 ? yr(ht - (29 - He) * hn) : '',
          tipP: He != null && p[He] ? '$' + formatCompact(p[He][0]) : '',
          tipS: He != null && p[He] ? '$' + formatCompact(p[He][1]) : '',
          move: function (Te) {
            var Ze = Te.currentTarget.getBoundingClientRect(),
              $t = Math.max(0, Math.min(29, Math.floor(((Te.clientX - Ze.left) / Ze.width) * 30)))
            s.state.dvOvHov !== $t &&
              s.setState({
                dvOvHov: $t,
              })
          },
          leave: function () {
            s.setState({
              dvOvHov: null,
            })
          },
          health: [
            {
              k: 'Requests, 24h',
              v: Bt(Vt ? 1284330 : 18420),
            },
            {
              k: 'Error Rate (%)',
              v: Vt ? '0.21' : '1.84',
            },
            {
              k: 'Latency, p50 (ms)',
              v: Vt ? '38' : '41',
            },
            {
              k: 'Failed Webhooks, 24h',
              v: String($h ? (Vt ? 14 : 3) : 0),
              cls: $h ? 'down' : '',
            },
          ],
          code:
            `curl https://api.ultrafinance.xyz/v1/orders \\
  -u ` +
            vg.replace(/•+/, '••••') +
            `: \\
  -d market=BTC-PERP \\
  -d side=buy \\
  -d size=250 \\
  -d user=usr_8f2k1x`,
          copyCode: Ms(
            'curl https://api.ultrafinance.xyz/v1/orders -u ' +
              v0 +
              ': -d market=BTC-PERP -d side=buy -d size=250 -d user=usr_8f2k1x',
            'Request copied with your ' + kt + ' secret key',
          ),
          goKeys: function () {
            s.setState({
              dvPage: 'keys',
            })
          },
          goLogs: function () {
            s.setState({
              dvPage: 'logs',
            })
          },
        }
        var Ht = Kx.length > 0,
          La = !!U.dvPol,
          Ga = Aj.length > 6,
          bt = [
            ['Create your app', !0, null],
            ['Copy your test keys', !0, 'keys'],
            ['Choose venues and markets', !0, 'markets'],
            ['Add a webhook endpoint', Ht, 'webhooks'],
            ['Review user policies', La, 'policies'],
            ['Invite your team', Ga, 'team'],
            ['Verify your business', !0, 'settings'],
          ],
          Ja = bt.filter(function (Te) {
            return Te[1]
          }).length
        ;((O.ov.steps = bt.map(function (Te, Ze) {
          return {
            n: String(Ze + 1),
            label: Te[0],
            done: Te[1],
            todo: !Te[1],
            cls: 'dv-step' + (Te[1] ? ' is-done' : ''),
            go: Te[2]
              ? function () {
                  s.setState({
                    dvPage: Te[2],
                  })
                }
              : function () {},
            hasGo: !!Te[2] && !Te[1],
          }
        })),
          (O.ov.stepsDone = Ja + ' of ' + bt.length),
          (O.ov.stepsPct = ((Ja / bt.length) * 100).toFixed(0)),
          (O.ov.allDone = Ja === bt.length))
        var mn = !!U.dvOvDone,
          ze = bt.filter(function (Te) {
            return Te[1]
          }).length
        ;((O.ov.todo = bt
          .filter(function (Te) {
            return !Te[1]
          })
          .map(function (Te) {
            var Ze = bt.indexOf(Te)
            return {
              n: String(Ze + 1),
              label: Te[0],
              go: Te[2]
                ? function () {
                    s.setState({
                      dvPage: Te[2],
                    })
                  }
                : function () {},
            }
          })),
          (O.ov.doneSteps = bt
            .filter(function (Te) {
              return Te[1]
            })
            .map(function (Te) {
              return {
                label: Te[0],
              }
            })),
          (O.ov.showDone = mn),
          (O.ov.doneLabel = mn ? 'Hide completed' : 'Show ' + ze + ' completed'),
          (O.ov.toggleDone = function () {
            s.setState({
              dvOvDone: !s.state.dvOvDone,
            })
          }),
          (O.ov.showSetup = !O.ov.allDone),
          (O.ov.r1Cls = 'dv-ov-r1' + (O.ov.allDone ? ' is-one' : '')),
          (O.ov.showQs = !Vt))
        var Ft = (U.dvAppr || iQ).filter(function (Te) {
            return Te.env === kt && !Te.done && Te.agent
          }).length,
          Gt = function (Te) {
            return function () {
              s.setState({
                dvPage: Te,
              })
            }
          }
        ;((O.ov.attn = []),
          Rj &&
            O.ov.attn.push({
              n: String(Rj),
              text: Rj === 1 ? 'treasury move waiting for approval' : 'treasury moves waiting for approval',
              cta: 'Review',
              go: Gt('treasury'),
              cls: '',
            }),
          Ft &&
            O.ov.attn.push({
              n: String(Ft),
              text: Ft === 1 ? 'agent request waiting for approval' : 'agent requests waiting for approval',
              cta: 'Review',
              go: Gt('agents'),
              cls: '',
            }),
          $h &&
            O.ov.attn.push({
              n: String($h),
              text: $h === 1 ? 'webhook endpoint failing' : 'webhook endpoints failing',
              cta: 'Fix',
              go: Gt('webhooks'),
              cls: 'is-bad',
            }),
          (O.ov.hasAttn = O.ov.attn.length > 0),
          (O.ov.noAttn = !O.ov.hasAttn))
      })());
    ;((function () {
        var l = [
            ['perps', 'Perps', 'Long or short with leverage'],
            ['spot', 'Spot', 'Buy and hold crypto'],
            ['stocks', 'Stocks', 'Tokenized equities, ETFs and indices'],
            ['gold', 'Gold', 'Gold, spot and perpetual'],
            ['fx', 'FX', 'Major currency pairs'],
          ],
          o = function (S) {
            return S.cat === 'Forex'
          },
          B = function (S) {
            return S.cat === 'Stocks' || S.cat === 'Indices'
          },
          Q = function (S) {
            return S.sym === 'XAU'
          },
          p = function (S) {
            var Y = [],
              de = function (J) {
                Y.push({
                  key: 'p:' + J.sym,
                  x: J,
                  sfx: '-PERP',
                  perp: !0,
                  venues:
                    J.venues ||
                    perpVenues.map(function (Ne) {
                      return Ne.id
                    }),
                })
              },
              ue = function (J) {
                Y.push({
                  key: 's:' + J.sym,
                  x: J,
                  sfx: '/USDC',
                  perp: !1,
                  venues:
                    J.venues ||
                    spotVenues.map(function (Ne) {
                      return Ne.id
                    }),
                })
              }
            return (
              S === 'perps' &&
                perpMarkets
                  .filter(function (J) {
                    return !o(J) && !B(J) && !Q(J)
                  })
                  .forEach(de),
              S === 'spot' &&
                spotMarkets
                  .filter(function (J) {
                    return J.cat === 'Crypto'
                  })
                  .forEach(ue),
              S === 'stocks' && (perpMarkets.filter(B).forEach(de), spotMarkets.filter(B).forEach(ue)),
              S === 'gold' && (perpMarkets.filter(Q).forEach(de), spotMarkets.filter(Q).forEach(ue)),
              S === 'fx' && (perpMarkets.filter(o).forEach(de), spotMarkets.filter(o).forEach(ue)),
              Y
            )
          },
          c = U.dvUnl || {
            'p:PEPE': !0,
            's:PEPE': !0,
            'p:DOGE': !0,
          },
          v = U.dvProdOff || {
            fx: !0,
          },
          j = U.dvRoute || {}
        O.mk = {
          prods: l.map(function (S) {
            var Y = p(S[0]),
              de = {}
            Y.forEach(function (Qe) {
              Qe.venues.forEach(function (ne) {
                de[ne] = !0
              })
            })
            var ue = [
                {
                  v: 'smart',
                  label: 'Smart routing',
                },
              ].concat(
                Object.keys(de).map(function (Qe) {
                  return {
                    v: Qe,
                    label: Yc(Qe).name,
                  }
                }),
              ),
              J = !v[S[0]],
              Ne = j[S[0]] || 'smart',
              ce = Y.filter(function (Qe) {
                return !c[Qe.key]
              }).length
            return {
              id: S[0],
              name: S[1],
              sub: S[2],
              on: J,
              sw: br(J),
              rowCls: 'dv-prod' + (J ? '' : ' is-off'),
              count: ce + ' of ' + Y.length + ' listed',
              logos: Object.keys(de)
                .slice(0, 5)
                .map(function (Qe) {
                  return {
                    logo: Yc(Qe).logo,
                    name: Yc(Qe).name,
                  }
                }),
              toggle: function () {
                var Qe = Object.assign({}, v)
                ;((Qe[S[0]] = J),
                  wt(
                    {
                      dvProdOff: Qe,
                    },
                    J ? 'Disabled product' : 'Enabled product',
                    S[1],
                    S[1] + (J ? ' is off for your users.' : ' is on for your users.'),
                  ))
              },
              venue: el('dv-route-' + S[0], S[1] + ' venue', ue, Ne, function (Qe) {
                var ne = Object.assign({}, j)
                ;((ne[S[0]] = Qe),
                  wt(
                    {
                      dvRoute: ne,
                    },
                    'Changed venue',
                    S[1] + ' to ' + (Qe === 'smart' ? 'Smart routing' : Yc(Qe).name),
                    S[1] + ' now routes to ' + (Qe === 'smart' ? 'the best venue for each order.' : Yc(Qe).name + '.'),
                  ))
              }),
            }
          }),
        }
        var b = U.dvMProd || 'perps',
          D = (U.dvMQ || '').trim().toLowerCase(),
          L = $x,
          T = p(b)
            .filter(function (S) {
              return !D || (S.x.sym + ' ' + S.x.name).toLowerCase().indexOf(D) > -1
            })
            .map(function (S) {
              var Y = !c[S.key],
                de = S.perp ? Math.min(S.x.max, L.caps[S.x.cat] || L.cap, L.cap) : 1
              return {
                sym: S.x.sym + S.sfx,
                name: S.x.name,
                logo: logos[S.x.sym.toLowerCase()],
                cat: S.x.cat,
                kind: S.perp ? 'Perps' : 'Spot',
                vlogos: S.venues.slice(0, 5).map(function (ue) {
                  return {
                    logo: Yc(ue).logo,
                    name: Yc(ue).name,
                  }
                }),
                vmore: S.venues.length > 5 ? '+' + (S.venues.length - 5) : '',
                lev: S.perp ? String(de) : '-',
                vol: formatCompact(parseCompactUsd(S.x.vol)),
                sw: br(Y),
                rowCls: 'dv-tr' + (Y ? '' : ' is-muted'),
                s_sym: S.x.sym + S.sfx,
                s_cat: S.x.cat,
                s_ven: S.venues.length,
                s_lev: S.perp ? de : 0,
                s_vol: parseCompactUsd(S.x.vol),
                s_on: Y ? 1 : 0,
                toggle: function () {
                  var ue = Object.assign({}, c)
                  ;(Y ? (ue[S.key] = !0) : delete ue[S.key],
                    wt(
                      {
                        dvUnl: ue,
                      },
                      Y ? 'Delisted market' : 'Listed market',
                      S.x.sym + S.sfx,
                      S.x.sym + S.sfx + (Y ? ' is hidden from your users.' : ' is live for your users.'),
                    ))
                },
              }
            })
        O.mk.tabs = l.map(function (S) {
          var Y = S[0] === b
          return {
            label: S[1],
            cls: Y ? 'is-on' : '',
            pressed: Y ? 'true' : 'false',
            pick: function () {
              s.setState({
                dvMProd: S[0],
              })
            },
          }
        })
        var W = Cd('mk', T, [
          [
            'Market',
            'sym',
            function (S) {
              return S.s_sym
            },
          ],
          [
            'Asset Class',
            'cat',
            function (S) {
              return S.s_cat
            },
          ],
          [
            'Venues',
            'ven',
            function (S) {
              return S.s_ven
            },
            -1,
          ],
          [
            'Max Leverage (x)',
            'lev',
            function (S) {
              return S.s_lev
            },
            -1,
          ],
          [
            '24h Volume (USD)',
            'vol',
            function (S) {
              return S.s_vol
            },
            -1,
          ],
          [
            'Listed',
            'on',
            function (S) {
              return S.s_on
            },
            -1,
          ],
        ])
        ;((O.mk.heads = W.heads),
          (O.mk.pager = xU('mk', W.rows, 10)),
          (O.mk.rows = O.mk.pager.rows),
          (O.mk.none = T.length === 0),
          (O.mk.q = U.dvMQ || ''),
          (O.mk.onQ = function (S) {
            s.setState({
              dvMQ: S.target.value,
            })
          }),
          (O.mk.tabName = l.filter(function (S) {
            return S[0] === b
          })[0][1]))
      })());
    ;((function () {
        var l = U.dvUF || 'all',
          o = (U.dvUQ || '').trim().toLowerCase(),
          B = {
            active: 'Active',
            review: 'In review',
            frozen: 'Frozen',
          },
          Q = rQ
            .filter(function (T) {
              return (
                (l === 'all' || T.st === l) &&
                (!o || (T.handle + ' ' + T.id + ' ' + T.country).toLowerCase().indexOf(o) > -1)
              )
            })
            .sort(function (T, W) {
              return W.bal - T.bal
            }),
          p = Q.map(function (T) {
            return {
              id: T.id,
              handle: T.handle,
              av: generateAvatar(T.handle),
              country: T.country,
              flag: m0(T.country),
              cc: T.cc,
              s_tier: T.tier,
              s_bal: T.bal,
              s_vol: T.vol,
              s_joined: T.joined,
              tier: 'Tier ' + T.tier,
              tierCls: 'dv-chip t' + T.tier,
              bal: Ei(T.bal),
              vol: Bt(T.vol),
              st: B[T.st],
              stCls: 'dv-st ' + T.st,
              joined: yr(T.joined),
              open: function () {
                s.setState({
                  dvSheet: 'user',
                  dvF: {
                    uid: T.id,
                  },
                })
              },
            }
          }),
          c = Cd('users', p, [
            [
              'User',
              'handle',
              function (T) {
                return T.handle
              },
            ],
            [
              'Country',
              'country',
              function (T) {
                return T.country
              },
            ],
            [
              'KYC Tier',
              'tier',
              function (T) {
                return T.s_tier
              },
              -1,
            ],
            [
              'Balance (USD)',
              'bal',
              function (T) {
                return T.s_bal
              },
              -1,
            ],
            [
              'Volume, 30d (USD)',
              'vol',
              function (T) {
                return T.s_vol
              },
              -1,
            ],
            [
              'Status',
              'st',
              function (T) {
                return T.st
              },
            ],
            [
              'Joined',
              'joined',
              function (T) {
                return T.s_joined
              },
              -1,
            ],
          ])
        O.usHeads = c.heads
        var v = xU('users', c.rows, 12),
          j = function (T) {
            return rQ.filter(function (W) {
              return W.st === T
            }).length
          }
        O.us = {
          rows: v.rows,
          pager: v,
          heads: c.heads,
          none: p.length === 0,
          q: U.dvUQ || '',
          onQ: function (T) {
            var W = Object.assign({}, s.state.dvPg || {})
            ;((W.users = 0),
              s.setState({
                dvUQ: T.target.value,
                dvPg: W,
              }))
          },
          kpis: [
            {
              label: 'Users',
              value: Bt(Vt ? 3920 : rQ.length),
              help: 'Everyone who has created an account in your app.',
            },
            {
              label: 'Verified',
              value: Bt(
                Vt
                  ? 3104
                  : rQ.filter(function (T) {
                      return T.tier >= 1
                    }).length,
              ),
              help: 'Users at KYC Tier 1 or higher.',
            },
            {
              label: 'Balances (USD)',
              value: Bt(
                rQ.reduce(function (T, W) {
                  return T + W.bal
                }, 0) * (Vt ? 18 : 1),
              ),
              help: 'USDC your users hold in the app, across Spot and Perps.',
            },
            {
              label: 'Needs Attention',
              value: String(j('review') + j('frozen')),
              help: 'Accounts in KYC review or frozen.',
            },
          ],
          filters: [
            ['all', 'All', rQ.length],
            ['review', 'In review', j('review')],
            ['frozen', 'Frozen', j('frozen')],
          ].map(function (T) {
            var W = l === T[0]
            return {
              label: T[1],
              count: String(T[2]),
              cls: W ? 'is-on' : '',
              pressed: W ? 'true' : 'false',
              pick: function () {
                var S = Object.assign({}, s.state.dvPg || {})
                ;((S.users = 0),
                  s.setState({
                    dvUF: T[0],
                    dvPg: S,
                  }))
              },
            }
          }),
        }
        var b =
          U.dvSheet === 'user'
            ? rQ.filter(function (T) {
                return T.id === Ot.uid
              })[0]
            : null
        if (
          ((O.uSheet = {
            open: !!b,
          }),
          b)
        ) {
          var D = b.st === 'frozen',
            L = createSeededRandom(hashString(b.id + 'act'))
          O.uSheet = {
            open: !0,
            handle: b.handle,
            id: b.id,
            av: generateAvatar(b.handle),
            st: B[b.st],
            stCls: 'dv-st ' + b.st,
            copyId: Ms(b.id, 'User ID copied'),
            facts: [
              ['Country', b.country, m0(b.country)],
              ['Joined', yr(b.joined)],
              ['Last active', sr(b.last)],
              ['Balance (USD)', Ei(b.bal)],
              ['Volume, 30d (USD)', Bt(b.vol)],
              ['Open positions', String(b.tier >= 2 ? Math.floor(L() * 4) : 0)],
            ].map(function (T) {
              return {
                k: T[0],
                v: T[1],
                flag: T[2] || '',
                hasFlag: !!T[2],
              }
            }),
            tiers: [0, 1, 2, 3].map(function (T) {
              var W = b.tier === T
              return {
                label: 'Tier ' + T,
                cls: W ? 'is-on' : '',
                pressed: W ? 'true' : 'false',
                pick: function () {
                  if (!W) {
                    var S = Object.assign({}, U.dvTier || {})
                    ;((S[b.id] = T),
                      wt(
                        {
                          dvTier: S,
                        },
                        'Changed KYC tier',
                        b.handle + ' to Tier ' + T,
                        b.handle + ' is now Tier ' + T + '.',
                      ))
                  }
                },
              }
            }),
            tierNote: [
              'Can browse markets only.',
              'Can buy and sell Spot.',
              'Can trade Spot and Perps, and withdraw.',
              'Higher limits after enhanced checks.',
            ][b.tier],
            frozen: D,
            freezeLbl: D ? 'Unfreeze account' : 'Freeze account',
            freezeCls: D ? 'btn' : 'btn dv-danger',
            freeze: function () {
              var T = Object.assign({}, U.dvFrozen || {})
              ;((T[b.id] = !D),
                wt(
                  {
                    dvFrozen: T,
                  },
                  D ? 'Unfroze account' : 'Froze account',
                  b.handle,
                  D
                    ? b.handle + ' can trade and withdraw again.'
                    : b.handle + ' is frozen. Orders and withdrawals are blocked.',
                ))
            },
            acts: [0, 1, 2, 3].map(function (T) {
              var W = ['Deposit', 'Bought ETH/USDC', 'Opened BTC-PERP long', 'Withdrawal']
              return {
                what: W[Math.floor(L() * 4)],
                amt: Ei(50 + L() * 2400),
                when: sr(b.last - T * (3 + L() * 30) * $s),
              }
            }),
          }
        }
      })());
    ;((function () {
        var l =
            Kh.reduce(function (c, v) {
              return c + v[1]
            }, 0) * ii,
          o = Cd(
            'net',
            Kh.map(function (c) {
              var v = c[1] * ii,
                j = ((c[0].length * 37) % 90) * 6e4
              return {
                net: c[0],
                asset: 'USDC',
                logo: logos.usdc,
                bal: Ei(v),
                s_bal: v,
                s_ago: j,
                share: ((v / l) * 100).toFixed(1),
                w: ((v / l) * 100).toFixed(1),
                last: sr(ht - j),
              }
            }),
            [
              [
                'Network',
                'net',
                function (c) {
                  return c.net
                },
              ],
              [
                'Balance (USD)',
                'bal',
                function (c) {
                  return c.s_bal
                },
                -1,
              ],
              [
                'Share (%)',
                'share',
                function (c) {
                  return c.s_bal
                },
                -1,
              ],
              [
                'Last Movement',
                'last',
                function (c) {
                  return -c.s_ago
                },
                -1,
              ],
            ],
          )
        if (
          ((O.tr = {
            kpis: [
              {
                label: 'Total Held (USD)',
                value: Bt(l),
                help: 'USDC held for your app across every network.',
              },
              {
                label: 'User Balances (USD)',
                value: Bt(l * 0.78),
                help: 'The part of the total that belongs to your users.',
              },
              {
                label: 'Fees Earned, 30d (USD)',
                value: Bt(412880 * ii),
                help: 'Your fee share over the last 30 days.',
              },
              {
                label: 'Pending Moves (USD)',
                value: Bt(
                  a1.reduce(function (c, v) {
                    return c + v.amt * ii
                  }, 0),
                ),
                help: 'Moves waiting for a second approver.',
              },
            ],
            nets: o.rows,
            netHeads: o.heads,
            thr: Bt(Dd),
            thrHelp: 'Moves of ' + Bt(Dd) + ' USD or more need a second approver. Change this in Settings.',
            appr: a1.map(function (c) {
              var v = !!c.agent && c.sponsor === Is,
                j = c.by === Is || v,
                b = c.apv.indexOf(Is) > -1
              return {
                kind: c.kind,
                dest: c.dest,
                net: c.net,
                amt: Ei(c.amt * ii),
                by: c.by,
                av: generateAvatar(c.by),
                person: !c.agent,
                byLine: c.agent ? 'Agent, ' + sr(c.at) : sr(c.at),
                when: sr(c.at),
                prog: c.apv.length + (c.agent ? ' of 1' : ' of 2'),
                canApprove: !j && !b,
                cantApprove: j || b,
                why: v
                  ? 'You sponsor this agent. Someone else on your team has to approve its requests.'
                  : j
                    ? 'You requested this. Another approver has to sign.'
                    : 'You already approved this.',
                approve: function () {
                  var D = (s.state.dvAppr || iQ).map(function (L) {
                    return L.id === c.id
                      ? Object.assign({}, L, {
                          apv: L.apv.concat([Is]),
                          done: !0,
                        })
                      : L
                  })
                  wt(
                    {
                      dvAppr: D,
                      dvTx: [
                        {
                          id: 'tx' + Date.now(),
                          env: kt,
                          kind: c.kind,
                          amt: c.amt * ii,
                          net: c.net,
                          st: 'Completed',
                          at: Date.now(),
                        },
                      ].concat(s.state.dvTx || []),
                    },
                    'Approved ' + c.kind.toLowerCase(),
                    Ei(c.amt * ii) + ' USD to ' + c.dest,
                    'Approved. ' + Ei(c.amt * ii) + ' USD is on its way to ' + c.dest + '.',
                  )
                },
                reject: function () {
                  var D = (s.state.dvAppr || iQ).map(function (L) {
                    return L.id === c.id
                      ? Object.assign({}, L, {
                          done: !0,
                        })
                      : L
                  })
                  wt(
                    {
                      dvAppr: D,
                    },
                    'Rejected ' + c.kind.toLowerCase(),
                    Ei(c.amt * ii) + ' USD to ' + c.dest,
                    'Rejected. Nothing moved.',
                  )
                },
              }
            }),
            tx: vM.slice(0, 10).map(function (c) {
              return {
                kind: c.kind,
                amt: Ei(c.amt),
                net: c.net,
                st: c.st,
                stCls: 'dv-st ' + (c.st === 'Pending' ? 'review' : 'active'),
                when: Zc(c.at),
                sign: c.kind === 'Deposit' ? 'in' : 'out',
              }
            }),
            request: h0('withdraw', {
              amt: '',
              net: 'Arbitrum',
              dest: 'cold',
            }),
          }),
          (O.tr.hasAppr = O.tr.appr.length > 0),
          (O.tr.noAppr = !O.tr.hasAppr),
          U.dvSheet === 'withdraw')
        ) {
          var B = parseFloat(String(Ot.amt || '').replace(/,/g, '')) || 0,
            Q = B >= Dd,
            p = [
              ['cold', 'Treasury cold wallet', '0x9f12...7e40'],
              ['ops', 'Ops wallet', '0x41c0...0b9e'],
            ]
          O.wd = {
            amt: Ot.amt || '',
            onAmt: lQ('amt'),
            need: Q && B > 0,
            err: B > l ? 'That is more than the treasury holds.' : '',
            hasErr: B > l,
            nets: Kh.map(function (c) {
              var v = Ot.net === c[0]
              return {
                label: c[0],
                cls: v ? 'is-on' : '',
                pressed: v ? 'true' : 'false',
                pick: Ph('net', c[0]),
              }
            }),
            dests: p.map(function (c) {
              var v = Ot.dest === c[0]
              return {
                label: c[1],
                addr: c[2],
                cls: 'dv-opt' + (v ? ' is-on' : ''),
                pressed: v ? 'true' : 'false',
                pick: Ph('dest', c[0]),
              }
            }),
            ctaDis: !(B > 0) || B > l,
            cta: Q ? 'Request approval' : 'Send now',
            submit: function () {
              if (!(!(B > 0) || B > l)) {
                var c =
                  p.filter(function (j) {
                    return j[0] === Ot.dest
                  })[0] || p[0]
                if (Q) {
                  var v = {
                    id: 'ap' + Date.now(),
                    env: kt,
                    kind: 'Withdrawal',
                    dest: c[1],
                    net: Ot.net,
                    amt: B / ii,
                    by: Is,
                    at: Date.now(),
                    apv: [Is],
                  }
                  wt(
                    {
                      dvAppr: [v].concat(s.state.dvAppr || iQ),
                      dvSheet: null,
                      dvF: null,
                    },
                    'Requested withdrawal',
                    Ei(B) + ' USD to ' + c[1],
                    'Requested. A second approver has to sign before it moves.',
                  )
                } else
                  wt(
                    {
                      dvTx: [
                        {
                          id: 'tx' + Date.now(),
                          env: kt,
                          kind: 'Withdrawal',
                          amt: B,
                          net: Ot.net,
                          st: 'Pending',
                          at: Date.now(),
                        },
                      ].concat(s.state.dvTx || []),
                      dvSheet: null,
                      dvF: null,
                    },
                    'Sent withdrawal',
                    Ei(B) + ' USD to ' + c[1],
                    Ei(B) + ' USD is on its way to ' + c[1] + '.',
                  )
              }
            },
          }
        }
      })());
    ;((function () {
        var l = mg,
          o = function (Q) {
            var p = JSON.parse(JSON.stringify(s.state.dvPolD || s.state.dvPol || _x))
            ;(Q(p),
              s.setState({
                dvPolD: p,
              }))
          },
          B = function (Q) {
            var p = parseFloat(String(Q).replace(/,/g, ''))
            return isFinite(p) ? p : 0
          }
        O.pol = {
          tiers: l.tiers.map(function (Q, p) {
            return {
              name: 'Tier ' + Q.t,
              req: Q.req,
              spot: br(Q.spot),
              perps: br(Q.perps),
              wd: String(Q.wd),
              lev: String(Q.lev),
              levDis: !Q.perps,
              toggleSpot: function () {
                o(function (c) {
                  c.tiers[p].spot = !c.tiers[p].spot
                })
              },
              togglePerps: function () {
                o(function (c) {
                  c.tiers[p].perps = !c.tiers[p].perps
                })
              },
              onWd: function (c) {
                var v = c.target.value
                o(function (j) {
                  j.tiers[p].wd = B(v)
                })
              },
              onLev: function (c) {
                var v = c.target.value
                o(function (j) {
                  j.tiers[p].lev = Math.max(1, Math.min(100, B(v)))
                })
              },
            }
          }),
          cap: String(l.cap),
          capFill: ((l.cap / 100) * 100).toFixed(0),
          onCap: function (Q) {
            var p = Q.target.value
            o(function (c) {
              c.cap = Math.max(1, Math.min(100, B(p)))
            })
          },
          caps: Object.keys(l.caps).map(function (Q) {
            return {
              cat: Q,
              v: String(l.caps[Q]),
              on: function (p) {
                var c = p.target.value
                o(function (v) {
                  v.caps[Q] = Math.max(1, Math.min(100, B(c)))
                })
              },
            }
          }),
          regPager: xU(
            'dv-regs',
            l.regions.map(function (Q, p) {
              return {
                name: Q[0],
                scope: Q[1],
                flag: m0(Q[0]),
                remove: function () {
                  o(function (c) {
                    c.regions.splice(p, 1)
                  })
                },
              }
            }),
            6,
          ),
          addRegion: el(
            'dv-addreg',
            'Block a region',
            [
              {
                v: '',
                label: 'Block a region',
              },
            ].concat(
              ['Canada', 'United Kingdom', 'Singapore', 'Japan', 'Russia', 'Belarus', 'Myanmar']
                .filter(function (Q) {
                  return !l.regions.some(function (p) {
                    return p[0] === Q
                  })
                })
                .map(function (Q) {
                  return {
                    v: Q,
                    label: Q,
                    img: m0(Q),
                  }
                }),
            ),
            '',
            function (Q) {
              Q &&
                o(function (p) {
                  p.regions.push([Q, 'All products'])
                })
            },
          ),
          cooldown: String(l.cooldown),
          onCooldown: function (Q) {
            var p = Q.target.value
            o(function (c) {
              c.cooldown = B(p)
            })
          },
          allow: br(l.allowlist),
          toggleAllow: function () {
            o(function (Q) {
              Q.allowlist = !Q.allowlist
            })
          },
          review: String(l.review),
          onReview: function (Q) {
            var p = Q.target.value
            o(function (c) {
              c.review = B(p)
            })
          },
          dirty: e1,
          saveCls: 'dv-save' + (e1 ? ' is-on' : ''),
          discard: function () {
            s.setState({
              dvPolD: null,
            })
          },
          save: function () {
            wt(
              {
                dvPol: JSON.parse(JSON.stringify(s.state.dvPolD)),
                dvPolD: null,
              },
              'Updated user policies',
              Yn,
              'Policies saved. They apply to new orders and withdrawals right away.',
            )
          },
        }
      })());
    ;((function () {
        var l = [
            ['markets', 'Markets'],
            ['orders', 'Orders'],
            ['users', 'Users'],
            ['wallets', 'Wallets'],
            ['treasury', 'Treasury'],
            ['webhooks', 'Webhooks'],
          ],
          o = function (c) {
            var v = l
              .filter(function (j) {
                return c[j[0]] && c[j[0]] !== 'none'
              })
              .map(function (j) {
                return j[1] + ' ' + c[j[0]]
              })
            return v.length ? v : ['No access']
          },
          B = U.dvKeys || Gc
        O.ky = {
          pk: pg,
          copyPk: Ms(pg, 'Publishable key copied'),
          sk: U.dvRevealSk && !Vt ? v0 : vg,
          canReveal: !Vt,
          revealLbl: U.dvRevealSk ? 'Hide' : 'Reveal',
          reveal: function () {
            s.setState({
              dvRevealSk: !U.dvRevealSk,
            })
          },
          skLiveNote: Vt,
          copySk: Vt
            ? function () {
                Ee('Live secret keys are only shown once. Roll the key to get a new one.')
              }
            : Ms(v0, 'Secret key copied'),
          rollSk: function () {
            s.setState({
              dvSheet: 'confirm',
              dvF: {},
              dvConfirm: {
                kind: 'rollSk',
                title: 'Roll Your ' + kt + ' Secret Key?',
                body: 'You get a new secret key now. The current one keeps working for 24 hours so you can deploy the new one.',
                cta: 'Roll key',
                danger: !1,
              },
            })
          },
          rowsAll: B.filter(function (c) {
            return c.env === kt
          }).map(function (c) {
            var v = o(c.scopes)
            return {
              name: c.name,
              key: 'rk_' + c.env + '_••••' + c.last4,
              s_created: c.created,
              s_used: c.used,
              s_scopes: v.length,
              scope1: v.slice(0, 2).join(', '),
              scopeMore: v.length > 2 ? '+' + (v.length - 2) : '',
              hasMore: v.length > 2,
              scopeAll: v.join(', '),
              by: c.by,
              av: generateAvatar(c.by),
              created: yr(c.created),
              used: sr(c.used),
              exp: c.exp,
              ips: c.ips || 'Any IP',
              roll: function () {
                s.setState({
                  dvSheet: 'confirm',
                  dvF: {},
                  dvConfirm: {
                    kind: 'roll',
                    id: c.id,
                    title: 'Roll ' + c.name + '?',
                    body: 'A new key replaces this one. The old key keeps working for 24 hours.',
                    cta: 'Roll key',
                    danger: !1,
                  },
                })
              },
              revoke: function () {
                s.setState({
                  dvSheet: 'confirm',
                  dvF: {},
                  dvConfirm: {
                    kind: 'revoke',
                    id: c.id,
                    title: 'Revoke ' + c.name + '?',
                    body: 'Requests with this key start failing right away. This cannot be undone.',
                    cta: 'Revoke key',
                    danger: !0,
                  },
                })
              },
            }
          }),
          create: h0('key', {
            name: '',
            sc_markets: 'read',
            sc_orders: 'none',
            sc_users: 'none',
            sc_wallets: 'none',
            sc_treasury: 'none',
            sc_webhooks: 'none',
            ips: '',
            exp: 'never',
          }),
        }
        var Q = Cd('ky', O.ky.rowsAll, [
          [
            'Name',
            'name',
            function (c) {
              return c.name
            },
          ],
          [
            'Key',
            'key',
            function (c) {
              return c.key
            },
          ],
          [
            'Permissions',
            'scopes',
            function (c) {
              return c.s_scopes
            },
            -1,
          ],
          [
            'Created By',
            'by',
            function (c) {
              return c.by
            },
          ],
          [
            'Last Used',
            'used',
            function (c) {
              return c.s_used
            },
            -1,
          ],
          [
            'Expires',
            'exp',
            function (c) {
              return c.exp
            },
          ],
          ['Actions', 'acts', null],
        ])
        if (
          ((O.ky.heads = Q.heads),
          (O.ky.pager = xU('ky', Q.rows, 8)),
          (O.ky.rows = O.ky.pager.rows),
          (O.ky.none = O.ky.rowsAll.length === 0),
          U.dvSheet === 'key')
        ) {
          var p = String(Ot.name || '').trim().length > 0
          O.kf = {
            name: Ot.name || '',
            onName: lQ('name'),
            ips: Ot.ips || '',
            onIps: lQ('ips'),
            res: l.map(function (c) {
              var v = Ot['sc_' + c[0]] || 'none',
                j = c[0] === 'treasury'
              return {
                label: c[1],
                warn: j && v === 'write',
                opts: (j
                  ? [
                      ['none', 'None'],
                      ['read', 'Read'],
                      ['write', 'Withdraw'],
                    ]
                  : [
                      ['none', 'None'],
                      ['read', 'Read'],
                      ['write', 'Write'],
                    ]
                ).map(function (b) {
                  var D = v === b[0]
                  return {
                    label: b[1],
                    cls: D ? 'is-on' : '',
                    pressed: D ? 'true' : 'false',
                    pick: Ph('sc_' + c[0], b[0]),
                  }
                }),
              }
            }),
            exp: el(
              'dv-kexp',
              'Expires',
              [
                {
                  v: 'never',
                  label: 'Never',
                },
                {
                  v: '30',
                  label: 'In 30 days',
                },
                {
                  v: '90',
                  label: 'In 90 days',
                },
                {
                  v: '365',
                  label: 'In 1 year',
                },
              ],
              Ot.exp || 'never',
              function (c) {
                var v = Object.assign({}, s.state.dvF || {})
                ;((v.exp = c),
                  s.setState({
                    dvF: v,
                  }))
              },
            ),
            ctaDis: !p,
            submit: function () {
              if (p) {
                var c = {}
                l.forEach(function (L) {
                  var T = Ot['sc_' + L[0]]
                  T && T !== 'none' && (c[L[0]] = T)
                })
                var v = hashString(Ot.name + Date.now())
                    .toString(16)
                    .slice(-4),
                  j = 'rk_' + kt + '_51Hq' + hashString('x' + Date.now()).toString(36) + v,
                  b = Ot.exp && Ot.exp !== 'never' ? yr(Date.now() + parseInt(Ot.exp, 10) * hn) : 'Never',
                  D = {
                    id: 'k' + Date.now(),
                    env: kt,
                    name: String(Ot.name).trim(),
                    scopes: c,
                    last4: v,
                    by: Is,
                    created: Date.now(),
                    used: Date.now(),
                    exp: b,
                    ips: String(Ot.ips || '').trim(),
                  }
                wt(
                  {
                    dvKeys: [D].concat(s.state.dvKeys || Gc),
                    dvSheet: 'keyShow',
                    dvF: {
                      full: j,
                      name: D.name,
                    },
                  },
                  'Created restricted key',
                  D.name,
                )
              }
            },
          }
        }
        U.dvSheet === 'keyShow' &&
          (O.ks = {
            name: Ot.name,
            full: Ot.full,
            copy: Ms(Ot.full || '', 'Key copied'),
          })
      })());
    ;((function () {
        var l = [
            ['Orders', ['order.created', 'order.filled', 'order.partially_filled', 'order.canceled']],
            ['Positions', ['position.opened', 'position.closed', 'position.liquidated']],
            ['Wallets', ['deposit.confirmed', 'withdrawal.requested', 'withdrawal.completed']],
            ['Users', ['user.created', 'user.kyc_approved', 'user.frozen']],
            ['Markets and treasury', ['market.paused', 'treasury.balance_low', 'approval.requested']],
          ],
          o = U.dvHooks || Tj,
          B = function (L) {
            return (s.state.dvHooks || Tj).map(L)
          },
          Q = {
            enabled: 'Enabled',
            paused: 'Paused',
            failing: 'Failing',
          },
          p = U.dvHookOpen
        O.wh = {
          rowsAll: Kx.map(function (L) {
            var T = p === L.id,
              W = createSeededRandom(hashString(L.id + 'del')),
              S = (U.dvDel || {})[L.id] || [],
              Y = (U.dvSec || {})[L.id],
              de = L.last,
              ue = S.concat(
                [0, 1, 2, 3, 4, 5, 6].map(function (ce) {
                  var Qe = L.events[Math.floor(W() * L.events.length)],
                    ne = L.status === 'failing' && W() < 0.6
                  return (
                    ce && (de -= (4 + W() * 40) * 6e4),
                    {
                      ev: Qe,
                      code: ne ? 500 : 200,
                      att: ne ? 1 + Math.floor(W() * 3) : 1,
                      at: de,
                    }
                  )
                }),
              ),
              J = L.url.replace('https://', '').split('/')[0],
              Ne = '/' + L.url.replace('https://', '').split('/').slice(1).join('/')
            return {
              host: J,
              path: Ne,
              url: L.url,
              s_ev: L.events.length,
              s_last: L.last,
              s_st: L.status === 'failing' ? 2 : L.status === 'paused' ? 1 : 0,
              evCount: L.events.length + (L.events.length === 1 ? ' event' : ' events'),
              ev1: L.events[0],
              st: Q[L.status],
              stCls: 'dv-st ' + (L.status === 'enabled' ? 'active' : L.status === 'paused' ? 'review' : 'frozen'),
              ok: L.ok.toFixed(1),
              okCls: L.ok < 95 ? 'down' : '',
              last: sr(L.last),
              open: T,
              groupCls: 'dv-hg' + (T ? ' is-open' : ''),
              toggle: function () {
                s.setState({
                  dvHookOpen: T ? null : L.id,
                })
              },
              sec: Y ? 'whsec_' + L.sec + 'b0Yq3Lm81Zt' : 'whsec_••••••••••••',
              secLbl: Y ? 'Hide' : 'Reveal',
              toggleSec: function () {
                var ce = Object.assign({}, U.dvSec || {})
                ;((ce[L.id] = !Y),
                  s.setState({
                    dvSec: ce,
                  }))
              },
              copySec: Ms('whsec_' + L.sec + 'b0Yq3Lm81Zt', 'Signing secret copied'),
              events: L.events.map(function (ce) {
                return {
                  e: ce,
                }
              }),
              dels: ue.slice(0, 8).map(function (ce, Qe) {
                return {
                  ev: ce.ev,
                  code: String(ce.code),
                  codeCls: ce.code >= 400 ? 'dv-code bad' : 'dv-code',
                  att: String(ce.att),
                  when: Zc(ce.at),
                  resend: function () {
                    wt(
                      {},
                      'Resent event',
                      ce.ev + ' to ' + J,
                      'Resent ' +
                        ce.ev +
                        '. ' +
                        (L.status === 'failing' ? 'Your endpoint answered 500 again.' : 'Delivered with 200.'),
                    )
                  },
                }
              }),
              pauseLbl: L.status === 'paused' ? 'Resume' : 'Pause',
              pause: function () {
                var ce = L.status === 'paused' ? 'enabled' : 'paused'
                wt(
                  {
                    dvHooks: B(function (Qe) {
                      return Qe.id === L.id
                        ? Object.assign({}, Qe, {
                            status: ce,
                          })
                        : Qe
                    }),
                  },
                  ce === 'paused' ? 'Paused endpoint' : 'Resumed endpoint',
                  J,
                  ce === 'paused' ? 'Paused. Events queue for 72 hours.' : 'Resumed. Queued events are on their way.',
                )
              },
              test: function () {
                var ce = Object.assign({}, U.dvDel || {})
                ;((ce[L.id] = [
                  {
                    ev: 'test.ping',
                    code: L.status === 'failing' ? 500 : 200,
                    att: 1,
                    at: Date.now(),
                  },
                ].concat(ce[L.id] || [])),
                  wt(
                    {
                      dvDel: ce,
                    },
                    'Sent test event',
                    J,
                    L.status === 'failing'
                      ? 'Test sent. Your endpoint answered 500.'
                      : 'Test sent. Delivered with 200.',
                  ))
              },
              del: function () {
                s.setState({
                  dvSheet: 'confirm',
                  dvF: {},
                  dvConfirm: {
                    kind: 'delHook',
                    id: L.id,
                    title: 'Delete This Endpoint?',
                    body: J + ' stops getting events right away.',
                    cta: 'Delete endpoint',
                    danger: !0,
                  },
                })
              },
            }
          }),
          add: h0('hook', {
            url: 'https://',
            ev: {
              'order.filled': !0,
            },
          }),
        }
        var c = Cd('wh', O.wh.rowsAll, [
          [
            'Endpoint',
            'host',
            function (L) {
              return L.host
            },
          ],
          [
            'Events',
            'ev',
            function (L) {
              return L.s_ev
            },
            -1,
          ],
          [
            'Status',
            'st',
            function (L) {
              return L.s_st
            },
            -1,
          ],
          [
            'Success, 24h (%)',
            'ok',
            function (L) {
              return parseFloat(L.okPct) || 0
            },
            -1,
          ],
          [
            'Last Delivery',
            'last',
            function (L) {
              return L.s_last
            },
            -1,
          ],
          ['Open', 'open', null],
        ])
        if (
          ((O.wh.heads = c.heads),
          (O.wh.pager = xU('wh', c.rows, 8)),
          (O.wh.rows = O.wh.pager.rows),
          (O.wh.none = O.wh.rowsAll.length === 0),
          U.dvSheet === 'hook')
        ) {
          var v = Ot.ev || {},
            j = String(Ot.url || ''),
            b = /^https:\/\/[^\s/]+\.[^\s]+/.test(j),
            D = Object.keys(v).filter(function (L) {
              return v[L]
            }).length
          O.hf = {
            url: j,
            onUrl: lQ('url'),
            err: j.length > 8 && !b ? 'Use an https URL.' : '',
            hasErr: j.length > 8 && !b,
            nEv: D + ' selected',
            groups: l.map(function (L) {
              return {
                title: L[0],
                evs: L[1].map(function (T) {
                  var W = !!v[T]
                  return {
                    e: T,
                    on: W,
                    cls: 'dv-ev' + (W ? ' is-on' : ''),
                    pressed: W ? 'true' : 'false',
                    pick: function () {
                      var S = Object.assign({}, s.state.dvF || {}),
                        Y = Object.assign({}, S.ev || {})
                      ;((Y[T] = !Y[T]),
                        (S.ev = Y),
                        s.setState({
                          dvF: S,
                        }))
                    },
                  }
                }),
              }
            }),
            all: function () {
              var L = Object.assign({}, s.state.dvF || {}),
                T = {}
              ;(l.forEach(function (W) {
                W[1].forEach(function (S) {
                  T[S] = !0
                })
              }),
                (L.ev = T),
                s.setState({
                  dvF: L,
                }))
            },
            ctaDis: !b || D === 0,
            submit: function () {
              if (!(!b || D === 0)) {
                var L = {
                  id: 'h' + Date.now(),
                  env: kt,
                  url: j,
                  events: Object.keys(v).filter(function (T) {
                    return v[T]
                  }),
                  status: 'enabled',
                  ok: 100,
                  last: Date.now(),
                  sec: hashString(j).toString(36).slice(0, 6),
                }
                wt(
                  {
                    dvHooks: o.concat([L]),
                    dvSheet: null,
                    dvF: null,
                    dvHookOpen: L.id,
                  },
                  'Added endpoint',
                  j,
                  'Endpoint added. Copy its signing secret to verify events.',
                )
              }
            },
          }
        }
      })());
    ;((function () {
        for (
          var l = U.dvLogTab || 'req',
            o = !!U.dvLogErr,
            B = createSeededRandom(hashString('dvlog' + kt)),
            Q = [
              ['POST', '/v1/orders'],
              ['GET', '/v1/markets'],
              ['GET', '/v1/users/{id}'],
              ['POST', '/v1/users'],
              ['GET', '/v1/positions'],
              ['POST', '/v1/withdrawals'],
              ['DELETE', '/v1/orders/{id}'],
              ['GET', '/v1/treasury/balances'],
            ],
            p = [],
            c = ht,
            v = 0;
          v < 40;
          v++
        ) {
          c -= (2 + B() * 9) * 6e4
          var j = Q[Math.floor(B() * Q.length)],
            b = B(),
            D = b < (Vt ? 0.05 : 0.12) ? [400, 401, 422, 429, 500][Math.floor(B() * 5)] : j[0] === 'POST' ? 201 : 200
          p.push({
            m: j[0],
            p: j[1].replace(
              '{id}',
              (j[1].indexOf('users') > -1 ? 'usr_' : 'ord_') +
                hashString('p' + v)
                  .toString(36)
                  .slice(0, 6),
            ),
            code: D,
            key: ['Secret key', 'Order router', 'KYC worker', 'Publishable key'][Math.floor(B() * 4)],
            ms: Math.round(18 + Math.pow(B(), 3) * 420),
            at: c,
          })
        }
        var L = p.filter(function (J) {
            return !o || J.code >= 400
          }),
          T = Cd('reqs', L, [
            [
              'Time',
              'at',
              function (J) {
                return J.at
              },
              -1,
            ],
            [
              'Method',
              'm',
              function (J) {
                return J.m
              },
            ],
            [
              'Path',
              'p',
              function (J) {
                return J.p
              },
            ],
            [
              'Status',
              'code',
              function (J) {
                return J.code
              },
              -1,
            ],
            [
              'Key',
              'key',
              function (J) {
                return J.key
              },
            ],
            [
              'Latency (ms)',
              'ms',
              function (J) {
                return J.ms
              },
              -1,
            ],
          ]),
          W = xU(
            'reqs',
            T.rows.map(function (J) {
              return {
                m: J.m,
                mCls: 'dv-m m-' + J.m.toLowerCase(),
                p: J.p,
                code: String(J.code),
                codeCls: J.code >= 400 ? 'dv-code bad' : 'dv-code',
                key: J.key,
                ms: String(J.ms),
                when: Zc(J.at),
              }
            }),
            12,
          ),
          S = [
            ['BTC hedger', 'Placed order', 'Buy 18,000 USD ETH-PERP at 2x on Lighter', 0.4, 1],
            ['Treasury rebalancer', 'Requested rebalance', '45,000 USD to Lighter, over per day', 0.6, 1],
            ['Research analyst', 'Called get_markets', 'Perps, all venues', 0.9, 1],
            ['mira.ops', 'Paused endpoint', 'ops.halomarkets.app', 26],
            ['tunde.fin', 'Requested rebalance', '120,000.00 USD to Hyperliquid L1', 27],
            ['kai.trades', 'Updated user policies', Yn, 50],
            ['leo.dev', 'Created restricted key', 'Order router', 290],
            ['kai.trades', 'Invited member', 'ivy@halomarkets.app', 216],
            ['mira.ops', 'Delisted market', 'DOGE-PERP', 340],
          ],
          Y = (U.dvAudit || [])
            .filter(function (J) {
              return J.env === kt
            })
            .map(function (J) {
              return {
                actor: J.actor,
                av: generateAvatar(J.actor),
                person: !0,
                isAgent: !1,
                action: J.action,
                target: J.target,
                at: J.at,
                when: Zc(J.at),
                isNew: !0,
              }
            })
            .concat(
              S.map(function (J) {
                return {
                  actor: J[0],
                  av: generateAvatar(J[0]),
                  person: !J[4],
                  isAgent: !!J[4],
                  action: J[1],
                  target: J[2],
                  at: ht - J[3] * $s,
                  when: Zc(ht - J[3] * $s),
                  isNew: !1,
                }
              }),
            ),
          de = Cd('audit', Y, [
            [
              'Time',
              'when',
              function (J) {
                return J.at || 0
              },
              -1,
            ],
            [
              'Actor',
              'actor',
              function (J) {
                return J.actor
              },
            ],
            [
              'Action',
              'action',
              function (J) {
                return J.action
              },
            ],
            [
              'Target',
              'target',
              function (J) {
                return J.target
              },
            ],
          ]),
          ue = xU('audit', de.rows, 12)
        O.lg = {
          isReq: l === 'req',
          isAud: l === 'aud',
          rows: W.rows,
          pager: W,
          heads: T.heads,
          aheads: de.heads,
          arows: ue.rows,
          apager: ue,
          tabs: [
            ['req', 'Requests'],
            ['aud', 'Audit trail'],
          ].map(function (J) {
            var Ne = l === J[0]
            return {
              label: J[1],
              cls: Ne ? 'is-on' : '',
              pressed: Ne ? 'true' : 'false',
              pick: function () {
                s.setState({
                  dvLogTab: J[0],
                })
              },
            }
          }),
          err: br(o),
          toggleErr: function () {
            var J = Object.assign({}, s.state.dvPg || {})
            ;((J.reqs = 0),
              s.setState({
                dvLogErr: !o,
                dvPg: J,
              }))
          },
        }
      })());
    ;((function () {
        var l = ['Admin', 'Developer', 'Operator', 'Finance', 'Viewer']
        O.tm = {
          rowsAll: Aj.map(function (c) {
            var v = c.role === 'Owner' || c.you
            return {
              name: c.name,
              email: c.email,
              av: generateAvatar(c.name),
              you: !!c.you,
              role: c.role,
              fixed: v,
              s_tfa: c.invited ? -1 : c.tfa ? 1 : 0,
              s_last: c.invited ? 0 : c.you ? 1 / 0 : c.last,
              editable: !v,
              invited: !!c.invited,
              tfa: c.invited ? '-' : c.tfa ? 'On' : 'Off',
              tfaCls: c.tfa ? 'dv-st active' : 'dv-st frozen',
              tfaInv: !!c.invited,
              tfaShow: !c.invited,
              last: c.invited ? 'Invite sent' : c.you ? 'Now' : sr(c.last),
              roleDD: el(
                'dv-role-' + c.id,
                'Role for ' + c.name,
                l.map(function (j) {
                  return {
                    v: j,
                    label: j,
                  }
                }),
                c.role,
                function (j) {
                  wt(
                    {
                      dvTeam: (s.state.dvTeam || qh).map(function (b) {
                        return b.id === c.id
                          ? Object.assign({}, b, {
                              role: j,
                            })
                          : b
                      }),
                    },
                    'Changed role',
                    c.name + ' to ' + j,
                    c.name + ' is now ' + j + '.',
                  )
                },
              ),
              canRemove: !v,
              remove: function () {
                s.setState({
                  dvSheet: 'confirm',
                  dvF: {},
                  dvConfirm: {
                    kind: 'removeMember',
                    id: c.id,
                    title: 'Remove ' + c.name + '?',
                    body: 'They lose access to ' + Yn + ' right away. Keys they created keep working.',
                    cta: 'Remove member',
                    danger: !0,
                  },
                })
              },
            }
          }),
          invite: h0('invite', {
            email: '',
            role: 'Developer',
          }),
          noTfa: Aj.filter(function (c) {
            return !c.tfa && !c.invited
          }).length,
          perms: [
            ['Billing and app deletion', [1, 0, 0, 0, 0, 0]],
            ['Approve treasury moves', [1, 1, 0, 0, 1, 0]],
            ['Request withdrawals', [1, 1, 0, 0, 1, 0]],
            ['API keys and webhooks', [1, 1, 1, 0, 0, 0]],
            ['Markets, users and policies', [1, 1, 0, 1, 0, 0]],
            ['Team and roles', [1, 1, 0, 0, 0, 0]],
            ['View everything', [1, 1, 1, 1, 1, 1]],
          ].map(function (c) {
            return {
              k: c[0],
              cells: c[1].map(function (v) {
                return {
                  on: !!v,
                  off: !v,
                }
              }),
            }
          }),
          roleHeads: ['Owner'].concat(l).map(function (c) {
            return {
              r: c,
            }
          }),
        }
        var o = Cd('tm', O.tm.rowsAll, [
          [
            'Member',
            'name',
            function (c) {
              return c.name
            },
          ],
          [
            'Role',
            'role',
            function (c) {
              return c.role
            },
          ],
          [
            'Two-Factor',
            'tfa',
            function (c) {
              return c.s_tfa
            },
            -1,
          ],
          [
            'Last Active',
            'last',
            function (c) {
              return c.s_last
            },
            -1,
          ],
          ['Actions', 'acts', null],
        ])
        if (
          ((O.tm.heads = o.heads),
          (O.tm.pager = xU('tm', o.rows, 8)),
          (O.tm.rows = O.tm.pager.rows),
          (O.tm.hasNoTfa = O.tm.noTfa > 0),
          (O.tm.noTfaTxt = O.tm.noTfa + (O.tm.noTfa === 1 ? ' member has' : ' members have') + ' two-factor off'),
          U.dvSheet === 'invite')
        ) {
          var B = String(Ot.email || '').trim(),
            Q = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(B),
            p = Aj.some(function (c) {
              return c.email === B
            })
          O.inv = {
            email: Ot.email || '',
            onEmail: lQ('email'),
            err: p ? 'Already on the team.' : B.length > 3 && !Q ? 'Enter a valid email.' : '',
            hasErr: p || (B.length > 3 && !Q),
            roles: l.map(function (c) {
              var v = Ot.role === c
              return {
                label: c,
                cls: v ? 'is-on' : '',
                pressed: v ? 'true' : 'false',
                pick: Ph('role', c),
              }
            }),
            ctaDis: !Q || p,
            submit: function () {
              !Q ||
                p ||
                wt(
                  {
                    dvTeam: (s.state.dvTeam || qh).concat([
                      {
                        id: 'm' + Date.now(),
                        name: B.split('@')[0],
                        email: B,
                        role: Ot.role || 'Developer',
                        tfa: !1,
                        last: Date.now(),
                        invited: !0,
                      },
                    ]),
                    dvSheet: null,
                    dvF: null,
                  },
                  'Invited member',
                  B + ' as ' + (Ot.role || 'Developer'),
                  'Invite sent to ' + B + '.',
                )
            },
          }
        }
      })());
    ;((function () {
        var l = ['Owner', 'Admin', 'Finance']
        O.st = {
          name: U.dvNameDraft != null ? U.dvNameDraft : Yn,
          onName: function (o) {
            s.setState({
              dvNameDraft: o.target.value,
            })
          },
          nameDirty: U.dvNameDraft != null && U.dvNameDraft.trim() && U.dvNameDraft.trim() !== Yn,
          saveName: function () {
            var o = String(s.state.dvNameDraft || '').trim()
            o &&
              wt(
                {
                  dvAppName: o,
                  dvNameDraft: null,
                },
                'Renamed app',
                o,
                'Renamed to ' + o + '.',
              )
          },
          appId: 'app_7Hq2Lm9x',
          copyId: Ms('app_7Hq2Lm9x', 'App ID copied'),
          kyb: [
            ['Business details', 'Halo Markets Ltd, registered in Portugal'],
            ['Owners and directors', '2 people verified'],
            ['Documents', 'Certificate of incorporation, proof of address'],
            ['Review', 'Approved on Nov 18, 2026'],
          ].map(function (o) {
            return {
              k: o[0],
              v: o[1],
            }
          }),
          thr: U.dvThrDraft != null ? U.dvThrDraft : String(Dd),
          onThr: function (o) {
            s.setState({
              dvThrDraft: o.target.value,
            })
          },
          thrDirty:
            U.dvThrDraft != null &&
            (parseFloat(String(U.dvThrDraft).replace(/,/g, '')) || 0) !== Dd &&
            (parseFloat(String(U.dvThrDraft).replace(/,/g, '')) || 0) > 0,
          saveThr: function () {
            var o = parseFloat(String(s.state.dvThrDraft).replace(/,/g, '')) || 0
            o > 0 &&
              wt(
                {
                  dvThr: o,
                  dvThrDraft: null,
                },
                'Changed approval threshold',
                Bt(o) + ' USD',
                'Moves of ' + Bt(o) + ' USD or more now need two approvers.',
              )
          },
          roles: l.map(function (o) {
            var B = o === 'Owner' || !!_h[o]
            return {
              label: o,
              sw: br(B),
              fixed: o === 'Owner',
              toggle: function () {
                if (o !== 'Owner') {
                  var Q = Object.assign({}, _h)
                  ;((Q[o] = !B),
                    wt(
                      {
                        dvApvRoles: Q,
                      },
                      B ? 'Removed approver role' : 'Added approver role',
                      o,
                      o + (B ? ' can no longer approve treasury moves.' : ' can now approve treasury moves.'),
                    ))
                }
              },
            }
          }),
          del: function () {
            s.setState({
              dvSheet: 'confirm',
              dvF: {},
              dvConfirm: {
                kind: 'deleteApp',
                title: 'Delete ' + Yn + '?',
                body: 'Your users lose access, keys stop working and webhooks stop. Funds must be withdrawn first. This cannot be undone.',
                cta: 'Delete app',
                danger: !0,
                always: !0,
              },
            })
          },
        }
      })());
    ;((function () {
        if (Mn !== 'analytics') {
          O.an = {
            cards: [],
            tabs: [],
            ranges: [],
            kpis: [],
            prod: {
              opts: [],
            },
            cmp: {},
          }
          return
        }
        for (
          var l = U.dvAnTab || 'trading',
            o = U.dvAnRange || '30',
            B =
              {
                7: 7,
                30: 30,
                90: 90,
                365: 365,
              }[o] || 30,
            Q = U.dvAnCmp !== !1,
            p = U.dvAnProd || 'all',
            c = (U.theme || 'dark') === 'light',
            v = Vt ? 1 : 0.01,
            j = c
              ? ['#111111', '#3b6ff6', '#8fb0ff', '#8b8b88', '#c9c9c7']
              : ['#f5f5f4', '#3b6ff6', '#8fb0ff', '#8b8b88', '#4c4c4a'],
            b = [
              ['perps', 'Perps', 0.62],
              ['spot', 'Spot', 0.24],
              ['stocks', 'Stocks', 0.08],
              ['gold', 'Gold', 0.04],
              ['fx', 'FX', 0.02],
            ],
            D =
              p === 'all'
                ? 1
                : (b.filter(function (re) {
                    return re[0] === p
                  })[0] || [0, 0, 1])[2],
            L = B * 2,
            T = [],
            W = 0;
          W < B;
          W++
        )
          T.push(jc - (B - 1 - W) * EB)
        var S = function (re, st, Sa, Rn, Sr) {
            for (
              var Jc = createSeededRandom(hashString('an' + kt + re)), fU = new Array(L), j0 = 0, Td = [], x0 = 0;
              x0 < L;
              x0++
            )
              ((j0 += (Jc() - 0.5) * Rn), Td.push(j0))
            for (var oQ = 0; oQ < L; oQ++) {
              var g0 = L - 1 - oQ,
                em = Math.exp(-g0 * Sa + Td[oQ] - Td[L - 1])
              ;(Sr && Jc() < 0.05 && (em *= 1.6 + Jc() * 1.8), (fU[oQ] = st * em))
            }
            return ((fU[L - 1] = st), fU)
          },
          Y = function (re) {
            return re.slice(-B)
          },
          de = function (re) {
            return re.slice(0, B)
          },
          ue = function (re) {
            return re.reduce(function (st, Sa) {
              return st + Sa
            }, 0)
          },
          J = function (re) {
            return re.length ? ue(re) / re.length : 0
          },
          Ne = function (re) {
            var st = new Array(L).fill(0)
            return (
              re.forEach(function (Sa) {
                Sa.forEach(function (Rn, Sr) {
                  st[Sr] += Rn
                })
              }),
              st
            )
          },
          ce = function (re) {
            return '$' + formatCompact(re)
          },
          Qe = function (re, st, Sa) {
            if (!Q || !st)
              return {
                chg: '',
                chgCls: '',
                sub: '',
                has: !1,
              }
            var Rn = (re / st - 1) * 100
            return {
              chg: u0(Rn),
              chgCls: (Sa ? Rn <= 0 : Rn >= 0) ? 'up' : 'down',
              sub: 'vs previous ' + (B === 365 ? 'year' : B + ' days'),
              has: !0,
            }
          },
          ne = function (re, st, Sa, Rn) {
            return Object.assign(
              {
                label: re,
                help: st,
                value: Sa,
              },
              Rn,
            )
          },
          We = B === 365 ? 'the last year' : 'the last ' + B + ' days',
          Nt = B >= 365 || B >= 90 ? 'w' : 'd',
          Re = B >= 365 ? ['w', 'm'] : B >= 90 ? ['d', 'w', 'm'] : B >= 30 ? ['d', 'w'] : ['d'],
          K = function (re) {
            var st = re.series.map(function (Sa) {
              return {
                name: Sa.name,
                color: Sa.color,
                logo: Sa.logo,
                data: Y(Sa.data),
              }
            })
            return Cn(
              Object.assign(
                {
                  dates: T,
                  grans: Re,
                  defGran: Nt,
                },
                re,
                {
                  id: 'an-' + re.id + '-' + o + '-' + p,
                  series: st,
                },
              ),
            )
          },
          he = function (re, st, Sa, Rn) {
            return b
              .filter(function (Sr) {
                return p === 'all' || Sr[0] === p
              })
              .map(function (Sr, Jc) {
                return {
                  name: Sr[1],
                  color: j[Jc % j.length],
                  data: S(re + Sr[0], st * Sr[2] * v, Sa, Rn),
                }
              })
          },
          le = b.map(function (re) {
            return S('vol' + re[0], 22e6 * re[2], 0.0022, 0.14)
          }),
          et = Ne(
            le.filter(function (re, st) {
              return p === 'all' || b[st][0] === p
            }),
          ).map(function (re) {
            return re * v
          }),
          ot = et.map(function (re, st) {
            return re / (380 + 60 * Math.sin(st / 9))
          }),
          Be = S('act', (Vt ? 2841 : 38) * (p === 'all' ? 1 : Math.max(0.15, D * 1.4)), 0.0016, 0.08),
          Je = et.map(function (re, st) {
            return re * (42e-5 + 3e-5 * Math.sin(st / 17))
          }),
          jt = S('dep', 19e5 * v * D, 0.0018, 0.35, !0),
          Zt = S('wd', 145e4 * v * D, 0.0016, 0.35, !0),
          He = {
            tab: l,
            isTrading: l === 'trading',
            isRevenue: l === 'revenue',
            isTraders: l === 'traders',
            isExecution: l === 'execution',
            rangeTxt: We,
            tabs: [
              ['trading', 'Trading'],
              ['revenue', 'Revenue'],
              ['traders', 'Traders'],
              ['execution', 'Execution'],
            ].map(function (re) {
              var st = l === re[0]
              return {
                label: re[1],
                cls: st ? 'is-on' : '',
                pressed: st ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    dvAnTab: re[0],
                    acHov: null,
                  })
                },
              }
            }),
            ranges: [
              ['7', '7D'],
              ['30', '30D'],
              ['90', '90D'],
              ['365', '1Y'],
            ].map(function (re) {
              var st = o === re[0]
              return {
                label: re[1],
                cls: st ? 'is-on' : '',
                pressed: st ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    dvAnRange: re[0],
                    acHov: null,
                  })
                },
              }
            }),
            prod: el(
              'dv-an-prod',
              'Product',
              [
                {
                  v: 'all',
                  label: 'All products',
                },
              ].concat(
                b.map(function (re) {
                  return {
                    v: re[0],
                    label: re[1],
                  }
                }),
              ),
              p,
              function (re) {
                s.setState({
                  dvAnProd: re,
                  acHov: null,
                })
              },
            ),
            cmp: br(Q),
            toggleCmp: function () {
              s.setState({
                dvAnCmp: !Q,
              })
            },
            cards: [],
          }
        if (l === 'trading') {
          var Tt = Ne(
              b
                .filter(function (re) {
                  return re[0] !== 'spot' && (p === 'all' || re[0] === p)
                })
                .map(function (re) {
                  return S('oi' + re[0], 61e5 * re[2] * v, 0.0014, 0.05)
                }),
            ),
            Yt = ue(Y(et)),
            Ht = ue(de(et)),
            La = ue(Y(ot)),
            Ga = ue(de(ot))
          He.kpis = [
            ne('Volume (USD)', 'Notional your users traded in ' + We + '.', Bt(Yt), Qe(Yt, Ht)),
            ne('Trades', 'Filled orders, including partial fills.', Bt(La), Qe(La, Ga)),
            ne(
              'Avg Trade Size (USD)',
              'Volume divided by trades.',
              Bt(Yt / (La || 1)),
              Qe(Yt / (La || 1), Ht / (Ga || 1)),
            ),
            ne(
              'Open Interest (USD)',
              'Open perpetual positions at the end of the range. Spot has none.',
              Bt(Y(Tt)[B - 1] || 0),
              Qe(Y(Tt)[B - 1] || 0, de(Tt)[B - 1] || 0),
            ),
          ]
          var bt = [
            ['Crypto', 0.7],
            ['Stocks', 0.12],
            ['Indices', 0.08],
            ['Commodities', 0.06],
            ['Forex', 0.04],
          ]
          He.cards = [
            K({
              id: 'vp',
              title: 'Volume by Product (USD)',
              sub: 'Notional traded, by product.',
              series: he('vol', 22e6, 0.0022, 0.14),
              agg: 'sum',
              fmt: ce,
            }),
            K({
              id: 'vc',
              title: 'Volume by Asset Class (USD)',
              sub: 'Notional traded, by what the market tracks.',
              series: bt.map(function (re, st) {
                return {
                  name: re[0],
                  color: j[st],
                  data: S('vc' + re[0], 22e6 * re[1] * v * D, 0.0022, 0.16),
                }
              }),
              agg: 'sum',
              fmt: ce,
            }),
            K({
              id: 'oi',
              title: 'Open Interest (USD)',
              sub: 'Open perpetual positions, by product. Spot has none.',
              series: b
                .filter(function (re) {
                  return re[0] !== 'spot' && (p === 'all' || re[0] === p)
                })
                .map(function (re, st) {
                  return {
                    name: re[1],
                    color: j[st],
                    data: S('oi' + re[0], 61e5 * re[2] * v, 0.0014, 0.05),
                  }
                }),
              agg: 'last',
              fmt: ce,
            }),
            K({
              id: 'lq',
              title: 'Liquidations (USD)',
              sub: 'Positions closed by force, longs and shorts.',
              series: [
                {
                  name: 'Longs',
                  color: '#d7303a',
                  data: S('lql', 21e4 * v * D, 0.001, 0.2, !0),
                },
                {
                  name: 'Shorts',
                  color: j[0],
                  data: S('lqs', 17e4 * v * D, 0.001, 0.2, !0),
                },
              ],
              agg: 'sum',
              fmt: ce,
            }),
          ]
          var Ja = perpMarkets
              .slice(0, 6)
              .map(function (re) {
                return [re, '-PERP', 'Perps']
              })
              .concat(
                spotMarkets
                  .filter(function (re) {
                    return re.cat !== 'Crypto'
                  })
                  .slice(0, 4)
                  .map(function (re) {
                    return [
                      re,
                      '/USDC',
                      re.cat === 'Stocks' || re.cat === 'Indices'
                        ? 'Stocks'
                        : re.cat === 'Forex'
                          ? 'FX'
                          : re.sym === 'XAU'
                            ? 'Gold'
                            : 'Spot',
                    ]
                  }),
              ),
            mn = createSeededRandom(hashString('anmk' + kt + o))
          ;((He.mkts = Ja.filter(function (re) {
            return p === 'all' || re[2].toLowerCase() === p
          })
            .map(function (re) {
              var st = parseCompactUsd(re[0].vol),
                Sa = st * B * 0.012 * v * (0.6 + mn() * 0.8),
                Rn = (mn() - 0.35) * 60
              return {
                raw: Sa,
                sym: re[0].sym + re[1],
                name: re[0].name,
                logo: logos[re[0].sym.toLowerCase()],
                prod: re[2],
                vol: Bt(Sa),
                trades: Bt(Sa / 420),
                traders: Bt(Sa / 9800 + 3),
                fees: Bt(Sa * 42e-5),
                chg: Q ? (Rn >= 0 ? '+' : '-') + Math.abs(Rn).toFixed(1) : '-',
                chgCls: Rn >= 0 ? 'up' : 'down',
              }
            })
            .sort(function (re, st) {
              return st.raw - re.raw
            })
            .slice(0, 8)),
            (He.noMkts = He.mkts.length === 0))
        } else if (l === 'revenue') {
          var ze = ue(Y(Je)),
            Ft = ue(de(Je)),
            Gt = J(Y(Be)),
            Te = J(de(Be)),
            Ze = ue(Y(jt)) - ue(Y(Zt)),
            $t = ue(de(jt)) - ue(de(Zt))
          ;((He.kpis = [
            ne('Net Revenue (USD)', 'Your fee share after the UltraFinance fee and venue fees.', Bt(ze), Qe(ze, Ft)),
            ne(
              'Take Rate (bps)',
              'Your net revenue as a share of volume.',
              ((ze / (ue(Y(et)) || 1)) * 1e4).toFixed(2),
              Qe(ze / (ue(Y(et)) || 1), Ft / (ue(de(et)) || 1)),
            ),
            ne(
              'Revenue per Trader (USD)',
              'Net revenue divided by average daily active traders.',
              Ei(ze / (Gt || 1)),
              Qe(ze / (Gt || 1), Ft / (Te || 1)),
            ),
            ne(
              'Net Deposits (USD)',
              'Deposits minus withdrawals.',
              (Ze >= 0 ? '' : '-') + Bt(Math.abs(Ze)),
              Qe(Math.abs(Ze), Math.abs($t)),
            ),
          ]),
            (He.cards = [
              K({
                id: 'rp',
                title: 'Net Revenue by Product (USD)',
                sub: 'Your fee share, by product.',
                series: he('rev', 9200, 0.0024, 0.16),
                agg: 'sum',
                fmt: ce,
              }),
              K({
                id: 'fs',
                title: 'Fee Split (USD)',
                sub: 'Every fee your users paid, by who keeps it.',
                series: [
                  {
                    name: 'Your fee',
                    color: j[1],
                    data: Je,
                  },
                  {
                    name: 'UltraFinance fee',
                    color: j[0],
                    data: Je.map(function (re) {
                      return re * 0.42
                    }),
                  },
                  {
                    name: 'Venue fees',
                    color: j[3],
                    data: Je.map(function (re, st) {
                      return re * (0.7 + 0.08 * Math.sin(st / 11))
                    }),
                  },
                ],
                agg: 'sum',
                fmt: ce,
              }),
              K({
                id: 'dw',
                kind: 'lines',
                title: 'Deposits and Withdrawals (USD)',
                sub: 'Money moving in and out of your app.',
                series: [
                  {
                    name: 'Deposits',
                    color: j[1],
                    data: jt,
                  },
                  {
                    name: 'Withdrawals',
                    color: j[0],
                    data: Zt,
                  },
                ],
                agg: 'sum',
                fmt: ce,
                fmtAxis: ce,
              }),
              K({
                id: 'tr',
                kind: 'lines',
                title: 'Take Rate by Product (bps)',
                sub: 'Net revenue as a share of volume, by product.',
                help: 'Changes you make to fees show up here.',
                series: b
                  .filter(function (re) {
                    return p === 'all' || re[0] === p
                  })
                  .map(function (re, st) {
                    return {
                      name: re[1],
                      color: j[st],
                      data: S('tr' + re[0], [4.2, 6.5, 5.1, 3.8, 2.6][st], 0, 0.05),
                    }
                  }),
                agg: 'avg',
                zeroBase: !1,
                fmt: function (re) {
                  return re.toFixed(2)
                },
                fmtAxis: function (re) {
                  return re.toFixed(1)
                },
              }),
            ]))
          for (
            var q = createSeededRandom(hashString('antt' + kt + o)), Ke = ze, Ta = [], Ha = 1, Fs = 0;
            Fs < 8;
            Fs++
          ) {
            var Us = Ha * (0.16 + q() * 0.1)
            Ha -= Us
            var Vs = Ej[Math.floor(q() * Ej.length)] + '.' + (10 + Math.floor(q() * 89))
            Ta.push({
              handle: Vs,
              av: generateAvatar(Vs),
              fees: Ei(Ke * Us),
              share: (Us * 100).toFixed(1),
              prods: ['Perps', 'Perps, Spot', 'Spot', 'Perps, Stocks', 'Perps, Spot, Gold'][Math.floor(q() * 5)],
              last: sr(ht - Math.floor(q() * 72) * $s),
            })
          }
          ;((He.top = Ta), (He.topShare = ((1 - Ha) * 100).toFixed(0) + '% of your revenue comes from these 8 traders'))
        } else if (l === 'traders') {
          var A = S('new', (Vt ? 96 : 4) * Math.max(0.2, D * 1.3), 0.0018, 0.2),
            fe = Be.map(function (re) {
              return re * 0.78
            }),
            At = Be.map(function (re) {
              return re * 0.06
            }),
            ba = ue(Y(A)),
            ae = ue(de(A)),
            Ie = J(Y(Be)),
            ra = J(de(Be))
          ;((He.kpis = [
            ne('Active Traders', 'Average traders per day who placed an order.', Bt(Ie), Qe(Ie, ra)),
            ne('New Traders', 'People who placed their first order in ' + We + '.', Bt(ba), Qe(ba, ae)),
            ne(
              'Funded Rate (%)',
              'Signups who made a deposit.',
              (Vt ? 61.4 : 47.2).toFixed(1),
              Qe(Vt ? 61.4 : 47.2, Vt ? 58.9 : 49),
            ),
            ne(
              'Week 4 Retention (%)',
              'Traders still trading four weeks after their first order.',
              (Vt ? 38.2 : 29.5).toFixed(1),
              Qe(Vt ? 38.2 : 29.5, Vt ? 35.7 : 31.1),
            ),
          ]),
            (He.cards = [
              K({
                id: 'at',
                title: 'Active Traders',
                sub: 'Traders per day, by whether they are new, returning or back after a month away.',
                series: [
                  {
                    name: 'Returning',
                    color: j[0],
                    data: fe,
                  },
                  {
                    name: 'New',
                    color: j[1],
                    data: A,
                  },
                  {
                    name: 'Reactivated',
                    color: j[3],
                    data: At,
                  },
                ],
                agg: 'avg',
                fmt: function (re) {
                  return Bt(re)
                },
              }),
            ]))
          var Un = ((Vt ? 4120 : 64) * Math.max(0.2, D * 1.3) * B) / 30,
            pt = [
              ['Signed up', 1],
              ['Wallet created', 0.91],
              ['Funded', Vt ? 0.614 : 0.472],
              ['First trade', Vt ? 0.52 : 0.39],
              ['Fifth trade', Vt ? 0.31 : 0.2],
            ]
          He.funnel = pt.map(function (re, st) {
            return {
              label: re[0],
              n: Bt(Un * re[1]),
              pct: (re[1] * 100).toFixed(1),
              w: (re[1] * 100).toFixed(1),
              step: st ? ((re[1] / pt[st - 1][1]) * 100).toFixed(0) + '% of previous' : 'Everyone who signed up',
            }
          })
          for (var Wt = createSeededRandom(hashString('ancoh' + kt)), Xa = [], Ri = 0; Ri < 8; Ri++) {
            for (var tl = ht - (Ri + 1) * 7 * hn, ri = [], Mo = 1, zs = 0; zs < 8; zs++) {
              if (zs > Ri) {
                ri.push({
                  v: '',
                  bg: 'transparent',
                  cls: 'dv-hm-c is-none',
                })
                continue
              }
              zs && (Mo *= zs === 1 ? 0.55 + Wt() * 0.08 : 0.86 + Wt() * 0.06)
              var oa = Mo * 100
              ri.push({
                v: zs ? oa.toFixed(0) : '100',
                bg: 'color-mix(in srgb, #3b6ff6 ' + Math.round(8 + oa * 0.62) + '%, transparent)',
                cls: 'dv-hm-c' + (oa > 55 ? ' hi' : ''),
              })
            }
            Xa.push({
              week: yr(tl).replace(/, \d{4}$/, ''),
              size: Bt((Vt ? 920 : 14) * (0.8 + Wt() * 0.4)),
              cells: ri,
            })
          }
          ;((He.coh = Xa),
            (He.cohHead = [0, 1, 2, 3, 4, 5, 6, 7].map(function (re) {
              return {
                w: 'W' + re,
              }
            })))
          var ds = createSeededRandom(hashString('ansrc' + kt + o))
          He.src = [
            ['Direct', 0.34],
            ['Referral codes', 0.27],
            ['X', 0.16],
            ['Search', 0.13],
            ['Partners', 0.1],
          ].map(function (re) {
            var st = Un * re[1]
            return {
              src: re[0],
              signups: Bt(st),
              funded: (40 + ds() * 35).toFixed(1),
              rev: Bt(st * (6 + ds() * 14) * (Vt ? 1 : 0.6)),
            }
          })
        } else {
          var pn = [].concat(
              perpVenues,
              spotVenues.filter(function (re) {
                return !perpVenueById[re.id]
              }),
            ),
            oi = createSeededRandom(hashString('anven' + kt)),
            ge = pn.map(function (re) {
              return re.mul * (0.6 + oi() * 0.6)
            }),
            Ce = ge.reduce(function (re, st) {
              return re + st
            }, 0),
            vn = b
              .filter(function (re) {
                return p === 'all' || re[0] === p
              })
              .map(function (re, st) {
                return {
                  name: re[1],
                  color: j[st],
                  data: S('pi' + re[0], [1.9, 3.4, 2.6, 1.4, 0.8][b.indexOf(re)], 0, 0.12).map(function (Sa, Rn) {
                    return Sa - 0.3 + Math.sin(Rn / 6 + st) * 0.45
                  }),
                  w: re[2],
                }
              }),
            jn = function (re) {
              var st = vn.reduce(function (Sa, Rn) {
                return Sa + Rn.w
              }, 0)
              return (
                vn.reduce(function (Sa, Rn) {
                  return Sa + J(re(Rn.data)) * Rn.w
                }, 0) / (st || 1)
              )
            },
            Fi = jn(Y),
            Tl = jn(de)
          ;((He.kpis = [
            ne(
              'Price Improvement (bps)',
              'How much better each fill was than the best single venue at the moment the order was routed, after fees. Weighted by volume.',
              Fi.toFixed(2),
              Qe(Fi, Tl),
            ),
            ne('Fill Rate (%)', 'Orders that filled completely.', '99.31', Qe(99.31, 99.12)),
            ne(
              'Slippage, p50 (bps)',
              'Median gap between the quoted price and the fill price.',
              '0.84',
              Qe(0.84, 0.97, !0),
            ),
            ne(
              'Latency, p50 (ms)',
              'Median time from your API call to the venue acknowledging the order.',
              '41',
              Qe(41, 44, !0),
            ),
          ]),
            (He.cards = [
              K({
                id: 'pi',
                kind: 'lines',
                title: 'Price Improvement (bps)',
                sub: 'Versus the best single venue when each order was routed, after fees.',
                help: 'Days below zero are shown as they happened. We never compare against the worst venue.',
                series: vn,
                agg: 'avg',
                zeroBase: !1,
                fmt: function (re) {
                  return (re >= 0 ? '+' : '') + re.toFixed(2)
                },
                fmtAxis: function (re) {
                  return re.toFixed(1)
                },
              }),
              K({
                id: 'rm',
                title: 'Routing Mix by Venue (%)',
                sub: 'Where your users’ orders filled.',
                series: pn.map(function (re, st) {
                  return {
                    name: re.name,
                    color: [
                      j[1],
                      j[0],
                      j[2],
                      j[3],
                      j[4],
                      '#6a6a68',
                      '#a9a9a6',
                      '#2d63f5',
                      '#c4c4c2',
                      '#5c7fd6',
                      '#7c7c7a',
                    ][st % 11],
                    logo: re.logo,
                    data: S('rm' + re.id, (1e6 * ge[st]) / Ce, 0.001, 0.12),
                  }
                }),
                agg: 'sum',
                modes: [
                  {
                    v: 'pct',
                    txt: '%',
                    aria: 'Share of total',
                  },
                  {
                    v: 'abs',
                    ic: Nh,
                    aria: 'Values',
                  },
                ],
                fmt: ce,
              }),
            ]))
          var hF = 0,
            No = [
              ['Under 1K', 0.4, 1.6],
              ['1K to 10K', 0.7, 2.4],
              ['10K to 100K', 1.6, 4.9],
              ['Over 100K', 3.8, 11.2],
            ]
          ;(No.forEach(function (re) {
            hF = Math.max(hF, re[2])
          }),
            (He.slip = No.map(function (re) {
              return {
                size: re[0],
                p50: re[1].toFixed(1),
                p95: re[2].toFixed(1),
                w50: ((re[1] / hF) * 100).toFixed(1),
                w95: ((re[2] / hF) * 100).toFixed(1),
              }
            })),
            (He.vens = pn
              .map(function (re, st) {
                var Sa = (ge[st] / Ce) * 100
                return {
                  raw: Sa,
                  name: re.name,
                  logo: re.logo,
                  share: Sa.toFixed(1),
                  fill: (98.2 + oi() * 1.7).toFixed(2),
                  partial: (0.4 + oi() * 2.2).toFixed(1),
                  slip: (0.5 + oi() * 1.9).toFixed(2),
                  lat: String(Math.round(30 + oi() * 90)),
                }
              })
              .sort(function (re, st) {
                return st.raw - re.raw
              })))
        }
        ;((He.hasCards = He.cards.length > 0), (O.an = He))
      })());
    ;((function () {
        var l = U.dvPolEdit || null,
          o = U.dvEdit || null,
          B = !!l || !!o,
          Q = {
            tiers: 'Access by KYC tier',
            caps: 'Leverage caps',
            regions: 'Blocked regions',
            wd: 'Withdrawal rules',
          },
          p = function (K, he) {
            var le = l === K
            return {
              on: le,
              view: !le,
              dis: B && !le,
              cls: 'dv-card' + (he || '') + (le ? ' is-editing' : ''),
              edit: function () {
                s.setState({
                  dvPolEdit: K,
                  dvPolD: JSON.parse(JSON.stringify(s.state.dvPol || _x)),
                  dvEdit: null,
                  ddOpen: null,
                })
              },
            }
          }
        ;((O.pol.e = {
          tiers: p('tiers', ' dv-tcard'),
          caps: p('caps'),
          regions: p('regions'),
          wd: p('wd'),
        }),
          (O.pol.cancel = function () {
            s.setState({
              dvPolEdit: null,
              dvPolD: null,
              ddOpen: null,
            })
          }),
          (O.pol.saveDis = !e1),
          (O.pol.save = function () {
            if (s.state.dvPolD) {
              var K = Q[s.state.dvPolEdit] || 'Policies'
              wt(
                {
                  dvPol: JSON.parse(JSON.stringify(s.state.dvPolD)),
                  dvPolD: null,
                  dvPolEdit: null,
                  ddOpen: null,
                },
                'Updated ' + K.charAt(0).toLowerCase() + K.slice(1),
                Yn,
                K + ' saved. Changes apply to new orders and withdrawals right away.',
              )
            }
          }))
        var c = mg
        ;(O.pol.tiers.forEach(function (K, he) {
          var le = c.tiers[he]
          ;((K.spotOn = !!le.spot),
            (K.spotOff = !le.spot),
            (K.perpsOn = !!le.perps),
            (K.perpsOff = !le.perps),
            (K.wdTxt = Bt(le.wd)),
            (K.levTxt = le.perps ? String(le.lev) : '-'))
        }),
          (O.pol.cooldownTxt = Bt(c.cooldown)),
          (O.pol.reviewTxt = Bt(c.review)),
          (O.pol.allowTxt = c.allowlist ? 'On' : 'Off'))
        var v = o === 'name'
        ;((O.st.nameOn = v),
          (O.st.nameView = !v),
          (O.st.nameDis = B && !v),
          (O.st.nameSaveDis = !O.st.nameDirty),
          (O.st.editName = function () {
            s.setState({
              dvEdit: 'name',
              dvNameDraft: Yn,
              dvPolEdit: null,
              dvPolD: null,
            })
          }),
          (O.st.cancelName = function () {
            s.setState({
              dvEdit: null,
              dvNameDraft: null,
            })
          }))
        var j = O.st.saveName
        O.st.saveName = function () {
          O.st.nameSaveDis ||
            (j(),
            s.setState({
              dvEdit: null,
            }))
        }
        var b = o === 'apv',
          D = U.dvApvD || {
            thr: String(Dd),
            roles: Object.assign({}, _h),
          },
          L = parseFloat(String(D.thr).replace(/,/g, '')) || 0,
          T =
            b &&
            (L !== Dd ||
              ['Admin', 'Finance'].some(function (K) {
                return !!D.roles[K] != !!_h[K]
              }))
        ;((O.st.ae = {
          on: b,
          view: !b,
          dis: B && !b,
          cls: 'dv-card' + (b ? ' is-editing' : ''),
          saveDis: !T || !(L > 0),
          edit: function () {
            s.setState({
              dvEdit: 'apv',
              dvApvD: {
                thr: String(Dd),
                roles: Object.assign({}, _h),
              },
              dvPolEdit: null,
              dvPolD: null,
            })
          },
          cancel: function () {
            s.setState({
              dvEdit: null,
              dvApvD: null,
            })
          },
          save: function () {
            !(L > 0) ||
              !T ||
              wt(
                {
                  dvThr: L,
                  dvApvRoles: Object.assign({}, D.roles),
                  dvEdit: null,
                  dvApvD: null,
                },
                'Updated treasury approvals',
                Bt(L) + ' USD',
                'Saved. Moves of ' + Bt(L) + ' USD or more need two approvers.',
              )
          },
        }),
          (O.st.thrTxt = Bt(Dd)),
          (O.st.thrD = D.thr),
          (O.st.onThrD = function (K) {
            var he = K.target.value
            s.setState({
              dvApvD: Object.assign({}, s.state.dvApvD || D, {
                thr: he,
              }),
            })
          }),
          (O.st.rolesE = ['Owner', 'Admin', 'Finance'].map(function (K) {
            var he = K === 'Owner' || !!_h[K],
              le = K === 'Owner' || !!D.roles[K]
            return {
              label: K,
              txt: he ? 'Can approve' : 'Cannot approve',
              txtCls: he ? 'dv-val' : 'dv-val dv-muted',
              sw: br(le),
              fixed: K === 'Owner',
              toggle: function () {
                if (K !== 'Owner') {
                  var et = s.state.dvApvD || D,
                    ot = Object.assign({}, et.roles)
                  ;((ot[K] = !ot[K]),
                    s.setState({
                      dvApvD: Object.assign({}, et, {
                        roles: ot,
                      }),
                    }))
                }
              },
            }
          })))
        var W = {
            curl: ['curl'],
            node: ['import', 'from', 'const', 'await', 'new', 'async', 'function', 'return'],
            python: ['import', 'from', 'as', 'def', 'return', 'async', 'await', 'with', 'for', 'in'],
            go: ['package', 'import', 'func', 'if', 'nil', 'return', 'var', 'for', 'defer', 'err'],
            rust: ['use', 'async', 'fn', 'let', 'await', 'mut', 'pub', 'Ok', 'while', 'Some'],
            json: ['true', 'false', 'null'],
          },
          S = function (K, he) {
            var le = W[he] || []
            return K.split(
              `
`,
            ).map(function (et) {
              for (
                var ot =
                    /((?:https?|wss?):\/\/[^\s\\]+)|("(?:[^"\\]|\\.)*")|(\/\/.*$|#(?!\[).*$)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(--?[a-z][a-z-]*)|(\s+)|([\s\S])/g,
                  Be = [],
                  Je;
                (Je = ot.exec(et));
              ) {
                var jt = Je[0],
                  Zt = 'p'
                ;(Je[1] || Je[2]
                  ? (Zt = 's')
                  : Je[3]
                    ? (Zt = he === 'curl' || he === 'json' ? 'p' : 'c')
                    : Je[4]
                      ? (Zt = 'n')
                      : Je[5]
                        ? (Zt = le.indexOf(jt) > -1 ? 'k' : /^[A-Z]/.test(jt) ? 't' : 'i')
                        : Je[6]
                          ? (Zt = 'f')
                          : Je[7] && (Zt = 'w'),
                  Be.push({
                    t: jt,
                    k: 'tk-' + Zt,
                  }))
              }
              return {
                toks: Be.length
                  ? Be
                  : [
                      {
                        t: ' ',
                        k: 'tk-w',
                      },
                    ],
              }
            })
          }
        O.tok = S
        var Y = 'sk_' + kt + '_••••' + t1,
          de = (U.dvOvProd || 'all') === 'spot',
          ue = de ? 'SOL/USDC' : 'BTC-PERP',
          J = de ? '184.27' : '86412.5',
          Ne = de ? 'jupiter' : 'hyperliquid',
          ce = {
            curl:
              `curl https://api.ultrafinance.xyz/v1/orders \\
  -H "Authorization: Bearer ` +
              Y +
              `" \\
  -H "Content-Type: application/json" \\
  -d '{
    "market": "` +
              ue +
              `",
    "side": "buy",
    "size": 250,
    "user": "usr_8f2k1x"
  }'`,
            node:
              `const res = await fetch("https://api.ultrafinance.xyz/v1/orders", {
  method: "POST",
  headers: {
    Authorization: "Bearer " + process.env.ULTRAFINANCE_SECRET_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    market: "` +
              ue +
              `",
    side: "buy",
    size: 250,
    user: "usr_8f2k1x",
  }),
});

const order = await res.json();`,
            python:
              `import os
import requests

res = requests.post(
    "https://api.ultrafinance.xyz/v1/orders",
    headers={"Authorization": "Bearer " + os.environ["ULTRAFINANCE_SECRET_KEY"]},
    json={
        "market": "` +
              ue +
              `",
        "side": "buy",
        "size": 250,
        "user": "usr_8f2k1x",
    },
)
order = res.json()`,
            go:
              `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"market": "` +
              ue +
              `",
		"side":   "buy",
		"size":   250,
		"user":   "usr_8f2k1x",
	})

	req, _ := http.NewRequest("POST", "https://api.ultrafinance.xyz/v1/orders", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("ULTRAFINANCE_SECRET_KEY"))
	req.Header.Set("Content-Type", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		log.Fatal(err)
	}
	defer res.Body.Close()

	var order map[string]any
	json.NewDecoder(res.Body).Decode(&order)
	fmt.Println(order["id"])
}`,
            rust:
              `use serde_json::{json, Value};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let key = std::env::var("ULTRAFINANCE_SECRET_KEY")?;

    let order: Value = reqwest::Client::new()
        .post("https://api.ultrafinance.xyz/v1/orders")
        .bearer_auth(key)
        .json(&json!({
            "market": "` +
              ue +
              `",
            "side": "buy",
            "size": 250,
            "user": "usr_8f2k1x"
        }))
        .send()
        .await?
        .json()
        .await?;

    println!("{}", order["id"]);
    Ok(())
}`,
          },
          Qe = {
            curl:
              `wscat -c wss://api.ultrafinance.xyz/v1/stream \\
  -H "Authorization: Bearer ` +
              Y +
              `"

> {"type": "subscribe", "channels": ["orders", "positions"], "user": "usr_8f2k1x"}`,
            node: `import WebSocket from "ws";

const ws = new WebSocket("wss://api.ultrafinance.xyz/v1/stream", {
  headers: { Authorization: "Bearer " + process.env.ULTRAFINANCE_SECRET_KEY },
});

ws.on("open", () => {
  ws.send(JSON.stringify({
    type: "subscribe",
    channels: ["orders", "positions"],
    user: "usr_8f2k1x",
  }));
});

ws.on("message", (data) => console.log(JSON.parse(data)));`,
            python: `import asyncio
import json
import os
import websockets

async def main():
    headers = {"Authorization": "Bearer " + os.environ["ULTRAFINANCE_SECRET_KEY"]}
    async with websockets.connect(
        "wss://api.ultrafinance.xyz/v1/stream", additional_headers=headers
    ) as ws:
        await ws.send(json.dumps({
            "type": "subscribe",
            "channels": ["orders", "positions"],
            "user": "usr_8f2k1x",
        }))
        async for message in ws:
            print(json.loads(message))

asyncio.run(main())`,
            go: `package main

import (
	"log"
	"net/http"
	"os"

	"github.com/gorilla/websocket"
)

func main() {
	header := http.Header{"Authorization": {"Bearer " + os.Getenv("ULTRAFINANCE_SECRET_KEY")}}
	conn, _, err := websocket.DefaultDialer.Dial("wss://api.ultrafinance.xyz/v1/stream", header)
	if err != nil {
		log.Fatal(err)
	}
	defer conn.Close()

	conn.WriteJSON(map[string]any{
		"type":     "subscribe",
		"channels": []string{"orders", "positions"},
		"user":     "usr_8f2k1x",
	})

	for {
		var event map[string]any
		if err := conn.ReadJSON(&event); err != nil {
			log.Fatal(err)
		}
		log.Println(event["type"])
	}
}`,
            rust: `use futures_util::{SinkExt, StreamExt};
use tokio_tungstenite::connect_async;
use tokio_tungstenite::tungstenite::{client::IntoClientRequest, Message};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let key = std::env::var("ULTRAFINANCE_SECRET_KEY")?;
    let mut req = "wss://api.ultrafinance.xyz/v1/stream".into_client_request()?;
    req.headers_mut().insert("Authorization", format!("Bearer {key}").parse()?);

    let (mut ws, _) = connect_async(req).await?;
    let sub = serde_json::json!({
        "type": "subscribe",
        "channels": ["orders", "positions"],
        "user": "usr_8f2k1x"
    });
    ws.send(Message::text(sub.to_string())).await?;

    while let Some(msg) = ws.next().await {
        println!("{}", msg?);
    }
    Ok(())
}`,
          },
          ne = ce[U.dvLang] ? U.dvLang : 'curl'
        ;((O.ov.langs = [
          ['curl', 'cURL'],
          ['node', 'Node.js'],
          ['python', 'Python'],
          ['go', 'Go'],
          ['rust', 'Rust'],
        ].map(function (K) {
          var he = ne === K[0]
          return {
            label: K[1],
            cls: 'dv-cg-tab' + (he ? ' is-on' : ''),
            pressed: he ? 'true' : 'false',
            pick: function () {
              s.setState({
                dvLang: K[0],
              })
            },
          }
        })),
          (O.ov.codeLines = S(ce[ne].replace(/\t/g, '    '), ne)),
          (O.ov.copyCode = Ms(
            ne === 'curl' ? ce.curl.replace(Y, v0) : ce[ne],
            ne === 'curl' ? 'cURL request copied with your ' + kt + ' secret key' : 'Copied',
          )),
          (O.ov.wsLangs = [
            ['curl', 'wscat'],
            ['node', 'Node.js'],
            ['python', 'Python'],
            ['go', 'Go'],
            ['rust', 'Rust'],
          ].map(function (K) {
            var he = ne === K[0]
            return {
              label: K[1],
              cls: 'dv-cg-tab' + (he ? ' is-on' : ''),
              pressed: he ? 'true' : 'false',
              pick: function () {
                s.setState({
                  dvLang: K[0],
                })
              },
            }
          })),
          (O.ov.wsLines = S(Qe[ne].replace(/\t/g, '    '), ne)),
          (O.ov.copyWs = Ms(
            ne === 'curl' ? Qe.curl.replace(Y, v0) : Qe[ne],
            ne === 'curl' ? 'wscat command copied with your ' + kt + ' secret key' : 'Copied',
          )))
        var We =
          `{
  "type": "order.filled",
  "data": {
    "id": "ord_3Kx9Qm2vTp",
    "market": ` +
          JSON.stringify(ue) +
          `,
    "side": "buy",
    "size": 250,
    "avg_price": ` +
          J +
          `,
    "venue": ` +
          JSON.stringify(Ne) +
          `,
    "user": "usr_8f2k1x"
  },
  "livemode": ` +
          (Vt ? 'true' : 'false') +
          `
}`
        ;((O.ov.evtLines = S(We, 'json')), (O.ov.copyEvt = Ms(We, 'Event copied')))
        var Nt =
          `{
  "id": "ord_3Kx9Qm2vTp",
  "object": "order",
  "market": ` +
          JSON.stringify(ue) +
          `,
  "side": "buy",
  "size": 250,
  "status": "filled",
  "venue": ` +
          JSON.stringify(Ne) +
          `,
  "avg_price": ` +
          J +
          `,
  "price_improvement_bps": 1.8,
  "user": "usr_8f2k1x",
  "livemode": ` +
          (Vt ? 'true' : 'false') +
          `
}`
        ;((O.ov.respLines = S(Nt, 'json')), (O.ov.copyResp = Ms(Nt, 'Response copied')))
        var Re = U.dvQs === 'ws'
        O.ov.qs = {
          m: Re ? 'WSS' : 'POST',
          path: Re ? '/v1/stream' : '/v1/orders',
          seg: [
            ['rest', 'REST'],
            ['ws', 'WebSocket'],
          ].map(function (K) {
            var he = (Re ? 'ws' : 'rest') === K[0]
            return {
              label: K[1],
              cls: 'dv-env-o' + (he ? ' is-on' : ''),
              pressed: he ? 'true' : 'false',
              pick: function () {
                s.setState({
                  dvQs: K[0],
                })
              },
            }
          }),
          tabs: Re ? O.ov.wsLangs : O.ov.langs,
          lines: Re ? O.ov.wsLines : O.ov.codeLines,
          copy: Re ? O.ov.copyWs : O.ov.copyCode,
          respTitle: Re ? 'Event' : '201 Response',
          resp: Re ? O.ov.evtLines : O.ov.respLines,
          copyResp: Re ? O.ov.copyEvt : O.ov.copyResp,
        }
      })());
    ;((function () {
        var l = 6e4,
          o = O.tok,
          B = [
            {
              id: 'ag1',
              name: 'Treasury rebalancer',
              purpose: 'Rebalancing',
              sponsor: 'tunde.fin',
              access: 'mcp',
              st: 'active',
              created: ht - 41 * hn,
              last: ht - 4 * l,
              used: 61250,
              al: {
                perAction: 25e3,
                perDay: 1e5,
                lev: 0,
                markets: 'None',
                dests: 'Own venue accounts',
                exp: ht + 58 * hn,
              },
            },
            {
              id: 'ag2',
              name: 'Fee sweeper',
              purpose: 'Fee sweeps',
              sponsor: 'mira.ops',
              access: 'api',
              st: 'active',
              created: ht - 63 * hn,
              last: ht - 5 * $s,
              used: 31250,
              al: {
                perAction: 5e4,
                perDay: 5e4,
                lev: 0,
                markets: 'None',
                dests: 'Treasury wallet',
                exp: ht + 31 * hn,
              },
            },
            {
              id: 'ag3',
              name: 'BTC hedger',
              purpose: 'Hedging',
              sponsor: 'kai.trades',
              access: 'both',
              st: 'active',
              created: ht - 22 * hn,
              last: ht - l,
              used: 142800,
              al: {
                perAction: 2e4,
                perDay: 25e4,
                lev: 3,
                markets: 'BTC-PERP, ETH-PERP',
                dests: 'None',
                exp: ht + 68 * hn,
              },
            },
            {
              id: 'ag4',
              name: 'Research analyst',
              purpose: 'Research',
              sponsor: 'leo.dev',
              access: 'mcp',
              st: 'active',
              created: ht - 9 * hn,
              last: ht - 12 * l,
              used: 0,
              al: {
                perAction: 0,
                perDay: 0,
                lev: 0,
                markets: 'None',
                dests: 'None',
                exp: ht + 81 * hn,
              },
            },
            {
              id: 'ag5',
              name: 'Support triage',
              purpose: 'Ops',
              sponsor: 'sana.support',
              access: 'mcp',
              st: 'paused',
              created: ht - 30 * hn,
              last: ht - 2 * hn,
              used: 0,
              al: {
                perAction: 0,
                perDay: 0,
                lev: 0,
                markets: 'None',
                dests: 'None',
                exp: ht + 14 * hn,
              },
            },
          ],
          Q = {
            api: 'API',
            mcp: 'MCP',
            both: 'API and MCP',
          },
          p = ['Treasury moves', 'Rebalancing', 'Fee sweeps', 'Hedging', 'Research', 'Ops'],
          c = U.dvAgents || B,
          v = !!U.dvAgPausedAll,
          j = {}
        c.forEach(function (A) {
          j[A.id] = A
        })
        var b = function (A) {
            return A.st === 'revoked' ? 'revoked' : A.st === 'paused' || v ? 'paused' : 'active'
          },
          D = {
            active: 'Active',
            paused: 'Paused',
            revoked: 'Revoked',
          },
          L = (U.dvTeam || qh).map(function (A) {
            return A.name
          }),
          T = function (A) {
            return (s.state.dvAgents || B).map(A)
          },
          W = function () {
            return s.state.dvAppr || iQ
          },
          S = (U.dvAppr || iQ).filter(function (A) {
            return A.env === kt && !A.done && A.agent
          }),
          Y = function (A) {
            if (A <= 0) return 'Expired'
            var fe = Math.round(A / l)
            return fe < 60 ? fe + 'm' : Math.round(fe / 60) + 'h'
          },
          de = function (A, fe) {
            return [
              Object.assign(
                {
                  id: 'x' + Date.now() + Math.floor(Math.random() * 1e4),
                  agent: A,
                  env: kt,
                  at: Date.now(),
                },
                fe,
              ),
            ].concat(s.state.dvAgAct || [])
          },
          ue = U.dvMcpSes || [
            {
              id: 'ms1',
              agent: 'ag1',
              client: 'Claude',
              since: ht - 6 * $s,
              calls: 214,
              last: ht - 4 * l,
            },
            {
              id: 'ms2',
              agent: 'ag3',
              client: 'Custom agent',
              since: ht - 26 * $s,
              calls: 1843,
              last: ht - l,
            },
            {
              id: 'ms3',
              agent: 'ag4',
              client: 'Cursor',
              since: ht - 3 * $s,
              calls: 57,
              last: ht - 12 * l,
            },
          ],
          J = function (A) {
            return W().map(function (fe) {
              return fe.agent === A && !fe.done
                ? Object.assign({}, fe, {
                    done: !0,
                  })
                : fe
            })
          }
        s._agConfirm = function (A, fe, At) {
          var ba = fe
            ? (s.state.dvAgents || B).filter(function (Wt) {
                return Wt.id === fe
              })[0]
            : null
          if (A === 'agPause' && ba)
            wt(
              Object.assign(At, {
                dvAgents: T(function (Wt) {
                  return Wt.id === fe
                    ? Object.assign({}, Wt, {
                        st: 'paused',
                      })
                    : Wt
                }),
                dvAppr: J(fe),
                dvMcpSes: (s.state.dvMcpSes || ue).filter(function (Wt) {
                  return Wt.agent !== fe
                }),
              }),
              'Paused agent',
              ba.name,
              ba.name + ' paused. Its keys return 403 agent_paused.',
            )
          else if (A === 'agResume' && ba)
            wt(
              Object.assign(At, {
                dvAgents: T(function (Wt) {
                  return Wt.id === fe
                    ? Object.assign({}, Wt, {
                        st: 'active',
                      })
                    : Wt
                }),
              }),
              'Resumed agent',
              ba.name,
              ba.name + ' resumed.',
            )
          else if (A === 'agPauseAll')
            wt(
              Object.assign(At, {
                dvAgPausedAll: !0,
                dvAppr: W().map(function (Wt) {
                  return Wt.agent && !Wt.done
                    ? Object.assign({}, Wt, {
                        done: !0,
                      })
                    : Wt
                }),
                dvMcpSes: [],
              }),
              'Paused all agents',
              Yn,
              'All agents paused. Parked requests were cancelled and MCP sessions closed.',
            )
          else if (A === 'agResumeAll')
            wt(
              Object.assign(At, {
                dvAgPausedAll: !1,
              }),
              'Resumed all agents',
              Yn,
              'Agents resumed. Agents you paused one by one stay paused.',
            )
          else if (A === 'agRevoke' && ba)
            wt(
              Object.assign(At, {
                dvAgents: T(function (Wt) {
                  return Wt.id === fe
                    ? Object.assign({}, Wt, {
                        st: 'revoked',
                      })
                    : Wt
                }),
                dvAgKeys: Object.assign(
                  {},
                  s.state.dvAgKeys || {},
                  (function () {
                    var Wt = {}
                    return ((Wt[fe] = []), Wt)
                  })(),
                ),
                dvAppr: J(fe),
                dvMcpSes: (s.state.dvMcpSes || ue).filter(function (Wt) {
                  return Wt.agent !== fe
                }),
                dvAgent: null,
              }),
              'Revoked agent',
              ba.name,
              ba.name + ' revoked. Its keys stopped working.',
            )
          else if (A === 'agKeyRevoke') {
            var ae = String(fe).split('|'),
              Ie = ae[0],
              ra = ae[1],
              Un = ce(Ie).filter(function (Wt) {
                return Wt.id !== ra
              }),
              pt = Object.assign({}, s.state.dvAgKeys || {})
            ;((pt[Ie] = Un),
              wt(
                Object.assign(At, {
                  dvAgKeys: pt,
                }),
                'Revoked agent key',
                (j[Ie] || {}).name,
                'Key revoked.',
              ))
          }
        }
        var Ne = function (A, fe, At, ba, ae, Ie) {
            return function () {
              s.setState({
                dvSheet: 'confirm',
                dvF: {},
                dvConfirm: {
                  kind: A,
                  id: fe,
                  title: At,
                  body: ba,
                  cta: ae,
                  danger: !!Ie,
                },
              })
            }
          },
          ce = function (A) {
            var fe = (s.state.dvAgKeys || {})[A]
            if (fe) return fe
            var At =
              (s.state.dvAgents || B).filter(function (ba) {
                return ba.id === A
              })[0] || {}
            return ['test', 'live'].map(function (ba) {
              return {
                id: A + '-' + ba,
                env: ba,
                last4: hashString(A + ba)
                  .toString(16)
                  .slice(-4),
                created: At.created || ht,
                used: At.last || null,
                exp: (At.al || {}).exp || ht + 90 * hn,
              }
            })
          },
          Qe = function (A) {
            return function () {
              s.setState({
                dvAgent: A,
                dvAgEdit: null,
                dvAgD: null,
                ddOpen: null,
              })
              try {
                var fe = document.querySelector('.dv-main')
                fe && (fe.scrollTop = 0)
              } catch {}
            }
          },
          ne = U.dvAgent && j[U.dvAgent] && Mn === 'agents' ? j[U.dvAgent] : null
        O.ag = {
          isList: !ne,
          isDetail: !!ne,
          listActs: Mn === 'agents' && !ne,
          detActs: Mn === 'agents' && !!ne,
          allPaused: v,
          canPauseAll: !v,
          pauseAll: Ne(
            'agPauseAll',
            null,
            'Pause All Agents?',
            'Every agent key returns 403 agent_paused at once, MCP sessions close and parked requests are cancelled. Open orders stay open and positions are never closed for you.',
            'Pause all agents',
            !0,
          ),
          resumeAll: Ne(
            'agResumeAll',
            null,
            'Resume All Agents?',
            'Agents go back to work within their allowances. Agents you paused one by one stay paused.',
            'Resume agents',
          ),
          create: h0('agent', {
            purpose: 'Rebalancing',
            sponsor: Is,
            access: 'mcp',
            perAction: '10000',
            perDay: '50000',
            lev: '0',
            exp: '90',
          }),
          back: function () {
            s.setState({
              dvAgent: null,
              dvAgEdit: null,
              dvAgD: null,
            })
          },
          hasAppr: S.length > 0,
          appr: S.map(function (A) {
            var fe = A.sponsor === Is,
              At = A.at + (A.cat === 'trade' ? 5 * l : 24 * $s) - U.now,
              ba = Ei(A.amt * ii),
              ae = function (Ie) {
                var ra = W().map(function (pt) {
                    return pt.id === A.id
                      ? Object.assign({}, pt, {
                          done: !0,
                          apv: Ie ? pt.apv.concat([Is]) : pt.apv,
                        })
                      : pt
                  }),
                  Un = {
                    dvAppr: ra,
                    dvAgAct: de(A.agent, {
                      ch: A.cat === 'trade' ? 'REST' : 'MCP',
                      action: A.kind,
                      detail: A.dest + (A.net ? ' on ' + A.net : ''),
                      amt: A.amt * ii,
                      dec: Ie ? 'Approved by ' + Is : 'Rejected by ' + Is,
                    }),
                  }
                ;(Ie &&
                  A.cat !== 'trade' &&
                  (Un.dvTx = [
                    {
                      id: 'tx' + Date.now(),
                      env: kt,
                      kind: A.kind,
                      amt: A.amt * ii,
                      net: A.net,
                      st: 'Completed',
                      at: Date.now(),
                    },
                  ].concat(s.state.dvTx || [])),
                  wt(
                    Un,
                    (Ie ? 'Approved ' : 'Rejected ') + 'agent request',
                    A.by + ', ' + A.kind.toLowerCase() + ' ' + ba + ' USD',
                    Ie
                      ? A.cat === 'trade'
                        ? 'Approved. The order goes to ' + A.net + ' now.'
                        : 'Approved. ' + ba + ' USD is on its way to ' + A.dest + '.'
                      : 'Rejected. Nothing happened and ' + A.by + ' was told.',
                  ))
              }
            return {
              agent: A.by,
              sponsorLine: 'Sponsor ' + A.sponsor,
              kind: A.kind,
              dest: A.dest + (A.net ? ' on ' + A.net : ''),
              amt: ba,
              limit: A.limit,
              exp: Y(At),
              canApprove: !fe,
              cantApprove: fe,
              why: 'You sponsor this agent. Someone else on your team has to approve its requests.',
              approve: function () {
                ae(!0)
              },
              reject: function () {
                ae(!1)
              },
            }
          }),
          rowsAll: c.map(function (A) {
            var fe = b(A)
            return {
              name: A.name,
              purpose: A.purpose,
              sponsor: A.sponsor,
              access: Q[A.access] || 'MCP',
              status: D[fe],
              stCls: 'dv-st' + (fe === 'revoked' ? ' revoked' : fe === 'active' ? ' active' : ' paused'),
              usedPct: A.al.perDay ? Math.min(100, Math.round((A.used / A.al.perDay) * 100)) : 0,
              usedCls: 'dv-bar dv-bar-w' + (A.al.perDay && A.used / A.al.perDay >= 0.9 ? ' is-hot' : ''),
              used: Bt(A.used),
              perDay: Bt(A.al.perDay),
              last: A.last ? sr(A.last) : 'Never',
              open: Qe(A.id),
              s_used: A.used,
              s_last: A.last || 0,
              s_st: fe === 'active' ? 0 : fe === 'paused' ? 1 : 2,
              canPause: fe === 'active',
              canResume: A.st === 'paused' && !v,
              pause: Ne(
                'agPause',
                A.id,
                'Pause ' + A.name + '?',
                'Its keys return 403 agent_paused at once, its MCP sessions close and its parked requests are cancelled. Reads keep working. Open orders stay open.',
                'Pause agent',
                !0,
              ),
              resume: Ne(
                'agResume',
                A.id,
                'Resume ' + A.name + '?',
                'It goes back to work within its allowance.',
                'Resume agent',
              ),
            }
          }),
        }
        var We = Cd('ag', O.ag.rowsAll, [
          [
            'Agent',
            'name',
            function (A) {
              return A.name
            },
          ],
          [
            'Sponsor',
            'sponsor',
            function (A) {
              return A.sponsor
            },
          ],
          [
            'Status',
            'st',
            function (A) {
              return A.s_st
            },
          ],
          [
            'Used Today (USD)',
            'used',
            function (A) {
              return A.s_used
            },
            -1,
          ],
          [
            'Last Active',
            'last',
            function (A) {
              return A.s_last
            },
            -1,
          ],
          ['Actions', 'acts', null],
        ])
        ;((O.ag.heads = We.heads),
          (O.ag.pager = xU('ag', We.rows, 8)),
          (O.ag.rows = O.ag.pager.rows),
          (O.ag.hasRows = O.ag.rowsAll.length > 0),
          (O.ag.noRows = !O.ag.hasRows))
        var Nt = U.dvAgEdit || null,
          Re = U.dvAgD || {},
          K = !!Nt || !!U.dvEdit || !!U.dvPolEdit || !!U.dvSecEdit || !!U.dvMcpEdit
        ;((O.ag.d = {
          al: {},
          keys: [],
          act: [],
        }),
          (O.ag.dd = {
            purposeDD: {
              opts: [],
            },
            sponsorDD: {
              opts: [],
            },
            accessSeg: [],
          }),
          (O.ag.ad = {
            on: {},
            expDD: {
              opts: [],
            },
          }))
        var he = function (A, fe, At, ba) {
          var ae = Nt === A
          return {
            on: ae,
            view: !ae,
            dis: K && !ae,
            cls: 'dv-card' + (ae ? ' is-editing' : ''),
            saveDis: !At,
            edit: function () {
              s.setState({
                dvAgEdit: A,
                dvAgD: JSON.parse(JSON.stringify(fe)),
                ddOpen: null,
              })
            },
            cancel: function () {
              s.setState({
                dvAgEdit: null,
                dvAgD: null,
                ddOpen: null,
              })
            },
            save: ba,
          }
        }
        if (
          ((O.ag.e = {
            det: he('det', {}, !1, function () {}),
            al: he('al', {}, !1, function () {}),
          }),
          ne)
        ) {
          var le = ne,
            et = b(le),
            ot = function (A) {
              s.setState({
                dvAgD: Object.assign({}, s.state.dvAgD || {}, A),
              })
            },
            Be = {
              name: le.name,
              purpose: le.purpose,
              sponsor: le.sponsor,
              access: le.access,
            },
            Je =
              Nt === 'det' &&
              String(Re.name || '').trim() &&
              (String(Re.name).trim() !== le.name ||
                Re.purpose !== le.purpose ||
                Re.sponsor !== le.sponsor ||
                Re.access !== le.access),
            jt = function (A) {
              var fe = parseFloat(String(A ?? '').replace(/,/g, ''))
              return isFinite(fe) && fe >= 0 ? fe : null
            },
            Zt = {
              perAction: Bt(le.al.perAction),
              perDay: Bt(le.al.perDay),
              lev: String(le.al.lev),
              markets: le.al.markets,
              dests: le.al.dests,
              expDays: String(Math.max(1, Math.round((le.al.exp - ht) / hn))),
            },
            He = ['perAction', 'perDay', 'lev'].every(function (A) {
              return jt(Re[A]) !== null
            }),
            Tt =
              Nt === 'al' &&
              He &&
              (jt(Re.perAction) !== le.al.perAction ||
                jt(Re.perDay) !== le.al.perDay ||
                jt(Re.lev) !== le.al.lev ||
                String(Re.markets || '').trim() !== le.al.markets ||
                String(Re.dests || '').trim() !== le.al.dests ||
                Re.expDays !== Zt.expDays)
          ;((O.ag.e = {
            det: he('det', Be, !!Je, function () {
              Je &&
                wt(
                  {
                    dvAgents: T(function (A) {
                      return A.id === le.id
                        ? Object.assign({}, A, {
                            name: String(Re.name).trim(),
                            purpose: Re.purpose,
                            sponsor: Re.sponsor,
                            access: Re.access,
                          })
                        : A
                    }),
                    dvAgEdit: null,
                    dvAgD: null,
                    ddOpen: null,
                  },
                  'Updated agent',
                  String(Re.name).trim(),
                  'Saved.',
                )
            }),
            al: he('al', Zt, !!Tt, function () {
              if (Tt) {
                var A = {
                    perAction: jt(Re.perAction),
                    perDay: jt(Re.perDay),
                    lev: jt(Re.lev),
                    markets: String(Re.markets || '').trim() || 'None',
                    dests: String(Re.dests || '').trim() || 'None',
                    exp: ht + parseInt(Re.expDays, 10) * hn,
                  },
                  fe = []
                ;(A.perAction !== le.al.perAction &&
                  fe.push('per action ' + Bt(le.al.perAction) + ' to ' + Bt(A.perAction)),
                  A.perDay !== le.al.perDay && fe.push('per day ' + Bt(le.al.perDay) + ' to ' + Bt(A.perDay)),
                  A.lev !== le.al.lev && fe.push('leverage ' + le.al.lev + ' to ' + A.lev),
                  wt(
                    {
                      dvAgents: T(function (At) {
                        return At.id === le.id
                          ? Object.assign({}, At, {
                              al: A,
                            })
                          : At
                      }),
                      dvAgEdit: null,
                      dvAgD: null,
                      ddOpen: null,
                    },
                    'Updated allowance',
                    le.name + (fe.length ? ', ' + fe.join(', ') : ''),
                    'Allowance saved for ' + le.name + '.',
                  ))
              }
            }),
          }),
            (O.ag.dd = {
              name: Re.name || '',
              onName: function (A) {
                ot({
                  name: A.target.value,
                })
              },
              purposeDD: el(
                'dv-ag-purpose',
                'Purpose',
                p.map(function (A) {
                  return {
                    v: A,
                    label: A,
                  }
                }),
                Re.purpose || le.purpose,
                function (A) {
                  ot({
                    purpose: A,
                  })
                },
              ),
              sponsorDD: el(
                'dv-ag-sponsor',
                'Sponsor',
                L.map(function (A) {
                  return {
                    v: A,
                    label: A,
                  }
                }),
                Re.sponsor || le.sponsor,
                function (A) {
                  ot({
                    sponsor: A,
                  })
                },
              ),
              accessSeg: ['api', 'mcp', 'both'].map(function (A) {
                var fe = (Re.access || le.access) === A
                return {
                  label: Q[A],
                  cls: fe ? 'is-on' : '',
                  pressed: fe ? 'true' : 'false',
                  pick: function () {
                    ot({
                      access: A,
                    })
                  },
                }
              }),
            }))
          var Yt = {}
          ;(['perAction', 'perDay', 'lev', 'markets', 'dests'].forEach(function (A) {
            Yt[A] = function (fe) {
              var At = {}
              ;((At[A] = fe.target.value), ot(At))
            }
          }),
            (O.ag.ad = {
              perAction: Re.perAction || '',
              perDay: Re.perDay || '',
              lev: Re.lev || '',
              markets: Re.markets || '',
              dests: Re.dests || '',
              on: Yt,
              expDD: el(
                'dv-ag-exp',
                'Expires',
                [
                  ['30', 'In 30 days'],
                  ['60', 'In 60 days'],
                  ['90', 'In 90 days'],
                ]
                  .map(function (A) {
                    return {
                      v: A[0],
                      label: A[1],
                    }
                  })
                  .concat(
                    ['30', '60', '90'].indexOf(Re.expDays) < 0 && Re.expDays
                      ? [
                          {
                            v: Re.expDays,
                            label: 'In ' + Re.expDays + ' days',
                          },
                        ]
                      : [],
                  ),
                Re.expDays,
                function (A) {
                  ot({
                    expDays: A,
                  })
                },
              ),
            }))
          var Ht = ce(le.id).filter(function (A) {
              return A.env === kt
            }),
            La = {
              ag1: [
                ['MCP', 'Requested transfer', 'Treasury to Lighter on Arbitrum', 45e3, 'Parked, over per day', 0.6],
                ['MCP', 'transfer', 'Hyperliquid to Lighter', 18e3, 'Allowed', 0.07],
                ['MCP', 'get_balances', 'All venues', null, 'Allowed', 0.08],
                ['MCP', 'transfer', 'Aster to Hyperliquid', 22e3, 'Allowed', 3.2],
                ['MCP', 'transfer', 'Lighter to Variational', 21250, 'Allowed', 6.5],
                ['MCP', 'transfer', 'Treasury to Aster', 3e4, 'Denied, over per action', 7.1],
              ],
              ag2: [
                ['REST', 'Fee sweep', 'Base to Treasury wallet', 31250, 'Allowed', 5],
                ['REST', 'GET /v1/treasury/balances', 'All networks', null, 'Allowed', 5.02],
                ['REST', 'Fee sweep', 'Arbitrum to Treasury wallet', 27900, 'Allowed', 29],
              ],
              ag3: [
                [
                  'REST',
                  'Order',
                  'Sell 30,000 USD BTC-PERP at 3x on Hyperliquid',
                  3e4,
                  'Parked, over per action',
                  0.02,
                ],
                ['REST', 'Order', 'Buy 18,000 USD ETH-PERP at 2x on Lighter', 18e3, 'Allowed', 0.4],
                ['MCP', 'quote', 'BTC-PERP, 20,000 USD', null, 'Allowed', 0.41],
                ['REST', 'Order', 'Sell 19,800 USD BTC-PERP at 3x on Hyperliquid', 19800, 'Allowed', 1.6],
                ['REST', 'Order', 'Buy 12,000 USD SOL-PERP on Aster', 12e3, 'Denied, market not allowed', 2.3],
                ['REST', 'Cancel order', 'ord_8Hk2Zp', null, 'Allowed', 2.4],
              ],
              ag4: [
                ['MCP', 'get_markets', 'Perps, all venues', null, 'Allowed', 0.2],
                ['MCP', 'quote', 'ETH-PERP, 50,000 USD', null, 'Allowed', 0.9],
                ['MCP', 'get_positions', 'Company book', null, 'Allowed', 1],
                ['MCP', 'place_order', 'Buy 5,000 USD BTC-PERP', 5e3, 'Denied, no trading allowance', 2.5],
              ],
              ag5: [
                ['MCP', 'get_positions', 'usr_8f2k1x', null, 'Allowed', 49],
                ['MCP', 'place_order', 'Buy 500 USD BTC-PERP', 500, 'Denied, no trading allowance', 50],
              ],
            },
            Ga = (U.dvAgAct || [])
              .filter(function (A) {
                return A.agent === le.id && A.env === kt
              })
              .map(function (A) {
                return {
                  when: Zc(A.at),
                  ch: A.ch,
                  action: A.action,
                  detail: A.detail,
                  amt: A.amt != null ? Bt(A.amt) : '',
                  dec: A.dec,
                  decCls: /^Rejected|^Denied/.test(A.dec) ? 'dv-bad' : '',
                }
              }),
            bt = (La[le.id] || []).map(function (A) {
              return {
                when: Zc(ht - A[5] * $s),
                ch: A[0],
                action: A[1],
                detail: A[2],
                amt: A[3] != null ? Bt(A[3] * ii) : '',
                dec: A[4],
                decCls: /^Denied/.test(A[4]) ? 'dv-bad' : '',
              }
            })
          ;((O.title = le.name),
            (O.ag.d = {
              name: le.name,
              purpose: le.purpose,
              sponsor: le.sponsor,
              access: Q[le.access] || 'MCP',
              status: D[et] + (et === 'paused' && v && le.st !== 'paused' ? ', all agents paused' : ''),
              stCls: 'dv-val',
              created: yr(le.created),
              paused: et === 'paused' && le.st === 'paused',
              canPause: et === 'active',
              pause: Ne(
                'agPause',
                le.id,
                'Pause ' + le.name + '?',
                'Its keys return 403 agent_paused at once, its MCP sessions close and its parked requests are cancelled. Reads keep working. Open orders stay open.',
                'Pause agent',
                !0,
              ),
              resume: Ne(
                'agResume',
                le.id,
                'Resume ' + le.name + '?',
                'It goes back to work within its allowance.',
                'Resume agent',
              ),
              revoke: Ne(
                'agRevoke',
                le.id,
                'Revoke ' + le.name + '?',
                'Its keys stop working for good, MCP sessions close and parked requests are cancelled. This cannot be undone.',
                'Revoke agent',
                !0,
              ),
              al: {
                perAction: Bt(le.al.perAction),
                perDay: Bt(le.al.perDay),
                lev: le.al.lev ? String(le.al.lev) : 'No trading',
                markets: le.al.markets,
                dests: le.al.dests,
              },
              used: Bt(le.used) + ' of ' + Bt(le.al.perDay),
              expires: yr(le.al.exp),
              hasKeys: Ht.length > 0,
              noKeys: Ht.length === 0,
              keys: Ht.map(function (A) {
                return {
                  key: 'ofa_' + A.env + '_••••' + A.last4,
                  created: yr(A.created),
                  used: A.used ? sr(A.used) : 'Never',
                  exp: yr(A.exp),
                  revoke: Ne(
                    'agKeyRevoke',
                    le.id + '|' + A.id,
                    'Revoke This Key?',
                    'ofa_' + A.env + '_••••' + A.last4 + ' stops working at once. Clients using it lose access.',
                    'Revoke key',
                    !0,
                  ),
                }
              }),
              newKey: function () {
                var A = hashString(le.id + Date.now())
                    .toString(16)
                    .slice(-4),
                  fe =
                    'ofa_' +
                    kt +
                    '_' +
                    hashString('a' + Date.now()).toString(36) +
                    hashString('b' + le.id).toString(36) +
                    A,
                  At = Object.assign({}, s.state.dvAgKeys || {})
                ;((At[le.id] = [
                  {
                    id: 'k' + Date.now(),
                    env: kt,
                    last4: A,
                    created: Date.now(),
                    used: null,
                    exp: le.al.exp,
                  },
                ].concat(ce(le.id))),
                  wt(
                    {
                      dvAgKeys: At,
                      dvSheet: 'keyShow',
                      dvF: {
                        full: fe,
                        name: le.name,
                      },
                    },
                    'Created agent key',
                    le.name,
                  ))
              },
              act: Ga.concat(bt),
            }))
        }
        if (U.dvSheet === 'agent') {
          var Ja = String(Ot.name || '').trim(),
            mn = [
              ['perAction', 'Per action (USD)'],
              ['perDay', 'Per day (USD)'],
              ['lev', 'Max leverage (x)'],
            ],
            ze = mn.every(function (A) {
              var fe = parseFloat(String(Ot[A[0]] || '0').replace(/,/g, ''))
              return isFinite(fe) && fe >= 0
            })
          O.af = {
            name: Ot.name || '',
            onName: lQ('name'),
            purposes: p.map(function (A) {
              var fe = Ot.purpose === A
              return {
                label: A,
                on: fe ? 'true' : 'false',
                cls: 'au-chip' + (fe ? ' is-on' : ''),
                pick: Ph('purpose', A),
              }
            }),
            sponsorDD: el(
              'dv-af-sponsor',
              'Sponsor',
              L.map(function (A) {
                return {
                  v: A,
                  label: A,
                }
              }),
              Ot.sponsor || Is,
              function (A) {
                var fe = Object.assign({}, s.state.dvF || {})
                ;((fe.sponsor = A),
                  s.setState({
                    dvF: fe,
                  }))
              },
            ),
            access: ['api', 'mcp', 'both'].map(function (A) {
              var fe = (Ot.access || 'mcp') === A
              return {
                label: Q[A],
                cls: fe ? 'is-on' : '',
                pressed: fe ? 'true' : 'false',
                pick: Ph('access', A),
              }
            }),
            limits: mn.map(function (A) {
              return {
                label: A[1],
                val: Ot[A[0]] == null ? '' : Ot[A[0]],
                on: lQ(A[0]),
              }
            }),
            expDD: el(
              'dv-af-exp',
              'Expires',
              [
                ['30', 'In 30 days'],
                ['60', 'In 60 days'],
                ['90', 'In 90 days'],
              ].map(function (A) {
                return {
                  v: A[0],
                  label: A[1],
                }
              }),
              Ot.exp || '90',
              function (A) {
                var fe = Object.assign({}, s.state.dvF || {})
                ;((fe.exp = A),
                  s.setState({
                    dvF: fe,
                  }))
              },
            ),
            ctaDis: !Ja || !ze,
            submit: function () {
              if (!(!Ja || !ze)) {
                var A = function (ra) {
                    return parseFloat(String(Ot[ra] || '0').replace(/,/g, '')) || 0
                  },
                  fe = 'ag' + Date.now(),
                  At = hashString(fe).toString(16).slice(-4),
                  ba =
                    'ofa_' +
                    kt +
                    '_' +
                    hashString('c' + Date.now()).toString(36) +
                    hashString('d' + fe).toString(36) +
                    At,
                  ae = {
                    id: fe,
                    name: Ja,
                    purpose: Ot.purpose || 'Ops',
                    sponsor: Ot.sponsor || Is,
                    access: Ot.access || 'mcp',
                    st: 'active',
                    created: Date.now(),
                    last: null,
                    used: 0,
                    al: {
                      perAction: A('perAction'),
                      perDay: A('perDay'),
                      lev: A('lev'),
                      markets: A('lev') > 0 ? 'Any' : 'None',
                      dests: 'Own venue accounts',
                      exp: Date.now() + parseInt(Ot.exp || '90', 10) * hn,
                    },
                  },
                  Ie = Object.assign({}, s.state.dvAgKeys || {})
                ;((Ie[fe] = [
                  {
                    id: 'k' + Date.now(),
                    env: kt,
                    last4: At,
                    created: Date.now(),
                    used: null,
                    exp: ae.al.exp,
                  },
                ]),
                  wt(
                    {
                      dvAgents: (s.state.dvAgents || B).concat([ae]),
                      dvAgKeys: Ie,
                      dvAgent: fe,
                      dvSheet: 'keyShow',
                      dvF: {
                        full: ba,
                        name: Ja,
                      },
                    },
                    'Created agent',
                    Ja,
                  ))
              }
            },
          }
        }
        var Ft = 'https://mcp.ultrafinance.xyz/mcp',
          Gt = (
            ce('ag1').filter(function (A) {
              return A.env === kt
            })[0] || {
              last4: 'a1b2',
            }
          ).last4,
          Te = {
            claude:
              `Settings > Connectors > Add custom connector

Name  UltraFinance
URL   ` +
              Ft +
              `

Sign in, then pick the agent this connection acts as.`,
            code:
              'claude mcp add --transport http ultrafinance ' +
              Ft +
              ` \\
  --header "Authorization: Bearer $ULTRAFINANCE_AGENT_KEY"`,
            cursor:
              `{
  "mcpServers": {
    "ultrafinance": {
      "url": "` +
              Ft +
              `",
      "headers": {
        "Authorization": "Bearer \${env:ULTRAFINANCE_AGENT_KEY}"
      }
    }
  }
}`,
            custom:
              'curl ' +
              Ft +
              ` \\
  -H "Authorization: Bearer ofa_` +
              kt +
              '_••••' +
              Gt +
              `" \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": { "name": "get_allowance", "arguments": {} }
  }'`,
          },
          Ze = Te[U.dvMcpLang] ? U.dvMcpLang : 'claude',
          $t = [
            ['get_balances', 'Balances across venues and the treasury', 'Read'],
            ['get_positions', 'Open positions and orders', 'Read'],
            ['get_markets', 'Markets, prices and funding', 'Read'],
            ['quote', 'Price and route for an order before placing it', 'Read'],
            ['get_allowance', 'What the agent has left today and when it resets', 'Read'],
            ['get_approval', 'Status of a parked request', 'Read'],
            ['place_order', 'Place an order within the allowance', 'Metered'],
            ['cancel_order', 'Cancel an open order', 'Write'],
            ['close_position', 'Close a position', 'Metered'],
            ['transfer', 'Move funds between your own venue accounts', 'Metered'],
            ['sweep_fees', 'Move fee balances to the treasury wallet', 'Metered'],
          ],
          q = U.dvMcpTools || {},
          Ke = !!U.dvMcpEdit,
          Ta = U.dvMcpD || {},
          Ha = function (A, fe) {
            return A[fe] !== !1
          },
          Fs =
            Ke &&
            $t.some(function (A) {
              return Ha(Ta, A[0]) !== Ha(q, A[0])
            }),
          Us = `{
  "error": "approval_required",
  "reason": "per_day_exceeded",
  "requested": "45000",
  "remaining": "38750",
  "approval_id": "apr_7Qx2Lm",
  "status": "pending",
  "expires_at": "2026-11-25T08:12:00Z"
}`,
          Vs = (U.dvMcpSes || ue).filter(function (A) {
            return (
              b(
                j[A.agent] || {
                  st: 'active',
                },
              ) === 'active'
            )
          })
        O.mcp = {
          url: Ft,
          copyUrl: Ms(Ft, 'Server URL copied'),
          langs: [
            ['claude', 'Claude'],
            ['code', 'Claude Code'],
            ['cursor', 'Cursor'],
            ['custom', 'Custom agent'],
          ].map(function (A) {
            var fe = Ze === A[0]
            return {
              label: A[1],
              cls: 'dv-cg-tab' + (fe ? ' is-on' : ''),
              pressed: fe ? 'true' : 'false',
              pick: function () {
                s.setState({
                  dvMcpLang: A[0],
                })
              },
            }
          }),
          lines: o(Te[Ze], Ze === 'cursor' ? 'json' : 'curl'),
          copy: Ms(Te[Ze], 'Copied'),
          e: {
            on: Ke,
            view: !Ke,
            dis: K && !Ke,
            cls: 'dv-card dv-tcard' + (Ke ? ' is-editing' : ''),
            saveDis: !Fs,
            edit: function () {
              s.setState({
                dvMcpEdit: !0,
                dvMcpD: Object.assign({}, q),
              })
            },
            cancel: function () {
              s.setState({
                dvMcpEdit: !1,
                dvMcpD: null,
              })
            },
            save: function () {
              if (Fs) {
                var A = $t
                  .filter(function (fe) {
                    return !Ha(Ta, fe[0])
                  })
                  .map(function (fe) {
                    return fe[0]
                  })
                wt(
                  {
                    dvMcpTools: Object.assign({}, Ta),
                    dvMcpEdit: !1,
                    dvMcpD: null,
                  },
                  'Updated MCP tools',
                  A.length ? A.join(', ') + ' off' : 'All tools on',
                  'Tools saved. Connected clients see the change on their next call.',
                )
              }
            },
          },
          tools: $t.map(function (A) {
            var fe = Ha(Ke ? Ta : q, A[0])
            return {
              name: A[0],
              desc: A[1],
              access: A[2],
              txt: fe ? 'On' : 'Off',
              txtCls: 'dv-val' + (fe ? '' : ' dv-muted'),
              sw: br(fe),
              toggle: function () {
                var At = Object.assign({}, s.state.dvMcpD || {})
                ;((At[A[0]] = !Ha(At, A[0])),
                  s.setState({
                    dvMcpD: At,
                  }))
              },
            }
          }),
          errLines: o(Us, 'json'),
          copyErr: Ms(Us, 'Copied'),
          hasSes: Vs.length > 0,
          noSes: Vs.length === 0,
          ses: Vs.map(function (A) {
            return {
              agent: (
                j[A.agent] || {
                  name: A.agent,
                }
              ).name,
              client: A.client,
              since: sr(A.since),
              calls: Bt(A.calls),
              last: sr(A.last),
              drop: function () {
                wt(
                  {
                    dvMcpSes: (s.state.dvMcpSes || ue).filter(function (fe) {
                      return fe.id !== A.id
                    }),
                  },
                  'Disconnected MCP session',
                  (j[A.agent] || {}).name + ', ' + A.client,
                  'Disconnected.',
                )
              },
            }
          }),
        }
      })());
    var xg = (function () {
        var l = function (o) {
          return (
            'data:image/svg+xml;utf8,' +
            encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' + o + '</svg>')
          )
        }
        return {
          'Halo Markets': l(
            '<rect width="32" height="32" rx="7" fill="#111111"/><circle cx="16" cy="16" r="8" fill="none" stroke="#ffffff" stroke-width="3"/><circle cx="16" cy="16" r="2.6" fill="#ffffff"/>',
          ),
          'Sandbox Labs': l(
            '<rect width="32" height="32" rx="7" fill="#f2c14e"/><path d="M16 7.5l7.5 4.2v8.6L16 24.5l-7.5-4.2v-8.6z" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linejoin="round"/><path d="M8.5 11.7L16 16l7.5-4.3M16 16v8.5" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linejoin="round"/>',
          ),
          Ledgerline: l(
            '<rect width="32" height="32" rx="7" fill="#5b5bd6"/><path d="M9 11h14M9 16h10M9 21h6" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>',
          ),
        }
      })(),
      Ij = function (l) {
        if (xg[l]) return xg[l]
        var o = String(l || '?')
          .trim()
          .charAt(0)
          .toUpperCase()
          .replace(/[<>&"]/g, '')
        return (
          'data:image/svg+xml;utf8,' +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#6b6b69"/><text x="16" y="21.5" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="600" fill="#ffffff">' +
              o +
              '</text></svg>',
          )
        )
      };
    ;((function () {
      var l = 'M14.5 9.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM13.4 12.4 21 20M18 17l2-2M16 15l2-2',
        o = 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 18h2',
        B = {
          'halomarkets.app': {
            org: 'Halo Markets',
            idp: 'Okta',
          },
        },
        Q = [
          'gmail.com',
          'googlemail.com',
          'yahoo.com',
          'outlook.com',
          'hotmail.com',
          'live.com',
          'icloud.com',
          'me.com',
          'proton.me',
          'protonmail.com',
          'aol.com',
        ],
        p = U.auMode === 'up' ? 'up' : 'in',
        c = U.auStep || 'start',
        v = String(U.auEmail || ''),
        j = v.trim().toLowerCase(),
        b = j.split('@')[1] || '',
        D = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(j),
        L = B[b] || null,
        T = D && Q.indexOf(b) >= 0,
        W = U.auBusy || '',
        S = U.auErr || '',
        Y = String(U.auCode || ''),
        de = U.auTries || 0,
        ue = de >= 5,
        J = function (ae) {
          s.setState(
            Object.assign(
              {
                auErr: '',
              },
              ae,
            ),
          )
        },
        Ne = function (ae, Ie, ra) {
          ;(s.setState({
            auBusy: ae,
            auErr: '',
          }),
            clearTimeout(s._auT),
            (s._auT = setTimeout(function () {
              s.setState(
                Object.assign(
                  {
                    auBusy: '',
                  },
                  typeof ra == 'function' ? ra() : ra,
                ),
              )
            }, Ie)))
        },
        ce = function (ae, Ie) {
          return {
            dvAuthed: !0,
            auStep: 'start',
            auBusy: '',
            auCode: '',
            auErr: '',
            auTries: 0,
            auMfa: 'passkey',
            auRec: '',
            dvOrgRole: Ie || 'Owner',
            auSignedEmail: D ? j : s.state.auSignedEmail || 'kai@halomarkets.app',
            dvAppName: ae || s.state.dvAppName,
            dvPage: 'overview',
            dvEnv: 'test',
            dvSessions: null,
          }
        },
        Qe = {
          auStep: 'code',
          auCode: '',
          auTries: 0,
          auSentAt: Date.now(),
        },
        ne = function () {
          ;(clearTimeout(s._auT),
            J({
              auStep: 'start',
              auBusy: '',
              auCode: '',
              auTries: 0,
              auRec: '',
            }))
        },
        We = function (ae, Ie, ra) {
          ;(J({
            auStep: 'sso',
            auSsoOrg: ae,
            auIdp: Ie,
          }),
            Ne('sso', 1700, function () {
              return ce(ae, ra || 'Owner')
            }))
        },
        Nt = function () {
          if (!W) {
            if (!D) {
              J({
                auErr: 'Enter a valid work email.',
              })
              return
            }
            if (p === 'up' && !U.auTerms) {
              J({
                auErr: 'Agree to the Terms of Service and Privacy Policy to continue.',
              })
              return
            }
            if (L) {
              if (p === 'up') {
                J({
                  auStep: 'claimed',
                  auSsoOrg: L.org,
                  auIdp: L.idp,
                })
                return
              }
              We(L.org, L.idp)
              return
            }
            Ne('email', 700, Qe)
          }
        },
        Re = function () {
          if (!W) {
            if (!D) {
              J({
                auErr: 'Enter a valid work email.',
              })
              return
            }
            if (!L) {
              J({
                auErr: 'No single sign-on is set up for ' + b + '. Go back and continue with email.',
              })
              return
            }
            We(L.org, L.idp)
          }
        },
        K = function () {
          var ae = s.state.auStep
          return ae === 'code'
            ? p === 'up'
              ? {
                  auStep: 'you',
                  auCode: '',
                }
              : {
                  auStep: 'mfa',
                  auMfa: 'passkey',
                  auCode: '',
                }
            : ae === 'mfa'
              ? {
                  auStep: 'org',
                  auCode: '',
                }
              : ae === 'secure'
                ? {
                    auStep: 'recovery',
                    auCode: '',
                  }
                : {}
        },
        he = function (ae) {
          if (ae === '000000') {
            var Ie = (s.state.auTries || 0) + 1,
              ra = 5 - Ie
            s.setState({
              auTries: Ie,
              auCode: '',
              auErr:
                Ie >= 5
                  ? 'Too many tries. Wait 15 minutes, then ask for a new code.'
                  : 'That code did not match. ' + ra + (ra === 1 ? ' try' : ' tries') + ' left.',
            })
            return
          }
          Ne('code', 450, K)
        },
        le = function (ae) {
          if (!(ue || W)) {
            var Ie = String(ae.target.value || '')
              .replace(/\D/g, '')
              .slice(0, 6)
            ;(s.setState({
              auCode: Ie,
              auErr: '',
            }),
              Ie.length === 6 &&
                setTimeout(function () {
                  he(Ie)
                }, 160))
          }
        },
        et = {
          val: Y,
          on: le,
          dis: ue || W === 'code',
          cls: 'au-otp' + (S ? ' is-bad' : '') + (W === 'code' ? ' is-busy' : ''),
          cells: [0, 1, 2, 3, 4, 5].map(function (ae) {
            return {
              d: Y.charAt(ae),
              cls: 'au-otp-c' + (Y.charAt(ae) ? ' is-f' : '') + (ae === Math.min(Y.length, 5) ? ' is-cur' : ''),
            }
          }),
        },
        ot = U.auSentAt || 0,
        Be = Math.max(0, 30 - Math.floor((Date.now() - ot) / 1e3))
      Be > 0 &&
        c === 'code' &&
        (clearTimeout(s._auTick),
        (s._auTick = setTimeout(function () {
          s.state.auStep === 'code' &&
            s.setState({
              auTick: Date.now(),
            })
        }, 1e3)))
      for (
        var Je = createSeededRandom(hashString('of-totp' + (j || 'kai@halomarkets.app'))),
          jt = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',
          Zt = '',
          He = 0;
        He < 16;
        He++
      )
        Zt += jt.charAt(Math.floor(Je() * 32)) + (He % 4 === 3 && He < 15 ? ' ' : '')
      for (
        var Tt = (function () {
            for (
              var ae = 25,
                Ie = createSeededRandom(hashString('qr' + Zt)),
                ra = '',
                Un = function (tl, ri) {
                  for (
                    var Mo = [
                        [0, 0],
                        [ae - 7, 0],
                        [0, ae - 7],
                      ],
                      zs = 0;
                    zs < 3;
                    zs++
                  ) {
                    var oa = tl - Mo[zs][0],
                      ds = ri - Mo[zs][1]
                    if (oa >= -1 && oa <= 7 && ds >= -1 && ds <= 7)
                      return oa < 0 || ds < 0 || oa > 6 || ds > 6
                        ? 0
                        : oa === 0 || ds === 0 || oa === 6 || ds === 6 || (oa >= 2 && oa <= 4 && ds >= 2 && ds <= 4)
                          ? 1
                          : 0
                  }
                  return -1
                },
                pt = 0;
              pt < ae;
              pt++
            )
              for (var Wt = 0; Wt < ae; Wt++) {
                var Xa = Un(Wt, pt),
                  Ri = Xa === -1 ? (Wt === 6 || pt === 6 ? (Wt + pt) % 2 === 0 : Ie() > 0.52) : Xa === 1
                Ri && (ra += 'M' + Wt + ' ' + pt + 'h1v1h-1z')
              }
            return ra
          })(),
          Yt = createSeededRandom(hashString('of-rec' + (j || 'kai'))),
          Ht = '0123456789abcdefghjkmnpqrstvwxyz',
          La = [],
          Ga = 0;
        Ga < 10;
        Ga++
      ) {
        for (var bt = '', Ja = 0; Ja < 8; Ja++) ((bt += Ht.charAt(Math.floor(Yt() * 32))), Ja === 3 && (bt += '-'))
        La.push({
          c: bt,
        })
      }
      var mn = c === 'start' ? (p === 'up' ? 'Create Your Account' : 'Log In to Your Account') : '',
        ze = [
          {
            id: 'halo',
            name: 'Halo Markets',
            role: 'Owner',
            sso: !0,
            idp: 'Okta',
          },
          {
            id: 'sandbox',
            name: 'Sandbox Labs',
            role: 'Developer',
            sso: !1,
          },
        ]
      U.auJoined &&
        ze.push({
          id: 'ledger',
          name: 'Ledgerline',
          role: 'Developer',
          sso: !1,
        })
      var Ft = function (ae) {
          return function () {
            if (!W) {
              if (ae.sso) {
                We(ae.name, ae.idp, ae.role)
                return
              }
              Ne('org-' + ae.id, 600, function () {
                return ce(ae.name, ae.role)
              })
            }
          }
        },
        Gt = ['Engineering', 'Operations', 'Compliance', 'Finance', 'Founder'],
        Te = el(
          'auRole',
          'Your role',
          Gt.map(function (ae) {
            return {
              v: ae,
              label: ae,
            }
          }),
          U.auRole || '',
          function (ae) {
            J({
              auRole: ae,
            })
          },
        )
      U.auRole || ((Te.cur = 'Select your role'), (Te.btnCls += ' is-ph'))
      var Ze = [
          ['both', 'Perps and Spot'],
          ['perps', 'Perps'],
          ['spot', 'Spot'],
        ],
        $t = function (ae) {
          return String(ae || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 32)
        },
        q = U.auCo || '',
        Ke = U.auSlugEdited ? U.auSlug || '' : $t(q),
        Ta = U.auSec === 'totp' ? 'totp' : 'passkey',
        Ha = U.auMfa || 'passkey',
        Fs = {
          passkey: ['Use your passkey instead', 'passkey'],
          totp: ['Use your authenticator app', 'totp'],
          rec: ['Use a recovery code', 'rec'],
        },
        Us = []
      ;(perpVenues
        .concat(spotVenues)
        .forEach(function (ae) {
          ae && ae.name && Us.indexOf(ae.name) < 0 && Us.push(ae.name)
        }),
        (O.authed = !!U.dvAuthed),
        (O.noAuth = !U.dvAuthed),
        (O.au = {
          step: c,
          isStart: c === 'start',
          isSsoFind: c === 'ssofind',
          isSso: c === 'sso',
          isClaimed: c === 'claimed',
          isRequested: c === 'requested',
          isCode: c === 'code',
          isMfa: c === 'mfa',
          isOrg: c === 'org',
          isYou: c === 'you',
          isCompany: c === 'company',
          isSecure: c === 'secure',
          isRecovery: c === 'recovery',
          isIn: p === 'in',
          isUp: p === 'up',
          title: mn,
          inCls: 'dv-env-o' + (p === 'in' ? ' is-on' : ''),
          upCls: 'dv-env-o' + (p === 'up' ? ' is-on' : ''),
          inStr: p === 'in' ? 'true' : 'false',
          upStr: p === 'up' ? 'true' : 'false',
          toIn: function () {
            J({
              auMode: 'in',
            })
          },
          toUp: function () {
            J({
              auMode: 'up',
            })
          },
          email: v,
          dom: b,
          emailCls: 'au-in' + (S && (c === 'start' || c === 'ssofind') ? ' is-bad' : ''),
          onEmail: function (ae) {
            s.setState({
              auEmail: ae.target.value,
              auErr: '',
            })
          },
          enter: function (ae) {
            ae.key === 'Enter' && Nt()
          },
          enterSso: function (ae) {
            ae.key === 'Enter' && Re()
          },
          personal: T && p === 'up' && c === 'start' && !S,
          hasErr: !!S,
          err: S,
          terms: !!U.auTerms,
          toggleTerms: function () {
            J({
              auTerms: !s.state.auTerms,
            })
          },
          submit: Nt,
          ctaDis: !!W,
          ctaBusy: W === 'email' || W === 'you' || W === 'co' || W === 'fin',
          google: function () {
            W ||
              Ne('google', 1100, function () {
                var ae = D && !L ? j : 'kai@sandboxlabs.dev'
                return p === 'up'
                  ? {
                      auStep: 'you',
                      auEmail: ae,
                    }
                  : {
                      auStep: 'mfa',
                      auMfa: 'passkey',
                      auEmail: ae,
                    }
              })
          },
          gBusy: W === 'google',
          gIdle: W !== 'google',
          toSso: function () {
            J({
              auStep: 'ssofind',
            })
          },
          submitSso: Re,
          toStart: ne,
          passkey: function () {
            W ||
              Ne('passkey', 1200, {
                auStep: 'org',
                auEmail: D ? v : 'kai@halomarkets.app',
              })
          },
          pkBusy: W === 'passkey',
          pkIdle: W !== 'passkey',
          ssoOrg: U.auSsoOrg || (L ? L.org : ''),
          idp: U.auIdp || (L ? L.idp : ''),
          cancelSso: function () {
            ;(clearTimeout(s._auT),
              J({
                auStep: (s.state.auMode === 'up', 'start'),
                auBusy: '',
              }))
          },
          claimSso: function () {
            var ae = B[b] || {
              org: U.auSsoOrg,
              idp: U.auIdp,
            }
            ;(J({
              auMode: 'in',
            }),
              We(ae.org, ae.idp, 'Developer'))
          },
          request: function () {
            J({
              auStep: 'requested',
            })
          },
          otp: et,
          canResend: Be === 0 && !ue,
          waitResend: Be > 0,
          resendIn: '0:' + (Be < 10 ? '0' : '') + Be,
          resend: function () {
            ;(J({
              auSentAt: Date.now(),
              auCode: '',
              auTries: 0,
            }),
              Ee('New code sent to ' + j + '.'))
          },
          mPass: Ha === 'passkey',
          mTotp: Ha === 'totp',
          mRec: Ha === 'rec',
          usePasskey: function () {
            W ||
              Ne('passkey', 1200, {
                auStep: 'org',
              })
          },
          mOthers: ['passkey', 'totp', 'rec']
            .filter(function (ae) {
              return ae !== Ha
            })
            .map(function (ae) {
              return {
                label: Fs[ae][0],
                pick: function () {
                  J({
                    auMfa: Fs[ae][1],
                    auCode: '',
                    auTries: 0,
                  })
                },
              }
            }),
          rec: U.auRec || '',
          onRec: function (ae) {
            s.setState({
              auRec: ae.target.value,
              auErr: '',
            })
          },
          recDis: !!W || String(U.auRec || '').replace(/[^a-z0-9]/gi, '').length < 8,
          submitRec: function () {
            var ae = String(s.state.auRec || '').replace(/[^a-z0-9]/gi, '')
            ae.length < 8 ||
              W ||
              Ne('rec', 500, {
                auStep: 'org',
                auRec: '',
              })
          },
          enterRec: function (ae) {
            ae.key === 'Enter' && O.au.submitRec()
          },
          trust: U.auTrust !== !1,
          toggleTrust: function () {
            s.setState({
              auTrust: s.state.auTrust === !1,
            })
          },
          orgs: ze.map(function (ae) {
            var Ie = W === 'org-' + ae.id
            return {
              name: ae.name,
              logo: Ij(ae.name),
              ini: ae.name.charAt(0),
              role: ae.role + (ae.sso ? ', signs in with ' + ae.idp : ''),
              sso: !!ae.sso,
              busy: Ie,
              idle: !Ie,
              pick: Ft(ae),
            }
          }),
          newOrg: function () {
            J({
              auStep: 'company',
              auCo: '',
              auSlug: '',
              auSlugEdited: !1,
            })
          },
          hasInv: !U.auJoined && !U.auDeclined,
          inv: {
            org: 'Ledgerline',
            logo: Ij('Ledgerline'),
            ini: 'L',
            line: 'ana@ledgerline.io invited you as Developer. Expires in 6 days.',
            accept: function () {
              ;(J({
                auJoined: !0,
              }),
                Ee('You joined Ledgerline as Developer.'))
            },
            decline: function () {
              J({
                auDeclined: !0,
              })
            },
          },
          name: U.auName || '',
          onName: function (ae) {
            s.setState({
              auName: ae.target.value,
              auErr: '',
            })
          },
          roleDD: Te,
          youDis: !!W || !String(U.auName || '').trim() || !U.auRole,
          submitYou: function () {
            W ||
              !String(s.state.auName || '').trim() ||
              !s.state.auRole ||
              Ne('you', 400, {
                auStep: 'company',
              })
          },
          enterYou: function (ae) {
            ae.key === 'Enter' && O.au.submitYou()
          },
          co: q,
          slug: Ke,
          onCo: function (ae) {
            s.setState({
              auCo: ae.target.value,
              auErr: '',
            })
          },
          onSlug: function (ae) {
            s.setState({
              auSlug: $t(ae.target.value),
              auSlugEdited: !0,
            })
          },
          prods: Ze.map(function (ae) {
            var Ie = (U.auProd || 'both') === ae[0]
            return {
              label: ae[1],
              on: Ie ? 'true' : 'false',
              cls: 'au-chip' + (Ie ? ' is-on' : ''),
              pick: function () {
                J({
                  auProd: ae[0],
                })
              },
            }
          }),
          showJoin: !T && !!b,
          join: br(U.auJoin !== !1),
          toggleJoin: function () {
            s.setState({
              auJoin: s.state.auJoin === !1,
            })
          },
          coDis: !!W || !q.trim() || Ke.length < 3,
          coBack: !0,
          backCompany: function () {
            J({
              auStep: p === 'up' ? 'you' : 'org',
            })
          },
          submitCo: function () {
            W ||
              !q.trim() ||
              Ke.length < 3 ||
              (p === 'up'
                ? Ne('co', 400, {
                    auStep: 'secure',
                  })
                : Ne('co', 600, function () {
                    return ce(q.trim(), 'Owner')
                  }))
          },
          secOpts: [
            ['passkey', 'Passkey', l, !0],
            ['totp', 'Authenticator app', o, !1],
          ].map(function (ae) {
            var Ie = Ta === ae[0]
            return {
              label: ae[1],
              ic: ae[2],
              rec: ae[3],
              on: Ie ? 'true' : 'false',
              cls: 'au-opt' + (Ie ? ' is-on' : ''),
              pick: function () {
                J({
                  auSec: ae[0],
                  auCode: '',
                  auTries: 0,
                })
              },
            }
          }),
          secPass: Ta === 'passkey',
          secTotp: Ta === 'totp',
          addPasskey: function () {
            W ||
              Ne('passkey', 1300, {
                auStep: 'recovery',
              })
          },
          backSecure: function () {
            J({
              auStep: 'company',
              auCode: '',
            })
          },
          qr: Tt,
          secret: Zt,
          copySecret: Ms(Zt.replace(/ /g, ''), 'Key copied'),
          codes: La,
          copyCodes: Ms(
            La.map(function (ae) {
              return ae.c
            }).join(`
`),
            'Recovery codes copied',
          ),
          dlCodes: function () {
            try {
              var ae = new Blob(
                  [
                    'UltraFinance Platform recovery codes for ' +
                      j +
                      `

` +
                      La.map(function (Un) {
                        return Un.c
                      }).join(`
`) +
                      `
`,
                  ],
                  {
                    type: 'text/plain',
                  },
                ),
                Ie = URL.createObjectURL(ae),
                ra = document.createElement('a')
              ;((ra.href = Ie),
                (ra.download = 'ultrafinance-recovery-codes.txt'),
                document.body.appendChild(ra),
                ra.click(),
                ra.remove(),
                setTimeout(function () {
                  URL.revokeObjectURL(Ie)
                }, 1e3))
            } catch {}
            Ee('Recovery codes downloaded.')
          },
          saved: !!U.auSaved,
          toggleSaved: function () {
            s.setState({
              auSaved: !s.state.auSaved,
            })
          },
          finDis: !U.auSaved || !!W,
          finish: function () {
            if (!(!s.state.auSaved || W)) {
              var ae = String(s.state.auCo || '').trim() || 'Your organization'
              ;(Ne('fin', 600, function () {
                return Object.assign(ce(ae, 'Owner'), {
                  auSaved: !1,
                })
              }),
                setTimeout(function () {
                  Ee('Welcome to UltraFinance Platform. You are in Test mode.')
                }, 700))
            }
          },
          facts: [
            {
              ic: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',
              k: 'Test and Live',
              v: 'Build against simulated order books, then go live.',
            },
            {
              ic: 'M14.5 9.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM13.4 12.4 21 20M18 17l2-2M16 15l2-2',
              k: 'Scoped API keys',
              v: 'Read, trade or withdraw, per key.',
            },
            {
              ic: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M16 4.5a3.5 3.5 0 0 1 0 6.5M22 20v-1a4 4 0 0 0-3-3.85',
              k: 'Team roles and two-person approval',
              v: 'Large treasury moves need a second approver.',
            },
            {
              ic: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
              k: 'SSO and two-step verification',
              v: 'SAML single sign-on, passkeys and audit logs.',
            },
          ],
          venueTxt: Us.join(', '),
          venueLogos: (function () {
            var ae = {},
              Ie = []
            return (
              perpVenues.concat(spotVenues).forEach(function (ra) {
                ae[ra.id] ||
                  ((ae[ra.id] = 1),
                  Ie.push({
                    src: ra.logo,
                    name: ra.name,
                  }))
              }),
              Ie
            )
          })(),
          gLogo: logos.google,
          usdcLogo: logos.usdc,
          solLogo: logos.sol,
          hypLogo: (function () {
            var ae = perpVenues.filter(function (Ie) {
              return Ie.id === 'hyperliquid'
            })[0]
            return ae ? ae.logo : ''
          })(),
          vBars: (function () {
            var ae = {}
            return (
              perpVenues.forEach(function (Ie) {
                ae[Ie.id] = Ie
              }),
              [
                ['hyperliquid', '86,412.50', 100, 1],
                ['binance', '86,418.00', 76, 0],
                ['okx', '86,421.50', 54, 0],
              ].map(function (Ie) {
                return {
                  logo: (ae[Ie[0]] || {}).logo || '',
                  px: Ie[1],
                  w: Ie[2],
                  cls: Ie[3] ? 'best' : '',
                }
              })
            )
          })(),
          sBars: (function () {
            var ae = {}
            return (
              spotVenues.forEach(function (Ie) {
                ae[Ie.id] = Ie
              }),
              [
                ['jupiter', '72%', 72, 1],
                ['uniswap', '28%', 28, 0],
              ].map(function (Ie) {
                return {
                  logo: (ae[Ie[0]] || {}).logo || '',
                  px: Ie[1],
                  w: Ie[2],
                  cls: Ie[3] ? 'best' : '',
                }
              })
            )
          })(),
          jupLogo: (function () {
            var ae = spotVenues.filter(function (Ie) {
              return Ie.id === 'jupiter'
            })[0]
            return ae ? ae.logo : ''
          })(),
          mkRows: [
            ['nvda', 'NVDA', '186.40', '+1.84%'],
            ['btc', 'BTC-PERP', '86,412.50', '+0.62%'],
            ['sol', 'SOL/USDC', '184.27', '+3.10%'],
            ['eurusd', 'EURUSD', '1.0842', '-0.19%'],
            ['xau', 'XAU', '2,418.90', '-0.21%'],
            ['tsla', 'TSLA', '291.65', '+0.74%'],
            ['eth', 'ETH-PERP', '3,104.80', '+1.12%'],
          ].map(function (ae, Ie) {
            return {
              logo: logos[ae[0]],
              sym: ae[1],
              px: ae[2],
              ch: ae[3],
              cls: 'au-mk' + (Ie === 2 ? ' au-hl h1' : ''),
            }
          }),
          meshAlt:
            'Three products built on UltraFinance Platform, a markets list, a perps ticket and a spot swap, sitting on the platform and the venues it connects.',
        }),
        (function () {
          var ae = {
              terms: [
                'Terms of Service',
                [
                  ['Who it covers', 'Your company and everyone you invite to it.'],
                  ['Your users', 'You stay responsible for KYC, eligibility and the policies you set.'],
                  ['Funds', 'Held with venues and custodians; UltraFinance routes and never lends them.'],
                  ['Fees', 'A share of trading fees, shown on Treasury before any sweep.'],
                  ['Ending', 'Leave any time. Open positions close first and balances return to you.'],
                ],
                'Version 3, in force since 1 September 2026.',
              ],
              privacy: [
                'Privacy',
                [
                  ['What we keep', 'Account details, API logs for 90 days and audit entries for 7 years.'],
                  ['Your users', 'You are the controller. We process their data only to route and settle.'],
                  ['Where', 'EU and US regions. You pick one when you go live.'],
                  ['Sharing', 'Venues see the order, never the person behind it.'],
                  ['Requests', 'Export or delete from Settings, or write to privacy@ultrafinance.xyz.'],
                ],
                'Updated 1 September 2026.',
              ],
              status: ['Status', [], ''],
            },
            Ie = ae[U.auDoc],
            ra = function (oa) {
              return function () {
                s.setState({
                  auDoc: oa,
                })
              }
            },
            Un = U.auDoc === 'status'
          if (
            ((O.au.docOpen = !!Ie),
            (O.au.docTitle = Ie ? Ie[0] : ''),
            (O.au.docIsStatus = Un),
            (O.au.docIsText = !!Ie && !Un),
            (O.au.docRows = Ie
              ? Ie[1].map(function (oa) {
                  return {
                    k: oa[0],
                    v: oa[1],
                    cls: oa[2] ? 'up' : '',
                  }
                })
              : []),
            (O.au.docNote = Ie ? Ie[2] : ''),
            Un)
          ) {
            var pt = [
                ['7d', 7],
                ['30d', 30],
                ['90d', 90],
              ],
              Wt = U.auStRange || '90d',
              Xa = (pt.filter(function (oa) {
                return oa[0] === Wt
              })[0] || pt[2])[1],
              Ri = 864e5,
              tl = Date.UTC(2026, 10, 24),
              ri = ['API', 'Order routing', 'WebSocket stream', 'Webhooks', 'Console'],
              Mo = {
                'Order routing': [[46, 2, 'Degraded, slower fills on one venue']],
                'WebSocket stream': [[17, 1, 'Partial outage, 42 minutes']],
                Webhooks: [[62, 1, 'Degraded, retries delayed']],
              },
              zs = 0
            ;((O.au.st = {
              ranges: pt.map(function (oa) {
                var ds = oa[0] === Wt
                return {
                  label: oa[1] + ' days',
                  cls: 'dv-env-o' + (ds ? ' is-on' : ''),
                  on: ds ? 'true' : 'false',
                  pick: function () {
                    s.setState({
                      auStRange: oa[0],
                    })
                  },
                }
              }),
              from: yr(tl - (Xa - 1) * Ri),
              rows: ri.map(function (oa) {
                for (var ds = Mo[oa] || [], pn = 0, oi = [], ge = Xa - 1; ge >= 0; ge--) {
                  var Ce = ds.filter(function (jn) {
                      return ge >= jn[0] && ge < jn[0] + jn[1]
                    })[0],
                    vn = Ce ? (Ce[2].indexOf('Partial') === 0 ? 'down' : 'warn') : 'ok'
                  ;(Ce && (pn += Ce[2].indexOf('Partial') === 0 ? 1 : 0.2),
                    oi.push({
                      cls: 'au-sb is-' + vn,
                      tip: yr(tl - ge * Ri) + (Ce ? ', ' + Ce[2] : ', no downtime'),
                    }))
                }
                return (
                  pn > zs && (zs = pn),
                  {
                    name: oa,
                    status: 'Operational',
                    cls: 'dv-st active',
                    bars: oi,
                    up: (100 - (pn / Xa) * 100).toFixed(2),
                    alt: oa + ', ' + (pn ? 'one incident' : 'no incidents') + ' in the last ' + Xa + ' days.',
                  }
                )
              }),
            }),
              (O.au.st.all = 'All systems operational'),
              (O.au.st.allCls = 'au-st-all up'),
              (O.au.docNote = zs
                ? 'Last incident ' +
                  yr(tl - 17 * Ri) +
                  ', a 42 minute partial outage on the WebSocket stream. Bars show one day each; hover for that day.'
                : 'No incidents in the last ' + Xa + ' days. Bars show one day each; hover for that day.'))
          }
          ;((O.au.docTerms = ra('terms')),
            (O.au.docPrivacy = ra('privacy')),
            (O.au.docStatus = ra('status')),
            (O.au.docClose = ra(null)))
        })())
      var Vs = Yn,
        A = U.dvOrgRole || 'Owner',
        fe = ze.slice()
      fe.every(function (ae) {
        return ae.name !== Vs
      }) &&
        fe.unshift({
          id: 'cur',
          name: Vs,
          role: A,
        })
      var At = U.dvGone || []
      ;((fe = fe.filter(function (ae) {
        return At.indexOf(ae.name) < 0
      })),
        (s._otherOrgs = fe.filter(function (ae) {
          return ae.name !== Vs
        })))
      var ba = function () {
        ;(clearTimeout(s._auT),
          s.setState({
            dvAuthed: !1,
            auStep: 'start',
            auMode: 'in',
            auCode: '',
            auErr: '',
            auBusy: '',
            auTries: 0,
            dvOrgMenu: !1,
            ddOpen: null,
            dvSheet: null,
            dvSecEdit: null,
            dvSecD: null,
            dvEdit: null,
            dvPolEdit: null,
          }))
      }
      O.acct = {
        logo: Ij(Yn),
        name: U.auName ? String(U.auName).trim() : Is,
        email: U.auSignedEmail || 'kai@halomarkets.app',
        av: generateAvatar(Is),
        role: A,
        who: (U.auName ? String(U.auName).trim() : Is) + ', ' + A,
        goSec: function () {
          s.setState({
            dvOrgMenu: !1,
            dvPage: 'security',
            dvSheet: null,
            dvEdit: null,
            dvPolEdit: null,
            dvSecEdit: null,
            dvSecD: null,
          })
        },
        orgOpen: !!U.dvOrgMenu,
        orgStr: U.dvOrgMenu ? 'true' : 'false',
        toggleOrg: function () {
          s.setState({
            dvOrgMenu: !s.state.dvOrgMenu,
          })
        },
        closeOrg: function () {
          s.setState({
            dvOrgMenu: !1,
          })
        },
        orgs: fe.map(function (ae) {
          var Ie = ae.name === Vs
          return {
            name: ae.name,
            logo: Ij(ae.name),
            ini: ae.name.charAt(0),
            role: ae.role,
            sel: Ie ? 'true' : 'false',
            cls: 'dd-opt dv-org-o' + (Ie ? ' is-on' : ''),
            pick: function () {
              if (Ie) {
                s.setState({
                  dvOrgMenu: !1,
                })
                return
              }
              ;(s.setState({
                dvOrgMenu: !1,
                dvAppName: ae.name,
                dvOrgRole: ae.role,
                dvPage: 'overview',
              }),
                Ee('Switched to ' + ae.name + '.'))
            },
          }
        }),
        signOut: ba,
      }
    })());
    ;((function () {
        var l = U.dvSecEdit || null,
          o = !!l || !!U.dvEdit || !!U.dvPolEdit,
          B = {
            mfa: !0,
            code: !0,
            google: !0,
            passkey: !0,
          },
          Q = {
            st: 'enforced',
            idp: 'okta',
            meta: 'https://halomarkets.okta.com/app/exk8f2qv1/sso/saml/metadata',
          },
          p = {
            idle: 30,
            max: 12,
          },
          c = U.dvSecRules || B,
          v = U.dvSso || Q,
          j = U.dvSes || p,
          b = U.dvSecD || {},
          D = [
            ['okta', 'Okta'],
            ['entra', 'Microsoft Entra ID'],
            ['google', 'Google Workspace'],
            ['saml', 'Other SAML 2.0'],
          ],
          L = function (K) {
            return (D.filter(function (he) {
              return he[0] === K
            })[0] || D[0])[1]
          },
          T = {
            off: 'Off',
            testing: 'Testing',
            enforced: 'Enforced',
          },
          W = function (K, he, le, et) {
            var ot = l === K
            return {
              on: ot,
              view: !ot,
              dis: o && !ot,
              cls: 'dv-card' + (ot ? ' is-editing' : ''),
              saveDis: !le,
              edit: function () {
                s.setState({
                  dvSecEdit: K,
                  dvSecD: JSON.parse(JSON.stringify(he)),
                  dvEdit: null,
                  dvPolEdit: null,
                  ddOpen: null,
                })
              },
              save: et,
            }
          },
          S = l === 'rules' ? b : c,
          Y = l === 'sso' ? b : v,
          de = l === 'ses' ? b : j,
          ue = function (K) {
            s.setState({
              dvSecD: Object.assign({}, s.state.dvSecD || {}, K),
            })
          },
          J =
            l === 'rules' &&
            Object.keys(B).some(function (K) {
              return !!b[K] != !!c[K]
            }),
          Ne =
            l === 'sso' &&
            (b.st !== v.st || b.idp !== v.idp || String(b.meta || '').trim() !== v.meta) &&
            /^https:\/\/\S+$/.test(String(b.meta || '').trim()),
          ce = l === 'ses' && (b.idle !== j.idle || b.max !== j.max),
          Qe = [
            ['mfa', 'Require two-step verification'],
            ['code', 'Email code'],
            ['google', 'Google'],
            ['passkey', 'Passkeys'],
          ],
          ne = U.dvSessions || [
            {
              id: 's1',
              dev: 'Chrome on macOS',
              loc: 'Lagos, Nigeria',
              ip: '102.89.34.17',
              last: Date.now(),
              cur: !0,
            },
            {
              id: 's2',
              dev: 'Safari on iPhone',
              loc: 'Lagos, Nigeria',
              ip: '102.89.40.6',
              last: Date.now() - 3 * 36e5,
            },
            {
              id: 's3',
              dev: 'Firefox on Windows',
              loc: 'London, United Kingdom',
              ip: '81.2.69.142',
              last: Date.now() - 2 * 864e5,
            },
          ],
          We = U.dvDoms || [
            {
              d: 'halomarkets.app',
              st: 'verified',
              txt: 'ultrafinance-verify=7c1f9a2e4b',
            },
            {
              d: 'halo.markets',
              st: 'pending',
              txt: 'ultrafinance-verify=d03b6e815a',
            },
          ],
          Nt = function (K) {
            var he = Math.round((Date.now() - K) / 6e4)
            return he < 2
              ? 'Now'
              : he < 60
                ? he + 'm ago'
                : he < 1440
                  ? Math.round(he / 60) + 'h ago'
                  : Math.round(he / 1440) + 'd ago'
          },
          Re = String(U.dvDomD || '')
            .trim()
            .toLowerCase()
        O.sec = {
          cancel: function () {
            s.setState({
              dvSecEdit: null,
              dvSecD: null,
              ddOpen: null,
            })
          },
          e: {
            rules: W('rules', c, J, function () {
              J &&
                wt(
                  {
                    dvSecRules: Object.assign({}, b),
                    dvSecEdit: null,
                    dvSecD: null,
                  },
                  'Updated sign-in rules',
                  Yn,
                  "Sign-in rules saved. They apply at each member's next log in.",
                )
            }),
            sso: W('sso', v, Ne, function () {
              Ne &&
                wt(
                  {
                    dvSso: {
                      st: b.st,
                      idp: b.idp,
                      meta: String(b.meta).trim(),
                    },
                    dvSecEdit: null,
                    dvSecD: null,
                    ddOpen: null,
                  },
                  'Updated single sign-on',
                  L(b.idp),
                  'Single sign-on saved.',
                )
            }),
            ses: W('ses', j, ce, function () {
              ce &&
                wt(
                  {
                    dvSes: {
                      idle: b.idle,
                      max: b.max,
                    },
                    dvSecEdit: null,
                    dvSecD: null,
                    ddOpen: null,
                  },
                  'Updated session limits',
                  Yn,
                  'Session limits saved.',
                )
            }),
          },
          pkTxt: (U.dvPkN || 1) === 1 ? '1 passkey, MacBook Pro' : (U.dvPkN || 1) + ' passkeys',
          addPk: function () {
            ;(s.setState({
              dvPkN: (s.state.dvPkN || 1) + 1,
            }),
              Ee('Passkey added.'))
          },
          totpTxt: 'Added Oct 2',
          totpSt: 'On',
          totpCls: 'dv-st active',
          recTxt: (U.dvRecLeft != null ? U.dvRecLeft : 8) + ' of 10 left',
          regen: function () {
            wt(
              {
                dvRecLeft: 10,
              },
              'Regenerated recovery codes',
              Is,
              'New recovery codes made. Your old codes stop working now.',
            )
          },
          rules: Qe.map(function (K) {
            var he = !!S[K[0]],
              le =
                l === 'rules' &&
                K[0] !== 'mfa' &&
                he &&
                Qe.filter(function (et) {
                  return et[0] !== 'mfa' && !!b[et[0]]
                }).length === 1
            return {
              label: K[1],
              txt: he ? 'On' : 'Off',
              txtCls: 'dv-val' + (he ? '' : ' dv-muted'),
              sw: br(he),
              fixed: le,
              toggle: function () {
                var et = {}
                ;((et[K[0]] = !b[K[0]]), ue(et))
              },
            }
          }),
          ssoTxt: T[v.st],
          ssoCls: 'dv-st' + (v.st === 'enforced' ? ' active' : ''),
          ssoSeg: ['off', 'testing', 'enforced'].map(function (K) {
            var he = Y.st === K
            return {
              label: T[K],
              cls: he ? 'is-on' : '',
              pressed: he ? 'true' : 'false',
              pick: function () {
                ue({
                  st: K,
                })
              },
            }
          }),
          idp: L(v.idp),
          idpDD: el(
            'dv-sec-idp',
            'Identity provider',
            D.map(function (K) {
              return {
                v: K[0],
                label: K[1],
              }
            }),
            Y.idp,
            function (K) {
              ue({
                idp: K,
              })
            },
          ),
          meta: v.meta,
          metaD: Y.meta || '',
          onMeta: function (K) {
            ue({
              meta: K.target.value,
            })
          },
          acs: 'https://ultrafinance.xyz/sso/saml/acs/org_halo',
          ent: 'urn:ultrafinance:org_halo',
          copyAcs: Ms('https://ultrafinance.xyz/sso/saml/acs/org_halo', 'ACS URL copied'),
          copyEnt: Ms('urn:ultrafinance:org_halo', 'Entity ID copied'),
          testing: !!U.dvSsoTest,
          testSso: function () {
            s.state.dvSsoTest ||
              (s.setState({
                dvSsoTest: !0,
              }),
              setTimeout(function () {
                ;(s.setState({
                  dvSsoTest: !1,
                }),
                  Ee('Connected to ' + L((s.state.dvSso || Q).idp) + '. Test sign-in worked.'))
              }, 1400))
          },
          domView: !U.dvDomAdd,
          domAdding: !!U.dvDomAdd,
          domD: U.dvDomD || '',
          addDom: function () {
            s.setState({
              dvDomAdd: !0,
              dvDomD: '',
            })
          },
          cancelDom: function () {
            s.setState({
              dvDomAdd: !1,
              dvDomD: '',
            })
          },
          onDom: function (K) {
            s.setState({
              dvDomD: K.target.value,
            })
          },
          domDis:
            !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(Re) ||
            We.some(function (K) {
              return K.d === Re
            }),
          saveDom: function () {
            if (!O.sec.domDis) {
              var K =
                'ultrafinance-verify=' +
                hashString(Re + 'v')
                  .toString(16)
                  .slice(0, 10)
              wt(
                {
                  dvDoms: We.concat([
                    {
                      d: Re,
                      st: 'pending',
                      txt: K,
                    },
                  ]),
                  dvDomAdd: !1,
                  dvDomD: '',
                },
                'Added domain',
                Re,
                'Domain added. Add the TXT record at your DNS provider, then verify.',
              )
            }
          },
          doms: We.map(function (K, he) {
            var le = K.st === 'pending'
            return {
              d: K.d,
              st: le ? 'Pending' : 'Verified',
              stCls: 'dv-st' + (le ? '' : ' active'),
              txt: K.txt,
              copy: Ms(K.txt, 'TXT record copied'),
              pending: le,
              canRemove: he > 0,
              verify: function () {
                wt(
                  {
                    dvDoms: We.map(function (et) {
                      return et.d === K.d
                        ? Object.assign({}, et, {
                            st: 'verified',
                          })
                        : et
                    }),
                  },
                  'Verified domain',
                  K.d,
                  K.d + ' verified.',
                )
              },
              remove: function () {
                wt(
                  {
                    dvDoms: We.filter(function (et) {
                      return et.d !== K.d
                    }),
                  },
                  'Removed domain',
                  K.d,
                  K.d + ' removed.',
                )
              },
            }
          }),
          idle: String(j.idle),
          max: String(j.max),
          idleDD: el(
            'dv-sec-idle',
            'Idle timeout',
            [15, 30, 60, 240].map(function (K) {
              return {
                v: K,
                label: String(K),
              }
            }),
            de.idle,
            function (K) {
              ue({
                idle: K,
              })
            },
          ),
          maxDD: el(
            'dv-sec-max',
            'Maximum session',
            [8, 12, 24, 168].map(function (K) {
              return {
                v: K,
                label: String(K),
              }
            }),
            de.max,
            function (K) {
              ue({
                max: K,
              })
            },
          ),
          noOthers: ne.length < 2,
          revokeAll: function () {
            wt(
              {
                dvSessions: ne.filter(function (K) {
                  return K.cur
                }),
              },
              'Signed out other sessions',
              Is,
              'Signed out of every other device.',
            )
          },
          ses: ne.map(function (K) {
            return {
              dev: K.dev,
              cur: !!K.cur,
              loc: K.loc,
              ip: K.ip,
              last: Nt(K.last),
              canRevoke: !K.cur,
              flag: m0(
                String(K.loc || '')
                  .split(', ')
                  .pop(),
              ),
              revoke: function () {
                wt(
                  {
                    dvSessions: ne.filter(function (he) {
                      return he.id !== K.id
                    }),
                  },
                  'Revoked session',
                  K.dev,
                  K.dev + ' signed out.',
                )
              },
            }
          }),
        }
      })());
    var gU = U.dvSheet === 'confirm' ? U.dvConfirm : null;
    if (
      ((O.cf = {
        open: !!gU,
      }),
      gU)
    ) {
      var n1 = !!gU.danger && (Vt || gU.always),
        gg = String(Ot.typed || '').trim() === Yn
      O.cf = {
        open: !0,
        title: gU.title,
        body: gU.body,
        cta: gU.cta,
        ctaCls: gU.danger ? 'btn dv-danger-solid' : 'btn btn-primary',
        needType: n1,
        typeHint: 'Type ' + Yn + ' to confirm',
        typed: Ot.typed || '',
        onTyped: lQ('typed'),
        ctaDis: n1 && !gg,
        go: function () {
          if (!(n1 && !gg)) {
            var l = gU.kind,
              o = gU.id,
              B = {
                dvSheet: null,
                dvF: null,
                dvConfirm: null,
              }
            if (l === 'revoke') {
              var Q = (s.state.dvKeys || Gc).filter(function (D) {
                return D.id === o
              })[0]
              wt(
                Object.assign(B, {
                  dvKeys: (s.state.dvKeys || Gc).filter(function (D) {
                    return D.id !== o
                  }),
                }),
                'Revoked key',
                Q ? Q.name : o,
                'Key revoked.',
              )
            } else if (l === 'roll') {
              var p = (s.state.dvKeys || Gc).filter(function (D) {
                  return D.id === o
                })[0],
                c = hashString(o + Date.now())
                  .toString(16)
                  .slice(-4)
              wt(
                Object.assign(B, {
                  dvKeys: (s.state.dvKeys || Gc).map(function (D) {
                    return D.id === o
                      ? Object.assign({}, D, {
                          last4: c,
                          created: Date.now(),
                        })
                      : D
                  }),
                  dvSheet: 'keyShow',
                  dvF: {
                    full: 'rk_' + kt + '_51Hq' + hashString('r' + Date.now()).toString(36) + c,
                    name: p ? p.name : 'Key',
                  },
                }),
                'Rolled key',
                p ? p.name : o,
              )
            } else if (l === 'rollSk') {
              var v = Object.assign({}, s.state.dvSk4 || {})
              ;((v[kt] = hashString('sk' + Date.now())
                .toString(16)
                .slice(-4)),
                wt(
                  Object.assign(B, {
                    dvSk4: v,
                    dvRevealSk: !1,
                  }),
                  'Rolled secret key',
                  kt,
                  'Secret key rolled. The old one works for 24 more hours.',
                ))
            } else if (l === 'delHook')
              wt(
                Object.assign(B, {
                  dvHooks: (s.state.dvHooks || Tj).filter(function (D) {
                    return D.id !== o
                  }),
                  dvHookOpen: null,
                }),
                'Deleted endpoint',
                o,
                'Endpoint deleted.',
              )
            else if (l === 'removeMember') {
              var j = (s.state.dvTeam || qh).filter(function (D) {
                return D.id === o
              })[0]
              wt(
                Object.assign(B, {
                  dvTeam: (s.state.dvTeam || qh).filter(function (D) {
                    return D.id !== o
                  }),
                }),
                'Removed member',
                j ? j.name : o,
                (j ? j.name : 'Member') + ' removed.',
              )
            } else if (l === 'deleteApp') {
              var b = (s._otherOrgs || [])[0]
              b
                ? (s.setState(
                    Object.assign(B, {
                      dvGone: (s.state.dvGone || []).concat([Yn]),
                      dvAppName: b.name,
                      dvOrgRole: b.role,
                      dvPage: 'overview',
                      dvEdit: null,
                    }),
                  ),
                  Ee(Yn + ' deleted. Switched to ' + b.name + '.'))
                : (s.setState(
                    Object.assign(B, {
                      dvAuthed: !1,
                      auStep: 'start',
                      auMode: 'in',
                    }),
                  ),
                  Ee(Yn + ' deleted.'))
            } else String(l).indexOf('ag') === 0 && s._agConfirm && s._agConfirm(l, o, B)
          }
        },
      }
    }
    return (
      O.sheetOpen = !!U.dvSheet,
      O.shKey = U.dvSheet === 'key',
      O.shKeyShow = U.dvSheet === 'keyShow',
      O.shHook = U.dvSheet === 'hook',
      O.shInvite = U.dvSheet === 'invite',
      O.shUser = U.dvSheet === 'user',
      O.shWd = U.dvSheet === 'withdraw',
      O.shConfirm = U.dvSheet === 'confirm',
      O.shAgent = U.dvSheet === 'agent',
      O.af ||
        (O.af = {
          purposes: [],
          access: [],
          limits: [],
          sponsorDD: {
            opts: [],
          },
          expDD: {
            opts: [],
          },
        }),
      O.close = cM,
      O.wd ||
        (O.wd = {
          nets: [],
          dests: [],
        }),
      O.kf ||
        (O.kf = {
          res: [],
          exp: {
            opts: [],
          },
        }),
      (function () {
        var l = function (B, Q, p, c) {
          Q && Q[p] ? (Q[p] = p0(B, Q[p], c)) : p0(B, [], c)
        }
        ;(l('tx', O.tr, 'tx', [
          ['Type', 'kind'],
          ['Amount (USD)', 'amt', -1],
          ['Network', 'net'],
          ['Status', 'st'],
          ['Time', 'when', -1],
        ]),
          l('ses', O.sec, 'ses', [
            ['Device', 'dev'],
            ['Location', 'loc'],
            ['IP Address', 'ip'],
            ['Last Active', 'last', -1],
            ['Actions', null],
          ]),
          l('dom', O.sec, 'doms', [
            ['Domain', 'd'],
            ['Status', 'st'],
            ['TXT Record', 'txt'],
            ['Actions', null],
          ]),
          l('mses', O.mcp, 'ses', [
            ['Agent', 'agent'],
            ['Client', 'client'],
            ['Connected', 'since', -1],
            ['Calls Today', 'calls', -1],
            ['Last Call', 'last', -1],
            ['Actions', null],
          ]),
          l('agq', O.ag, 'appr', [
            ['Agent', 'agent'],
            ['Request', 'kind'],
            ['Amount (USD)', 'amt', -1],
            ['Expires In', 'exp'],
            ['Actions', null],
          ]),
          l('agk', O.ag && O.ag.d, 'keys', [
            ['Key', 'key'],
            ['Created', 'created', -1],
            ['Last Used', 'used', -1],
            ['Expires', 'exp'],
            ['Actions', null],
          ]),
          l('aga', O.ag && O.ag.d, 'act', [
            ['Time', 'when', -1],
            ['Channel', 'ch'],
            ['Action', 'action'],
            ['Amount (USD)', 'amt', -1],
            ['Decision', 'dec'],
          ]),
          l('anm', O.an, 'mkts', [
            ['Market', 'sym'],
            ['Product', 'prod'],
            ['Volume (USD)', 'vol', -1],
            ['Trades', 'trades', -1],
            ['Traders', 'traders', -1],
            ['Fees (USD)', 'fees', -1],
            ['Change (%)', 'chg', -1],
          ]),
          l('ant', O.an, 'top', [
            ['Trader', 'handle'],
            ['Fees Paid (USD)', 'fees', -1],
            ['Share of Revenue (%)', 'share', -1],
            ['Products', 'prods'],
            ['Last Active', 'last', -1],
          ]),
          l('ven', O.an, 'vens', [
            ['Venue', 'name'],
            ['Share (%)', 'share', -1],
            ['Fill Rate (%)', 'fill', -1],
            ['Partial Fills (%)', 'partial', -1],
            ['Slippage, p50 (bps)', 'slip'],
            ['Latency, p50 (ms)', 'lat'],
          ]),
          l('src', O.an, 'src', [
            ['Source', 'src'],
            ['Signups', 'signups', -1],
            ['Funded (%)', 'funded', -1],
            ['Revenue (USD)', 'rev', -1],
          ]))
        var o = [
          ['Event', 'ev'],
          ['Status', 'code'],
          ['Attempt', 'att', -1],
          ['Time', 'when', -1],
          ['Resend', null],
        ]
        ;(p0('del', [], o),
          O.wh &&
            O.wh.rowsAll &&
            O.wh.rowsAll.forEach(function (B) {
              B.dels && (B.dels = p0('del', B.dels, o))
            }))
      })(),
      O.ks || (O.ks = {}),
      O.hf ||
        (O.hf = {
          groups: [],
        }),
      O.inv ||
        (O.inv = {
          roles: [],
        }),
      O.uSheet.facts ||
        (O.uSheet = Object.assign(
          {
            facts: [],
            tiers: [],
            acts: [],
          },
          O.uSheet,
        )),
      {
        dev: O,
        toast: Fh,
        accentKey: 'mono',
        theme: U.theme || 'dark',
        themeLabel: U.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
        toggleTheme: function () {
          var l = U.theme === 'light' ? 'dark' : 'light'
          try {
            localStorage.setItem(themeStorageKey, l)
          } catch {}
          s.setState({
            theme: l,
          })
        },
      }
    )
  }
}
// useMountedPlatformController creates the console controller once, re-renders on every state change and runs its lifecycle.
export function useMountedPlatformController(props) {
  const [, requestRender] = React.useReducer((renderCount) => renderCount + 1, 0)
  const [controller] = React.useState(() => {
    const created = new PlatformController(props)
    created.requestRender = requestRender
    return created
  })
  React.useEffect(() => {
    controller.componentDidMount()
    return () => controller.componentWillUnmount()
  }, [controller])
  React.useEffect(() => {
    controller.kitMount()
  })
  return controller
}
