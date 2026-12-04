import * as React from 'react'
import { generateAvatar } from '../domain/avatars'
import {
  buildTraderHistory,
  buildTraderOpenPositions,
  copyTraderById,
  copyTraderHistoryDays,
  copyTraders,
  summarizeTraderHistory,
} from '../domain/copyTrading'
import { kitBlocks, kitFrameworks, kitPages, kitThemes } from '../domain/developerKit/catalog'
import { buildKitInstallGuide } from '../domain/developerKit/installGuide'
import { renderKitPreview } from '../domain/developerKit/preview'
import {
  formatChangeArrow,
  formatCompact,
  formatPrice,
  formatQuantity,
  formatSignedUsd,
  formatUsd,
  parseCompactUsd,
} from '../domain/formatting'
import { panelWidths } from '../domain/layout'
import { logos } from '../domain/logos'
import {
  driftMarketPrices,
  findPerpMarket,
  marketCategoryFilters,
  openingMarketPrices,
  perpMarkets,
  spotMarkets,
} from '../domain/markets/catalog'
import { buildSparklinePath, generatePriceSeries } from '../domain/markets/priceSeries'
import { chartTimeframes } from '../domain/markets/timeframes'
import { buildVenueOrderBook, simulateMarketFill } from '../domain/orderBook'
import {
  perpAccountStartingBalance,
  perpSeedOrders,
  perpSeedPositions,
  perpTradeHistory,
} from '../domain/portfolio/perpAccount'
import { propChallengePlans, propSeedOrders, propSeedPositions } from '../domain/portfolio/propAccount'
import { spotSeedHoldings, spotSeedOrders, spotTradeHistory } from '../domain/portfolio/spotAccount'
import { downloadShareCard, exportElementSnapshot } from '../domain/sharing/snapshots'
import { perpVenueById, perpVenues, spotVenueById, spotVenues, venueColors } from '../domain/venues'
import { syncBrowserThemeMeta } from '../lib/browserThemeMeta'
import { monthNames, padTwoDigits, weekdayNames } from '../lib/calendar'
import { normalizeHexColor } from '../lib/color'
import { niceAxisStep } from '../lib/numbers'
import { createSeededRandom, hashString } from '../lib/seededRandom'

class StatefulController {
  constructor(s) {
    ;((this.props = s || {}), (this.state = {}))
  }
  setState(s) {
    const U = typeof s == 'function' ? s(this.state) : s
    ;((this.state = Object.assign({}, this.state, U)), this._force && this._force())
  }
}
// Rebound on every render to the perp or spot catalog, depending on the selected product.
let activeMarkets = perpMarkets
let activeVenues = perpVenues
let previousMarketPrices = openingMarketPrices
class PlatformController extends StatefulController {
  constructor(s) {
    ;(super(s),
      (this.drag = null),
      (this.state = {
        sym: 'ETH',
        tf: '1H',
        chart: s.initialChart || 'candle',
        hover: null,
        hy: 0.5,
        filter: 'all',
        query: '',
        obOpen: (function () {
          try {
            return typeof window > 'u' || (navigator && navigator.webdriver) || window.__UF_ONLY
              ? !1
              : !localStorage.getItem('openfutures-onboarded')
          } catch {
            return !1
          }
        })(),
        obStep: 0,
        routing: (function () {
          try {
            return (typeof localStorage < 'u' && localStorage.getItem('openfutures-routing')) || 'smart'
          } catch {
            return 'smart'
          }
        })(),
        prefVenue: (function () {
          try {
            return (typeof localStorage < 'u' && localStorage.getItem('openfutures-prefvenue')) || 'hyperliquid'
          } catch {
            return 'hyperliquid'
          }
        })(),
        termsAt: (function () {
          try {
            return (typeof localStorage < 'u' && localStorage.getItem('openfutures-onboarded')) || ''
          } catch {
            return ''
          }
        })(),
        accentKey:
          s.initialAccent ||
          (function () {
            try {
              return (typeof localStorage < 'u' && localStorage.getItem('openfutures-accent')) || 'green'
            } catch {
              return 'green'
            }
          })(),
        avatar: (function () {
          try {
            return (typeof localStorage < 'u' && localStorage.getItem('openfutures-avatar')) || ''
          } catch {
            return ''
          }
        })(),
        theme:
          s.initialTheme ||
          (function () {
            try {
              return (typeof localStorage < 'u' && localStorage.getItem('openfutures-theme')) || 'dark'
            } catch {
              return 'dark'
            }
          })(),
        screen:
          s.initialScreen ||
          (typeof window < 'u' && window.__UF_ONLY
            ? 'developers'
            : typeof window < 'u' && window.innerWidth < 768
              ? 'home'
              : 'detail'),
        account: s.initialAccount || 'live',
        profile: s.initialProfile === 'open',
        watchOpen: s.initialWatchOpen || null,
        wbook: s.initialWatchBook || null,
        wview: s.initialWview || 'markets',
        ppAcct: s.initialPropAccount || 'c50',
        wdtab: s.initialWdtab || 'venues',
        wq: '',
        wcat: 'all',
        wsort: 'oi',
        wdir: -1,
        propPositions: propSeedPositions,
        propOrders: propSeedOrders,
        sheet: s.initialSheet || 'closed',
        drawer: s.initialDrawer || 'closed',
        vpanel: s.initialVenuePanel === 'open',
        venue: {},
        ptab: s.initialTab || 'positions',
        positions: perpSeedPositions,
        orders: perpSeedOrders,
        dockH:
          typeof window < 'u' && window.innerHeight < 760
            ? 160
            : typeof window < 'u' && window.innerHeight < 820
              ? 200
              : typeof window < 'u' && window.innerHeight < 980
                ? 216
                : panelWidths.dock,
        dockOpen: !0,
        side: 'long',
        otype: 'market',
        size: '500',
        limit: '',
        lev: 10,
        bookW: panelWidths.book,
        tradeW: panelWidths.trade,
        bookOpen: !0,
        tradeOpen: !0,
        dragging: null,
        fav: {},
        now: Date.now(),
        dvAuthed: !!s.initialPlatformAuth,
        auStep: s.initialAuthStep || 'start',
        auMode: s.initialAuthMode === 'up' ? 'up' : 'in',
        mode: s.initialMode === 'spot' ? 'spot' : 'perps',
        holdings: spotSeedHoldings,
        spotOrders: spotSeedOrders,
        spotCash: 0,
      }),
      s.initialState && Object.assign(this.state, s.initialState))
  }
  componentDidMount() {
    var s = this
    ;((this.timer = setInterval(function () {
      var I = Date.now()
      ;((previousMarketPrices = driftMarketPrices(I)),
        s.setState({
          now: I,
          tick: (s.state.tick || 0) + 1,
        }))
    }, 1e3)),
      (this.onResize = function () {
        s.setState({
          vw: window.innerWidth,
          vh: window.innerHeight,
        })
      }),
      window.addEventListener('resize', this.onResize),
      (this.onKey = function (I) {
        var w = I.key
        if ((I.metaKey || I.ctrlKey) && w === '/') {
          ;(I.preventDefault(),
            s.setState({
              aiOpen: !s.state.aiOpen,
              aiHidden: !1,
              srch: !1,
            }))
          return
        }
        if (s.state.chartFs && w === 'Escape') {
          s.setState({
            chartFs: !1,
          })
          return
        }
        if (s.state.aiOpen && w === 'Escape' && !s.state.srch) {
          s.setState({
            aiOpen: !1,
          })
          return
        }
        if ((I.metaKey || I.ctrlKey) && (w === 'k' || w === 'K')) {
          ;(I.preventDefault(),
            s.setState({
              srch: !s.state.srch,
              sq: '',
              sIdx: 0,
              sMore: null,
            }))
          return
        }
        if (!s.state.srch) {
          w === '/' &&
            !/input|textarea/i.test((I.target && I.target.tagName) || '') &&
            (I.preventDefault(),
            s.setState({
              srch: !0,
              sq: '',
              sIdx: 0,
            }))
          return
        }
        var R = s._sItems || []
        w === 'Escape'
          ? (I.preventDefault(),
            s.setState({
              srch: !1,
            }))
          : w === 'ArrowDown'
            ? (I.preventDefault(),
              s.setState({
                sIdx: Math.min(R.length - 1, (s.state.sIdx || 0) + 1),
              }))
            : w === 'ArrowUp'
              ? (I.preventDefault(),
                s.setState({
                  sIdx: Math.max(0, (s.state.sIdx || 0) - 1),
                }))
              : w === 'Enter' && R[s.state.sIdx || 0] && (I.preventDefault(), R[s.state.sIdx || 0].open())
      }),
      window.addEventListener('keydown', this.onKey))
    var U = {}
    activeMarkets.forEach(function (I) {
      var w = logos[I.sym.toLowerCase()]
      w && (U[w] = I.sym)
    })
    var x = function (I) {
      var w = I && I.closest ? I.closest('img.logo') : null
      if (!w || w.hasAttribute('data-venue') || w.closest('#share-card') || w.closest('.asd-head')) return null
      var R = U[w.getAttribute('src')]
      return R
        ? {
            img: w,
            sym: R,
          }
        : null
    }
    ;((this.onLogoClick = function (I) {
      var w = x(I.target)
      w &&
        (I.preventDefault(),
        I.stopPropagation(),
        s.setState({
          assetSheet: w.sym,
          srch: !1,
          hmDet: null,
          iab: null,
          drawer: 'closed',
          profile: !1,
        }))
    }),
      (this.onLogoOver = function (I) {
        var w = x(I.target)
        w && !w.img.dataset.asset && ((w.img.dataset.asset = '1'), (w.img.title = 'View ' + w.sym + ' details'))
      }),
      document.addEventListener('click', this.onLogoClick, !0),
      (this.onFsChange = function () {
        var I = document.fullscreenElement || document.webkitFullscreenElement
        !I &&
          s.state.chartFs &&
          s.setState({
            chartFs: !1,
          })
      }),
      document.addEventListener('fullscreenchange', this.onFsChange),
      document.addEventListener('webkitfullscreenchange', this.onFsChange))
    try {
      typeof window < 'u' &&
        window.claude &&
        window.claude.use &&
        (window.claude
          .use('sample')
          .then(function (I) {
            s._sample = I || null
          })
          .catch(function () {}),
        window.claude
          .use('downloads')
          .then(function (I) {
            s._dl = I || null
          })
          .catch(function () {}))
    } catch {}
    document.addEventListener('mouseover', this.onLogoOver)
  }
  componentWillUnmount() {
    try {
      this._lw && this._lw.remove()
    } catch {}
    ;((this._lw = null),
      clearInterval(this.timer),
      window.removeEventListener('resize', this.onResize),
      window.removeEventListener('keydown', this.onKey),
      document.removeEventListener('click', this.onLogoClick, !0),
      document.removeEventListener('mouseover', this.onLogoOver))
  }
  loadScript(s) {
    var U = window
    return (
      (U.__ofScripts = U.__ofScripts || {}),
      U.__ofScripts[s] ||
        (U.__ofScripts[s] = new Promise(function (x, I) {
          var w = document.createElement('script')
          ;((w.src = s), (w.async = !0), (w.onload = x), (w.onerror = I), document.head.appendChild(w))
        })),
      U.__ofScripts[s]
    )
  }
  taCalc(s) {
    var U = s.map(function (Mt) {
        return Mt.close
      }),
      x = {},
      I = function (Mt) {
        for (var Dt = [], xa = 0, Rt = 0; Rt < U.length; Rt++)
          ((xa += U[Rt]),
            Rt >= Mt && (xa -= U[Rt - Mt]),
            Rt >= Mt - 1 &&
              Dt.push({
                time: s[Rt].time,
                value: xa / Mt,
              }))
        return Dt
      },
      w = function (Mt, Dt) {
        for (var xa = 2 / (Dt + 1), Rt = [], ga = Mt[0], Se = 0; Se < Mt.length; Se++)
          ((ga = Se ? Mt[Se] * xa + ga * (1 - xa) : Mt[0]), Rt.push(ga))
        return Rt
      }
    ;((x.ma20 = I(20)), (x.ma50 = I(50)))
    var R = w(U, 200)
    x.ema200 = R.map(function (Mt, Dt) {
      return {
        time: s[Dt].time,
        value: Mt,
      }
    }).slice(Math.min(30, U.length - 1))
    for (var ee = [], C = [], te = [], $ = 19; $ < U.length; $++) {
      var k = U.slice($ - 19, $ + 1),
        ie =
          k.reduce(function (Mt, Dt) {
            return Mt + Dt
          }, 0) / 20,
        me = Math.sqrt(
          k.reduce(function (Mt, Dt) {
            return Mt + (Dt - ie) * (Dt - ie)
          }, 0) / 20,
        )
      ;(te.push({
        time: s[$].time,
        value: ie,
      }),
        ee.push({
          time: s[$].time,
          value: ie + 2 * me,
        }),
        C.push({
          time: s[$].time,
          value: ie - 2 * me,
        }))
    }
    x.bb = [ee, te, C]
    var De = 0,
      pe = 0
    x.vwap = s.map(function (Mt) {
      var Dt = (Mt.high + Mt.low + Mt.close) / 3
      return (
        (De += Dt * Mt.value),
        (pe += Mt.value),
        {
          time: Mt.time,
          value: De / (pe || 1),
        }
      )
    })
    for (var Fe = 0, Ye = 0, at = [], lt = 1; lt < U.length; lt++) {
      var Et = U[lt] - U[lt - 1],
        it = Math.max(Et, 0),
        ve = Math.max(-Et, 0)
      ;(lt <= 14 ? ((Fe += it / 14), (Ye += ve / 14)) : ((Fe = (Fe * 13 + it) / 14), (Ye = (Ye * 13 + ve) / 14)),
        lt >= 14 &&
          at.push({
            time: s[lt].time,
            value: Ye === 0 ? 100 : 100 - 100 / (1 + Fe / Ye),
          }))
    }
    x.rsi = at
    var Ve = w(U, 12),
      ta = w(U, 26),
      Aa = U.map(function (Mt, Dt) {
        return Ve[Dt] - ta[Dt]
      }),
      Wa = w(Aa, 9)
    return (
      (x.macd = [
        Aa.map(function (Mt, Dt) {
          return {
            time: s[Dt].time,
            value: Mt,
          }
        }).slice(26),
        Wa.map(function (Mt, Dt) {
          return {
            time: s[Dt].time,
            value: Mt,
          }
        }).slice(26),
        Aa.map(function (Mt, Dt) {
          var xa = Mt - Wa[Dt]
          return {
            time: s[Dt].time,
            value: xa,
            color: xa >= 0 ? 'rgba(59,111,246,0.55)' : 'rgba(229,72,77,0.55)',
          }
        }).slice(26),
      ]),
      x
    )
  }
  syncTA(s, U) {
    var x = this,
      I = this._taState || {
        ind: {
          vol: !0,
        },
      },
      w = this._lw
    if (!(!w || !this._lwMain)) {
      var R = I.ind,
        ee = (R.rsi ? 1 : 0) + (R.macd ? 1 : 0),
        C = ee * 0.18,
        te = JSON.stringify(R) + '|' + this._lwKey,
        $ = this.taCalc(s.bars)
      if (this._taSig !== te) {
        ;((this._taSeries || []).forEach(function (at) {
          try {
            w.removeSeries(at)
          } catch {}
        }),
          (this._taSeries = []),
          (this._taMap = {}))
        var k = function (at, lt) {
            var Et = lt()
            return (x._taSeries.push(Et), (x._taMap[at] = x._taMap[at] || []).push(Et), Et)
          },
          ie = function (at, lt, Et) {
            return Object.assign(
              {
                color: at,
                lineWidth: lt || 1.5,
                priceLineVisible: !1,
                lastValueVisible: !1,
                crosshairMarkerVisible: !1,
              },
              Et || {},
            )
          }
        if (
          (R.ma20 &&
            k('ma20', function () {
              return w.addLineSeries(ie('#e5b75a'))
            }),
          R.ma50 &&
            k('ma50', function () {
              return w.addLineSeries(ie('#b49cff'))
            }),
          R.ema200 &&
            k('ema200', function () {
              return w.addLineSeries(ie('#4fd1b8'))
            }),
          R.vwap &&
            k('vwap', function () {
              return w.addLineSeries(
                ie('#f0a35a', 1.5, {
                  lineStyle: 2,
                }),
              )
            }),
          R.bb &&
            (k('bb', function () {
              return w.addLineSeries(ie('rgba(150,150,148,0.8)', 1))
            }),
            k('bb', function () {
              return w.addLineSeries(
                ie('rgba(150,150,148,0.45)', 1, {
                  lineStyle: 2,
                }),
              )
            }),
            k('bb', function () {
              return w.addLineSeries(ie('rgba(150,150,148,0.8)', 1))
            })),
          R.rsi)
        ) {
          var me = k('rsi', function () {
            return w.addLineSeries(
              ie('#b49cff', 1.5, {
                priceScaleId: 'rsi',
                lastValueVisible: !0,
              }),
            )
          })
          ;(me.createPriceLine({
            price: 70,
            color: 'rgba(229,72,77,0.5)',
            lineWidth: 1,
            lineStyle: 2,
            axisLabelVisible: !1,
          }),
            me.createPriceLine({
              price: 30,
              color: 'rgba(59,111,246,0.5)',
              lineWidth: 1,
              lineStyle: 2,
              axisLabelVisible: !1,
            }))
        }
        ;(R.macd &&
          (k('macd', function () {
            return w.addHistogramSeries({
              priceScaleId: 'macd',
              priceLineVisible: !1,
              lastValueVisible: !1,
            })
          }),
          k('macd', function () {
            return w.addLineSeries(
              ie('#6f97ff', 1.5, {
                priceScaleId: 'macd',
              }),
            )
          }),
          k('macd', function () {
            return w.addLineSeries(
              ie('#f0a35a', 1.5, {
                priceScaleId: 'macd',
              }),
            )
          })),
          w.priceScale('right').applyOptions({
            scaleMargins: {
              top: 0.05,
              bottom: C + (R.vol ? 0.14 : 0.04),
            },
          }))
        try {
          w.priceScale('vol').applyOptions({
            scaleMargins: {
              top: 1 - C - 0.13,
              bottom: C,
            },
          })
        } catch {}
        ;(R.rsi &&
          w.priceScale('rsi').applyOptions({
            scaleMargins: {
              top: 1 - C + 0.02,
              bottom: R.macd ? 0.18 : 0,
            },
            borderVisible: !1,
          }),
          R.macd &&
            w.priceScale('macd').applyOptions({
              scaleMargins: {
                top: 1 - 0.18 + 0.02,
                bottom: 0,
              },
              borderVisible: !1,
            }),
          this._lwVol.applyOptions({
            visible: !!R.vol,
          }),
          (this._taSig = te))
      }
      var De = this._taMap || {},
        pe = function (at, lt, Et) {
          var it = De[at]
          if (it && it[lt])
            try {
              it[lt].setData(Et)
            } catch {}
        }
      ;(pe('ma20', 0, $.ma20),
        pe('ma50', 0, $.ma50),
        pe('ema200', 0, $.ema200),
        pe('vwap', 0, $.vwap),
        pe('bb', 0, $.bb[0]),
        pe('bb', 1, $.bb[1]),
        pe('bb', 2, $.bb[2]),
        pe('rsi', 0, $.rsi),
        pe('macd', 0, $.macd[2]),
        pe('macd', 1, $.macd[0]),
        pe('macd', 2, $.macd[1]))
      var Fe = function (at) {
          return at && at.length ? at[at.length - 1].value : null
        },
        Ye = function (at) {
          return at == null ? '' : at >= 1e3 ? at.toFixed(2) : at.toPrecision(6)
        }
      ;((this._taLegend = [
        {
          id: 'ma20',
          name: 'MA 20',
          color: '#e5b75a',
          val: Ye(Fe($.ma20)),
        },
        {
          id: 'ma50',
          name: 'MA 50',
          color: '#b49cff',
          val: Ye(Fe($.ma50)),
        },
        {
          id: 'ema200',
          name: 'EMA 200',
          color: '#4fd1b8',
          val: Ye(Fe($.ema200)),
        },
        {
          id: 'bb',
          name: 'BB',
          color: '#8b8b88',
          val: Ye(Fe($.bb[0])) + ' / ' + Ye(Fe($.bb[2])),
        },
        {
          id: 'vwap',
          name: 'VWAP',
          color: '#f0a35a',
          val: Ye(Fe($.vwap)),
        },
        {
          id: 'rsi',
          name: 'RSI',
          color: '#b49cff',
          val: (Fe($.rsi) || 0).toFixed(1),
        },
        {
          id: 'macd',
          name: 'MACD',
          color: '#6f97ff',
          val: (Fe($.macd[0]) || 0).toFixed(3),
        },
      ]),
        this.syncDraws(s))
    }
  }
  syncDraws(s) {
    var U = this,
      x = this._lw,
      I = this._lwMain,
      w = this._taState || {
        draws: [],
      }
    if (!(!x || !I)) {
      var R = JSON.stringify(w.draws) + '|' + this._lwKey
      if (this._drSig !== R) {
        ;((this._drSeries || []).forEach(function (k) {
          try {
            x.removeSeries(k)
          } catch {}
        }),
          (this._drLines || []).forEach(function (k) {
            try {
              I.removePriceLine(k)
            } catch {}
          }),
          (this._drSeries = []),
          (this._drLines = []))
        var ee = '#f5c451',
          C = s.bars.length ? s.bars[s.bars.length - 1].time : 0,
          te = s.bars.length > 1 ? s.bars[1].time - s.bars[0].time : 3600,
          $ = function (k, ie, me) {
            var De = x.addLineSeries({
                color: ie || ee,
                lineWidth: 2,
                lineStyle: me || 0,
                priceLineVisible: !1,
                lastValueVisible: !1,
                crosshairMarkerVisible: !1,
              }),
              pe = {},
              Fe = k
                .filter(function (Ye) {
                  return pe[Ye.time] ? !1 : ((pe[Ye.time] = 1), !0)
                })
                .sort(function (Ye, at) {
                  return Ye.time - at.time
                })
            try {
              De.setData(Fe)
            } catch {}
            U._drSeries.push(De)
          }
        ;(w.draws.forEach(function (k) {
          if (k.type === 'hline')
            U._drLines.push(
              I.createPriceLine({
                price: k.p1.price,
                color: ee,
                lineWidth: 1,
                lineStyle: 0,
                axisLabelVisible: !0,
                title: '',
              }),
            )
          else if (k.type === 'trend')
            $([
              {
                time: k.p1.time,
                value: k.p1.price,
              },
              {
                time: k.p2.time,
                value: k.p2.price,
              },
            ])
          else if (k.type === 'ray') {
            var ie = k.p2.time - k.p1.time || te,
              me = (k.p2.price - k.p1.price) / ie,
              De = C + te * 20
            $([
              {
                time: k.p1.time,
                value: k.p1.price,
              },
              {
                time: De,
                value: k.p1.price + me * (De - k.p1.time),
              },
            ])
          } else if (k.type === 'rect') {
            var pe = k.p1,
              Fe = k.p2
            ;($(
              [
                {
                  time: pe.time,
                  value: pe.price,
                },
                {
                  time: Fe.time,
                  value: pe.price,
                },
              ],
              'rgba(245,196,81,0.9)',
            ),
              $(
                [
                  {
                    time: pe.time,
                    value: Fe.price,
                  },
                  {
                    time: Fe.time,
                    value: Fe.price,
                  },
                ],
                'rgba(245,196,81,0.9)',
              ))
          } else if (k.type === 'fib') {
            var Ye = Math.max(k.p1.price, k.p2.price),
              at = Math.min(k.p1.price, k.p2.price)
            ;([0, 0.236, 0.382, 0.5, 0.618, 0.786, 1].forEach(function (lt) {
              U._drLines.push(
                I.createPriceLine({
                  price: Ye - (Ye - at) * lt,
                  color: lt === 0.618 || lt === 0.5 ? 'rgba(245,196,81,0.95)' : 'rgba(245,196,81,0.55)',
                  lineWidth: 1,
                  lineStyle: lt === 0 || lt === 1 ? 0 : 2,
                  axisLabelVisible: !0,
                  title: (lt * 100).toFixed(1) + '%',
                }),
              )
            }),
              $(
                [
                  {
                    time: k.p1.time,
                    value: k.p1.price,
                  },
                  {
                    time: k.p2.time,
                    value: k.p2.price,
                  },
                ],
                'rgba(245,196,81,0.5)',
                2,
              ))
          }
        }),
          (this._drSig = R))
      }
    }
  }
  taClick(s) {
    var U = this._taState
    if (!(!U || U.tool === 'cursor' || !s || !s.point || !this._lwMain)) {
      var x = this._lwMain.coordinateToPrice(s.point.y),
        I = s.time || this._lw.timeScale().coordinateToTime(s.point.x)
      if (I == null)
        try {
          var w = this._lw.timeScale().coordinateToLogical(s.point.x),
            R = this._tvData ? this._tvData.bars : []
          if (w != null && R.length) {
            var ee = R.length > 1 ? R[1].time - R[0].time : 3600
            I = R[R.length - 1].time + Math.round(w - (R.length - 1)) * ee
          }
        } catch {}
      if (!(x == null || I == null)) {
        var C = {
            time: I,
            price: x,
          },
          te = U.tool,
          $ = Object.assign({}, this.state.draws || {}),
          k = ($[U.sym] || []).slice()
        if (te === 'hline') {
          ;(k.push({
            type: 'hline',
            p1: C,
          }),
            ($[U.sym] = k),
            this.setState({
              draws: $,
            }))
          return
        }
        if (!this._taPend) {
          ;((this._taPend = C),
            this.setState({
              taPend: !0,
            }))
          return
        }
        var ie = this._taPend
        if (((this._taPend = null), te === 'measure')) {
          var me = C.price - ie.price,
            De = (me / ie.price) * 100,
            pe = this._tvData,
            Fe = pe && pe.bars.length > 1 ? pe.bars[1].time - pe.bars[0].time : 3600,
            Ye = Math.round(Math.abs(C.time - ie.time) / Fe)
          this.setState({
            taPend: !1,
            toast: {
              text:
                (De >= 0 ? '+' : '') +
                De.toFixed(2) +
                '% (' +
                (me >= 0 ? '+' : '-') +
                '$' +
                Math.abs(me).toFixed(2) +
                ') over ' +
                Ye +
                ' bars.',
              id: Date.now(),
            },
          })
          var at = this
          ;(clearTimeout(this._toastT),
            (this._toastT = setTimeout(function () {
              at.setState({
                toast: null,
              })
            }, 4200)))
          return
        }
        ;(k.push({
          type: te,
          p1: ie,
          p2: C,
        }),
          ($[U.sym] = k),
          this.setState({
            draws: $,
            taPend: !1,
          }))
      }
    }
  }
  syncTv() {
    var s = this,
      U = typeof document < 'u' ? document.getElementById('tv-host') : null,
      x = this._tvData
    if (!U || !x) {
      if (this._lw && !U) {
        try {
          this._lw.remove()
        } catch {}
        ;((this._lw = null), (this._lwEl = null))
      }
      this._tvEl = null
      return
    }
    var I = getComputedStyle(U),
      w = function (it, ve) {
        return (I.getPropertyValue(it) || '').trim() || ve
      },
      R = {
        up: w('--c-up', '#3b6ff6'),
        dn: w('--c-dn', '#e5484d'),
        upW: w('--c-up-wick', '#6f97ff'),
        dnW: w('--c-dn-wick', '#ff7a7e'),
        text: w('--text-3', '#969694'),
        grid: w('--line-1', '#1f1f1f'),
        line: w('--line-2', '#242424'),
      }
    if (this.props.tvWidget) {
      var ee = x.tvSymbol + '|' + x.interval + '|' + x.candle + '|' + x.theme
      if (this._tvEl === U && this._tvKey === ee) return
      ;((this._tvEl = U), (this._tvKey = ee), (U.innerHTML = ''))
      var C = document.createElement('div')
      ;((C.id = 'tvw-' + Date.now()),
        (C.style.cssText = 'width:100%;height:100%'),
        U.appendChild(C),
        this.loadScript('https://s3.tradingview.com/tv.js')
          .then(function () {
            !window.TradingView ||
              s._tvKey !== ee ||
              new window.TradingView.widget({
                autosize: !0,
                symbol: x.tvSymbol,
                interval: x.interval,
                timezone: 'Etc/UTC',
                theme: x.theme === 'light' ? 'light' : 'dark',
                style: x.candle ? '1' : '2',
                locale: 'en',
                hide_top_toolbar: !1,
                hide_side_toolbar: !1,
                allow_symbol_change: !1,
                save_image: !0,
                withdateranges: !0,
                details: !1,
                hotlist: !1,
                studies: [],
                container_id: C.id,
                backgroundColor: w('--surface', '#161616'),
                gridColor: R.grid,
                overrides: {
                  'mainSeriesProperties.candleStyle.upColor': R.up,
                  'mainSeriesProperties.candleStyle.downColor': R.dn,
                  'mainSeriesProperties.candleStyle.wickUpColor': R.upW,
                  'mainSeriesProperties.candleStyle.wickDownColor': R.dnW,
                  'mainSeriesProperties.candleStyle.borderUpColor': R.up,
                  'mainSeriesProperties.candleStyle.borderDownColor': R.dn,
                },
              })
          })
          .catch(function () {
            U.innerHTML = '<p class="tv-err">TradingView chart could not load.</p>'
          }))
      return
    }
    var te = window.LightweightCharts
    if (!te) {
      this._lwLoading ||
        ((this._lwLoading = !0),
        this.loadScript(
          'https://cdn.jsdelivr.net/npm/lightweight-charts@4.2.3/dist/lightweight-charts.standalone.production.js',
        )
          .then(function () {
            ;((s._lwLoading = !1), s.syncTv())
          })
          .catch(function () {
            ;((s._lwLoading = !1), (U.innerHTML = '<p class="tv-err">TradingView chart could not load.</p>'))
          }))
      return
    }
    if (this._lwEl !== U) {
      if (this._lw)
        try {
          this._lw.remove()
        } catch {}
      ;((U.innerHTML = ''),
        (this._lw = te.createChart(U, {
          autoSize: !0,
          layout: {
            background: {
              type: 'solid',
              color: 'transparent',
            },
            textColor: R.text,
            fontFamily: getComputedStyle(document.body).fontFamily,
            fontSize: 10,
          },
          grid: {
            vertLines: {
              visible: !1,
            },
            horzLines: {
              color: R.grid,
            },
          },
          rightPriceScale: {
            borderVisible: !1,
            scaleMargins: {
              top: 0.06,
              bottom: 0.2,
            },
            entireTextOnly: !0,
            minimumWidth: 0,
          },
          timeScale: {
            borderVisible: !1,
            timeVisible: !0,
            secondsVisible: !1,
            rightOffset: 3,
          },
          crosshair: {
            mode: 0,
          },
          handleScroll: !0,
          handleScale: !0,
        })),
        (this._lwEl = U),
        (this._lwKey = null),
        (this._lwMain = null),
        (this._lwVol = null),
        (this._taSig = null),
        (this._drSig = null),
        (this._taSeries = []),
        (this._drSeries = []),
        (this._drLines = []))
      var $ = this,
        k = null
      ;(U.addEventListener('pointerdown', function (it) {
        k = {
          x: it.clientX,
          y: it.clientY,
        }
      }),
        U.addEventListener('pointerup', function (it) {
          if (k) {
            var ve = Math.abs(it.clientX - k.x) + Math.abs(it.clientY - k.y)
            if (((k = null), !(ve > 6))) {
              var Ve = U.getBoundingClientRect()
              $.taClick({
                point: {
                  x: it.clientX - Ve.left,
                  y: it.clientY - Ve.top,
                },
              })
            }
          }
        }))
      try {
        this._lwRO && this._lwRO.disconnect()
        var ie = this,
          me = 0
        ;((this._lwRO = new ResizeObserver(function (it) {
          var ve = Math.round(it[0].contentRect.width)
          Math.abs(ve - me) > 40 &&
            ie._lw &&
            ((me = ve),
            requestAnimationFrame(function () {
              try {
                ie._lw.timeScale().fitContent()
              } catch {}
            }))
        })),
          this._lwRO.observe(U))
      } catch {}
    }
    var De = x.sym + '|' + x.tf + '|' + x.candle + '|' + x.theme,
      pe = x.bars.map(function (it) {
        return {
          time: it.time,
          value: it.value,
          color: it.close >= it.open ? 'rgba(59,111,246,0.38)' : 'rgba(229,72,77,0.42)',
        }
      }),
      Fe = x.candle
        ? x.bars.map(function (it) {
            return {
              time: it.time,
              open: it.open,
              high: it.high,
              low: it.low,
              close: it.close,
            }
          })
        : x.bars.map(function (it) {
            return {
              time: it.time,
              value: it.close,
            }
          })
    if (this._lwKey !== De) {
      if (this._lwMain)
        try {
          this._lw.removeSeries(this._lwMain)
        } catch {}
      if (this._lwVol)
        try {
          this._lw.removeSeries(this._lwVol)
        } catch {}
      this._lw.applyOptions({
        layout: {
          textColor: R.text,
        },
        grid: {
          vertLines: {
            visible: !1,
          },
          horzLines: {
            color: R.grid,
          },
        },
      })
      var Ye = {
        type: 'price',
        precision: x.dec,
        minMove: Math.pow(10, -x.dec),
      }
      ;((this._lwMain = x.candle
        ? this._lw.addCandlestickSeries({
            upColor: R.up,
            downColor: R.dn,
            borderUpColor: R.up,
            borderDownColor: R.dn,
            wickUpColor: R.upW,
            wickDownColor: R.dnW,
            priceFormat: Ye,
          })
        : this._lw.addAreaSeries({
            lineColor: R.up,
            topColor: 'rgba(59,111,246,0.22)',
            bottomColor: 'rgba(59,111,246,0)',
            lineWidth: 2,
            priceFormat: Ye,
          })),
        (this._lwVol = this._lw.addHistogramSeries({
          priceFormat: {
            type: 'volume',
          },
          priceScaleId: 'vol',
          lastValueVisible: !1,
          priceLineVisible: !1,
        })),
        this._lw.priceScale('vol').applyOptions({
          scaleMargins: {
            top: 0.82,
            bottom: 0,
          },
        }),
        this._lwMain.setData(Fe),
        this._lwVol.setData(pe),
        (this._taSig = null),
        (this._drSig = null),
        (this._drLines = []),
        this._lw.timeScale().fitContent(),
        (this._lwKey = De))
    } else
      try {
        ;(this._lwMain.update(Fe[Fe.length - 1]), this._lwVol.update(pe[pe.length - 1]))
      } catch {}
    if (this._lwMain) {
      try {
        this._lw.priceScale('right').applyOptions({
          mode: x.scale === 'log' ? 1 : x.scale === 'pct' ? 2 : 0,
          autoScale: x.auto !== !1,
        })
      } catch {}
      var at = x.sym + '|' + x.tf + '|' + x.rangeId + '|' + this._lwKey
      if (this._rangeKey !== at) {
        this._rangeKey = at
        var lt = x.bars.length,
          Et = x.rangeBars
        try {
          Et && Et < lt
            ? this._lw.timeScale().setVisibleLogicalRange({
                from: lt - Et,
                to: lt + 2,
              })
            : this._lw.timeScale().fitContent()
        } catch {}
      }
      this.syncTA(x, R)
    }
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
  componentDidUpdate(s) {
    var U = this.props
    ;(s.initialScreen !== U.initialScreen &&
      U.initialScreen &&
      this.setState({
        screen: U.initialScreen,
      }),
      s.initialSheet !== U.initialSheet &&
        U.initialSheet &&
        this.setState({
          sheet: U.initialSheet,
        }),
      s.initialChart !== U.initialChart &&
        U.initialChart &&
        this.setState({
          chart: U.initialChart,
        }),
      s.initialDrawer !== U.initialDrawer &&
        U.initialDrawer &&
        this.setState({
          drawer: U.initialDrawer,
        }),
      s.initialVenuePanel !== U.initialVenuePanel &&
        this.setState({
          vpanel: U.initialVenuePanel === 'open',
        }),
      s.initialTab !== U.initialTab &&
        U.initialTab &&
        this.setState({
          ptab: U.initialTab,
        }),
      s.initialMode !== U.initialMode &&
        U.initialMode &&
        this.setState({
          mode: U.initialMode === 'spot' ? 'spot' : 'perps',
        }),
      s.initialProfile !== U.initialProfile &&
        this.setState({
          profile: U.initialProfile === 'open',
        }),
      s.initialWatchOpen !== U.initialWatchOpen &&
        this.setState({
          watchOpen: U.initialWatchOpen || null,
        }))
  }
  renderVals() {
    var s = this,
      U = this.state,
      x = U.vw || (typeof window < 'u' ? window.innerWidth : 1440),
      I = x < 768
    ;(!I &&
      U.screen === 'home' &&
      (U = Object.assign({}, U, {
        screen: 'detail',
      })),
      (U.screen === 'prop' || U.screen === 'liquidity') &&
        (U = Object.assign({}, U, {
          screen: I ? 'home' : 'detail',
        })),
      U.screen === 'developers' &&
        I &&
        (U = Object.assign({}, U, {
          screen: 'profile',
        })))
    var w = U.mode === 'spot',
      R = !w,
      ee = w ? '/USDC' : '-PERP'
    ;((activeMarkets = w ? spotMarkets : perpMarkets), (activeVenues = w ? spotVenues : perpVenues))
    var C = activeMarkets.filter(function (l) {
      return l.sym === U.sym
    })[0]
    ;(C ||
      ((C =
        activeMarkets.filter(function (l) {
          return l.sym === 'ETH'
        })[0] || activeMarkets[0]),
      (U = Object.assign({}, U, {
        sym: C.sym,
      }))),
      U.watchOpen &&
        !activeMarkets.some(function (l) {
          return l.sym === U.watchOpen
        }) &&
        (U = Object.assign({}, U, {
          watchOpen: null,
        })),
      w &&
        (U.ptab === 'positions' || U.ptab === 'funding') &&
        (U = Object.assign({}, U, {
          ptab: 'holdings',
        })),
      R &&
        U.ptab === 'holdings' &&
        (U = Object.assign({}, U, {
          ptab: 'positions',
        })),
      w &&
        U.hmView === 'positions' &&
        (U = Object.assign({}, U, {
          hmView: 'holdings',
        })),
      R &&
        U.hmView === 'holdings' &&
        (U = Object.assign({}, U, {
          hmView: 'positions',
        })),
      w &&
        U.wview === 'funding' &&
        (U = Object.assign({}, U, {
          wview: 'markets',
        })))
    var te = chartTimeframes.filter(function (l) {
        return l.id === U.tf
      })[0],
      $ = Math.min(U.lev, C.max),
      k = U.side === 'long',
      ie = {}
    activeVenues.forEach(function (l) {
      ie[l.id] = l
    })
    var me = activeVenues.filter(function (l) {
        return !C.venues || C.venues.indexOf(l.id) > -1
      }),
      De = U.venue[C.sym] && (!C.venues || C.venues.indexOf(U.venue[C.sym]) > -1) ? U.venue[C.sym] : me[0].id,
      pe = !U.venue[C.sym] || U.venue[C.sym] === 'best'
    ;(pe && (De = me[0].id),
      U.routing === 'off' &&
        !U.venue[C.sym] &&
        U.prefVenue &&
        me.filter(function (l) {
          return l.id === U.prefVenue
        }).length &&
        ((De = U.prefVenue), (pe = !1)))
    var Fe = ie[De],
      Ye = !1,
      at = function (l) {
        return perpMarkets.filter(function (o) {
          return o.sym === l
        })[0]
      },
      lt = function (l) {
        return (
          activeMarkets.filter(function (o) {
            return o.sym === l
          })[0] || at(l)
        )
      },
      Et = function (l, o) {
        var B = buildVenueOrderBook(at(l), perpVenueById[o])
        return (B.asks[0].p + B.bids[0].p) / 2
      },
      it = function (l) {
        var o = 0,
          B = 0
        return (
          l.forEach(function (Q) {
            ;((o += (Et(Q.sym, Q.venue) - Q.entry) * Q.qty * (Q.side === 'long' ? 1 : -1)),
              (B += (Q.entry * Q.qty) / Q.lev))
          }),
          {
            upnl: o,
            margin: B,
          }
        )
      },
      ve = Object.assign(
        {
          status: 'none',
          size: 25e3,
          realized: 0,
          dayStart: null,
          days: 0,
        },
        U.pa || {},
      ),
      Ve = ve.size,
      ta = ve.size + (ve.realized || 0),
      Aa = ve.dayStart || ve.size,
      Wa = it(U.positions),
      Mt = it(U.propPositions || []),
      Dt = function (l) {
        var o = spotMarkets.filter(function (B) {
          return B.sym === l
        })[0]
        return o ? o.price : 0
      },
      xa = perpAccountStartingBalance + (U.spotCash || 0),
      Rt = (U.holdings || []).filter(function (l) {
        return l.qty > 1e-12
      }),
      ga = Rt.reduce(function (l, o) {
        return l + o.qty * Dt(o.sym)
      }, 0),
      Se = Rt.reduce(function (l, o) {
        return l + (Dt(o.sym) - o.avg) * o.qty
      }, 0),
      qe = Rt.filter(function (l) {
        return l.sym === C.sym
      })[0],
      $e = qe ? qe.qty : 0,
      zt = xa + ga + Wa.upnl,
      nt = ta + Mt.upnl,
      la = Math.max(0, Ve * 0.03 - Math.max(0, Aa - nt)),
      aa = Math.max(0, nt - Ve * 0.94),
      ys = xa - Wa.margin,
      G = xa - Wa.margin,
      Me = function (l, o) {
        return function () {
          var B = Object.assign({}, U.venue)
          ;(o && (B[l] = o),
            s.setState({
              sym: l,
              venue: B,
              hover: null,
              screen: 'detail',
              drawer: 'closed',
              vpanel: !1,
              watchOpen: null,
              profile: !1,
              limit: '',
            }))
        }
      },
      Ut = function () {
        s.setState({
          sheet: 'closed',
          drawer: 'closed',
          vpanel: !1,
          profile: !1,
          watchOpen: I ? null : U.watchOpen,
        })
      },
      mt =
        activeMarkets.reduce(function (l, o) {
          return l + o.chg
        }, 0) / activeMarkets.length,
      Mi = U.query.trim().toLowerCase(),
      fa = activeMarkets.filter(function (l) {
        return !Mi || l.sym.toLowerCase().indexOf(Mi) > -1 || l.name.toLowerCase().indexOf(Mi) > -1
      })
    U.filter !== 'all' &&
      (fa = fa.filter(function (l) {
        return l.cat === U.filter
      }))
    var ka = fa.map(function (l) {
        var o = buildSparklinePath(generatePriceSeries(l.sym + 'spark', 36, l.price, 0.03, l.chg / 3600), 100, 32, 3)
        return {
          sym: l.sym,
          name: l.name,
          lev: w ? '' : l.max + 'x',
          logo: logos[l.sym.toLowerCase()],
          priceText: '$' + formatPrice(l.price),
          chgText: formatChangeArrow(l.chg),
          dir: l.chg >= 0 ? 'up' : 'down',
          spark: o.line,
          sparkColor: l.chg >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
          activeCls: l.sym === U.sym ? 'is-active' : '',
          pick: Me(l.sym),
        }
      }),
      ha = function (l) {
        var o = previousMarketPrices[l],
          B = lt(l)
        return !o || !B || o === B.price ? '' : (B.price > o ? 'fl-up' : 'fl-dn') + ((U.tick || 0) % 2 ? '-a' : '-b')
      },
      ct = activeMarkets.map(function (l) {
        return {
          sym: l.sym,
          logo: logos[l.sym.toLowerCase()],
          chgText: (l.chg >= 0 ? '+' : '') + l.chg.toFixed(2) + '%',
          dir: (l.chg >= 0 ? 'up' : 'down') + ' ' + ha(l.sym),
          pick: Me(l.sym),
        }
      }),
      It = marketCategoryFilters.map(function (l) {
        var o = U.filter === l[0]
        return {
          label: l[1],
          cls: o ? 'pill is-active' : 'pill',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              filter: l[0],
            })
          },
        }
      }),
      ts = {}
    activeVenues.forEach(function (l) {
      ts[l.id] = buildVenueOrderBook(C, l)
    })
    var wn = U.side === 'long',
      Os = (parseFloat(U.size) || 0) * Math.min(U.lev, C.max),
      Ii = me.slice().sort(function (l, o) {
        var B = simulateMarketFill(wn ? ts[l.id].asks : ts[l.id].bids, Os || 1, wn),
          Q = simulateMarketFill(wn ? ts[o.id].asks : ts[o.id].bids, Os || 1, wn),
          p = B.partial ? (wn ? 1e18 : -1e18) : B.avg,
          c = Q.partial ? (wn ? 1e18 : -1e18) : Q.avg
        return wn ? p - c : c - p
      })[0]
    pe && (Fe = Ii)
    var ma = ts[Fe.id],
      rn = function (l) {
        var o = ts[l.id]
        return (o.asks[0].p + o.bids[0].p) / 2
      },
      Nn = rn(Fe),
      Vi = me.reduce(function (l, o) {
        return l + o.mul
      }, 0),
      Qi = parseCompactUsd(C.vol),
      FQ = parseCompactUsd(C.oi),
      Pc = function (l) {
        var o = ts[l.id]
        return k ? o.asks[0].p * (1 + l.fee / 100) : o.bids[0].p * (1 - l.fee / 100)
      },
      pF = me.map(Pc)
    ;(me[pF.indexOf(k ? Math.min.apply(null, pF) : Math.max.apply(null, pF))].id,
      me.slice().sort(function (l, o) {
        return l.fee - o.fee
      })[0].id,
      me.slice().sort(function (l, o) {
        return l.fund - o.fund
      })[0].id,
      me.slice().sort(function (l, o) {
        return o.mul - l.mul
      })[0].id)
    var Id = Os > 0 ? Os : 1e3,
      MU = me.map(function (l) {
        var o = ts[l.id],
          B = rn(l),
          Q = simulateMarketFill(wn ? o.asks : o.bids, Id, wn)
        return {
          v: l,
          md: B,
          top: wn ? o.asks[0].p : o.bids[0].p,
          fill: Q,
          fee: l.fee,
          fund: l.fund,
          spr: ((o.asks[0].p - o.bids[0].p) / B) * 1e4,
          vol: (Qi * l.mul) / Vi,
        }
      }),
      UQ = MU.filter(function (l) {
        return !l.fill.partial
      }),
      R0 = UQ.length
        ? wn
          ? Math.min.apply(
              null,
              UQ.map(function (l) {
                return l.fill.avg
              }),
            )
          : Math.max.apply(
              null,
              UQ.map(function (l) {
                return l.fill.avg
              }),
            )
        : 0,
      zi = function (l, o) {
        var B = MU.map(function (c) {
            return c[l]
          }),
          Q = Math.min.apply(null, B),
          p = Math.max.apply(null, B)
        return function (c) {
          if (p - Q < 1e-12) return ''
          var v = o ? Q : p,
            j = o ? p : Q
          return Math.abs(c - v) < 1e-12 ? 'good' : Math.abs(c - j) < 1e-12 ? 'bad' : ''
        }
      },
      sm = zi('top', wn),
      lm = zi('fee', !0),
      Oj = zi('fund', wn),
      I0 = zi('spr', !0),
      im = zi('vol', !1),
      qc = MU.map(function (l) {
        return l.fill.partial ? 1 / 0 : Math.abs(l.fill.avg - R0) * l.fill.qty
      }),
      _c = qc.filter(function (l) {
        return isFinite(l)
      }),
      V0 = _c.length ? Math.max.apply(null, _c) : 0,
      rm = MU.map(function (l, o) {
        var B = l.v,
          Q = qc[o],
          p = isFinite(Q) && Q < 0.005
        return {
          vid: B.id,
          name: B.name,
          logo: B.logo,
          cost: isFinite(Q) ? (p ? '' : '+' + formatUsd(Q)) : 'Not enough depth',
          isCheapest: p,
          costCls: isFinite(Q) ? (p ? 'good' : V0 > 0 && Q >= V0 - 1e-9 ? 'bad' : '') : 'bad',
          price: '$' + formatPrice(l.top),
          priceCls: sm(l.top),
          fee: B.fee.toFixed(3) + '%',
          feeCls: lm(l.fee),
          funding: l.fund.toFixed(4) + '%',
          fundCls: Oj(l.fund),
          spread: l.spr.toFixed(1) + ' bps',
          spreadCls: I0(l.spr),
          vol: '$' + formatCompact(l.vol),
          volCls: im(l.vol),
          sortKey: isFinite(Q) ? Q : 1e18,
          pick: null,
        }
      }).sort(function (l, o) {
        return l.sortKey - o.sortKey
      })
    rm.forEach(function (l, o) {
      var B = o === 0,
        Q = pe ? B : l.vid === Fe.id
      ;((l.isTop = B),
        (l.isSel = Q),
        (l.selected = Q ? 'true' : 'false'),
        (l.cls = (B ? 'is-top' : '') + (Q ? ' is-selected' : '')),
        (l.radio = 'radio' + (Q ? ' on' : '') + (Q && B ? ' top' : '')),
        (l.costText = B ? 'Lowest cost' : l.cost),
        (l.costSub = B ? 'for this order' : l.cost === 'Not enough depth' ? '' : 'more'),
        B && (l.costCls = ''),
        (l.pick = function () {
          var p = Object.assign({}, U.venue)
          ;((p[C.sym] = B ? 'best' : l.vid),
            s.setState({
              venue: p,
              vpanel: !1,
              hover: null,
              limit: '',
              qOpen: !1,
            }))
        }))
    })
    var ci = C.base * (1 + Fe.off / 1e4),
      vF = generatePriceSeries(C.sym + te.id, te.n, ci, te.vol, C.chg0 / 100 / te.n)
    vF[vF.length - 1] = Nn
    var kr = I ? Math.round(te.n / 2) : te.n,
      NU = vF.slice(vF.length - kr),
      yU = createSeededRandom(hashString(C.sym + te.id + 'ohlc')),
      as = NU.map(function (l, o) {
        var B = o ? NU[o - 1] : l * (1 + (yU() - 0.5) * te.vol),
          Q = Math.max(B, l) * (1 + yU() * te.vol * 0.7),
          p = Math.min(B, l) * (1 - yU() * te.vol * 0.7),
          c = (0.35 + yU()) * (1 + (Math.abs(l - B) / B / te.vol) * 2.5)
        if (o === NU.length - 1) {
          var v = (U.now % te.ms) / te.ms
          ;((Q = Math.max(Q, B, l)), (p = Math.min(p, B, l)), (c = c * (0.25 + v * 0.75)))
        }
        return {
          o: B,
          h: Q,
          l: p,
          c: l,
          v: c,
        }
      }),
      Hn = U.chart === 'candle',
      Kc = createSeededRandom(hashString(C.sym + te.id + 'tv')),
      Zj = Math.floor(U.now / te.ms) * te.ms,
      dQ = (parseCompactUsd(C.vol) || 1e6) / 96,
      ui = vF.map(function (l, o) {
        var B = o ? vF[o - 1] : l * (1 + (Kc() - 0.5) * te.vol),
          Q = Math.max(B, l) * (1 + Kc() * te.vol * 0.7),
          p = Math.min(B, l) * (1 - Kc() * te.vol * 0.7),
          c = (0.35 + Kc()) * (1 + (Math.abs(l - B) / B / te.vol) * 2.5) * dQ
        return (
          o === vF.length - 1 &&
            ((Q = Math.max(Q, B, l)), (p = Math.min(p, B, l)), (c *= 0.25 + ((U.now % te.ms) / te.ms) * 0.75)),
          {
            time: Math.floor((Zj - (vF.length - 1 - o) * te.ms) / 1e3),
            open: B,
            high: Q,
            low: p,
            close: l,
            value: c,
          }
        )
      }),
      jF = {
        BTC: 'BINANCE:BTCUSDT.P',
        ETH: 'BINANCE:ETHUSDT.P',
        SOL: 'BINANCE:SOLUSDT.P',
        SUI: 'BINANCE:SUIUSDT.P',
        HYPE: 'BYBIT:HYPEUSDT.P',
        PEPE: 'BINANCE:1000PEPEUSDT.P',
        XRP: 'BINANCE:XRPUSDT.P',
        DOGE: 'BINANCE:DOGEUSDT.P',
        NVDA: 'NASDAQ:NVDA',
        TSLA: 'NASDAQ:TSLA',
        AAPL: 'NASDAQ:AAPL',
        US500: 'FOREXCOM:SPXUSD',
        US100: 'FOREXCOM:NSXUSD',
        US30: 'FOREXCOM:DJI',
        XAU: 'OANDA:XAUUSD',
        WTI: 'TVC:USOIL',
        EURUSD: 'FX:EURUSD',
        GBPUSD: 'FX:GBPUSD',
        USDJPY: 'FX:USDJPY',
      },
      hi = {
        '15m': '15',
        '1h': '60',
        '4h': '240',
        '1d': 'D',
        '1w': 'W',
      }
    ;((s._tvData = {
      sym: C.sym,
      tf: te.id,
      bars: ui,
      candle: Hn,
      theme: U.theme || 'dark',
      tvSymbol: jF[C.sym] || 'BINANCE:' + C.sym + 'USDT.P',
      interval: hi[String(te.id).toLowerCase()] || '60',
      dec: Math.max(2, Math.min(8, (String(formatPrice(C.price)).split('.')[1] || '').length)),
    }),
      typeof window < 'u' &&
        (clearTimeout(s._tvT),
        (s._tvT = setTimeout(function () {
          s.syncTv()
        }, 0))))
    var $c = Hn
        ? Math.min.apply(
            null,
            as.map(function (l) {
              return l.l
            }),
          )
        : Math.min.apply(null, NU),
      z0 = Hn
        ? Math.max.apply(
            null,
            as.map(function (l) {
              return l.h
            }),
          )
        : Math.max.apply(null, NU),
      om = z0 - $c || 1,
      bU = 22,
      Vd = 300,
      dl = function (l) {
        return bU + (1 - (l - $c) / om) * (Vd - 2 * bU)
      },
      Za = 1e3 / kr,
      bs = function (l) {
        return (l + 0.5) * Za
      },
      Xo = Za * 0.62,
      BQ = '',
      zd = '',
      Fm = '',
      W0 = '',
      Um = '',
      eu = '',
      Wd = Math.max.apply(
        null,
        as.map(function (l) {
          return l.v
        }),
      )
    as.forEach(function (l, o) {
      var B = bs(o).toFixed(2),
        Q = l.c >= l.o,
        p = 'M' + B + ' ' + dl(l.h).toFixed(2) + 'V' + dl(l.l).toFixed(2),
        c = Math.min(dl(l.o), dl(l.c)),
        v = Math.max(dl(l.o), dl(l.c))
      v - c < 0.8 && (v = c + 0.8)
      var j = (bs(o) - Xo / 2).toFixed(2),
        b = (bs(o) + Xo / 2).toFixed(2),
        D = 'M' + j + ' ' + c.toFixed(2) + 'H' + b + 'V' + v.toFixed(2) + 'H' + j + 'Z',
        L = (56 * l.v) / Wd,
        T = 'M' + j + ' 60H' + b + 'V' + (60 - L).toFixed(2) + 'H' + j + 'Z'
      Q ? ((BQ += p), (Fm += D), (Um += T)) : ((zd += p), (W0 += D), (eu += T))
    })
    for (
      var O0 =
          'M' +
          NU.map(function (l, o) {
            return bs(o).toFixed(2) + ' ' + dl(l).toFixed(2)
          }).join(' L'),
        Z0 = O0 + ' L' + bs(kr - 1).toFixed(2) + ' 300 L' + bs(0).toFixed(2) + ' 300 Z',
        Od = niceAxisStep(om),
        dm = [],
        tu = '',
        SU = Math.ceil($c / Od) * Od;
      SU <= z0;
      SU += Od
    ) {
      var QQ = dl(SU)
      QQ < 8 ||
        QQ > 292 ||
        (dm.push({
          y: (QQ / 3).toFixed(2),
          label: Od < 1 ? SU.toFixed(Math.max(2, Math.ceil(-Math.log10(Od)))) : formatPrice(SU),
        }),
        (tu += 'M0 ' + QQ.toFixed(2) + 'H1000'))
    }
    var Y0 = Math.floor(U.now / te.ms) * te.ms,
      Cr = function (l) {
        return new Date(Y0 - (kr - 1 - l) * te.ms)
      },
      Zs = function (l) {
        return te.id === '15m'
          ? padTwoDigits(l.getUTCHours()) + ':' + padTwoDigits(l.getUTCMinutes())
          : te.id === '1H'
            ? monthNames[l.getUTCMonth()] + ' ' + l.getUTCDate() + ' ' + padTwoDigits(l.getUTCHours()) + ':00'
            : te.id === '1W'
              ? monthNames[l.getUTCMonth()] + ' ’' + String(l.getUTCFullYear()).slice(2)
              : monthNames[l.getUTCMonth()] + ' ' + l.getUTCDate()
      },
      Vl = function (l) {
        var o = weekdayNames[l.getUTCDay()] + ' ' + monthNames[l.getUTCMonth()] + ' ' + l.getUTCDate()
        return te.intra
          ? o + ', ' + padTwoDigits(l.getUTCHours()) + ':' + padTwoDigits(l.getUTCMinutes()) + ' UTC'
          : o + ', ' + l.getUTCFullYear()
      },
      Zd = [0.06, 0.24, 0.42, 0.6, 0.78, 0.94].map(function (l) {
        var o = Math.round(l * (kr - 1))
        return {
          x: (bs(o) / 10).toFixed(2),
          t: Zs(Cr(o)),
        }
      }),
      au = U.hover == null ? kr - 1 : Math.min(U.hover, kr - 1),
      ir = as[au],
      Bm = ir.c,
      Qm = as[0].o,
      xF = Bm - Qm,
      QU = (xF / Qm) * 100,
      Yd = Math.abs(xF),
      nu =
        (xF >= 0 ? '▲ $' : '▼ $') +
        (Yd >= 1
          ? Yd.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          : formatPrice(Yd)) +
        ' (' +
        Math.abs(QU).toFixed(2) +
        '%)',
      wU = bs(au) / 10,
      LU = dl(Bm) / 3,
      Gd = Hn ? U.hy : LU / 100,
      Jd = $c + (1 - (Gd * Vd - bU) / (Vd - 2 * bU)) * om,
      Qs = ((ir.c - ir.o) / ir.o) * 100,
      G0 = ((Qi * Fe.mul) / Vi) * (te.ms / 864e5) * (0.4 + ir.v / Wd),
      cm = {
        o: formatPrice(ir.o),
        h: formatPrice(ir.h),
        l: formatPrice(ir.l),
        c: formatPrice(ir.c),
        dir: ir.c >= ir.o ? 'up' : 'down',
        chg: (Qs >= 0 ? '+' : '') + Qs.toFixed(2) + '%',
        vol: '$' + formatCompact(G0),
        time: Vl(Cr(au)),
      },
      Dr = 0,
      Bl = 0
    as.forEach(function (l, o) {
      ;((Hn ? l.h : l.c) > (Hn ? as[Dr].h : as[Dr].c) && (Dr = o),
        (Hn ? l.l : l.c) < (Hn ? as[Bl].l : as[Bl].c) && (Bl = o))
    })
    var Lo = as[kr - 1],
      Yj = function (l) {
        var o = l.touches && l.touches.length ? l.touches[0] : l,
          B = l.currentTarget.getBoundingClientRect(),
          Q = Math.max(0, Math.min(0.9999, (o.clientX - B.left) / B.width)),
          p = Math.max(0, Math.min(1, (o.clientY - B.top) / B.height))
        s.setState({
          hover: Math.floor(Q * kr),
          hy: p,
        })
      },
      Zo = 3600 - (Math.floor(U.now / 1e3) % 3600),
      su = padTwoDigits(Math.floor(Zo / 60)) + ':' + padTwoDigits(Zo % 60),
      um = C.price / (1 + C.chg / 100),
      J0 = Math.max(um, C.price) * 1.006,
      Ca = Math.min(um, C.price) * 0.994,
      H0 = w
        ? [
            {
              label: 'Price',
              value: '$' + formatPrice(Nn),
            },
            {
              label: '24h High',
              value: '$' + formatPrice(J0),
            },
            {
              label: '24h Low',
              value: '$' + formatPrice(Ca),
            },
            {
              label: '24h Volume',
              value: '$' + formatCompact((Qi * Fe.mul) / Vi),
            },
            {
              label: 'Venues',
              value: String(me.length),
            },
            {
              label: 'Taker Fee',
              value: Fe.fee.toFixed(2) + '%',
            },
          ]
        : [
            {
              label: 'Mark Price',
              value: '$' + formatPrice(Nn * 0.99998),
            },
            {
              label: 'Index Price',
              value: '$' + formatPrice(C.price * 0.99991),
            },
            {
              label: '24h Volume',
              value: '$' + formatCompact((Qi * Fe.mul) / Vi),
            },
            {
              label: 'Open Interest',
              value: '$' + formatCompact((FQ * Fe.mul) / Vi),
            },
            {
              label: 'Funding, next in ' + su,
              value: Fe.fund.toFixed(4) + '%',
            },
            {
              label: 'Taker Fee',
              value: Fe.fee.toFixed(3) + '%',
            },
          ],
      kU = 0,
      gF = 0,
      ko = U.vh || (typeof window < 'u' ? window.innerHeight : 900),
      mi = ko - 56 - 36 - 16 - 8 - (U.dockOpen ? U.dockH : 46),
      hm = Math.max(3, Math.min(12, Math.floor((mi - 160) / 2 / 24))),
      X0 = [1, 2, 5, 10],
      lu = X0[(U.tickIdx || 0) % X0.length],
      cQ = Math.pow(10, Math.floor(Math.log10(Nn)) - 4) * lu,
      P0 = function (l, o) {
        if (lu === 1) return l
        var B = [],
          Q = {}
        return (
          l.forEach(function (p) {
            var c = (o ? Math.ceil(p.p / cQ) : Math.floor(p.p / cQ)) * cQ,
              v = c.toFixed(10)
            ;(Q[v] == null &&
              ((Q[v] = B.length),
              B.push({
                p: c,
                usd: 0,
              })),
              (B[Q[v]].usd += p.usd))
          }),
          B
        )
      },
      pi = P0(ma.asks, !0),
      iu = P0(ma.bids, !1),
      ru = pi.slice(0, hm).map(function (l) {
        return (
          (kU += l.usd),
          {
            p: l.p,
            usd: l.usd,
            cum: kU,
          }
        )
      }),
      uQ = iu.slice(0, hm).map(function (l) {
        return (
          (gF += l.usd),
          {
            p: l.p,
            usd: l.usd,
            cum: gF,
          }
        )
      }),
      fF = Math.max(kU, gF),
      q0 = U.bookUnit === 'base',
      Hd = function (l, o) {
        if (!q0) return formatCompact(l)
        var B = l / o
        return B >= 1e3 ? formatCompact(B) : B >= 10 ? B.toFixed(1) : B >= 1 ? B.toFixed(2) : B.toFixed(3)
      },
      CU = function (l) {
        return {
          price: formatPrice(l.p),
          size: Hd(l.usd, l.p),
          total: Hd(l.cum, l.p),
          depth: ((l.cum / fF) * 100).toFixed(1),
        }
      },
      _0 = Math.round((gF / (kU + gF)) * 100),
      rr = parseFloat(U.size) || 0,
      Tr = rr * $,
      Xn = simulateMarketFill(k ? ma.asks : ma.bids, Tr, k),
      DU = Tr > 0 && Xn.qty > 0 && !Xn.partial,
      vi = U.otype === 'limit' ? parseFloat(U.limit) || Nn : DU ? Xn.avg : Nn,
      Ba = k ? vi * (1 - 0.9 / $) : vi * (1 + 0.9 / $),
      Wi = null
    DU &&
      U.otype === 'market' &&
      !pe &&
      me.forEach(function (l) {
        if (l.id !== Fe.id) {
          var o = simulateMarketFill(k ? ts[l.id].asks : ts[l.id].bids, Tr, k)
          if (!(o.partial || !o.qty)) {
            var B = (k ? Xn.avg - o.avg : o.avg - Xn.avg) * Xn.qty
            B > 0.05 &&
              (!Wi || B > Wi.save) &&
              (Wi = {
                v: l,
                save: B,
              })
          }
        }
      })
    var cs = (k ? 'Long ' : 'Short ') + C.sym + ' at ' + $ + 'x',
      zl = !1
    ;(rr <= 0
      ? ((cs = 'Enter a margin amount'), (zl = !0))
      : rr > ys
        ? ((cs = 'Margin is more than your free balance'), (zl = !0))
        : Xn.partial && ((cs = 'Not enough liquidity on ' + Fe.name), (zl = !0)),
      w &&
        ((cs = (k ? 'Buy ' : 'Sell ') + C.sym),
        (zl = !1),
        rr <= 0
          ? ((cs = 'Enter an amount'), (zl = !0))
          : k && rr > ys
            ? ((cs = 'Amount is more than your available USDC'), (zl = !0))
            : !k && rr > $e * Nn * 1.0001
              ? ((cs = $e > 0 ? 'You hold ' + formatQuantity($e) + ' ' + C.sym : 'You do not hold any ' + C.sym),
                (zl = !0))
              : Xn.partial && ((cs = 'Not enough liquidity on ' + Fe.name), (zl = !0))))
    var Xd = !!U.tpslOn && !U.reduceOnly,
      Ar = k ? 1 : -1,
      MF = vi > 0 ? Tr / vi : 0,
      mm = function (l) {
        var o = parseFloat(String(l ?? '').replace(/,/g, ''))
        return isFinite(o) ? o : NaN
      },
      pm = {
        tp: U.tpUnit || 'pct',
        sl: U.slUnit || 'pct',
      },
      K0 = function (l, o, B) {
        var Q = l === 'tp' ? 1 : -1
        return !(o >= 0) || !(vi > 0)
          ? NaN
          : B === 'pct'
            ? vi * (1 + (Ar * Q * o) / 100 / $)
            : MF > 0
              ? vi + (Ar * Q * o) / MF
              : NaN
      },
      hQ = function (l, o, B) {
        var Q = l === 'tp' ? 1 : -1
        if (!(o > 0) || !(vi > 0)) return NaN
        var p = Ar * Q * (o - vi)
        return B === 'pct' ? (p / vi) * $ * 100 : p * MF
      },
      Er = function (l) {
        var o = pm[l],
          B = U[l + 'Src'] || 'price',
          Q,
          p,
          c,
          v
        return (
          B === 'amount'
            ? ((p = U[l + 'Amt'] || ''),
              (v = mm(p)),
              (c = K0(l, v, o)),
              (Q = isFinite(c) && c > 0 ? formatPrice(c).replace(/,/g, '') : ''))
            : ((Q = U[l + 'Px'] || ''), (c = mm(Q)), (v = hQ(l, c, o)), (p = isFinite(v) ? v.toFixed(2) : '')),
          {
            px: Q,
            amt: p,
            pxV: c,
            amtV: v,
            unit: o,
          }
        )
      },
      Rr = Er('tp'),
      Ql = Er('sl'),
      cl = ''
    Xd &&
      (Rr.px && !(Rr.pxV > 0)
        ? (cl = 'Enter a valid take profit price.')
        : Rr.px && Ar * (Rr.pxV - vi) <= 0
          ? (cl = 'Take profit must be ' + (k ? 'above' : 'below') + ' your entry.')
          : Ql.px && !(Ql.pxV > 0)
            ? (cl = 'Enter a valid stop loss price.')
            : Ql.px && Ar * (vi - Ql.pxV) <= 0
              ? (cl = 'Stop loss must be ' + (k ? 'below' : 'above') + ' your entry.')
              : Ql.px && (k ? Ql.pxV <= Ba : Ql.pxV >= Ba) && (cl = 'Stop loss is past your liquidation price.'))
    var Wl = {
        tp: Xd && Rr.px && Rr.pxV > 0 ? Rr.pxV : null,
        sl: Xd && Ql.px && Ql.pxV > 0 ? Ql.pxV : null,
      },
      mQ = {
        tpPx: '',
        tpAmt: '',
        tpSrc: 'price',
        slPx: '',
        slAmt: '',
        slSrc: 'price',
        tsDD: null,
      }
    !zl && cl && ((cs = 'Fix TP / SL'), (zl = !0))
    for (
      var $0 = x < 960 && !U.bookPinned,
        TU = I || (U.bookOpen && !$0),
        AU = I || U.tradeOpen,
        vm = x < 1200,
        ul = TU ? (vm && !U.bookSized ? Math.min(U.bookW, 252) : U.bookW) : 52,
        NF = AU ? (vm && !U.tradeSized ? Math.min(U.tradeW, 312) : U.tradeW) : 52,
        ou =
          'minmax(0,1fr) 8px ' +
          ul +
          'px 8px ' +
          NF +
          'px; grid-template-rows: minmax(0,1fr) 8px ' +
          (U.dockOpen ? U.dockH : 46) +
          'px',
        pQ = function (l, o) {
          var B = l === 'book' ? (U.tradeOpen ? U.tradeW : 52) : U.bookOpen ? U.bookW : 52,
            Q = Math.max(260, x - B - 420 - 18)
          return Math.max(l === 'book' ? 220 : 300, Math.min(Q, o))
        },
        jm = function (l, o) {
          var B = l === 'book' ? 170 : 240
          if (o < B) {
            var Q = {}
            ;((Q[l + 'Open'] = !1), s.setState(Q))
            return
          }
          var p = {}
          ;((p[l + 'W'] = pQ(l, o)),
            (p[l + 'Open'] = !0),
            (p[l + 'Sized'] = !0),
            l === 'book' && (p.bookPinned = !0),
            s.setState(p))
        },
        Fu = function (l) {
          var o = function () {
            return U[l + 'Open'] ? U[l + 'W'] : 52
          }
          return {
            down: function (B) {
              ;(B.currentTarget.setPointerCapture && B.currentTarget.setPointerCapture(B.pointerId),
                (s.drag = {
                  which: l,
                  x: B.clientX,
                  w: o(),
                }),
                s.setState({
                  dragging: l,
                }))
            },
            move: function (B) {
              !s.drag || s.drag.which !== l || jm(l, s.drag.w - (B.clientX - s.drag.x))
            },
            up: function () {
              s.drag &&
                ((s.drag = null),
                s.setState({
                  dragging: null,
                }))
            },
            key: function (B) {
              if (B.key === 'ArrowLeft') (B.preventDefault(), jm(l, o() + 24))
              else if (B.key === 'ArrowRight') (B.preventDefault(), jm(l, o() - 24))
              else if (B.key === 'Enter') {
                B.preventDefault()
                var Q = {}
                ;((Q[l + 'Open'] = !U[l + 'Open']), s.setState(Q))
              }
            },
          }
        },
        EU = !!U.fav[C.sym],
        Pd = perpVenueById,
        Ir = 0,
        vQ = 0,
        xm = U.positions,
        Gj = 'positions',
        Pa = xm.map(function (l) {
          var o = Et(l.sym, l.venue),
            B = l.side === 'long' ? 1 : -1,
            Q = (o - l.entry) * l.qty * B,
            p = (l.entry * l.qty) / l.lev,
            c = l.side === 'long' ? l.entry * (1 - 0.9 / l.lev) : l.entry * (1 + 0.9 / l.lev)
          return (
            (Ir += Q),
            (vQ += p),
            {
              id: l.id,
              sym: l.sym,
              venueId: l.venue,
              logo: logos[l.sym.toLowerCase()],
              venueLogo: Pd[l.venue].logo,
              venueName: Pd[l.venue].name,
              sideLabel: l.side === 'long' ? 'Long' : 'Short',
              dirPath: l.side === 'long' ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6',
              sideCls: l.side,
              levText: l.lev + 'x',
              sizeText: formatQuantity(l.qty) + ' ' + l.sym,
              valueText: formatUsd(o * l.qty),
              entryText: '$' + formatPrice(l.entry),
              markText: '$' + formatPrice(o),
              liqText: '$' + formatPrice(c),
              marginText: formatUsd(p),
              pnlText: formatSignedUsd(Q),
              roeText: (Q >= 0 ? '+' : '') + ((Q / p) * 100).toFixed(2) + '%',
              pnlCls: Q >= 0 ? 'up' : 'down',
              close: function () {
                var v = {}
                ;((v[Gj] = xm.filter(function (j) {
                  return j.id !== l.id
                })),
                  s.setState(v))
              },
            }
          )
        }),
        Uu = w ? U.spotOrders || [] : U.orders,
        Jj = w ? 'spotOrders' : 'orders',
        hl = Uu.map(function (l) {
          return {
            sym: l.sym,
            logo: logos[l.sym.toLowerCase()],
            venueLogo: ie[l.venue].logo,
            venueName: ie[l.venue].name,
            sideLabel: l.side === 'long' ? (w ? 'Buy' : 'Long') : w ? 'Sell' : 'Short',
            dirPath: l.side === 'long' ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6',
            sideCls: l.side,
            type: l.type,
            priceText: '$' + formatPrice(l.price),
            amountText: formatQuantity(l.qty) + ' ' + l.sym,
            valueText: formatUsd(l.price * l.qty),
            filled: l.filled,
            filledText: l.filled + '%',
            placed: l.placed,
            cancel: function () {
              var o = {}
              ;((o[Jj] = Uu.filter(function (B) {
                return B.id !== l.id
              })),
                s.setState(o))
            },
          }
        }),
        du = w ? spotTradeHistory : perpTradeHistory,
        RU = du.map(function (l) {
          return {
            time: l.time,
            sym: l.sym,
            logo: logos[l.sym.toLowerCase()],
            venueLogo: ie[l.venue].logo,
            venueName: ie[l.venue].name,
            action: l.action,
            sideCls: l.side,
            priceText: '$' + formatPrice(l.price),
            amountText: formatQuantity(l.qty) + ' ' + l.sym,
            feeText: formatUsd(l.fee),
            pnlText: l.pnl == null ? '-' : formatSignedUsd(l.pnl),
            pnlCls: l.pnl == null ? 'muted' : l.pnl >= 0 ? 'up' : 'down',
            mobileNote: l.pnl == null ? 'Fee ' + formatUsd(l.fee) : formatSignedUsd(l.pnl) + ' realized',
          }
        }),
        or = Rt.map(function (l) {
          var o = spotMarkets.filter(function (j) {
              return j.sym === l.sym
            })[0],
            B = o ? o.price : l.avg,
            Q = l.qty * B,
            p = (B - l.avg) * l.qty,
            c = l.avg ? (B / l.avg - 1) * 100 : 0,
            v = function (j) {
              return Math.abs(j).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })
            }
          return {
            sym: l.sym,
            name: o ? o.name : l.sym,
            logo: logos[l.sym.toLowerCase()],
            qty: l.qty,
            val: Q,
            pl: p,
            pc: c,
            qtyN: formatQuantity(l.qty),
            avgN: formatPrice(l.avg),
            pxN: formatPrice(B),
            valN: v(Q),
            pnlN: (p >= 0 ? '+' : '-') + v(p),
            pctText: (c >= 0 ? '+' : '') + c.toFixed(2) + '%',
            pnlCls: p >= 0 ? 'up' : 'down',
            buy: function () {
              s.setState({
                mode: 'spot',
                sym: l.sym,
                side: 'long',
                screen: 'detail',
                sheet: I ? 'open' : U.sheet,
              })
            },
            sell: function () {
              s.setState({
                mode: 'spot',
                sym: l.sym,
                side: 'short',
                screen: 'detail',
                sheet: I ? 'open' : U.sheet,
              })
            },
            open: function () {
              s.setState({
                mode: 'spot',
                sym: l.sym,
                screen: 'detail',
                hmDet: null,
              })
            },
          }
        }).sort(function (l, o) {
          return o.val - l.val
        }),
        qd = Pa.filter(function (l) {
          return l.sym === C.sym && l.venueId === Fe.id
        })[0],
        gm = xa + ga + Ir,
        Bu = xa + Ir - vQ,
        Hj = {
          equity: formatUsd(gm),
          upnl: formatSignedUsd(Ir),
          upnlCls: Ir >= 0 ? 'up' : 'down',
          used: formatUsd(vQ),
          free: formatUsd(Bu),
          count: Pa.length,
        },
        Vr = {
          markets: 'M3 3v18h18M7 15l3-3 3 3 5-6',
          exchanges: 'M4 21V9l8-5 8 5v12M9 21v-6h6v6',
          funding: 'M19 5 5 19M7.5 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
          vaults: 'M4 5h16v14H4zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM12 7.5v2M12 14.5v2',
          analytics: 'M5 20V11M12 20V4M19 20v-7',
          oi: 'M4 18h16M7 18V9M12 18V5M17 18v-6',
          liq: 'M13 2 4 14h7l-1 8 9-12h-7z',
          flow: 'M4 8h13l-3-3M20 16H7l3 3',
          book: 'M4 6h16M4 12h11M4 18h14',
          specs: 'M6 3h9l3 3v15H6zM9 9h3M9 13h6M9 17h6',
          positions: 'M4 7h16v12H4zM9 7V5h6v2',
          orders: 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',
          history: 'M12 7v5l3 2M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4 4v3.5h3.5',
          all: 'M4 6h16M4 12h16M4 18h16',
          locked: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
          unlocked: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2',
        },
        Qu = (
          w
            ? [
                ['balances', 'Balances', 'Balances', 0],
                ['holdings', 'Holdings', 'Holdings', or.length],
                ['orders', 'Open orders', 'Orders', hl.length],
                ['history', 'Trade history', 'History', 0],
                ['ohist', 'Order history', 'Orders', 0],
              ]
            : [
                ['balances', 'Balances', 'Balances', 0],
                ['positions', 'Positions', 'Positions', Pa.length],
                ['orders', 'Open orders', 'Orders', hl.length],
                ['history', 'Trade history', 'History', 0],
                ['funding', 'Funding history', 'Funding', 0],
                ['ohist', 'Order history', 'Orders', 0],
              ]
        ).map(function (l) {
          var o = l[0],
            B = U.ptab === l[0]
          return {
            id: o,
            ic: Vr[o] || '',
            label: l[1],
            shortLabel: l[3] ? l[2] + ' ' + l[3] : l[2],
            count: l[3] ? String(l[3]) : '',
            cls: B ? 'tab is-active' : 'tab',
            pressed: B ? 'true' : 'false',
            pick: function () {
              s.setState({
                ptab: l[0],
              })
            },
          }
        }),
        Xj = Qu.filter(function (l) {
          return ['positions', 'holdings', 'orders', 'history'].indexOf(l.id) > -1
        }).map(function (l) {
          return Object.assign({}, l, {
            cls: l.pressed === 'true' ? 'is-active' : '',
          })
        }),
        ev = [],
        yF = 0;
      yF < 8;
      yF++
    ) {
      var cu = iu[yF] || ma.bids[yF],
        fm = pi[yF] || ma.asks[yF]
      ev.push({
        bp: formatPrice(cu.p),
        bs: Hd(cu.usd, cu.p),
        bd: ((uQ[Math.min(yF, uQ.length - 1)].cum / fF) * 100).toFixed(1),
        ap: formatPrice(fm.p),
        as: Hd(fm.usd, fm.p),
        ad: ((ru[Math.min(yF, ru.length - 1)].cum / fF) * 100).toFixed(1),
      })
    }
    for (
      var Pj = U.dockOpen ? U.dockH : 48,
        qj = function (l) {
          if (l.key === 'ArrowUp')
            (l.preventDefault(),
              s.setState({
                dockOpen: !0,
                dockH: Math.min(560, U.dockH + 24),
              }))
          else if (l.key === 'ArrowDown') {
            l.preventDefault()
            var o = U.dockH - 24
            o < 120
              ? s.setState({
                  dockOpen: !1,
                })
              : s.setState({
                  dockH: o,
                })
          } else
            l.key === 'Enter' &&
              (l.preventDefault(),
              s.setState({
                dockOpen: !U.dockOpen,
              }))
        },
        _j = {
          down: function (l) {
            ;(l.currentTarget.setPointerCapture && l.currentTarget.setPointerCapture(l.pointerId),
              (s.drag = {
                which: 'dock',
                y: l.clientY,
                h: Pj,
              }),
              s.setState({
                dragging: 'dock',
              }))
          },
          move: function (l) {
            if (!(!s.drag || s.drag.which !== 'dock')) {
              var o = s.drag.h - (l.clientY - s.drag.y)
              if (o < 110) {
                s.setState({
                  dockOpen: !1,
                })
                return
              }
              s.setState({
                dockOpen: !0,
                dockH: Math.min(Math.max(140, o), (typeof window < 'u' ? window.innerHeight : 960) - 320),
              })
            }
          },
          up: function () {
            s.drag &&
              ((s.drag = null),
              s.setState({
                dragging: null,
              }))
          },
          key: qj,
        },
        ml = function (l) {
          return function () {
            s.setState({
              screen: l,
              sheet: 'closed',
              vpanel: !1,
              drawer: 'closed',
              profile: !1,
              watchOpen: null,
            })
          }
        },
        Fr = nt - Ve,
        uu = nt - Aa,
        hu = createSeededRandom(hashString('prop-equity')),
        bF = [Ve],
        tv = Ve,
        av = 1;
      av < 48;
      av++
    )
      ((tv += (hu() - 0.44) * Ve * 0.0084), bF.push(tv))
    var jQ = nt - bF[bF.length - 1]
    bF = bF.map(function (l, o) {
      return l + (jQ * o) / (bF.length - 1)
    })
    var _d = Ve * 0.884,
      Kj = Ve * 1.096,
      SF = function (l) {
        return 240 - ((l - _d) / (Kj - _d)) * 240
      },
      Mm =
        'M' +
        bF
          .map(function (l, o) {
            return ((o / (bF.length - 1)) * 1e3).toFixed(1) + ' ' + SF(l).toFixed(1)
          })
          .join(' L'),
      Nm = Math.max(0, Math.min(100, (Fr / (Ve * 0.08)) * 100)),
      xQ = Math.max(0, Aa - nt),
      ym = Math.max(0, Ve - nt),
      Kd = {
        equity: formatUsd(nt),
        totalText: formatSignedUsd(Fr),
        totalPct: (Fr >= 0 ? '+' : '') + ((Fr / Ve) * 100).toFixed(2) + '%',
        totalCls: Fr >= 0 ? 'up' : 'down',
        todayText: formatSignedUsd(uu),
        todayCls: uu >= 0 ? 'up' : 'down',
        dailyLeft: formatUsd(la),
        dailyPct: ((la / (Ve * 0.05)) * 100).toFixed(1),
        maxLeft: formatUsd(aa),
        maxPct: Math.min(100, (aa / (Ve * 0.1)) * 100).toFixed(1),
        line: Mm,
        area: Mm + ' L1000 240 L0 240 Z',
        targetLine: 'M0 ' + SF(Ve * 1.08).toFixed(1) + ' H1000',
        floorLine: 'M0 ' + SF(Ve * 0.9).toFixed(1) + ' H1000',
        startLine: 'M0 ' + SF(Ve).toFixed(1) + ' H1000',
        targetY: (SF(Ve * 1.08) / 2.4).toFixed(2),
        floorY: (SF(Ve * 0.9) / 2.4).toFixed(2),
        startY: (SF(Ve) / 2.4).toFixed(2),
        kpis: [
          {
            label: 'Equity',
            value: formatUsd(nt),
            sub: 'Same balance as Pro mode',
            cls: '',
          },
          {
            label: 'Total PnL',
            value: formatSignedUsd(Fr),
            sub: (Fr >= 0 ? '+' : '') + ((Fr / Ve) * 100).toFixed(2) + '% of account',
            cls: Fr >= 0 ? '' : 'down',
          },
          {
            label: 'Today',
            value: formatSignedUsd(uu),
            sub: formatUsd(la) + ' loss left today',
            cls: uu >= 0 ? '' : 'down',
          },
          {
            label: 'Trading Days',
            value: '3 of 5',
            sub: 'Minimum for Phase 1',
            cls: '',
          },
        ],
        rules: [
          {
            name: 'Profit target',
            status: Math.round(Nm) + '%',
            tagCls: 'status pass',
            pct: Nm.toFixed(1),
            barCls: '',
            value: formatUsd(Math.max(0, Fr)),
            limit: formatUsd(Ve * 0.08),
            note: formatUsd(Math.max(0, Ve * 0.08 - Fr)) + ' to go',
          },
          {
            name: 'Daily loss limit',
            status: xQ > Ve * 0.04 ? 'Near limit' : 'Safe',
            tagCls: xQ > Ve * 0.04 ? 'status warn' : 'status',
            pct: ((xQ / (Ve * 0.05)) * 100).toFixed(1),
            barCls: 'warn',
            value: formatUsd(xQ),
            limit: formatUsd(Ve * 0.05),
            note: 'Resets 00:00 UTC',
          },
          {
            name: 'Max loss',
            status: 'Safe',
            tagCls: 'status',
            pct: ((ym / (Ve * 0.1)) * 100).toFixed(1),
            barCls: 'warn',
            value: formatUsd(ym),
            limit: formatUsd(Ve * 0.1),
            note: formatUsd(aa) + ' above floor',
          },
          {
            name: 'Trading days',
            status: '3 of 5',
            tagCls: 'status',
            pct: '60',
            barCls: '',
            value: '3 days',
            limit: '5',
            note: '2 to go',
          },
        ],
      },
      nv = (U.propPositions || []).map(function (l) {
        var o = Et(l.sym, l.venue),
          B = (o - l.entry) * l.qty * (l.side === 'long' ? 1 : -1),
          Q = (l.entry * l.qty) / l.lev,
          p = l.side === 'long' ? l.entry * (1 - 0.9 / l.lev) : l.entry * (1 + 0.9 / l.lev)
        return {
          venueLogo: ie[l.venue].logo,
          markText: '$' + formatPrice(o),
          liqText: '$' + formatPrice(p),
          sym: l.sym,
          logo: logos[l.sym.toLowerCase()],
          venueName: ie[l.venue].name,
          sideLabel: l.side === 'long' ? 'Long' : 'Short',
          dirPath: l.side === 'long' ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6',
          sideCls: l.side,
          levText: l.lev + 'x',
          sizeText: formatQuantity(l.qty) + ' ' + l.sym,
          entryText: '$' + formatPrice(l.entry),
          pnlText: formatSignedUsd(B),
          roeText: (B >= 0 ? '+' : '') + ((B / Q) * 100).toFixed(2) + '%',
          pnlCls: B >= 0 ? 'up' : 'down',
        }
      }),
      mu = propChallengePlans.filter(function (l) {
        return l.size === (U.plan || '$50,000')
      })[0],
      $j = propChallengePlans.map(function (l) {
        var o = l === mu
        return {
          short: l.size.replace(',000', 'K'),
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              plan: l.size,
            })
          },
        }
      }),
      gQ = parseCompactUsd(mu.size),
      sv = {
        size: mu.size,
        fee: mu.fee,
        t1: formatUsd(gQ * 0.08).replace('.00', '') + ' (8%)',
        t2: formatUsd(gQ * 0.05).replace('.00', '') + ' (5%)',
        daily: formatUsd(gQ * 0.05).replace('.00', '') + ' (5%)',
        max: formatUsd(gQ * 0.1).replace('.00', '') + ' (10%)',
      },
      IU = U.wq.trim().toLowerCase(),
      Ol = activeMarkets.filter(function (l) {
        return (
          (U.wcat === 'all' || l.cat === U.wcat) &&
          (!IU || l.sym.toLowerCase().indexOf(IU) > -1 || l.name.toLowerCase().indexOf(IU) > -1)
        )
      }),
      Co = function (l) {
        var o = activeVenues.filter(function (v) {
            return !l.venues || l.venues.indexOf(v.id) > -1
          }),
          B = o.reduce(function (v, j) {
            return v + j.mul
          }, 0),
          Q = parseCompactUsd(l.vol),
          p = w ? Q * 0.016 : parseCompactUsd(l.oi),
          c =
            (o.reduce(function (v, j) {
              return v + j.fund * j.mul
            }, 0) /
              B) *
            (l.chg >= 0 ? 1 : -0.6)
        return {
          avs: o,
          sm: B,
          vol: Q,
          oi: p,
          fund: c,
        }
      },
      fQ = function (l) {
        var o = Co(l)
        return U.wsort === 'price'
          ? l.price
          : U.wsort === 'chg'
            ? l.chg
            : U.wsort === 'vol'
              ? o.vol
              : U.wsort === 'fund'
                ? o.fund
                : o.oi
      }
    Ol = Ol.slice().sort(function (l, o) {
      return (fQ(l) - fQ(o)) * U.wdir
    })
    var pu = function (l) {
        var o = Co(l),
          B = U.watchOpen === l.sym,
          Q = o.avs
            .map(function (c) {
              return {
                v: c,
                sh: c.mul / o.sm,
              }
            })
            .sort(function (c, v) {
              return v.sh - c.sh
            }),
          p = buildSparklinePath(generatePriceSeries(l.sym + 'spark', 36, l.price, 0.03, l.chg / 3600), 100, 32, 3)
        return {
          flash: ha(l.sym),
          sym: l.sym,
          name: l.name,
          lev: w ? '' : l.max + 'x',
          cat: l.cat,
          logo: logos[l.sym.toLowerCase()],
          price: formatPrice(l.price),
          chgText: formatChangeArrow(l.chg),
          dir: l.chg >= 0 ? 'up' : 'down',
          spark: p.line,
          sparkColor: l.chg >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
          vol: '$' + formatCompact(o.vol),
          oi: '$' + formatCompact(o.oi),
          fund: (o.fund >= 0 ? '+' : '') + o.fund.toFixed(4) + '%',
          fundCls: o.fund >= 0 ? '' : 'down',
          split: Q.map(function (c) {
            return {
              w: (c.sh * 100).toFixed(1),
              c: venueColors[c.v.id],
            }
          }),
          topLogo: Q[0].v.logo,
          topText: Q[0].v.name + ' ' + Math.round(Q[0].sh * 100) + '%',
          venues: o.avs.map(function (c) {
            return {
              logo: c.logo,
              name: c.name,
            }
          }),
          venueCount: o.avs.length,
          venuesM: o.avs
            .slice()
            .sort(function (c, v) {
              return v.mul - c.mul
            })
            .slice(0, 3)
            .map(function (c) {
              return {
                logo: c.logo,
                name: c.name,
              }
            }),
          vMore: o.avs.length > 4 ? '+' + (o.avs.length - 4) : '',
          isOpen: B,
          groupCls: B ? 'is-open' : '',
          toggle: function () {
            s.setState({
              watchOpen: B ? null : l.sym,
            })
          },
          trade: Me(l.sym),
          breakdown: Q.map(function (c, v) {
            for (
              var j = c.v,
                b = buildVenueOrderBook(l, j),
                D = (b.asks[0].p + b.bids[0].p) / 2,
                L = l.sym + ':' + j.id,
                T = U.wbook === L,
                W = 0,
                S = 0,
                Y = b.asks.slice(0, 8).map(function (ce) {
                  return ((W += ce.usd), W)
                }),
                de = b.bids.slice(0, 8).map(function (ce) {
                  return ((S += ce.usd), S)
                }),
                ue = Math.max(W, S),
                J = [],
                Ne = 0;
              Ne < 8;
              Ne++
            )
              J.push({
                bp: formatPrice(b.bids[Ne].p),
                bs: formatCompact(b.bids[Ne].usd),
                bd: ((de[Ne] / ue) * 100).toFixed(1),
                ap: formatPrice(b.asks[Ne].p),
                as: formatCompact(b.asks[Ne].usd),
                ad: ((Y[Ne] / ue) * 100).toFixed(1),
              })
            return {
              bookOpen: T,
              toggleBook: function () {
                s.setState({
                  wbook: T ? null : L,
                })
              },
              book: J,
              bidPct: Math.round((S / (W + S)) * 100),
              askPct: 100 - Math.round((S / (W + S)) * 100),
              name: j.name,
              logo: j.logo,
              color: venueColors[j.id],
              price: formatPrice(D),
              spread: (((b.asks[0].p - b.bids[0].p) / D) * 1e4).toFixed(1) + ' bps',
              vol: '$' + formatCompact(o.vol * c.sh),
              oi: '$' + formatCompact(o.oi * c.sh),
              fund: (j.fund * (l.chg >= 0 ? 1 : -0.6)).toFixed(4) + '%',
              fee: j.fee.toFixed(3) + '%',
              trade: Me(l.sym, j.id),
            }
          }),
        }
      },
      $d = Ol.map(pu),
      VU = U.watchOpen ? pu(lt(U.watchOpen)) : null
    VU && (VU.trade = Me(VU.sym))
    var bm = activeMarkets.reduce(function (l, o) {
        return l + parseCompactUsd(o.oi)
      }, 0),
      lv = activeMarkets.reduce(function (l, o) {
        return l + parseCompactUsd(o.vol)
      }, 0)
    activeMarkets.slice().sort(function (l, o) {
      return o.chg - l.chg
    })
    var Sm = activeMarkets
      .filter(function (l) {
        return l.cat === 'Crypto'
      })
      .map(function (l) {
        return Co(l).fund
      })
    Sm.reduce(function (l, o) {
      return l + o
    }, 0) / Sm.length
    var wm = function (l) {
        var o = {}
        ;(activeVenues.forEach(function (Q) {
          o[Q.id] = 0
        }),
          activeMarkets.forEach(function (Q) {
            var p = Co(Q),
              c = l === 'oi' ? p.oi : p.vol
            p.avs.forEach(function (v) {
              o[v.id] += (c * v.mul) / p.sm
            })
          }))
        var B = Object.keys(o).reduce(function (Q, p) {
          return Q + o[p]
        }, 0)
        return activeVenues
          .map(function (Q) {
            return {
              id: Q.id,
              logo: Q.logo,
              name: Q.name,
              c: venueColors[Q.id],
              val: o[Q.id],
              w: ((o[Q.id] / B) * 100).toFixed(1),
              pct: Math.round((o[Q.id] / B) * 100) + '%',
            }
          })
          .sort(function (Q, p) {
            return p.val - Q.val
          })
      },
      iv = wm('oi'),
      rv = wm('vol'),
      ov = activeMarkets.map(function (l) {
        var o = Co(l)
        return {
          f: o.fund,
          oi: o.oi,
        }
      }),
      Fv =
        ov.reduce(function (l, o) {
          return l + o.f * o.oi
        }, 0) /
        ov.reduce(function (l, o) {
          return l + o.oi
        }, 0),
      wF = [
        {
          label: 'Open Interest',
          value: '$' + formatCompact(bm),
          sub: 'Largest on ' + iv[0].name,
          hasSplit: !0,
          split: iv,
          hasStack: !1,
        },
        {
          label: '24h Volume',
          value: '$' + formatCompact(lv),
          sub: 'Largest on ' + rv[0].name,
          hasSplit: !0,
          split: rv,
          hasStack: !1,
        },
        {
          label: 'Average Funding, 1h',
          value: (Fv >= 0 ? '+' : '') + Fv.toFixed(4) + '%',
          sub: 'Weighted by open interest',
          hasSplit: !1,
          split: [],
          hasStack: !1,
        },
        {
          label: 'Venues',
          value: activeVenues.length + ' live',
          sub: activeMarkets.length + ' markets',
          hasSplit: !1,
          split: [],
          hasStack: !0,
        },
      ],
      Zl = marketCategoryFilters.map(function (l) {
        var o = U.wcat === l[0]
        return {
          label: l[1],
          count: String(
            l[0] === 'all'
              ? activeMarkets.length
              : activeMarkets.filter(function (B) {
                  return B.cat === l[0]
                }).length,
          ),
          cls: o ? 'pill is-active' : 'pill',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              wcat: l[0],
            })
          },
        }
      }),
      eB = {}
    ;['price', 'chg', 'vol', 'oi', 'fund', 'gap'].forEach(function (l) {
      var o = U.wsort === l
      eB[l] = {
        cls: o ? 'is-active' : '',
        icon: o ? (U.wdir < 0 ? 'm6 9 6 6 6-6' : 'm6 15 6-6 6 6') : 'm8 10 4-4 4 4M8 14l4 4 4-4',
        go: function () {
          s.setState({
            wsort: l,
            wdir: o ? -U.wdir : -1,
          })
        },
      }
    })
    var qt = w
        ? {
            binance: {
              type: 'CEX',
              chain: 'Off-chain',
              quote: 'USDC',
              interval: 1,
              url: 'binance.com/en/trade/{symbol}',
              lat: 40,
              ok: !0,
              maxLev: 1,
              nat: function (l) {
                return l + 'USDC'
              },
              minNotional: 5,
              mult: 1,
              listed: 'Jul 2017',
              tiers: 1,
              mmr: 0,
            },
            coinbase: {
              type: 'CEX',
              chain: 'Off-chain',
              quote: 'USDC',
              interval: 1,
              url: 'coinbase.com/advanced-trade/spot/{symbol}',
              lat: 52,
              ok: !0,
              maxLev: 1,
              nat: function (l) {
                return l + '-USDC'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Dec 2018',
              tiers: 1,
              mmr: 0,
            },
            kraken: {
              type: 'CEX',
              chain: 'Off-chain',
              quote: 'USDC',
              interval: 1,
              url: 'pro.kraken.com/app/trade/{symbol}',
              lat: 66,
              ok: !0,
              maxLev: 1,
              nat: function (l) {
                return l + '/USDC'
              },
              minNotional: 5,
              mult: 1,
              listed: 'Mar 2019',
              tiers: 1,
              mmr: 0,
            },
            hyperliquid: {
              type: 'DEX',
              chain: 'Hyperliquid L1',
              quote: 'USDC',
              interval: 1,
              url: 'app.hyperliquid.xyz/trade/{symbol}',
              lat: 61,
              ok: !0,
              maxLev: 1,
              nat: function (l) {
                return l + '/USDC'
              },
              minNotional: 10,
              mult: 1,
              listed: 'Dec 2024',
              tiers: 1,
              mmr: 0,
            },
            uniswap: {
              type: 'DEX',
              chain: 'Ethereum',
              quote: 'USDC',
              interval: 1,
              url: 'app.uniswap.org/swap',
              lat: 380,
              ok: !1,
              maxLev: 1,
              nat: function (l) {
                return l + '/USDC'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Nov 2018',
              tiers: 1,
              mmr: 0,
            },
            jupiter: {
              type: 'DEX',
              chain: 'Solana',
              quote: 'USDC',
              interval: 1,
              url: 'jup.ag/swap/{symbol}',
              lat: 88,
              ok: !0,
              maxLev: 1,
              nat: function (l) {
                return l + '/USDC'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Oct 2021',
              tiers: 1,
              mmr: 0,
            },
          }
        : {
            binance: {
              type: 'CEX',
              chain: 'Off-chain',
              quote: 'USDT',
              interval: 8,
              url: 'binance.com/en/futures/{symbol}',
              lat: 42,
              ok: !0,
              maxLev: 100,
              nat: function (l) {
                return l + 'USDT'
              },
              minNotional: 5,
              mult: 1,
              listed: 'Nov 2019',
              tiers: 10,
              mmr: 0.4,
            },
            okx: {
              type: 'CEX',
              chain: 'Off-chain',
              quote: 'USDT',
              interval: 8,
              url: 'okx.com/trade-swap/{symbol}',
              lat: 58,
              ok: !0,
              maxLev: 100,
              nat: function (l) {
                return l + '-USDT-SWAP'
              },
              minNotional: 1,
              mult: 0.1,
              listed: 'Mar 2020',
              tiers: 8,
              mmr: 0.5,
            },
            hyperliquid: {
              type: 'DEX',
              chain: 'Hyperliquid L1',
              quote: 'USDC',
              interval: 1,
              url: 'app.hyperliquid.xyz/trade/{symbol}',
              lat: 61,
              ok: !0,
              maxLev: 25,
              nat: function (l) {
                return l
              },
              minNotional: 10,
              mult: 1,
              listed: 'Jun 2023',
              tiers: 3,
              mmr: 2,
            },
            lighter: {
              type: 'DEX',
              chain: 'Ethereum ZK rollup',
              quote: 'USDC',
              interval: 1,
              url: 'app.lighter.xyz/trade/{symbol}',
              lat: 74,
              ok: !0,
              maxLev: 25,
              nat: function (l) {
                return l + '-USD'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Jan 2025',
              tiers: 4,
              mmr: 1.5,
            },
            variational: {
              type: 'DEX',
              chain: 'Arbitrum',
              quote: 'USDC',
              interval: 1,
              url: 'omni.variational.io/perpetual/{symbol}',
              lat: 420,
              ok: !1,
              maxLev: 50,
              nat: function (l) {
                return l + '-PERP'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Mar 2025',
              tiers: 5,
              mmr: 1,
            },
            dydx: {
              type: 'DEX',
              chain: 'dYdX Chain',
              quote: 'USDC',
              interval: 1,
              url: 'dydx.trade/trade/{symbol}',
              lat: 55,
              ok: !0,
              maxLev: 20,
              nat: function (l) {
                return l + '-USD'
              },
              minNotional: 1,
              mult: 1,
              listed: 'Oct 2023',
              tiers: 4,
              mmr: 3,
            },
          },
      Bn = function (l, o) {
        return (l >= 0 ? '+' : '') + l.toFixed(o) + '%'
      },
      Uv = function (l, o) {
        var B = createSeededRandom(hashString(l.sym + o.id + 'fund'))
        return o.fund * (l.chg >= 0 ? 1 : -0.6) * (0.5 + B())
      },
      MQ = function (l, o, B) {
        var Q = B - o || 1
        return (
          'M' +
          l
            .map(function (p, c) {
              return ((c / (l.length - 1)) * 1e3).toFixed(1) + ' ' + (190 - ((p - o) / Q) * 180).toFixed(1)
            })
            .join(' L')
        )
      },
      NQ = function (l, o, B) {
        return 190 - ((l - o) / (B - o || 1)) * 180
      },
      Lm = function (l) {
        var o = Co(l),
          B = createSeededRandom(hashString(l.sym + 'stats')),
          Q = o.avs.map(function (de) {
            var ue = buildVenueOrderBook(l, de),
              J = (ue.asks[0].p + ue.bids[0].p) / 2
            return {
              v: de,
              bb: ue,
              md: J,
              sh: de.mul / o.sm,
              fh: Uv(l, de),
            }
          }),
          p = Q.reduce(function (de, ue) {
            return de + ue.md * ue.sh
          }, 0),
          c = Q.map(function (de) {
            return de.md
          }),
          v = ((Math.max.apply(null, c) - Math.min.apply(null, c)) / p) * 1e4,
          j = Q.map(function (de) {
            return de.fh
          }),
          b = Q.reduce(function (de, ue) {
            return de + ue.fh * ue.sh
          }, 0),
          D = l.price / (1 + l.chg / 100),
          L = Math.max(D, l.price) * (1 + 0.004 + B() * 0.01),
          T = Math.min(D, l.price) * (1 - 0.004 - B() * 0.01),
          W = Math.max(0.32, Math.min(0.68, 0.5 + (l.chg / 100) * 2.2 + (B() - 0.5) * 0.08)),
          S = o.vol * 0.004 * (l.chg < 0 ? 1.7 : 0.6) * (0.6 + B()),
          Y = o.vol * 0.004 * (l.chg > 0 ? 1.7 : 0.6) * (0.6 + B())
        return {
          w0: o,
          vm: Q,
          vwap: p,
          gap: v,
          fAvg: b,
          fSpread: Math.max.apply(null, j) - Math.min.apply(null, j),
          open: D,
          high: L,
          low: T,
          buyShare: W,
          liqLong: S,
          liqShort: Y,
        }
      },
      ji = function (l) {
        return l * 24 * 365
      },
      zU = {},
      qa = function (l) {
        return zU[l.sym] || (zU[l.sym] = Lm(l))
      }
    ;(U.wsort === 'gap' &&
      (Ol = Ol.slice().sort(function (l, o) {
        return (qa(l).gap - qa(o).gap) * U.wdir
      })),
      U.wsort === 'fund' &&
        (Ol = Ol.slice().sort(function (l, o) {
          return (w ? qa(l).gap - qa(o).gap : qa(l).fAvg - qa(o).fAvg) * U.wdir
        })),
      (U.wsort === 'gap' || U.wsort === 'fund') && ($d = Ol.map(pu)),
      $d.forEach(function (l) {
        var o = lt(l.sym),
          B = qa(o)
        ;((l.vwap = formatPrice(B.vwap)),
          (l.low = formatPrice(B.low)),
          (l.high = formatPrice(B.high)),
          (l.rngPos = Math.max(2, Math.min(98, ((o.price - B.low) / (B.high - B.low)) * 100)).toFixed(1)),
          (l.apr = Bn(ji(B.fAvg), 2)),
          (l.fundCls = B.fAvg >= 0 ? '' : 'down'),
          (l.fsp = ji(B.fSpread).toFixed(2) + '%'),
          (l.gap = B.gap.toFixed(1) + ' bps'),
          (l.buyPct = Math.round(B.buyShare * 100)),
          w && ((l.fund = B.gap.toFixed(1)), (l.fundCls = '')))
      }))
    var yQ = w
        ? {
            oi: 'Depth ±2%',
            split: 'Volume by Venue',
            fund: 'Price Gap (bps)',
            mHelp:
              'Every spot market across venues. Depth counts resting orders within 2% of the mid price. Tap a row for its details.',
            vHelp: 'Every connected spot venue ranked by volume. Tap a row for depth, fees and top markets.',
            vOi: 'Depth ±2% (USD)',
            vShare: 'Share of Volume (%)',
            vFund: 'Taker Fee (%)',
            vTurn: 'Volume to Depth (x)',
            vLs: 'Taker Buys (%)',
            vFundK: 'Taker Fee (%)',
            vLiq: 'Trades, 24h',
            vTop: 'Top by Depth',
          }
        : {
            oi: 'Open interest',
            split: 'Open Interest by Venue',
            fund: 'Funding, 1h',
            mHelp: 'Every perpetual market across venues. Sort by any column and tap a row for its details.',
            vHelp:
              'Every connected venue ranked by open interest. Tap a row for turnover, positioning, funding and top markets.',
            vOi: 'Open Interest (USD)',
            vShare: 'Share of OI (%)',
            vFund: 'Funding Range, APR (%)',
            vTurn: 'Turnover (x)',
            vLs: 'Long / Short',
            vFundK: 'Funding, APR (%)',
            vLiq: 'Liquidations, 24h (USD)',
            vTop: 'Top by Open Interest',
          },
      Xe = {
        kpis: [],
        venues: [],
        funding: [],
        fundLines: [],
        oiShares: [],
        liqs: [],
        specs: [],
      }
    if (U.watchOpen) {
      var yn = lt(U.watchOpen),
        pa = qa(yn),
        us = pa.w0,
        Oi = U.wdtab || 'venues',
        hs = createSeededRandom(hashString(yn.sym + 'series')),
        zr = 0
      Xe.venues = pa.vm
        .slice()
        .sort(function (c, v) {
          return v.sh - c.sh
        })
        .map(function (c) {
          var v = c.v,
            j = qt[v.id],
            b = c.bb,
            D = c.md,
            L = yn.price * 0.99991,
            T = D * (1 + (hs() - 0.5) * 2e-5),
            W = ((T - L) / L) * 1e4
          zr += W * c.sh
          for (
            var S = yn.sym + ':' + v.id,
              Y = U.wbook === S,
              de = 0,
              ue = 0,
              J = b.asks.slice(0, 8).map(function (We) {
                return ((de += We.usd), de)
              }),
              Ne = b.bids.slice(0, 8).map(function (We) {
                return ((ue += We.usd), ue)
              }),
              ce = Math.max(de, ue),
              Qe = [],
              ne = 0;
            ne < 8;
            ne++
          )
            Qe.push({
              bp: formatPrice(b.bids[ne].p),
              bs: formatCompact(b.bids[ne].usd),
              bd: ((Ne[ne] / ce) * 100).toFixed(1),
              ap: formatPrice(b.asks[ne].p),
              as: formatCompact(b.asks[ne].usd),
              ad: ((J[ne] / ce) * 100).toFixed(1),
            })
          return {
            name: v.name,
            logo: v.logo,
            native: j.nat(yn.sym),
            last: formatPrice(D * (1 + (hs() - 0.5) * 3e-5)),
            mark: formatPrice(T),
            index: formatPrice(L),
            basis: (W >= 0 ? '+' : '') + W.toFixed(1) + ' bps',
            basisCls: W >= 0 ? '' : 'down',
            bid: formatPrice(b.bids[0].p),
            ask: formatPrice(b.asks[0].p),
            spread: (((b.asks[0].p - b.bids[0].p) / D) * 1e4).toFixed(1) + ' bps',
            vol: '$' + formatCompact(us.vol * c.sh),
            volShare: Math.round(c.sh * 100) + '% share',
            oi: '$' + formatCompact(us.oi * c.sh),
            oiShare: Math.round(c.sh * 100) + '% share',
            lat: j.lat + ' ms',
            dotCls: 'sdot' + (j.ok ? '' : ' warn'),
            bookOpen: Y,
            toggleBook: function () {
              s.setState({
                wbook: Y ? null : S,
              })
            },
            book: Qe,
            mid: formatPrice(D),
            bidPct: Math.round((ue / (de + ue)) * 100),
            askPct: 100 - Math.round((ue / (de + ue)) * 100),
            trade: Me(yn.sym, v.id),
          }
        })
      var km = Math.floor(U.now / 1e3)
      Xe.funding = pa.vm.map(function (c) {
        var v = qt[c.v.id],
          j = v.interval,
          b = c.fh,
          D = b * j,
          L = D * (0.85 + hs() * 0.3),
          T = j * 3600 - (km % (j * 3600))
        return {
          name: c.v.name,
          logo: c.v.logo,
          cur: Bn(D, 4),
          cls: D >= 0 ? '' : 'down',
          pred: Bn(L, 4),
          interval: j + 'h',
          next:
            padTwoDigits(Math.floor(T / 3600)) +
            ':' +
            padTwoDigits(Math.floor((T % 3600) / 60)) +
            ':' +
            padTwoDigits(T % 60),
          h1: Bn(b, 4),
          h8: Bn(b * 8, 4),
          h24: Bn(b * 24, 4),
          apr: Bn(ji(b), 2),
          aprCls: b >= 0 ? '' : 'down',
          cap: j === 8 ? '+0.75% / -0.75%' : '+4.00% / -4.00%',
          cum: Bn(b * 24 * 7 * (0.85 + hs() * 0.3), 3),
        }
      })
      var Cm = pa.vm
          .slice()
          .sort(function (c, v) {
            return v.sh - c.sh
          })
          .slice(0, 4)
          .map(function (c) {
            for (var v = ji(c.fh), j = [], b = v * 0.6, D = 0; D < 42; D++)
              ((b += (v - b) * 0.08 + (hs() - 0.5) * Math.abs(v) * 0.25), j.push(b))
            return (
              (j[41] = v),
              {
                o: c,
                vals: j,
              }
            )
          }),
        Dm = [].concat.apply(
          [0],
          Cm.map(function (c) {
            return c.vals
          }),
        ),
        Pl = Math.min.apply(null, Dm),
        Xl = Math.max.apply(null, Dm)
      ;((Xe.fundLines = Cm.map(function (c) {
        return {
          name: c.o.v.name,
          c: venueColors[c.o.v.id] === 'var(--v6)' ? 'var(--v4)' : venueColors[c.o.v.id],
          d: MQ(c.vals, Pl, Xl),
        }
      })),
        (Xe.fundZero = 'M0 ' + NQ(0, Pl, Xl).toFixed(1) + 'H1000'),
        (Xe.fundHi = Bn(Xl, 1)),
        (Xe.fundLo = Bn(Pl, 1)))
      for (var WU = [], dv = us.oi * (0.88 + hs() * 0.08), Bv = 0; Bv < 42; Bv++)
        ((dv *= 1 + (hs() - 0.47) * 0.02), WU.push(dv))
      WU[41] = us.oi
      var Tm = Math.min.apply(null, WU) * 0.995,
        Am = Math.max.apply(null, WU) * 1.005
      ;((Xe.oiLine = MQ(WU, Tm, Am)),
        (Xe.oiArea = Xe.oiLine + ' L1000 200 L0 200 Z'),
        (Xe.oiHi = '$' + formatCompact(Am)),
        (Xe.oiLo = '$' + formatCompact(Tm)),
        (Xe.oiChange = Bn(((us.oi - WU[0]) / WU[0]) * 100, 1) + ' in 7 days'),
        (Xe.oiTotal = '$' + formatCompact(us.oi) + ' total'),
        (Xe.oiShares = pa.vm
          .slice()
          .sort(function (c, v) {
            return v.sh - c.sh
          })
          .map(function (c) {
            return {
              name: c.v.name,
              logo: c.v.logo,
              c: venueColors[c.v.id],
              w: (c.sh * 100).toFixed(1),
              pct: Math.round(c.sh * 100) + '%',
              usd: '$' + formatCompact(us.oi * c.sh),
              base: formatQuantity((us.oi * c.sh) / yn.price) + ' ' + yn.sym,
            }
          })))
      for (var vu = '', Zi = '', Qv = [], $a = [], Yi = 0, Em = 0; Em < 24; Em++) {
        var Wr = hs() * hs(),
          bQ = hs() * hs()
        ;(Qv.push(Wr), $a.push(bQ), (Yi = Math.max(Yi, Wr, bQ)))
      }
      for (var Ys = 0; Ys < 24; Ys++) {
        var Or = ((Ys * 1e3) / 24 + 6).toFixed(1),
          OU = (((Ys + 1) * 1e3) / 24 - 6).toFixed(1),
          ju = ($a[Ys] / Yi) * 90,
          xu = (Qv[Ys] / Yi) * 90
        ;((Zi += 'M' + Or + ' 100V' + (100 - ju).toFixed(1) + 'H' + OU + 'V100Z'),
          (vu += 'M' + Or + ' 100V' + (100 + xu).toFixed(1) + 'H' + OU + 'V100Z'))
      }
      ;((Xe.liqShortBars = Zi),
        (Xe.liqLongBars = vu),
        (Xe.liqLong = '$' + formatCompact(pa.liqLong)),
        (Xe.liqShort = '$' + formatCompact(pa.liqShort)))
      for (var SQ = 0; SQ < 8; SQ++) {
        var LF = pa.vm[Math.floor(hs() * pa.vm.length)].v,
          Rm = hs() < pa.liqLong / (pa.liqLong + pa.liqShort),
          tB = new Date((km - SQ * (60 + Math.floor(hs() * 600))) * 1e3)
        Xe.liqs.push({
          time:
            padTwoDigits(tB.getUTCHours()) +
            ':' +
            padTwoDigits(tB.getUTCMinutes()) +
            ':' +
            padTwoDigits(tB.getUTCSeconds()),
          name: LF.name,
          logo: LF.logo,
          side: Rm ? 'Long' : 'Short',
          sideCls: Rm ? 'short' : 'long',
          price: '$' + formatPrice(yn.price * (1 + (hs() - 0.5) * 0.004)),
          size: '$' + formatCompact(2e3 + hs() * 9e4),
        })
      }
      for (var Zr = us.vol * pa.buyShare, bl = us.vol - Zr, gu = [], ns = 0, kF = 0; kF < 48; kF++)
        ((ns += ((pa.buyShare - 0.5 + (hs() - 0.5) * 0.3) * us.vol) / 48), gu.push(ns))
      var Gi = Math.min.apply(null, gu.concat([0])),
        wQ = Math.max.apply(null, gu.concat([0]))
      ;((Xe.cvdLine = MQ(gu, Gi, wQ)),
        (Xe.cvdZero = 'M0 ' + NQ(0, Gi, wQ).toFixed(1) + 'H1000'),
        (Xe.cvdHi = (wQ >= 0 ? '+$' : '-$') + formatCompact(Math.abs(wQ))),
        (Xe.cvdLo = (Gi >= 0 ? '+$' : '-$') + formatCompact(Math.abs(Gi))),
        (Xe.cvd = (ns >= 0 ? '+$' : '-$') + formatCompact(Math.abs(ns)) + ' net'))
      var ZU = (pa.buyShare / (1 - pa.buyShare)) * (0.9 + hs() * 0.2),
        gn = Math.round((ZU / (1 + ZU)) * 100)
      ;((Xe.lsr = ZU.toFixed(2)),
        (Xe.longPct = gn),
        (Xe.shortPct = 100 - gn),
        (Xe.tbuy = '$' + formatCompact(Zr)),
        (Xe.tsell = '$' + formatCompact(bl)),
        (Xe.imb = (Zr - bl >= 0 ? '+$' : '-$') + formatCompact(Math.abs(Zr - bl))),
        (Xe.imbCls = Zr - bl >= 0 ? '' : 'down'))
      var Yr = Math.pow(10, Math.floor(Math.log10(yn.price)) - 4)
      ;((Xe.specs = pa.vm.map(function (c) {
        var v = qt[c.v.id]
        return {
          name: c.v.name,
          logo: c.v.logo,
          native: v.nat(yn.sym),
          quote: v.quote + ' / ' + v.quote,
          mult: String(v.mult),
          tick: Yr >= 1 ? String(Yr) : Yr.toFixed(Math.round(-Math.log10(Yr))),
          step: yn.price > 1e3 ? '0.001' : yn.price > 1 ? '0.01' : '1',
          minOrder: (yn.price > 1e3 ? '0.001 ' : yn.price > 1 ? '0.01 ' : '1 ') + yn.sym,
          minNotional: '$' + v.minNotional,
          maxLev: Math.min(v.maxLev, yn.max) + 'x',
          tiers: v.tiers + ' tiers',
          mmr: 'From ' + v.mmr.toFixed(2) + '%',
          listed: v.listed,
          status: 'Trading',
        }
      })),
        (Xe.kpis = [
          {
            label: 'Price, VWAP',
            value: '$' + formatPrice(pa.vwap),
            sub: 'Across ' + us.avs.length + ' exchanges',
            cls: '',
          },
          {
            label: '24h High / Low',
            value: formatPrice(pa.high) + ' / ' + formatPrice(pa.low),
            sub: 'Open ' + formatPrice(pa.open),
            cls: '',
          },
          {
            label: 'Basis',
            value: (zr >= 0 ? '+' : '') + zr.toFixed(1) + ' bps',
            sub: 'Mark vs index',
            cls: zr >= 0 ? '' : 'down',
          },
          {
            label: 'Price Gap',
            value: pa.gap.toFixed(1) + ' bps',
            sub: 'Highest vs lowest venue',
            cls: '',
          },
          {
            label: 'Funding Spread',
            value: ji(pa.fSpread).toFixed(2) + '%',
            sub: 'APR, highest minus lowest',
            cls: '',
          },
          {
            label: 'Volume / OI',
            value: '$' + formatCompact(us.vol) + ' / $' + formatCompact(us.oi),
            sub: 'Aggregated',
            cls: '',
          },
          {
            label: 'Liquidations, 24h',
            value: '$' + formatCompact(pa.liqLong + pa.liqShort),
            sub: Math.round((pa.liqLong / (pa.liqLong + pa.liqShort)) * 100) + '% longs',
            cls: '',
          },
          {
            label: 'Long / Short',
            value: ZU.toFixed(2),
            sub: 'Taker buys ' + Math.round(pa.buyShare * 100) + '%',
            cls: '',
          },
        ]),
        (Xe.name = yn.name),
        (Xe.sym = yn.sym),
        (Xe.logo = logos[yn.sym.toLowerCase()]),
        (Xe.vwap = formatPrice(pa.vwap)),
        (Xe.chgText = formatChangeArrow(yn.chg)),
        (Xe.dir = yn.chg >= 0 ? 'up' : 'down'),
        (Xe.trade = Me(yn.sym)),
        (Xe.tVenues = Oi === 'venues'),
        (Xe.tFunding = Oi === 'funding'),
        (Xe.tOi = Oi === 'oi'),
        (Xe.tLiq = Oi === 'liq'),
        (Xe.tFlow = Oi === 'flow'),
        (Xe.tSpecs = Oi === 'specs'))
    }
    var Im = [
        ['venues', 'Exchanges'],
        ['funding', 'Funding'],
        ['oi', 'Open Interest'],
        ['liq', 'Liquidations'],
        ['flow', 'Flow'],
        ['specs', 'Contract Specs'],
      ].map(function (l) {
        var o = (U.wdtab || 'venues') === l[0]
        return {
          label: l[1],
          cls: o ? 'tab is-active' : 'tab',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              wdtab: l[0],
            })
          },
        }
      }),
      aB = activeVenues.map(function (l) {
        var o = qt[l.id],
          B = activeMarkets.filter(function (D) {
            return !D.venues || D.venues.indexOf(l.id) > -1
          }),
          Q = 0,
          p = 0,
          c = null,
          v = null,
          j = 1e9,
          b = -1e9
        return (
          B.forEach(function (D) {
            var L = qa(D),
              T = L.vm.filter(function (Y) {
                return Y.v.id === l.id
              })[0],
              W = L.w0.vol * T.sh,
              S = L.w0.oi * T.sh
            ;((Q += W),
              (p += S),
              (!c || W > c.v) &&
                (c = {
                  x: D,
                  v: W,
                }),
              (!v || S > v.v) &&
                (v = {
                  x: D,
                  v: S,
                }),
              (j = Math.min(j, ji(T.fh))),
              (b = Math.max(b, ji(T.fh))))
          }),
          {
            name: l.name,
            logo: l.logo,
            type: o.type,
            chain: o.chain,
            markets: String(B.length),
            vol: '$' + formatCompact(Q),
            oi: '$' + formatCompact(p),
            topVol: c.x.sym,
            topVolLogo: logos[c.x.sym.toLowerCase()],
            topOi: v.x.sym,
            topOiLogo: logos[v.x.sym.toLowerCase()],
            fMin: Bn(j, 1),
            fMax: Bn(b, 1),
            volN: formatCompact(Q),
            oiN: formatCompact(p),
            fMinN: Bn(j, 1).replace('%', ''),
            fMaxN: Bn(b, 1).replace('%', ''),
            status: o.ok ? 'Live' : 'Delayed',
            dotCls: 'sdot' + (o.ok ? '' : ' warn'),
            lat: o.lat + ' ms',
            latCls: o.ok ? '' : 'down',
            updated: o.ok ? 1 + ((Math.floor(U.now / 1e3) + o.lat) % 3) + 's ago' : '9s ago',
            url: o.url,
          }
        )
      }),
      Gr = U.funit || 'apr',
      fu = Gr === '1h' ? 1 : Gr === '8h' ? 8 : 24 * 365,
      xi = Gr === 'apr' ? 1 : 4,
      nB = activeVenues.map(function (l) {
        return {
          name: l.name,
          logo: l.logo,
        }
      }),
      Do = Ol.map(function (l) {
        var o = qa(l),
          B = {}
        o.vm.forEach(function (b) {
          B[b.v.id] = b
        })
        var Q = o.vm.map(function (b) {
            return b.fh
          }),
          p = Math.max.apply(null, Q.map(Math.abs)) || 1,
          c = o.vm.slice().sort(function (b, D) {
            return b.fh - D.fh
          })[0],
          v = o.vm.slice().sort(function (b, D) {
            return D.fh - b.fh
          })[0],
          j = U.fmOpen === l.sym
        return {
          isOpen: j,
          openCls: j ? 'is-open' : '',
          toggle: function () {
            s.setState({
              fmOpen: j ? null : l.sym,
            })
          },
          sp: o.fSpread,
          carry: Math.round(o.fSpread * 24 * 365 * 100).toLocaleString('en-US'),
          sym: l.sym,
          logo: logos[l.sym.toLowerCase()],
          spread: (o.fSpread * fu).toFixed(xi) + '%',
          longLogo: c.v.logo,
          longName: c.v.name,
          shortLogo: v.v.logo,
          shortName: v.v.name,
          cells: activeVenues.map(function (b) {
            var D = B[b.id]
            if (!D)
              return {
                v: '-',
                bg: 'transparent',
                logo: b.logo,
                vn: b.name,
                mcls: 'fmc-v is-none',
              }
            var L = Math.min(0.42, (Math.abs(D.fh) / p) * 0.42 + 0.06)
            return {
              logo: b.logo,
              vn: b.name,
              mcls: 'fmc-v',
              v: Bn(D.fh * fu, xi),
              bg:
                D.fh >= 0
                  ? 'color-mix(in srgb, var(--c-up) ' + Math.round(L * 100) + '%, transparent)'
                  : 'rgba(229,72,77,' + L.toFixed(2) + ')',
            }
          }),
        }
      })
    Do.sort(function (l, o) {
      return o.sp - l.sp
    })
    var LQ = [
        ['1h', '1h'],
        ['8h', '8h'],
        ['apr', 'APR'],
      ].map(function (l) {
        var o = Gr === l[0]
        return {
          label: l[1],
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              funit: l[0],
            })
          },
        }
      }),
      sB = U.wview || 'markets',
      Ji = U.tpg || {},
      ss = function (l, o, B) {
        B = B || 10
        for (
          var Q = o.length,
            p = Math.max(1, Math.ceil(Q / B)),
            c = Math.min(Ji[l] || 0, p - 1),
            v = c * B,
            j = function (W) {
              return function () {
                var S = Object.assign({}, s.state.tpg)
                ;((S[l] = Math.max(0, Math.min(p - 1, W))),
                  s.setState({
                    tpg: S,
                  }))
              }
            },
            b = [],
            D = 0;
          D < p;
          D++
        )
          (p <= 7 ||
            D === 0 ||
            D === p - 1 ||
            Math.abs(D - c) <= 1 ||
            (c <= 2 && D <= 3) ||
            (c >= p - 3 && D >= p - 4)) &&
            b.push(D)
        var L = []
        b.forEach(function (W, S) {
          ;(S > 0 &&
            W - b[S - 1] > 1 &&
            L.push({
              label: '…',
              cls: 'pgx-n pgx-gap',
              cur: 'false',
              go: function () {},
            }),
            L.push({
              label: String(W + 1),
              cls: 'pgx-n' + (W === c ? ' is-on' : ''),
              cur: W === c ? 'page' : 'false',
              go: j(W),
            }))
        })
        var T = I ? 0 : v
        return {
          rows: o.slice(T, v + B).map(function (W, S) {
            return Object.assign({}, W, {
              num: String(T + S + 1),
            })
          }),
          pager: {
            text: Q ? v + 1 + ' to ' + Math.min(Q, v + B) + ' of ' + Q : '0 results',
            prev: j(c - 1),
            next: j(c + 1),
            prevDis: c === 0,
            nextDis: c >= p - 1,
            nums: L,
            multi: p > 1,
          },
        }
      },
      CF = [
        ['markets', 'Markets'],
        ['exchanges', 'Exchanges'],
        ['funding', 'Funding'],
      ]
        .filter(function (l) {
          return R || l[0] !== 'funding'
        })
        .map(function (l) {
          var o = sB === l[0]
          return {
            ic: Vr[l[0]],
            label: l[1],
            cls: o ? 'is-active' : '',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                wview: l[0],
              })
            },
          }
        }),
      Yl = activeVenues.slice().sort(function (l, o) {
        return qt[o.id].lat - qt[l.id].lat
      })[0],
      Jr = {
        short:
          'Live, ' +
          activeVenues.filter(function (l) {
            return qt[l.id].ok
          }).length +
          ' of ' +
          activeVenues.length +
          ' feeds healthy',
        dotCls: 'sdot' + (qt[Yl.id].ok ? '' : ' warn'),
        text:
          'Live, updated ' +
          (1 + (Math.floor(U.now / 1e3) % 3)) +
          's ago. ' +
          activeVenues.filter(function (l) {
            return qt[l.id].ok
          }).length +
          ' of ' +
          activeVenues.length +
          ' feeds healthy, ' +
          Yl.name +
          ' delayed at ' +
          qt[Yl.id].lat +
          ' ms',
      },
      Ss = activeMarkets.reduce(
        function (l, o) {
          var B = qa(o)
          return {
            l: l.l + B.liqLong,
            s: l.s + B.liqShort,
          }
        },
        {
          l: 0,
          s: 0,
        },
      ),
      cv =
        activeMarkets.reduce(function (l, o) {
          var B = qa(o)
          return l + ji(B.fAvg) * B.w0.oi
        }, 0) /
        activeMarkets.reduce(function (l, o) {
          return l + qa(o).w0.oi
        }, 0)
    ;((wF = [
      wF[0],
      wF[1],
      {
        label: 'Liquidations, 24h',
        value: '$' + formatCompact(Ss.l + Ss.s),
        sub: 'Across all markets',
        hasSplit: !1,
        split: [],
        hasStack: !1,
        hasDuo: !0,
        duo: [
          {
            w: ((Ss.l / (Ss.l + Ss.s)) * 100).toFixed(1),
            c: '#d7303a',
            label: 'Longs $' + formatCompact(Ss.l),
          },
          {
            w: ((Ss.s / (Ss.l + Ss.s)) * 100).toFixed(1),
            c: 'var(--text)',
            label: 'Shorts $' + formatCompact(Ss.s),
          },
        ],
      },
      {
        label: 'Funding, APR',
        value: Bn(cv, 2),
        sub: 'Weighted by open interest',
        hasSplit: !1,
        split: [],
        hasStack: !1,
        hasDuo: !1,
        duo: [],
      },
      {
        label: 'Feeds',
        value:
          activeVenues.filter(function (l) {
            return qt[l.id].ok
          }).length +
          ' of ' +
          activeVenues.length +
          ' live',
        sub: Yl.name + ' at ' + qt[Yl.id].lat + ' ms',
        hasSplit: !1,
        split: [],
        hasStack: !0,
        hasDuo: !1,
        duo: [],
      },
    ]),
      (wF[0].hasDuo = !1),
      (wF[0].duo = []),
      (wF[1].hasDuo = !1),
      (wF[1].duo = []))
    var pl = w ? (U.wdm === 'flow' ? 'flow' : 'vol') : U.wdm && U.wdm !== 'vol' ? U.wdm : 'funding',
      kQ = U.wdsv || 'book'
    if (U.watchOpen) {
      var Mu = lt(U.watchOpen),
        Ua = qa(Mu),
        va = Ua.w0,
        Ct = createSeededRandom(hashString(Mu.sym + 'series2')),
        Hi = Ua.vm.slice().sort(function (l, o) {
          return o.sh - l.sh
        }),
        al =
          U.wdx &&
          Hi.some(function (l) {
            return l.v.id === U.wdx
          })
            ? U.wdx
            : Hi[0].v.id
      Xe.ex = Hi.map(function (l) {
        var o = l.v.id === al,
          B = ji(l.fh)
        return {
          name: l.v.name,
          logo: l.v.logo,
          native: qt[l.v.id].nat(Mu.sym),
          price: formatPrice(l.md),
          fund: w ? l.v.fee.toFixed(2) + '% fee' : Bn(B, 1) + ' APR',
          fundCls: w || B >= 0 ? '' : 'down',
          share: (l.sh * 100).toFixed(1),
          shareText: Math.round(l.sh * 100) + '%',
          cls: 'mx-row' + (o ? ' is-on' : ''),
          selected: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              wdx: l.v.id,
            })
          },
        }
      })
      var DF = Hi.filter(function (l) {
          return l.v.id === al
        })[0],
        Gl = Xe.venues.filter(function (l) {
          return l.name === DF.v.name
        })[0],
        ws = Xe.specs.filter(function (l) {
          return l.name === DF.v.name
        })[0]
      ;((Xe.sideSub = w ? 'By volume' : 'By open interest'),
        (Xe.sel = {
          name: DF.v.name,
          logo: DF.v.logo,
          dotCls: Gl.dotCls,
          lat: Gl.lat,
          book: Gl.book.slice(0, 6),
          spread: Gl.spread,
          basis: Gl.basis,
          trade: Gl.trade,
          footR: w ? 'Taker fee ' + DF.v.fee.toFixed(2) + '%' : 'Basis ' + Gl.basis,
          specs: w
            ? [
                {
                  k: 'Native symbol',
                  v: ws.native,
                },
                {
                  k: 'Quote',
                  v: 'USDC',
                },
                {
                  k: 'Tick size',
                  v: ws.tick,
                },
                {
                  k: 'Step size',
                  v: ws.step,
                },
                {
                  k: 'Min order',
                  v: ws.minOrder,
                },
                {
                  k: 'Min notional',
                  v: ws.minNotional,
                },
                {
                  k: 'Taker fee',
                  v: DF.v.fee.toFixed(2) + '%',
                },
                {
                  k: 'Settlement',
                  v: qt[al].type === 'DEX' ? 'On-chain, ' + qt[al].chain : 'Custodial',
                },
                {
                  k: 'Listed',
                  v: ws.listed,
                },
              ]
            : [
                {
                  k: 'Native symbol',
                  v: ws.native,
                },
                {
                  k: 'Quote / settle',
                  v: ws.quote,
                },
                {
                  k: 'Contract multiplier',
                  v: ws.mult,
                },
                {
                  k: 'Tick size',
                  v: ws.tick,
                },
                {
                  k: 'Step size',
                  v: ws.step,
                },
                {
                  k: 'Min order',
                  v: ws.minOrder,
                },
                {
                  k: 'Min notional',
                  v: ws.minNotional,
                },
                {
                  k: 'Max leverage',
                  v: ws.maxLev,
                },
                {
                  k: 'Leverage tiers',
                  v: ws.tiers,
                },
                {
                  k: 'Maintenance margin',
                  v: ws.mmr,
                },
                {
                  k: 'Funding interval',
                  v: qt[al].interval + 'h',
                },
                {
                  k: 'Listed',
                  v: ws.listed,
                },
              ],
        }),
        (Xe.selBook = kQ === 'book'),
        (Xe.selSpecs = kQ === 'specs'))
      var YU = function (l, o, B) {
          return MQ(l, o, B)
        },
        St = {
          lines: [],
          barsUp: 'M0 0',
          barsDown: 'M0 0',
          zero: 'M0 0',
          legend: [],
          x: [],
          valCls: '',
        }
      if (pl === 'funding') {
        var Hr = Hi.slice(0, 3).map(function (l) {
            for (var o = ji(l.fh), B = [], Q = o * 0.6, p = 0; p < 42; p++)
              ((Q += (o - Q) * 0.08 + (Ct() - 0.5) * Math.abs(o) * 0.22), B.push(Q))
            return (
              (B[41] = o),
              {
                o: l,
                vals: B,
              }
            )
          }),
          Nu = [].concat.apply(
            [0],
            Hr.map(function (l) {
              return l.vals
            }),
          ),
          GU = Math.min.apply(null, Nu),
          TF = Math.max.apply(null, Nu),
          To = ['var(--text)', 'var(--v2)', 'var(--v4)']
        ;((St.lines = Hr.map(function (l, o) {
          return {
            d: YU(l.vals, GU, TF),
            area: 'M0 0',
            fill: 'none',
            c: To[o],
          }
        })),
          (St.legend = Hr.map(function (l, o) {
            return {
              c: To[o],
              label: l.o.v.name,
              value: Bn(ji(l.o.fh), 1),
            }
          })),
          (St.zero = 'M0 ' + NQ(0, GU, TF).toFixed(1) + 'H1000'),
          (St.hi = Bn(TF, 0)),
          (St.lo = Bn(GU, 0)),
          (St.title = 'Funding, annualized'),
          (St.value = Bn(ji(Ua.fAvg), 2)),
          (St.valCls = Ua.fAvg >= 0 ? '' : 'down'),
          (St.x = [
            {
              t: '7 days ago',
            },
            {
              t: '5 days',
            },
            {
              t: '3 days',
            },
            {
              t: 'Now',
            },
          ]))
      } else if (pl === 'vol') {
        for (var nl = [], Ao = va.vol * (0.85 + Ct() * 0.1), Xr = 0; Xr < 42; Xr++)
          ((Ao *= 1 + (Ct() - 0.48) * 0.05), nl.push(Ao))
        nl[41] = va.vol
        var CQ = Math.min.apply(null, nl) * 0.99,
          yu = Math.max.apply(null, nl) * 1.01,
          AF = YU(nl, CQ, yu)
        ;((St.lines = [
          {
            d: AF,
            area: AF + ' L1000 200 L0 200 Z',
            fill: 'color-mix(in srgb, var(--text) 7%, transparent)',
            c: 'var(--text)',
          },
        ]),
          (St.hi = '$' + formatCompact(yu)),
          (St.lo = '$' + formatCompact(CQ)),
          (St.title = '24h Volume'),
          (St.value = '$' + formatCompact(va.vol)),
          (St.legend = [
            {
              c: 'var(--text)',
              label: 'Change, 7 Days',
              value: Bn(((va.vol - nl[0]) / nl[0]) * 100, 1),
            },
          ]),
          (St.x = [
            {
              t: '7 days ago',
            },
            {
              t: '5 days',
            },
            {
              t: '3 days',
            },
            {
              t: 'Now',
            },
          ]))
      } else if (pl === 'oi') {
        for (var Ur = [], EF = va.oi * (0.88 + Ct() * 0.08), Ls = 0; Ls < 42; Ls++)
          ((EF *= 1 + (Ct() - 0.47) * 0.02), Ur.push(EF))
        Ur[41] = va.oi
        var DQ = Math.min.apply(null, Ur) * 0.995,
          Vm = Math.max.apply(null, Ur) * 1.005,
          uv = YU(Ur, DQ, Vm)
        ;((St.lines = [
          {
            d: uv,
            area: uv + ' L1000 200 L0 200 Z',
            fill: 'color-mix(in srgb, var(--text) 7%, transparent)',
            c: 'var(--text)',
          },
        ]),
          (St.hi = '$' + formatCompact(Vm)),
          (St.lo = '$' + formatCompact(DQ)),
          (St.title = 'Open Interest'),
          (St.value = '$' + formatCompact(va.oi)),
          (St.legend = [
            {
              c: 'var(--text)',
              label: 'Change, 7 Days',
              value: Bn(((va.oi - Ur[0]) / Ur[0]) * 100, 1),
            },
          ]),
          (St.x = [
            {
              t: '7 days ago',
            },
            {
              t: '5 days',
            },
            {
              t: '3 days',
            },
            {
              t: 'Now',
            },
          ]))
      } else if (pl === 'liq') {
        for (var TQ = '', hv = '', In = [], AQ = [], Pr = 0, zm = 0; zm < 24; zm++) {
          var lB = Ct() * Ct(),
            mv = Ct() * Ct()
          ;(In.push(lB), AQ.push(mv), (Pr = Math.max(Pr, lB, mv)))
        }
        for (var qr = 0; qr < 24; qr++) {
          var Or = ((qr * 1e3) / 24 + 7).toFixed(1),
            OU = (((qr + 1) * 1e3) / 24 - 7).toFixed(1)
          ;((TQ += 'M' + Or + ' 100V' + (100 - (AQ[qr] / Pr) * 88).toFixed(1) + 'H' + OU + 'V100Z'),
            (hv += 'M' + Or + ' 100V' + (100 + (In[qr] / Pr) * 88).toFixed(1) + 'H' + OU + 'V100Z'))
        }
        ;((St.barsUp = TQ),
          (St.barsDown = hv),
          (St.zero = 'M0 100H1000'),
          (St.hi = 'Shorts'),
          (St.lo = 'Longs'),
          (St.title = 'Liquidations, 24h'),
          (St.value = '$' + formatCompact(Ua.liqLong + Ua.liqShort)),
          (St.legend = [
            {
              c: '#d7303a',
              label: 'Longs',
              value: '$' + formatCompact(Ua.liqLong),
            },
            {
              c: 'var(--text)',
              label: 'Shorts',
              value: '$' + formatCompact(Ua.liqShort),
            },
          ]),
          (St.x = [
            {
              t: '24h ago',
            },
            {
              t: '16h',
            },
            {
              t: '8h',
            },
            {
              t: 'Now',
            },
          ]))
      } else {
        for (var JU = [], dr = 0, HU = 0; HU < 48; HU++)
          ((dr += ((Ua.buyShare - 0.5 + (Ct() - 0.5) * 0.3) * va.vol) / 48), JU.push(dr))
        var bu = Math.min.apply(null, JU.concat([0])),
          EQ = Math.max.apply(null, JU.concat([0])),
          ex = YU(JU, bu, EQ)
        ;((St.lines = [
          {
            d: ex,
            area: 'M0 0',
            fill: 'none',
            c: 'var(--text)',
          },
        ]),
          (St.zero = 'M0 ' + NQ(0, bu, EQ).toFixed(1) + 'H1000'),
          (St.hi = (EQ >= 0 ? '+$' : '-$') + formatCompact(Math.abs(EQ))),
          (St.lo = (bu >= 0 ? '+$' : '-$') + formatCompact(Math.abs(bu))),
          (St.title = 'Cumulative volume delta, 24h'),
          (St.value = (dr >= 0 ? '+$' : '-$') + formatCompact(Math.abs(dr))),
          (St.valCls = dr >= 0 ? '' : 'down'),
          (St.legend = [
            {
              c: 'var(--text)',
              label: 'Taker Buys',
              value: Xe.tbuy,
            },
            {
              c: '#d7303a',
              label: 'Taker Sells',
              value: Xe.tsell,
            },
            {
              c: 'var(--v4)',
              label: 'Long / Short',
              value: Xe.lsr,
            },
          ]),
          (St.x = [
            {
              t: '24h ago',
            },
            {
              t: '16h',
            },
            {
              t: '8h',
            },
            {
              t: 'Now',
            },
          ]))
      }
      var Eo = [],
        Xi = 168
      pl === 'funding'
        ? ((Eo = Hr.map(function (l, o) {
            return {
              name: l.o.v.name,
              color: To[o],
              vals: l.vals,
              fmt: function (B) {
                return Bn(B, 2)
              },
            }
          })),
          (Xi = 168))
        : pl === 'vol'
          ? ((Eo = [
              {
                name: '24h volume',
                color: 'var(--text)',
                vals: nl,
                fmt: function (l) {
                  return '$' + formatCompact(l)
                },
              },
            ]),
            (Xi = 168))
          : pl === 'oi'
            ? ((Eo = [
                {
                  name: 'Open interest',
                  color: 'var(--text)',
                  vals: Ur,
                  fmt: function (l) {
                    return '$' + formatCompact(l)
                  },
                },
              ]),
              (Xi = 168))
            : pl === 'liq'
              ? ((Eo = [
                  {
                    name: 'Longs',
                    color: '#d7303a',
                    vals: In.map(function (l) {
                      return ((l / (Pr || 1)) * Ua.liqLong) / 6
                    }),
                    fmt: function (l) {
                      return '$' + formatCompact(l)
                    },
                  },
                  {
                    name: 'Shorts',
                    color: 'var(--text)',
                    vals: AQ.map(function (l) {
                      return ((l / (Pr || 1)) * Ua.liqShort) / 6
                    }),
                    fmt: function (l) {
                      return '$' + formatCompact(l)
                    },
                  },
                ]),
                (Xi = 24))
              : ((Eo = [
                  {
                    name: 'Volume delta',
                    color: 'var(--text)',
                    vals: JU,
                    fmt: function (l) {
                      return (l >= 0 ? '+$' : '-$') + formatCompact(Math.abs(l))
                    },
                  },
                ]),
                (Xi = 24))
      var RF = Eo.length ? Eo[0].vals.length : 1,
        IF = U.mdHov != null && U.mdHovKey === Xe.sym + pl ? U.mdHov : null
      if (
        ((St.move = function (l) {
          var o = l.currentTarget.getBoundingClientRect(),
            B = Math.max(0, Math.min(1, (l.clientX - o.left) / o.width)),
            Q = Math.round(B * (RF - 1))
          ;(s.state.mdHov !== Q || s.state.mdHovKey !== Xe.sym + pl) &&
            s.setState({
              mdHov: Q,
              mdHovKey: Xe.sym + pl,
            })
        }),
        (St.leave = function (l) {
          ;(l && l.pointerType === 'touch') ||
            s.setState({
              mdHov: null,
            })
        }),
        (St.tip = {
          show: !1,
        }),
        IF != null && IF < RF)
      ) {
        var RQ = Math.round(((RF - 1 - IF) / (RF - 1)) * Xi),
          XU = RF > 1 ? (IF / (RF - 1)) * 100 : 0
        St.tip = {
          show: !0,
          left: XU.toFixed(2),
          side: XU > 55 ? 'tip-l' : 'tip-r',
          when: RQ === 0 ? 'Now' : RQ >= 24 ? Math.round((RQ / 24) * 10) / 10 + ' days ago' : RQ + 'h ago',
          rows: Eo.map(function (l) {
            return {
              name: l.name,
              color: l.color,
              val: l.fmt(l.vals[IF]),
            }
          }),
        }
      }
      ;((Xe.chart = St),
        (Xe.stats = w
          ? [
              {
                label: 'Price, VWAP',
                value: '$' + formatPrice(Ua.vwap),
                cls: '',
              },
              {
                label: '24h Range',
                value: formatPrice(Ua.low) + ' to ' + formatPrice(Ua.high),
                cls: '',
              },
              {
                label: 'Price Gap',
                value: Ua.gap.toFixed(1) + ' bps',
                cls: '',
              },
              {
                label: '24h Volume',
                value: '$' + formatCompact(va.vol),
                cls: '',
              },
              {
                label: 'Depth ±2%',
                value: '$' + formatCompact(va.oi),
                cls: '',
              },
              {
                label: 'Taker Buys',
                value: Math.round(Ua.buyShare * 100) + '%',
                cls: '',
              },
            ]
          : [
              {
                label: 'Price, VWAP',
                value: '$' + formatPrice(Ua.vwap),
                cls: '',
              },
              {
                label: '24h Range',
                value: formatPrice(Ua.low) + ' to ' + formatPrice(Ua.high),
                cls: '',
              },
              {
                label: 'Basis',
                value: Xe.kpis[2].value,
                cls: Xe.kpis[2].cls,
              },
              {
                label: 'Price Gap',
                value: Ua.gap.toFixed(1) + ' bps',
                cls: '',
              },
              {
                label: 'Funding Spread',
                value: ji(Ua.fSpread).toFixed(1) + '% APR',
                cls: '',
              },
              {
                label: 'Long / Short',
                value: Xe.lsr,
                cls: '',
              },
            ]))
    }
    var Wm = (
        w
          ? [
              ['vol', 'Volume'],
              ['flow', 'Flow'],
            ]
          : [
              ['funding', 'Funding'],
              ['oi', 'Open Interest'],
              ['liq', 'Liquidations'],
              ['flow', 'Flow'],
            ]
      ).map(function (l) {
        var o = pl === l[0]
        return {
          ic: Vr[l[0]] || 'M3 20h18M6 16v-4M10 16V7M14 16v-6M18 16V4',
          label: l[1],
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              wdm: l[0],
            })
          },
        }
      }),
      Su = [
        ['book', 'Book'],
        ['specs', 'Specs'],
      ].map(function (l) {
        var o = kQ === l[0]
        return {
          ic: Vr[l[0]],
          label: l[1],
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              wdsv: l[0],
            })
          },
        }
      })
    Do.forEach(function (l) {
      l.cells.forEach(function (o) {
        if (o.bg === 'transparent') {
          o.fg = 'var(--text-4)'
          return
        }
        var B = /(\d+)%, transparent\)$/.exec(o.bg),
          Q = /,([\d.]+)\)$/.exec(o.bg),
          p = B ? parseInt(B[1], 10) / 100 : Q ? parseFloat(Q[1]) : 0.2,
          c = Math.min(0.75, p * 1.6)
        B
          ? ((o.bg = 'color-mix(in srgb, var(--c-up) ' + Math.round(c * 100) + '%, transparent)'),
            (o.fg = c > 0.4 ? '#ffffff' : 'var(--text)'))
          : ((o.bg = 'rgba(229,72,77,' + c.toFixed(2) + ')'), (o.fg = c > 0.3 ? '#ffffff' : 'var(--text)'))
      })
    })
    for (
      var IQ = [
          {
            id: 'c50',
            name: 'Evaluation',
            sub: 'Scored on your Prop mode trades',
            dot: 'pa-dot orange',
            size: Ve,
            closed: perpAccountStartingBalance,
            dayStart: Aa,
            target: Ve * 1.08,
            floor: Ve * 0.9,
            start: 'Sep 24',
            pos: U.positions,
            days: 6,
          },
        ],
        Om = function (l) {
          return l.closed + it(l.pos).upnl
        },
        gt = IQ.filter(function (l) {
          return l.id === (U.ppAcct || 'c50')
        })[0],
        Ln = Om(gt),
        Jl = Ln - gt.size,
        wu = Ln - gt.dayStart,
        VQ = gt.size * 0.05,
        PU = Math.max(0, gt.dayStart - Ln),
        zQ = Math.max(0, VQ - PU),
        qU = gt.dayStart - VQ,
        sl = U.ppRange || 'all',
        Lu = createSeededRandom(hashString(gt.id + sl + 'eq')),
        pv = sl === '1d' ? 24 : sl === '1w' ? 42 : 56,
        VF = sl === '1d' ? gt.dayStart : sl === '1w' ? Ln - (Ln - gt.size) * 0.55 : gt.size,
        _r = [VF],
        Ro = VF,
        ku = 1;
      ku < pv;
      ku++
    )
      ((Ro += (Lu() - 0.43) * (sl === '1d' ? 60 : 260) * (gt.size / 5e4)), _r.push(Ro))
    var Zm = Ln - _r[_r.length - 1]
    _r = _r.map(function (l, o) {
      return l + (Zm * o) / (_r.length - 1)
    })
    for (
      var gi = gt.target || Math.max.apply(null, _r.concat([Ln])) + (Ln - gt.floor) * 0.15,
        Io = gt.floor - (gi - gt.floor) * 0.04,
        WQ = gi + (gi - gt.floor) * 0.04,
        _U = function (l) {
          return 300 - ((l - Io) / (WQ - Io)) * 300
        },
        Cu =
          'M' +
          _r
            .map(function (l, o) {
              return ((o / (_r.length - 1)) * 1e3).toFixed(1) + ' ' + _U(l).toFixed(1)
            })
            .join(' L'),
        fi = function (l) {
          return (_U(l) / 3).toFixed(2)
        },
        iB = '',
        Du = 1;
      Du < 5;
      Du++
    )
      iB += 'M0 ' + Du * 60 + 'H1000'
    var Hl = function (l) {
        return l.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      },
      Pi = []
    ;(gt.target
      ? Pi.push({
          y: fi(gt.target),
          c: 'var(--good)',
          v: gt.target.toLocaleString('en-US'),
          label: 'Pass',
        })
      : Pi.push({
          y: fi(gi),
          c: 'var(--text-3)',
          v: Math.round(gi).toLocaleString('en-US'),
          label: 'High',
        }),
      Pi.push({
        y: fi(qU),
        c: 'var(--warn)',
        v: Math.round(qU).toLocaleString('en-US'),
        label: 'Today’s floor',
      }),
      Pi.push({
        y: fi(gt.floor),
        c: 'var(--bad)',
        v: gt.floor.toLocaleString('en-US'),
        label: 'Max Loss',
      }))
    var OQ = parseFloat(fi(gt.target || gi)),
      Tu = parseFloat(fi(Ln)),
      ZQ = parseFloat(fi(qU)),
      Ym = parseFloat(fi(gt.floor)),
      Gs = [
        {
          top: OQ,
          h: Math.max(0, Tu - OQ),
          c: gt.target ? 'rgba(62,207,142,0.45)' : 'color-mix(in srgb, var(--text) 18%, transparent)',
        },
        {
          top: Tu,
          h: Math.max(0, ZQ - Tu),
          c: 'rgba(233,185,73,0.55)',
        },
        {
          top: ZQ,
          h: Math.max(0, Ym - ZQ),
          c: 'rgba(244,91,79,0.5)',
        },
      ],
      ks
    if (gt.target) {
      var Vo = Math.max(0, Math.min(100, (Jl / (gt.target - gt.size)) * 100)),
        Au = (Math.max(0, gt.size - Ln) / (gt.size - gt.floor)) * 100
      ks = [
        {
          name: 'Profit target',
          value: Vo.toFixed(1) + '%',
          isBar: !0,
          isSegs: !1,
          pct: Vo.toFixed(1),
          c: 'var(--c-up)',
          note: Hl(Math.max(0, gt.target - Ln)) + ' to pass',
          segs: [],
        },
        {
          name: 'Max loss',
          value: Au.toFixed(0) + '%',
          isBar: !0,
          isSegs: !1,
          pct: Au.toFixed(1),
          c: 'var(--bad)',
          note: Hl(Ln - gt.floor) + ' above floor',
          segs: [],
        },
        {
          name: 'Trading days',
          value: gt.days + ' / 5',
          isBar: !1,
          isSegs: !0,
          pct: '100',
          c: '',
          note: gt.days >= 5 ? 'Minimum reached' : 5 - gt.days + ' more needed',
          segs: [0, 1, 2, 3, 4].map(function (l) {
            return {
              c: l < gt.days ? 'var(--good)' : 'var(--active)',
            }
          }),
        },
      ]
    } else {
      var Gm = (Math.max(0, gt.size - Ln) / (gt.size - gt.floor)) * 100
      ks = [
        {
          name: 'Profit this cycle',
          value: Hl(Jl),
          isBar: !0,
          isSegs: !1,
          pct: Math.min(100, (Jl / (gt.size * 0.1)) * 100).toFixed(1),
          c: 'var(--good)',
          note: 'Paid out at 80%',
          segs: [],
        },
        {
          name: 'Max loss',
          value: Gm.toFixed(0) + '%',
          isBar: !0,
          isSegs: !1,
          pct: Gm.toFixed(1),
          c: 'var(--bad)',
          note: Hl(Ln - gt.floor) + ' above floor',
          segs: [],
        },
        {
          name: 'Payout cycle',
          value: '10 / 14 days',
          isBar: !1,
          isSegs: !0,
          pct: '',
          c: '',
          note: 'Payout opens Oct 6',
          segs: [0, 1, 2, 3, 4, 5, 6].map(function (l) {
            return {
              c: l < 5 ? 'var(--good)' : 'var(--active)',
            }
          }),
        },
      ]
    }
    for (
      var zo = 86400 - (Math.floor(U.now / 1e3) % 86400),
        vl = Math.min(100, (PU / VQ) * 100),
        Cs = gt.pos.map(function (l) {
          var o = Et(l.sym, l.venue),
            B = (o - l.entry) * l.qty * (l.side === 'long' ? 1 : -1),
            Q = l.side === 'long' ? l.entry * (1 - 0.9 / l.lev) : l.entry * (1 + 0.9 / l.lev)
          return {
            sym: l.sym,
            logo: logos[l.sym.toLowerCase()],
            sideLabel: l.side === 'long' ? 'Long' : 'Short',
            sideCls: l.side === 'long' ? 'good' : 'down',
            lev: l.lev + 'x',
            size: formatQuantity(l.qty),
            pnl: (B >= 0 ? '+' : '-') + Hl(Math.abs(B)),
            pnlCls: B >= 0 ? 'good' : 'bad',
            liqAway: ((Math.abs(o - Q) / o) * 100).toFixed(1) + '%',
          }
        }),
        KU = gt.pos.reduce(function (l, o) {
          return l + (Et(o.sym, o.venue) - o.entry) * o.qty * (o.side === 'long' ? 1 : -1)
        }, 0),
        Eu = 0,
        rB = Math.max(0, Math.min(100, (Jl / (gt.size * 0.08)) * 100)),
        Kr = Hl(Ln).split('.'),
        _t = {
          accts: IQ.map(function (l) {
            var o = l.id === gt.id
            return {
              name: l.name,
              sub: l.sub,
              dotCls: l.dot,
              eq: Hl(Om(l)),
              cls: 'pa' + (o ? ' is-on' : ''),
              selected: o ? 'true' : 'false',
              pick: function () {
                s.setState({
                  ppAcct: l.id,
                })
              },
            }
          }),
          newOpen: !!U.ppNew,
          newOpenStr: U.ppNew ? 'true' : 'false',
          toggleNew: function () {
            s.setState({
              ppNew: !U.ppNew,
            })
          },
          eqWhole: Kr[0],
          eqCents: Kr[1],
          start: gt.start,
          totalText: (Jl >= 0 ? '+' : '-') + Hl(Math.abs(Jl)) + ' (' + ((Jl / gt.size) * 100).toFixed(2) + '%)',
          totalCls: Jl >= 0 ? 'good' : 'bad',
          todayText: (wu >= 0 ? '+' : '-') + Hl(Math.abs(wu)),
          todayCls: wu >= 0 ? 'good' : 'bad',
          ranges: [
            ['1d', '1D'],
            ['1w', '1W'],
            ['all', 'All'],
          ].map(function (l) {
            var o = sl === l[0]
            return {
              label: l[1],
              cls: o ? 'is-active' : '',
              pressed: o ? 'true' : 'false',
              pick: function () {
                s.setState({
                  ppRange: l[0],
                })
              },
            }
          }),
          grid: iB,
          line: Cu,
          area: Cu + ' L1000 300 L0 300 Z',
          targetLine: gt.target ? 'M0 ' + _U(gt.target).toFixed(1) + 'H1000' : 'M0 0',
          maxLine: 'M0 ' + _U(gt.floor).toFixed(1) + 'H1000',
          dayLine: 'M820 ' + _U(qU).toFixed(1) + 'H1000',
          curY: fi(Ln),
          curShort: Math.round(Ln).toLocaleString('en-US'),
          segs: Gs,
          marks: Pi,
          x:
            sl === '1d'
              ? [
                  {
                    t: '00:00',
                  },
                  {
                    t: '08:00',
                  },
                  {
                    t: '16:00',
                  },
                  {
                    t: 'Now',
                  },
                ]
              : sl === '1w'
                ? [
                    {
                      t: 'Sep 26',
                    },
                    {
                      t: 'Sep 28',
                    },
                    {
                      t: 'Sep 30',
                    },
                    {
                      t: 'Today',
                    },
                  ]
                : [
                    {
                      t: gt.start,
                    },
                    {
                      t: gt.id === 'c50' ? 'Sep 27' : 'Sep 10',
                    },
                    {
                      t: gt.id === 'c50' ? 'Sep 30' : 'Sep 21',
                    },
                    {
                      t: 'Today',
                    },
                  ],
          objs: ks,
          resetIn: Math.floor(zo / 3600) + 'h ' + padTwoDigits(Math.floor((zo % 3600) / 60)) + 'm',
          gaugeUsed: vl.toFixed(1) + ' 100',
          usedOpacity: vl > 0.5 ? '1' : '0',
          gaugeRest: '0 ' + (vl + 1.5).toFixed(1) + ' 100 0',
          dailyLeft: '$' + Hl(zQ),
          dailyLimit: Math.round(VQ).toLocaleString('en-US'),
          pos: Cs,
          noPos: Cs.length === 0,
          posTotal: (KU >= 0 ? '+' : '-') + Hl(Math.abs(KU)),
          posTotalCls: KU >= 0 ? 'good' : 'bad',
          payout: '$' + Hl(Eu * 0.8),
          payProfit: '$' + Hl(Eu),
          payDate: 'Oct 6',
          payDays: 4,
          rewardStatus: rB >= 100 ? 'Unlocked' : 'Locked',
          rewardCta: rB >= 100 ? 'Claim funded account' : 'Unlocks at +8%, ' + Math.round(rB) + '% there',
        },
        _a = Os > 0 ? Os : Id,
        Pn = Math.min(U.lev, C.max),
        zF = rm.map(function (l, o) {
          var B = ie[l.vid],
            Q = ts[B.id],
            p = wn ? Q.asks[0].p : Q.bids[0].p,
            c = simulateMarketFill(wn ? Q.asks : Q.bids, _a, wn),
            v = c.qty ? c.filled / c.qty : p,
            j = wn ? v * (1 - 0.9 / Pn) : v * (1 + 0.9 / Pn),
            b = (Math.abs(v - p) / p) * 1e4,
            D = B.fund * 24 * 365
          return {
            rank: o + 1,
            vid: B.id,
            name: B.name,
            logo: B.logo,
            isBest: o === 0,
            fill: '$' + formatPrice(v),
            delta: o === 0 ? 'Best price' : l.cost === 'Not enough depth' ? 'Not enough depth' : l.cost + ' more',
            deltaCls: o === 0 ? 'good' : l.costCls === 'bad' ? 'bad' : 'muted',
            fee: Os > 0 ? formatUsd(c.fees) : B.fee.toFixed(3) + '%',
            funding: (D >= 0 ? '+' : '') + D.toFixed(1) + '%',
            liq: '$' + formatPrice(j),
            slip: b.toFixed(1) + ' bps',
            selected: l.isSel ? 'true' : 'false',
            cls: 'vopt' + (l.isSel ? ' is-sel' : ''),
            isSel: l.isSel,
            pick: l.pick,
          }
        }),
        WF = !!U.qOpen,
        Wo =
          zF.filter(function (l) {
            return l.isSel
          })[0] || zF[0],
        Mi = {
          selName: Wo.name,
          selLogo: Wo.logo,
          selIsBest: Wo.isBest,
          selList: zF.filter(function (l) {
            return l.isSel
          }),
          all: zF,
          open: WF,
          cls: 'quotes' + (WF ? ' is-open' : ''),
          popSub:
            Os > 0 ? 'For your ' + formatUsd(Os).replace('.00', '') + (wn ? ' long' : ' short') : 'For a $1,000 order',
          count: zF.length,
          openStr: WF ? 'true' : 'false',
          toggle: function () {
            s.setState({
              qOpen: !U.qOpen,
            })
          },
          headText: Os > 0 ? 'Best quote found' : 'Quotes for a $1,000 order',
        },
        qi = (C.price * C.chg) / (100 + C.chg),
        oB = w
          ? [
              {
                label: 'Price',
                value: formatPrice(Nn),
                cls: ha(C.sym),
              },
              {
                label: '24h Change',
                value:
                  (qi >= 0 ? '+' : '-') +
                  (Math.abs(qi) >= 1
                    ? Math.abs(qi).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : formatPrice(Math.abs(qi))) +
                  ' / ' +
                  (C.chg >= 0 ? '+' : '') +
                  C.chg.toFixed(2) +
                  '%',
                cls: C.chg >= 0 ? '' : 'down',
              },
              {
                label: '24h High',
                value: formatPrice(J0),
                cls: '',
              },
              {
                label: '24h Low',
                value: formatPrice(Ca),
                cls: '',
              },
              {
                label: '24h Volume',
                value: '$' + formatCompact((Qi * Fe.mul) / Vi),
                cls: '',
              },
              {
                label: 'Taker Fee',
                value: Fe.fee.toFixed(2) + '%',
                cls: '',
              },
            ]
          : [
              {
                label: 'Mark',
                value: formatPrice(Nn * 0.99998),
                cls: ha(C.sym),
              },
              {
                label: 'Index',
                value: formatPrice(C.price * 0.99991),
                cls: '',
              },
              {
                label: '24h Change',
                value:
                  (qi >= 0 ? '+' : '-') +
                  (Math.abs(qi) >= 1
                    ? Math.abs(qi).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : formatPrice(Math.abs(qi))) +
                  ' / ' +
                  (C.chg >= 0 ? '+' : '') +
                  C.chg.toFixed(2) +
                  '%',
                cls: C.chg >= 0 ? '' : 'down',
              },
              {
                label: '24h Volume',
                value: '$' + formatCompact((Qi * Fe.mul) / Vi),
                cls: '',
              },
              {
                label: 'Open Interest',
                value: '$' + formatCompact((FQ * Fe.mul) / Vi),
                cls: '',
              },
              {
                label: 'Funding / Next',
                value: Fe.fund.toFixed(4) + '% / ' + su,
                cls: '',
              },
            ],
        Jm = [],
        Za = Math.floor(U.now / 700),
        Oo = Za;
      Jm.length < 22 && Oo > Za - 400;
      Oo--
    ) {
      var FB = createSeededRandom(hashString(C.sym + Fe.id + 't' + Oo))
      if (!(FB() < 0.45)) {
        var Ru = FB() < 0.52,
          Hm = Math.floor(FB() * 3),
          hu = (Ru ? ma.asks[Hm].p : ma.bids[Hm].p) * (1 - (Za - Oo) * 4e-6 * (Ru ? 1 : -1)),
          Xm = new Date(Oo * 700)
        Jm.push({
          price: formatPrice(hu),
          size: Hd(200 + FB() * 9e3, hu),
          time:
            padTwoDigits(Xm.getUTCHours()) +
            ':' +
            padTwoDigits(Xm.getUTCMinutes()) +
            ':' +
            padTwoDigits(Xm.getUTCSeconds()),
          cls: (Ru ? '' : 'down') + (Oo === Za || Oo === Za - 1 ? ' tr-new' : ''),
        })
      }
    }
    var Iu = ma.asks[0].p - ma.bids[0].p,
      YQ = w && !k ? $e * Nn : ys,
      Pm = YQ > 0 ? Math.max(0, Math.min(100, Math.round((rr / YQ) * 100))) : 0,
      ll = k ? ma.asks[0].p : ma.bids[0].p,
      qn = DU ? (Math.abs(Xn.filled / Xn.qty - ll) / ll) * 1e4 : 0,
      OF = function (l) {
        return l.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      },
      GQ = function (l) {
        return (l >= 0 ? '+' : '-') + OF(Math.abs(l))
      },
      Vu = [
        {
          asset: 'USDC',
          logo: logos.usdc,
          amount: OF(xa),
          value: OF(xa),
          avail: OF(xa - Wa.margin),
          used: OF(Wa.margin),
          upnl: GQ(Wa.upnl),
          upnlCls: Wa.upnl >= 0 ? '' : 'down',
        },
      ].concat(
        or.map(function (l) {
          return {
            asset: l.sym,
            logo: l.logo,
            amount: l.qtyN,
            value: l.valN,
            avail: l.qtyN,
            used: '-',
            upnl: l.pnlN,
            upnlCls: l.pl >= 0 ? '' : 'down',
          }
        }),
      ),
      JQ = []
    ;((w ? [] : xm).forEach(function (l) {
      for (var o = ie[l.venue], B = Et(l.sym, l.venue), Q = l.side === 'long' ? 1 : -1, p = 0; p < 48; p++) {
        var c = new Date(Date.UTC(2026, 9, 2, 12) - p * 36e5),
          v = ['Sep', 'Oct'][c.getUTCMonth() - 8] + ' ' + c.getUTCDate() + ', ' + padTwoDigits(c.getUTCHours()) + ':00',
          j = ((-Q * o.fund) / 100) * B * l.qty * (0.7 + ((p * 37) % 11) / 18)
        JQ.push({
          ts: c.getTime(),
          time: v,
          sym: l.sym,
          logo: logos[l.sym.toLowerCase()],
          venueLogo: o.logo,
          venueName: o.name,
          sideLabel: l.side === 'long' ? 'Long' : 'Short',
          dirPath: l.side === 'long' ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6',
          sideCls: l.side,
          size: formatQuantity(l.qty) + ' ' + l.sym,
          rate: o.fund.toFixed(4) + '%',
          pay: formatSignedUsd(j),
          payCls: j >= 0 ? '' : 'down',
        })
      }
    }),
      JQ.sort(function (l, o) {
        return o.ts - l.ts
      }))
    for (
      var Ni = du.map(function (l) {
          return {
            time: l.time,
            sym: l.sym,
            logo: logos[l.sym.toLowerCase()],
            venueLogo: ie[l.venue].logo,
            venueName: ie[l.venue].name,
            type: 'Market',
            sideLabel: l.side === 'long' ? 'Buy' : 'Sell',
            sideCls: l.side,
            price: '$' + formatPrice(l.price),
            amount: formatQuantity(l.qty) + ' ' + l.sym,
            filled: '100%',
            status: 'Filled',
            statusCls: 'st-ok',
          }
        }),
        $U = Ni.length - 4;
      $U > 6;
      $U -= 7
    ) {
      var zu = Ni[$U]
      Ni.splice(
        $U,
        0,
        Object.assign({}, zu, {
          type: 'Limit',
          price: '$' + formatPrice(parseFloat(zu.price.replace(/[$,]/g, '')) * 0.985),
          filled: '0%',
          status: 'Cancelled',
          statusCls: 'st-x',
        }),
      )
    }
    R &&
      Ni.splice(1, 0, {
        time: 'Oct 2, 03:40',
        sym: 'ETH',
        logo: logos.eth,
        venueLogo: ie.lighter.logo,
        venueName: 'Lighter',
        type: 'Limit',
        sideLabel: 'Buy',
        sideCls: 'long',
        price: '$1,950.00',
        amount: '2 ETH',
        filled: '0%',
        status: 'Cancelled',
        statusCls: 'st-x',
      })
    var qm = Math.floor(((U.dockOpen ? U.dockH : 46) - 44 - 34 - 52) / 44),
      vv = Math.max(5, Math.min(25, qm)),
      Wu = U.pgSize && U.pgSize !== 'auto' ? U.pgSize : vv,
      Ou = !!U.pgMkt,
      Zu = function (l, o) {
        var B = Ou
            ? l.filter(function (W) {
                return W.sym === C.sym
              })
            : l,
          Q = B.length,
          p = Math.max(1, Math.ceil(Q / Wu)),
          c = Math.min(p, Math.max(1, (U.pg && U.pg[o]) || 1)),
          v = function (W) {
            return function () {
              var S = Object.assign({}, U.pg)
              ;((S[o] = W),
                s.setState({
                  pg: S,
                }))
            }
          },
          j = [1, p, c - 1, c, c + 1]
        ;(c <= 3 && j.push(2, 3, 4), c >= p - 2 && j.push(p - 1, p - 2, p - 3))
        var b = j
            .filter(function (W, S) {
              return W >= 1 && W <= p && j.indexOf(W) === S
            })
            .sort(function (W, S) {
              return W - S
            }),
          D = []
        b.forEach(function (W, S) {
          ;(S > 0 &&
            W - b[S - 1] > 1 &&
            D.push({
              isGap: !0,
              isNum: !1,
              label: '',
              cls: '',
              cur: 'false',
              pick: null,
            }),
            D.push({
              isGap: !1,
              isNum: !0,
              label: String(W),
              cls: 'pg-num' + (W === c ? ' is-on' : ''),
              cur: W === c ? 'page' : 'false',
              pick: v(W),
            }))
        })
        var L = Q ? (c - 1) * Wu + 1 : 0,
          T = Math.min(Q, c * Wu)
        return {
          rows: B.slice(L ? L - 1 : 0, T),
          pager: {
            show: !0,
            empty: Q === 0,
            emptyText: Ou ? 'Nothing on ' + C.sym + ee + ' yet.' : 'Nothing here yet.',
            label: Q ? L + ' to ' + T + ' of ' + Q : '0 results',
            pages: D,
            prev: v(Math.max(1, c - 1)),
            next: v(Math.min(p, c + 1)),
            prevDis: c <= 1,
            nextDis: c >= p,
            mktOn: Ou,
            mktLabel: C.sym + ee + ' only',
            toggleMkt: function () {
              s.setState({
                pgMkt: !U.pgMkt,
                pg: {},
              })
            },
            sizes: [
              ['auto', 'Fit'],
              [25, '25'],
              [50, '50'],
            ].map(function (W) {
              var S = (U.pgSize || 'auto') === W[0]
              return {
                label: W[1],
                cls: S ? 'is-active' : '',
                pressed: S ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    pgSize: W[0],
                    pg: {},
                  })
                },
              }
            }),
          },
        }
      },
      jv = RU.slice(0, 20),
      _m = Zu(RU, 'history'),
      Yu = Zu(JQ, 'funding'),
      Km = Zu(Ni, 'ohist'),
      tx =
        U.ptab === 'history'
          ? _m.pager
          : U.ptab === 'funding'
            ? Yu.pager
            : U.ptab === 'ohist'
              ? Km.pager
              : {
                  show: !1,
                  pages: [],
                  sizes: [],
                },
      _i = (U.sq || '').trim().toLowerCase(),
      jl = U.stab || 'all',
      ZF = function (l) {
        return Object.assign(
          {
            srch: !1,
            sq: '',
            sIdx: 0,
            sMore: null,
          },
          l || {},
        )
      },
      Br = function (l) {
        return !_i || String(l).toLowerCase().indexOf(_i) > -1
      },
      $m = activeVenues
        .filter(function (l) {
          return _i && l.name.toLowerCase().indexOf(_i) > -1
        })
        .map(function (l) {
          return l.id
        }),
      xv = activeMarkets
        .filter(function (l) {
          return (
            Br(l.sym) ||
            Br(l.name) ||
            Br(l.cat) ||
            ($m.length &&
              (!l.venues ||
                l.venues.some(function (o) {
                  return $m.indexOf(o) > -1
                })))
          )
        })
        .sort(function (l, o) {
          return (
            (_i &&
              (l.sym.toLowerCase().indexOf(_i) === 0 ? -1 : 0) - (o.sym.toLowerCase().indexOf(_i) === 0 ? -1 : 0)) ||
            parseCompactUsd(o.vol) - parseCompactUsd(l.vol)
          )
        }),
      ep = {
        US30: [2026, 8, 28],
        USDJPY: [2026, 8, 24],
        WTI: [2026, 8, 19],
        GBPUSD: [2026, 8, 12],
        AAPL: [2026, 8, 5],
        TSLA: [2026, 7, 29],
        NVDA: [2026, 7, 22],
        XAU: [2026, 7, 14],
        SUI: [2026, 6, 2],
        HYPE: [2026, 5, 20],
      },
      Gu = function (l) {
        var o = ep[l]
        return o ? Date.UTC(o[0], o[1], o[2]) : Date.UTC(2025, 0, 15)
      },
      tp = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      HQ = xv.map(function (l) {
        var o = Co(l).fund
        return {
          kind: 'market',
          logo: logos[l.sym.toLowerCase()],
          title: l.sym + ee,
          hasTag: R,
          tag: l.max + 'x',
          sub: l.name + ', ' + l.cat,
          mk: l,
          c1: '$' + formatPrice(l.price),
          c1sub: formatChangeArrow(l.chg),
          c1subCls: l.chg >= 0 ? 'up' : 'down',
          c2: l.vol,
          c3: l.oi,
          c4: (o >= 0 ? '+' : '') + o.toFixed(4) + '%',
          c4Cls: o >= 0 ? '' : 'down',
          open: function () {
            ;(s.setState(ZF()), Me(l.sym)())
          },
        }
      }),
      Ju = activeVenues
        .filter(function (l) {
          var o = qt[l.id]
          return Br(l.name) || Br(o.type) || Br(o.chain)
        })
        .map(function (l) {
          var o = qt[l.id],
            B = aB.filter(function (Q) {
              return Q.name === l.name
            })[0]
          return {
            kind: 'venue',
            logo: l.logo,
            title: l.name,
            hasTag: !0,
            tag: o.type,
            sub: o.chain + ', ' + B.markets + ' markets',
            c1: B.vol,
            c1sub: '24h volume',
            c1subCls: 'muted',
            c2: B.oi,
            c3: B.fMin + ' to ' + B.fMax,
            c4: B.lat,
            c4Cls: o.ok ? '' : 'down',
            open: function () {
              s.setState(
                ZF({
                  screen: 'watch',
                  wview: 'exchanges',
                  watchOpen: null,
                }),
              )
            },
          }
        }),
      YF = Pa.filter(function (l) {
        return Br(l.sym) || Br(l.venueName) || Br(l.sideLabel)
      }).map(function (l) {
        return {
          kind: 'position',
          logo: l.logo,
          title: l.sym + '-PERP',
          hasTag: !0,
          tag: l.levText,
          sub: l.sideLabel + ' on ' + l.venueName,
          c1: l.pnlText,
          c1sub: l.roeText,
          c1subCls: l.pnlCls,
          c1Cls: l.pnlCls,
          c2: l.sizeText,
          c3: l.valueText,
          c4: l.liqText,
          c4Cls: '',
          open: function () {
            ;(s.setState(ZF()), Me(l.sym, l.venueId)())
          },
        }
      }),
      gv = function (l, o) {
        return U.sMore === l || _i ? 50 : o
      },
      Zo = [],
      Qr = function (l, o, B, Q, p) {
        if (Q.length) {
          var c = jl === 'all' ? gv(l, p) : 50
          Zo.push({
            key: l,
            title: o,
            h1: B[0],
            h2: B[1],
            h3: B[2],
            h4: B[3],
            items: Q.slice(0, c),
            hasMore: Q.length > c,
            moreText: 'Show all ' + Q.length,
            more: function () {
              s.setState({
                sMore: l,
              })
            },
          })
        }
      },
      XQ = function (l, o) {
        return HQ.slice().sort(function (B, Q) {
          return (l(Q.mk) - l(B.mk)) * o
        })
      },
      Hu = XQ(function (l) {
        return l.chg
      }, 1).filter(function (l) {
        return l.mk.chg > 0
      }),
      fv = XQ(function (l) {
        return l.chg
      }, -1).filter(function (l) {
        return l.mk.chg < 0
      }),
      ap = HQ.filter(function (l) {
        return ep[l.mk.sym]
      })
        .sort(function (l, o) {
          return Gu(o.mk.sym) - Gu(l.mk.sym)
        })
        .map(function (l) {
          var o = new Date(Gu(l.mk.sym))
          return Object.assign({}, l, {
            sub: l.mk.name + ', listed ' + tp[o.getUTCMonth()] + ' ' + o.getUTCDate(),
          })
        }),
      np = XQ(function (l) {
        return parseCompactUsd(l.vol)
      }, 1),
      sp = XQ(function (l) {
        return parseCompactUsd(l.oi)
      }, 1),
      ed = ['Price', '24h Volume', 'Open Interest', 'Funding, 1h']
    ;((jl === 'all' || jl === 'markets') && Qr('markets', _i ? 'Markets' : 'Most traded markets', ed, HQ, 5),
      jl === 'gainers' && Qr('gainers', 'Top gainers, 24h', ed, Hu, 50),
      jl === 'losers' && Qr('losers', 'Top losers, 24h', ed, fv, 50),
      jl === 'new' && Qr('new', 'Newly listed', ed, ap, 50),
      jl === 'volume' && Qr('volume', 'Top volume, all venues combined', ed, np, 50),
      jl === 'oi' && Qr('oi', 'Top open interest, all venues combined', ed, sp, 50),
      (jl === 'all' || jl === 'venues') &&
        Qr('venues', 'Venues', ['24h Volume', 'Open Interest', 'Funding Range, APR', 'Latency'], Ju, 3),
      (jl === 'all' || jl === 'positions') &&
        Qr('positions', 'Your positions', ['PnL', 'Size', 'Value', 'Liq. price'], YF, 3))
    var PQ = [],
      lp = U.sIdx || 0
    ;(Zo.forEach(function (l) {
      l.items.forEach(function (o) {
        ;((o.cls = 'sr-row' + (PQ.length === lp ? ' is-active' : '')), PQ.push(o))
      })
    }),
      (s._sItems = PQ))
    var Mv = {
        isOpen: !!U.srch,
        openStr: U.srch ? 'true' : 'false',
        q: U.sq || '',
        kbd: typeof navigator < 'u' && /Mac|iPhone|iPad/.test(navigator.platform || '') ? '⌘K' : 'Ctrl K',
        open: function () {
          s.setState({
            srch: !0,
            sq: '',
            sIdx: 0,
            sMore: null,
            profile: !1,
            drawer: !1,
          })
        },
        close: function () {
          s.setState(ZF())
        },
        onQ: function (l) {
          s.setState({
            sq: l.target.value,
            sIdx: 0,
            sMore: null,
          })
        },
        tabs: [
          ['all', 'All', HQ.length + Ju.length + YF.length],
          ['markets', 'Markets', HQ.length],
          ['gainers', 'Top gainers', Hu.length],
          ['losers', 'Top losers', fv.length],
          ['new', 'Newly listed', ap.length],
          ['volume', 'Top volume', np.length],
          ['oi', 'Top OI', sp.length],
          ['venues', 'Venues', Ju.length],
          ['positions', 'Positions', YF.length],
        ].map(function (l) {
          var o = jl === l[0]
          return {
            label: l[1],
            count: String(l[2]),
            cls: 'st-tab' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                stab: l[0],
                sIdx: 0,
                sMore: null,
              })
            },
          }
        }),
        showQuick: !_i && jl === 'all',
        quick: [
          {
            label: 'Biggest Movers',
            sub: 'Sorted by 24h change',
            go: function () {
              s.setState(
                ZF({
                  screen: 'watch',
                  wview: 'markets',
                  wsort: 'chg',
                  wdir: -1,
                  watchOpen: null,
                }),
              )
            },
          },
          {
            label: 'Funding Opportunities',
            sub: 'Best carry by market',
            go: function () {
              s.setState(
                ZF({
                  screen: 'watch',
                  wview: 'funding',
                  watchOpen: null,
                }),
              )
            },
          },
          {
            label: 'Venue Health',
            sub: 'Feeds and latency',
            go: function () {
              s.setState(
                ZF({
                  screen: 'watch',
                  wview: 'exchanges',
                  watchOpen: null,
                }),
              )
            },
          },
        ].filter(function (l) {
          return !l.hide
        }),
        sections: Zo,
        empty: !!_i && PQ.length === 0,
      },
      Ki = w && U.cv === 'funding' ? 'price' : U.cv || 'price'
    Ki === 'socials' && (Ki = 'price')
    var ip = [
        ['price', 'Chart'],
        ['depth', 'Depth'],
        ['funding', 'Funding'],
      ]
        .filter(function (l) {
          return R || l[0] !== 'funding'
        })
        .map(function (l) {
          var o = Ki === l[0]
          return {
            label: l[1],
            cls: 'cv-tab' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                cv: l[0],
                dzHov: null,
                fzHov: null,
              })
            },
          }
        }),
      rp = function (l) {
        return function (o) {
          var B = o.currentTarget,
            Q = B.getBoundingClientRect(),
            p = o.touches && o.touches[0] ? o.touches[0].clientX : o.clientX,
            c = {}
          ;((c[l] = Math.max(0, Math.min(1, (p - Q.left) / Q.width))), s.setState(c))
        }
      },
      op = function (l) {
        return function () {
          var o = {}
          ;((o[l] = null), s.setState(o))
        }
      },
      Fp = U.dzPct || 0.2,
      cr = (ma.asks[0].p + ma.bids[0].p) / 2,
      $i = cr * (1 - Fp / 100),
      Yo = cr * (1 + Fp / 100),
      Xu = function (l, o) {
        for (
          var B = l.map(function (j) {
              return {
                p: j.p,
                usd: j.usd,
              }
            }),
            Q = createSeededRandom(hashString(C.sym + Fe.id + 'dz' + o)),
            p = Math.abs(B[B.length - 1].p - B[0].p) / Math.max(1, B.length - 1) || cr * 1e-4;
          o < 0 ? B[B.length - 1].p > $i : B[B.length - 1].p < Yo;
        ) {
          var c = B[B.length - 1]
          if (
            (B.push({
              p: c.p + o * p * (0.6 + Q() * 0.9),
              usd: c.usd * (0.7 + Q() * 0.9) + cr * 0.02 * Q() * Fe.mul,
            }),
            B.length > 400)
          )
            break
        }
        var v = 0
        return B.map(function (j) {
          return (
            (v += j.usd),
            {
              p: j.p,
              usd: j.usd,
              cum: v,
            }
          )
        })
      },
      Nv = Xu(ma.bids, -1),
      yv = Xu(ma.asks, 1),
      $r = Nv.filter(function (l) {
        return l.p >= $i
      }),
      eo = yv.filter(function (l) {
        return l.p <= Yo
      }),
      UB = Math.max($r.length ? $r[$r.length - 1].cum : 1, eo.length ? eo[eo.length - 1].cum : 1) * 1.08,
      td = function (l) {
        return ((l - $i) / (Yo - $i)) * 1e3
      },
      dB = function (l) {
        return 300 - (l / UB) * 285
      },
      Go = function (l, o) {
        if (!l.length)
          return {
            line: 'M0 0',
            area: 'M0 0',
          }
        var B = 'M' + td(l[0].p).toFixed(1) + ' 300'
        return (
          l.forEach(function (Q, p) {
            B += 'V' + dB(Q.cum).toFixed(1)
            var c = p < l.length - 1 ? td(l[p + 1].p) : td(o)
            B += 'H' + c.toFixed(1)
          }),
          {
            line: B,
            area: B + 'V300Z',
          }
        )
      },
      Pu = Go($r, $i),
      qu = Go(eo, Yo),
      qQ =
        chartTimeframes.filter(function (l) {
          return l.id === U.tf
        })[0] || chartTimeframes[1],
      Up = createSeededRandom(hashString(C.sym + Fe.id + 'avg' + qQ.id)),
      dp = 0.75 + Up() * 0.55,
      bv = 0.75 + Up() * 0.55,
      _u = function (l, o) {
        return l.map(function (B, Q) {
          return {
            p: B.p,
            usd: B.usd,
            cum: B.cum * (o + Math.sin(Q * 0.7 + o * 5) * 0.06),
          }
        })
      },
      ad = _u($r, dp),
      BB = _u(eo, bv)
    ;((UB = Math.max(
      UB,
      (ad.length ? ad[ad.length - 1].cum : 0) * 1.08,
      (BB.length ? BB[BB.length - 1].cum : 0) * 1.08,
    )),
      (Pu = Go($r, $i)),
      (qu = Go(eo, Yo)))
    var Sv = Go(ad, $i),
      nd = Go(BB, Yo),
      Bp = qQ.range.replace('in the ', ''),
      Ku = (1 / dp - 1) * 100,
      $u = (1 / bv - 1) * 100,
      sd = U.dzHov,
      Qp = {
        hov: !1,
      }
    if (sd != null && Ki === 'depth') {
      var Jo = $i + sd * (Yo - $i),
        _Q = Jo < cr,
        eh = _Q
          ? $r.filter(function (l) {
              return l.p >= Jo
            })
          : eo.filter(function (l) {
              return l.p <= Jo
            }),
        cp = eh.length ? eh[eh.length - 1].cum : 0,
        KQ = _Q
          ? ad.filter(function (l) {
              return l.p >= Jo
            })
          : BB.filter(function (l) {
              return l.p <= Jo
            }),
        ls = KQ.length ? KQ[KQ.length - 1].cum : 0
      Qp = {
        tAvg: '$' + formatCompact(ls),
        hov: !0,
        hx: (sd * 100).toFixed(2),
        hy: (dB(cp) / 3).toFixed(2),
        hc: _Q ? 'var(--text)' : '#d7303a',
        tSide: _Q ? 'Bids' : 'Asks',
        tPrice: formatPrice(Jo),
        tTotal: '$' + formatCompact(cp),
        tDist: (((Jo - cr) / cr) * 100).toFixed(3) + '%',
        tipY: Math.min(60, Math.max(4, dB(cp) / 3 - 30)).toFixed(1),
        tipCls: 'cz-tip' + (sd > 0.62 ? ' left' : ''),
      }
    }
    for (
      var ms = Object.assign(
          {
            mid: formatPrice(cr),
            spread: (((ma.asks[0].p - ma.bids[0].p) / cr) * 1e4).toFixed(1) + ' bps',
            bidTot: '$' + formatCompact($r.length ? $r[$r.length - 1].cum : 0),
            askTot: '$' + formatCompact(eo.length ? eo[eo.length - 1].cum : 0),
            tfLabel: Bp,
            avgBid: Sv.line,
            avgAsk: nd.line,
            avgLabel: 'Average over the ' + Bp,
            vsB: (Ku >= 0 ? '+' : '') + Ku.toFixed(0) + '%',
            vsBCls: Ku >= 0 ? '' : 'down',
            vsA: ($u >= 0 ? '+' : '') + $u.toFixed(0) + '%',
            vsACls: $u >= 0 ? '' : 'down',
            grid: 'M0 75H1000M0 150H1000M0 225H1000M250 0V300M750 0V300',
            bidLine: Pu.line,
            bidArea: Pu.area,
            askLine: qu.line,
            askArea: qu.area,
            midLine: 'M500 0V300',
            yt: [1, 0.66, 0.33].map(function (l) {
              return {
                y: (dB(UB * l) / 3).toFixed(1),
                label: '$' + formatCompact(UB * l),
              }
            }),
            xt: [0, 0.25, 0.5, 0.75, 1].map(function (l) {
              return {
                x: (l * 100).toFixed(1),
                t: formatPrice($i + l * (Yo - $i)),
              }
            }),
            ranges: [0.1, 0.2, 0.5, 1].map(function (l) {
              var o = Fp === l
              return {
                label: '±' + l + '%',
                cls: o ? 'is-active' : '',
                pressed: o ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    dzPct: l,
                    dzHov: null,
                  })
                },
              }
            }),
            move: rp('dzHov'),
            leave: op('dzHov'),
          },
          Qp,
        ),
        th =
          chartTimeframes.filter(function (l) {
            return l.id === U.tf
          })[0] || chartTimeframes[1],
        yi = {
          '15m': {
            n: 24,
            ms: 36e5,
            win: 'Last 24 hours, hourly',
          },
          '1H': {
            n: 96,
            ms: 36e5,
            win: 'Last 4 days, hourly',
          },
          '4H': {
            n: 90,
            ms: 144e5,
            win: 'Last 15 days, 4h average',
          },
          '1D': {
            n: 90,
            ms: 864e5,
            win: 'Last 3 months, daily average',
          },
          '1W': {
            n: 78,
            ms: 6048e5,
            win: 'Last 18 months, weekly average',
          },
        }[th.id],
        bi = yi.n,
        ld = createSeededRandom(hashString(C.sym + Fe.id + 'fz' + th.id)),
        QB = Math.sqrt(yi.ms / 36e5),
        ur = Fe.fund * (C.chg >= 0 ? 1 : -0.6),
        Ho = [],
        $Q = ur * 0.5,
        il = [],
        id = C.price * (1 - (C.chg / 100) * Math.min(4, (bi * yi.ms) / 864e5) * 0.3),
        TF = 0;
      TF < bi;
      TF++
    )
      (($Q += (ur - $Q) * 0.06 + ((ld() - 0.5) * Math.abs(ur) * 0.9) / Math.max(1, QB * 0.6)),
        ld() < 0.014 && ($Q += ((ld() < 0.5 ? -1 : 1) * Math.abs(ur) * (3 + ld() * 5)) / Math.max(1, QB * 0.5)),
        Ho.push($Q),
        (id *= 1 + (ld() - 0.5) * th.vol * 1.6),
        il.push(id))
    Ho[bi - 1] = ur
    var up = C.price - il[bi - 1]
    il = il.map(function (l, o) {
      return l + (up * o) / (bi - 1)
    })
    var Xl = Math.max(0, Math.max.apply(null, Ho)),
      Pl = Math.min(0, Math.min.apply(null, Ho))
    Xl === 0 && Pl === 0 && (Xl = 0.001)
    var hp = (Xl - Pl) * 0.08,
      GF = Xl > 0 ? Xl + hp : 0,
      rd = Pl < 0 ? Pl - hp : 0,
      JF = function (l) {
        return 10 + ((GF - l) / (GF - rd)) * 280
      },
      cB = JF(0).toFixed(1),
      mp = Math.max(Math.abs(GF), Math.abs(rd)),
      uB = Math.min.apply(null, il),
      ec = Math.max.apply(null, il),
      wv = function (l) {
        return 280 - ((l - uB) / (ec - uB || 1)) * 260
      },
      Xo = 1e3 / bi,
      pp = '',
      tc = ''
    Ho.forEach(function (l, o) {
      var B = (o * Xo).toFixed(2),
        Q = (o * Xo + Math.max(0.6, Xo * 0.86)).toFixed(2),
        p = JF(l).toFixed(1)
      l >= 0
        ? (pp += 'M' + B + ' ' + cB + 'V' + p + 'H' + Q + 'V' + cB + 'Z')
        : (tc += 'M' + B + ' ' + cB + 'V' + p + 'H' + Q + 'V' + cB + 'Z')
    })
    var vp =
        'M' +
        il
          .map(function (l, o) {
            return ((o + 0.5) * Xo).toFixed(1) + ' ' + wv(l).toFixed(1)
          })
          .join(' L'),
      jp = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      Lv = Math.floor(U.now / yi.ms) * yi.ms,
      to = function (l, o) {
        var B = new Date(Lv - (bi - 1 - l) * yi.ms)
        return jp[B.getUTCMonth()] + ' ' + B.getUTCDate() + (o ? ', ' + padTwoDigits(B.getUTCHours()) + ':00' : '')
      },
      HF = function (l, o) {
        return (l >= 0 ? '+' : '') + l.toFixed(o) + '%'
      },
      xp = U.fzHov,
      gp = {
        hov: !1,
      }
    if (xp != null && Ki === 'funding') {
      var Si = Math.min(bi - 1, Math.floor(xp * bi)),
        hB = Ho[Si]
      gp = {
        hov: !0,
        hx: (((Si + 0.5) / bi) * 100).toFixed(2),
        hpy: (wv(il[Si]) / 3).toFixed(2),
        tDate: to(Si, yi.ms < 864e5) + (yi.ms < 864e5 ? ' UTC' : yi.ms > 864e5 ? ' week' : ''),
        tRateLabel: yi.ms > 36e5 ? 'Avg 1h rate' : '1h rate',
        tDir: hB >= 0 ? 'Longs pay shorts' : 'Shorts pay longs',
        tDirCls: hB >= 0 ? '' : 'down',
        tRate: HF(hB, 4),
        tApr: HF(hB * 24 * 365, 2),
        tPrice: formatPrice(il[Si]),
        tipCls: 'cz-tip' + (xp > 0.62 ? ' left' : ''),
      }
    }
    var Po = []
    ;(GF > 0 && Po.push(Xl, Xl / 2),
      rd < 0 && Po.push(Pl / 2, Pl),
      GF > 0 && rd === 0 && Po.splice(1, 1, (Xl * 2) / 3, Xl / 3),
      rd < 0 && GF === 0 && (Po = [Pl / 3, (Pl * 2) / 3, Pl]),
      (Po = Po.filter(function (l) {
        return Math.abs(JF(l) - JF(0)) >= 26
      })))
    var ah = Object.assign(
        {
          cur: HF(ur, 4),
          curCls: ur >= 0 ? '' : 'down',
          next: HF(ur * (0.9 + ld() * 0.2), 4),
          nextCls: ur >= 0 ? '' : 'down',
          apr: HF(ur * 24 * 365, 2),
          countdown: su,
          grid: Po.map(function (l) {
            return 'M0 ' + JF(l).toFixed(1) + 'H1000'
          }).join(''),
          zero: 'M0 ' + cB + 'H1000',
          pos: pp || 'M0 0',
          neg: tc || 'M0 0',
          price: vp,
          pHi: formatPrice(ec),
          pLo: formatPrice(uB),
          yt: Po.concat([0]).map(function (l) {
            return {
              y: (JF(l) / 3).toFixed(1),
              label: l === 0 ? '0%' : HF(l, mp < 0.01 ? 4 : 3).replace('+', ''),
            }
          }),
          xt: [0, 0.25, 0.5, 0.75, 1].map(function (l) {
            var o = Math.min(bi - 1, Math.round(l * (bi - 1)))
            return {
              x: (l * 100).toFixed(1),
              t: l === 1 ? 'Now' : to(o, yi.ms < 144e5),
            }
          }),
          win: yi.win,
          move: rp('fzHov'),
          leave: op('fzHov'),
        },
        gp,
      ),
      mB = (U.wq || '').trim().toLowerCase(),
      Ka = U.xcat || 'all',
      pB = aB.filter(function (l) {
        return (
          (Ka === 'all' || l.type === Ka) &&
          (!mB || (l.name + ' ' + l.type + ' ' + l.chain).toLowerCase().indexOf(mB) > -1)
        )
      }),
      kv = [
        ['all', 'All'],
        ['CEX', 'CEX'],
        ['DEX', 'DEX'],
      ].map(function (l) {
        var o = Ka === l[0]
        return {
          label: l[1],
          count: String(
            l[0] === 'all'
              ? aB.length
              : aB.filter(function (B) {
                  return B.type === l[0]
                }).length,
          ),
          cls: o ? 'pill is-active' : 'pill',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              xcat: l[0],
            })
          },
        }
      }),
      Vn = (U.hmQ || '').trim().toLowerCase(),
      XF = U.hmF || 'all',
      ql = U.hmSort || 'vol',
      Cv = U.fav || {},
      nh = [
        [
          'all',
          'All',
          function () {
            return !0
          },
        ],
        [
          'watch',
          'Watchlist',
          function (l) {
            return !!Cv[l.sym]
          },
        ],
        [
          'crypto',
          'Crypto',
          function (l) {
            return l.cat === 'Crypto'
          },
        ],
        [
          'stocks',
          'Stocks',
          function (l) {
            return l.cat === 'Stocks'
          },
        ],
        [
          'indices',
          'Indices',
          function (l) {
            return l.cat === 'Indices'
          },
        ],
        [
          'other',
          'FX and commodities',
          function (l) {
            return l.cat === 'Forex' || l.cat === 'Commodities'
          },
        ],
      ],
      _l = U.hmDir || 'desc',
      Js = (nh.filter(function (l) {
        return l[0] === XF
      })[0] || nh[0])[2],
      qo = activeMarkets.filter(function (l) {
        return Js(l) && (!Vn || l.sym.toLowerCase().indexOf(Vn) > -1 || l.name.toLowerCase().indexOf(Vn) > -1)
      }),
      fp = function (l) {
        return ql === 'chg' ? l.chg : ql === 'price' ? l.price : parseCompactUsd(ql === 'oi' ? l.oi : l.vol)
      }
    qo.sort(function (l, o) {
      return ql === 'name'
        ? (_l === 'asc' ? 1 : -1) * (l.sym < o.sym ? -1 : l.sym > o.sym ? 1 : 0)
        : (_l === 'asc' ? 1 : -1) * (fp(l) - fp(o))
    })
    var ac = U.hmAll || Vn ? qo : qo.slice(0, 8)
    perpAccountStartingBalance + it(U.positions).upnl
    var sh = gm
        .toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
        .split('.'),
      xl = U.hmDet,
      PF = {
        open: !1,
        rows: [],
      },
      nc = function () {
        s.setState({
          hmDet: null,
        })
      }
    if (xl && xl.kind === 'pos' && Pa[xl.i]) {
      var kn = Pa[xl.i]
      PF = {
        hasPrimary: !0,
        actCls: 'hd-actions hd-4',
        hasTpsl: !0,
        tpsl: function () {
          s.setState({
            tpslFor: kn.id,
            tsTp: null,
            tsSl: null,
            hmDet: null,
          })
        },
        open: !0,
        close: nc,
        logo: kn.logo,
        title: kn.sym + '-PERP',
        hasLev: !0,
        lev: kn.levText,
        side: kn.sideLabel,
        sideCls: kn.sideCls,
        venue: kn.venueName,
        venueLogo: kn.venueLogo,
        heroLabel: 'Unrealized PnL',
        hero: kn.pnlText,
        heroSub: kn.roeText + ' on margin',
        heroCls: kn.pnlCls,
        rows: [
          {
            k: 'Size',
            v: kn.sizeText,
          },
          {
            k: 'Position value',
            v: kn.valueText,
          },
          {
            k: 'Entry price',
            v: kn.entryText,
          },
          {
            k: 'Mark price',
            v: kn.markText,
          },
          {
            k: 'Liquidation price',
            v: kn.liqText,
          },
          {
            k: 'Margin',
            v: kn.marginText,
          },
          {
            k: 'Take profit',
            v: kn.tpText || 'Not set',
          },
          {
            k: 'Stop loss',
            v: kn.slText || 'Not set',
          },
        ],
        goMarket: function () {
          ;(s.setState({
            hmDet: null,
          }),
            Me(kn.sym, kn.venueId)())
        },
        primaryLabel: 'Close',
        primary: function () {
          ;(kn.close(),
            s.setState({
              hmDet: null,
            }))
        },
      }
    } else if (xl && xl.kind === 'hist' && RU[xl.i]) {
      var Kl = RU[xl.i],
        ao = du[xl.i],
        od = ao && ao.pnl != null
      PF = {
        actCls: 'hd-actions hd-2',
        hasTpsl: !1,
        hasPrimary: !1,
        open: !0,
        close: nc,
        logo: Kl.logo,
        title: Kl.sym + ee,
        hasLev: !1,
        lev: '',
        side: ao.action,
        sideCls: ao.side === 'long' ? 'long' : 'short',
        venue: Kl.venueName,
        venueLogo: Kl.venueLogo,
        heroLabel: od ? 'Realized PnL' : 'Fill price',
        hero: od ? formatSignedUsd(ao.pnl) : Kl.priceText,
        heroSub: od ? 'Closed at ' + Kl.priceText : Kl.amountText,
        heroCls: od && ao.pnl < 0 ? 'down' : '',
        rows: [
          {
            k: 'Action',
            v: ao.action,
          },
          {
            k: 'Price',
            v: Kl.priceText,
          },
          {
            k: 'Amount',
            v: Kl.amountText,
          },
          {
            k: 'Fee',
            v: Kl.feeText,
          },
          {
            k: 'Venue',
            v: Kl.venueName,
          },
          {
            k: 'Time',
            v: ao.time,
          },
        ],
        goMarket: function () {
          ;(s.setState({
            hmDet: null,
          }),
            Me(Kl.sym)())
        },
        primaryLabel: '',
        primary: null,
      }
    } else if (xl && xl.kind === 'ord' && hl[xl.i]) {
      var Ds = hl[xl.i]
      PF = {
        hasPrimary: !0,
        actCls: 'hd-actions',
        hasTpsl: !1,
        open: !0,
        close: nc,
        logo: Ds.logo,
        title: Ds.sym + ee,
        hasLev: !1,
        lev: '',
        side: Ds.sideLabel,
        sideCls: Ds.sideCls,
        venue: Ds.venueName,
        venueLogo: Ds.venueLogo,
        heroLabel: Ds.type + ' price',
        hero: Ds.priceText,
        heroSub: Ds.filledText + ' filled',
        heroCls: '',
        rows: [
          {
            k: 'Order type',
            v: Ds.type,
          },
          {
            k: 'Amount',
            v: Ds.amountText,
          },
          {
            k: 'Order value',
            v: Ds.valueText,
          },
          {
            k: 'Filled',
            v: Ds.filledText,
          },
          {
            k: 'Placed',
            v: Ds.placed,
          },
          {
            k: 'Venue',
            v: Ds.venueName,
          },
        ],
        goMarket: function () {
          ;(s.setState({
            hmDet: null,
          }),
            Me(Ds.sym)())
        },
        primaryLabel: 'Cancel',
        primary: function () {
          ;(Ds.cancel(),
            s.setState({
              hmDet: null,
            }))
        },
      }
    }
    var no = U.fund,
      Hs = U.fundStep,
      vB = U.fundNet || 'arbitrum',
      hr = [
        ['arbitrum', 'Arbitrum', '12 confirmations', 0.12],
        ['base', 'Base', '10 confirmations', 0.05],
        ['ethereum', 'Ethereum', '12 confirmations', 2.4],
        ['solana', 'Solana', '32 slots', 0.01],
      ],
      Fd = hr.filter(function (l) {
        return l[0] === vB
      })[0],
      gl = createSeededRandom(hashString('kai.trades' + vB)),
      jB = '0123456789abcdef',
      xB = ''
    if (vB === 'solana')
      for (var so = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', LB = 0; LB < 44; LB++)
        xB += so[Math.floor(gl() * 58)]
    else {
      xB = '0x'
      for (var sc = 0; sc < 40; sc++) xB += jB[Math.floor(gl() * 16)]
    }
    var gB = Math.max(0, Bu),
      _o = parseFloat(String(U.wdAmt || '').replace(/,/g, '')) || 0,
      lh =
        /^0x[0-9a-fA-F]{40}$/.test((U.wdAddr || '').trim()) ||
        (vB === 'solana' && (U.wdAddr || '').trim().length >= 32),
      Dv = function () {
        s.setState({
          fund: null,
          fundStep: null,
          fundToast: null,
          wdAmt: '',
          wdAddr: '',
          copied: !1,
        })
      },
      Mp = {
        open: !!no,
        close: Dv,
        openDeposit: function () {
          s.setState({
            fund: 'deposit',
            fundStep: null,
            fundToast: null,
            copied: !1,
            profile: !1,
          })
        },
        openWithdraw: function () {
          s.setState({
            fund: 'withdraw',
            fundStep: null,
            fundToast: null,
            copied: !1,
            profile: !1,
          })
        },
        title:
          Hs === 'crypto'
            ? no === 'deposit'
              ? 'Deposit USDC'
              : 'Withdraw USDC'
            : no === 'deposit'
              ? 'Deposit with'
              : 'Withdraw to',
        hasBack: Hs === 'crypto',
        back: function () {
          s.setState({
            fundStep: null,
            fundToast: null,
          })
        },
        isDepositList: no === 'deposit' && !Hs,
        isWithdrawList: no === 'withdraw' && !Hs,
        isCrypto: Hs === 'crypto',
        isDep: no === 'deposit',
        isWd: no === 'withdraw',
        pickCrypto: function () {
          s.setState({
            fundStep: 'crypto',
            fundToast: null,
          })
        },
        soon: function () {
          s.setState({
            fundToast: 'This option is not connected in the preview yet.',
          })
        },
        hasToast: !!U.fundToast,
        toast: U.fundToast || '',
        binanceLogo: logos.binance,
        nets: hr.map(function (l) {
          var o = l[0] === vB
          return {
            label: l[1],
            cls: 'fd-net' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                fundNet: l[0],
                copied: !1,
              })
            },
          }
        }),
        netName: Fd[1],
        confs: Fd[2],
        address: xB,
        acctName: 'account',
        copy: function () {
          try {
            navigator.clipboard && navigator.clipboard.writeText(xB)
          } catch {}
          s.setState({
            copied: !0,
          })
        },
        copyLabel: U.copied ? 'Copied' : 'Copy',
        available: formatUsd(gB),
        wdAddr: U.wdAddr || '',
        wdAmt: U.wdAmt || '',
        onWdAddr: function (l) {
          s.setState({
            wdAddr: l.target.value,
          })
        },
        onWdAmt: function (l) {
          s.setState({
            wdAmt: l.target.value.replace(/[^0-9.]/g, ''),
          })
        },
        max: function () {
          s.setState({
            wdAmt: gB.toFixed(2),
          })
        },
        fee: formatUsd(Fd[3]),
        receive: formatUsd(Math.max(0, _o - Fd[3])),
        wdDisabled: !(lh && _o > Fd[3] && _o <= gB),
        wdCta: lh
          ? _o <= 0
            ? 'Enter an amount'
            : _o > gB
              ? 'More than available'
              : 'Withdraw ' + formatUsd(_o)
          : 'Enter a valid address',
        submit: function () {
          s.setState({
            fundToast: 'Withdrawal of ' + formatUsd(_o) + ' submitted. It will arrive after ' + Fd[2] + '.',
            wdAmt: '',
            wdAddr: '',
          })
        },
      },
      lc = function (l) {
        return function () {
          s.setState({
            share: {
              kind: 'asset',
              sym: l,
            },
            shMsg: null,
            shCopied: !1,
            hmDet: null,
          })
        }
      },
      ic = function (l, o) {
        return function () {
          s.setState({
            share: {
              kind: l,
              i: o,
            },
            shMsg: null,
            hmDet: null,
            shCopied: !1,
          })
        }
      }
    ;(Pa.forEach(function (l, o) {
      l.share = ic('pos', o)
      var B =
        U.positions.filter(function (Q) {
          return Q.id === l.id
        })[0] || {}
      ;((l.tpsl = function () {
        s.setState({
          tpslFor: l.id,
          tsTp: null,
          tsSl: null,
          hmDet: null,
        })
      }),
        (l.tpslLabel =
          B.tp || B.sl
            ? (B.tp ? 'TP ' + formatPrice(B.tp) : 'TP -') + ' / ' + (B.sl ? 'SL ' + formatPrice(B.sl) : 'SL -')
            : 'TP / SL'),
        (l.tpText = B.tp ? '$' + formatPrice(B.tp) : 'Not set'),
        (l.slText = B.sl ? '$' + formatPrice(B.sl) : 'Not set'))
    }),
      hl.forEach(function (l, o) {
        l.share = ic('ord', o)
      }))
    var Np = perpTradeHistory
    if (
      (RU.forEach(function (l, o) {
        l.share = ic('hist', o)
      }),
      PF.open && U.hmDet && (PF.share = ic(U.hmDet.kind, U.hmDet.i)),
      Xe && Xe.sym)
    ) {
      Xe.share = lc(Xe.sym)
      var fB = !!(U.fav || {})[Xe.sym]
      ;((Xe.favFill = fB ? 'currentColor' : 'none'),
        (Xe.favPressed = fB ? 'true' : 'false'),
        (Xe.toggleFav = function () {
          var l = Object.assign({}, U.fav)
          ;((l[Xe.sym] = !fB),
            s.setState({
              fav: l,
            }),
            Ee((fB ? 'Removed ' : 'Added ') + Xe.sym + '-PERP ' + (fB ? 'from' : 'to') + ' your watchlist.'))
        }))
    }
    var $a = U.share,
      Ea = {
        open: !1,
        themes: [],
        stats: [],
      }
    if ($a) {
      var on = $a.kind,
        lo = U.shUsd !== !1,
        rc = U.shChart !== !1,
        ps = U.shTheme || 'midnight',
        zn = on === 'asset' ? lt($a.sym) : null,
        na =
          on === 'asset'
            ? zn
              ? {
                  sym: zn.sym,
                  logo: logos[zn.sym.toLowerCase()],
                  venueName: '',
                  venueLogo: '',
                }
              : null
            : on === 'pos'
              ? Pa[$a.i]
              : on === 'ord'
                ? hl[$a.i]
                : RU[$a.i],
        fl = on === 'hist' ? Np[$a.i] : null
      if (na) {
        var MB = on === 'pos' ? at(na.sym) : lt(na.sym),
          ax = na.venueName,
          ih = na.venueLogo,
          io = generatePriceSeries(na.sym + 'share' + on + $a.i, 64, MB.price, 0.0045, MB.chg0 / 100 / 64),
          Ko =
            on === 'asset'
              ? MB.price
              : on === 'pos'
                ? parseFloat(na.entryText.replace(/[$,]/g, ''))
                : on === 'ord'
                  ? parseFloat(na.priceText.replace(/[$,]/g, ''))
                  : fl.price
        if (on === 'hist') {
          var jQ = fl.price / io[40]
          io = io.map(function (B) {
            return B * jQ
          })
        }
        var yp = Math.min.apply(null, io.concat([Ko])),
          bp = Math.max.apply(null, io.concat([Ko])),
          Tv = bp - yp || 1,
          en = function (o) {
            return 8 + (1 - (o - yp) / Tv) * 84
          },
          Ml =
            'M' +
            io
              .map(function (o, B) {
                return ((B / (io.length - 1)) * 300).toFixed(1) + ' ' + en(o).toFixed(1)
              })
              .join(' L'),
          Oi = new Date(U.now),
          mr = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          Av = 'kai.trades',
          Sp = 'KAITRADES',
          qF,
          oc,
          ro,
          vs,
          Nl,
          NB,
          js,
          yB,
          oo
        if (on === 'asset') {
          var wp = (
            zn.venues ||
            activeVenues.map(function (o) {
              return o.id
            })
          ).length
          ;((qF = '$' + formatPrice(zn.price)),
            (oc = 'is-plain'),
            (ro = (zn.chg >= 0 ? '+' : '') + zn.chg.toFixed(2) + '% today'),
            (vs = zn.chg >= 0 ? 'is-up' : 'is-down'),
            (Nl = 'Up to ' + zn.max + 'x'),
            (NB = 'shc-tag t-long'),
            (js = 'Best price across ' + wp + ' venues'),
            (yB = zn.sym + ee),
            (oo =
              'Trading ' +
              zn.sym +
              ee +
              ' on OpenFutures: $' +
              formatPrice(zn.price) +
              ' (' +
              ro +
              ')' +
              (w ? '' : ', up to ' + zn.max + 'x') +
              ', best price across ' +
              wp +
              ' venues.'))
        } else if (on === 'pos') {
          var TQ = na.pnlCls !== 'down'
          ;((qF = na.roeText),
            (oc = TQ ? 'is-up' : 'is-down'),
            (ro = lo ? na.pnlText : ''),
            (vs = TQ ? 'is-up' : 'is-down'),
            (Nl = na.sideLabel + ' ' + na.levText),
            (NB = 'shc-tag ' + (na.sideCls === 'long' ? 't-long' : 't-short')),
            (js = 'Entry ' + na.entryText.replace('$', '') + '  →  ' + na.markText.replace('$', '')),
            (yB = 'position'),
            (oo =
              na.sideLabel +
              ' ' +
              na.sym +
              '-PERP ' +
              na.levText +
              ': ' +
              na.roeText +
              (lo ? ' (' + na.pnlText + ')' : '') +
              '.'))
        } else if (on === 'ord') {
          var pr = MB.price,
            $o = ((Ko - pr) / pr) * 100
          ;((qF = na.priceText),
            (oc = 'is-plain'),
            (ro = ''),
            (vs = ''),
            (Nl = na.type + ' ' + (na.sideCls === 'long' ? 'buy' : 'sell')),
            (NB = 'shc-tag ' + (na.sideCls === 'long' ? 't-long' : 't-short')),
            (js = ($o >= 0 ? '+' : '') + $o.toFixed(2) + '% from mark' + (lo ? ', ' + na.valueText : '')),
            (yB = 'order'),
            (oo =
              na.type +
              ' ' +
              (na.sideCls === 'long' ? 'buy' : 'sell') +
              ' ' +
              na.sym +
              ee +
              ' at ' +
              na.priceText +
              '.'))
        } else {
          var Xs = fl.pnl != null,
            rh = !Xs || fl.pnl >= 0,
            Lp = fl.price * fl.qty,
            yl = Xs ? (fl.pnl / (Lp / 5)) * 100 : 0
          ;((qF = Xs ? (yl >= 0 ? '+' : '') + yl.toFixed(2) + '%' : na.priceText),
            (oc = Xs ? (rh ? 'is-up' : 'is-down') : 'is-plain'),
            (ro = Xs && lo ? formatSignedUsd(fl.pnl) : ''),
            (vs = rh ? 'is-up' : 'is-down'),
            (Nl = fl.action),
            (NB = 'shc-tag ' + (/long/i.test(fl.action) ? 't-long' : 't-short')),
            (js = (Xs ? 'Closed at ' : 'Filled at ') + na.priceText.replace('$', '')),
            (yB = 'trade'),
            (oo =
              fl.action +
              ' ' +
              na.sym +
              ee +
              (Xs
                ? ': ' + (yl >= 0 ? '+' : '') + yl.toFixed(2) + '%' + (lo ? ' (' + formatSignedUsd(fl.pnl) + ')' : '')
                : ' at ' + na.priceText) +
              '.'))
        }
        var bB = U.shNote || '',
          Ud = oo + (bB ? ' "' + bB + '"' : '') + ' Trade with code ' + Sp + ' on OpenFutures.',
          Fc = [
            ['midnight', 'Midnight'],
            ['paper', 'Paper'],
            ['ultra', 'Ultra blue'],
          ]
        Ea = {
          open: !0,
          kindLabel: yB,
          close: function () {
            s.setState({
              share: null,
              shMsg: null,
            })
          },
          themeCls: 'shc shc-' + ps,
          user: Av,
          initials: 'KT',
          avatar: U.avatar || logos.pfp,
          hasPic: !0,
          noPic: !1,
          hasCustomPic: !!U.avatar,
          code: Sp,
          date: mr[Oi.getUTCMonth()] + ' ' + Oi.getUTCDate() + ', ' + Oi.getUTCFullYear(),
          tag: Nl,
          tagCls: NB,
          logo: na.logo,
          title: na.sym + (on === 'pos' ? '-PERP' : ee),
          venue: ax,
          venueLogo: ih,
          showChart: rc,
          line: Ml,
          area: Ml + ' L300 100 L0 100 Z',
          levelPath: 'M0 ' + en(Ko).toFixed(1) + ' H300',
          levelY: en(Ko).toFixed(1),
          nowY: en(io[io.length - 1]).toFixed(1),
          lvlCls: 'shc-lvl num' + (en(Ko) < 30 ? ' below' : ''),
          levelLabel: (on === 'pos' ? 'Entry ' : on === 'ord' ? 'Limit ' : 'Fill ') + formatPrice(Ko),
          big: qF,
          bigCls: 'shc-bignum ' + oc + (qF.length > 10 ? ' len-xl' : qF.length > 7 ? ' len-l' : ''),
          showUsdCtl: on !== 'asset',
          sub: ro,
          hasSub: !!ro,
          subCls: 'shc-sub ' + vs,
          detail: js,
          note: bB,
          hasNote: !!bB.trim(),
          noteCount: bB.length + ' / 90',
          onNote: function (o) {
            s.setState({
              shNote: o.target.value.slice(0, 90),
            })
          },
          themes: Fc.map(function (o) {
            var B = ps === o[0]
            return {
              label: o[1],
              sw: 'sh-sw sw-' + o[0],
              cls: 'sh-theme' + (B ? ' is-on' : ''),
              pressed: B ? 'true' : 'false',
              pick: function () {
                s.setState({
                  shTheme: o[0],
                })
              },
            }
          }),
          usdCls: 'sh-tog' + (lo ? ' is-on' : ''),
          usdPressed: lo ? 'true' : 'false',
          toggleUsd: function () {
            s.setState({
              shUsd: !lo,
            })
          },
          chartCls: 'sh-tog' + (rc ? ' is-on' : ''),
          chartPressed: rc ? 'true' : 'false',
          toggleChart: function () {
            s.setState({
              shChart: !rc,
            })
          },
          onPhoto: function (o) {
            var B = o.target.files && o.target.files[0]
            if (B) {
              var Q = new FileReader()
              ;((Q.onload = function () {
                try {
                  localStorage.setItem('openfutures-avatar', Q.result)
                } catch {}
                s.setState({
                  avatar: Q.result,
                })
              }),
                Q.readAsDataURL(B))
            }
          },
          removePhoto: function () {
            try {
              localStorage.removeItem('openfutures-avatar')
            } catch {}
            s.setState({
              avatar: '',
            })
          },
          copyLabel: U.shCopied ? 'Copied' : 'Copy text',
          copy: function () {
            try {
              navigator.clipboard && navigator.clipboard.writeText(Ud)
            } catch {}
            s.setState({
              shCopied: !0,
            })
          },
          postX: function () {
            try {
              window.open('https://x.com/intent/post?text=' + encodeURIComponent(Ud), '_blank', 'noopener')
            } catch {}
          },
          dlLabel: U.shBusy ? 'Saving...' : 'Save image',
          download: function () {
            ;(s.setState({
              shBusy: !0,
            }),
              downloadShareCard(function (o) {
                s.setState({
                  shBusy: !1,
                  shMsg: o
                    ? 'Image saved. Check your downloads.'
                    : 'This browser blocked the image export. A screenshot of the card works too.',
                })
              }))
          },
          hasMsg: !!U.shMsg,
          msg: U.shMsg || '',
        }
      }
    }
    var _F = {
        BTC: 'The first decentralized cryptocurrency, launched in 2009. Supply is capped at 21 million coins and new coins are issued through proof-of-work mining.',
        ETH: 'The native asset of Ethereum, the smart-contract platform behind most DeFi and NFT activity. Secured by proof of stake since 2022.',
        SOL: 'The native token of Solana, a proof-of-stake chain known for high throughput, low fees and fast confirmation.',
        SUI: 'The native token of Sui, a layer 1 built by Mysten Labs on the Move language with an object-based data model.',
        HYPE: 'The token of Hyperliquid, an on-chain order book exchange and layer 1 built mainly for perpetual futures.',
        PEPE: 'A meme token on Ethereum launched in 2023. Its price is driven mostly by community sentiment rather than protocol revenue.',
        XRP: 'The native asset of the XRP Ledger, built for fast, low-cost cross-border settlement.',
        DOGE: 'Dogecoin, a proof-of-work cryptocurrency created in 2013 as a joke that grew into one of the largest meme coins.',
        NVDA: 'NVIDIA, the US chipmaker whose GPUs power gaming and most AI training. The perp tracks its Nasdaq-listed share price.',
        TSLA: 'Tesla, the US electric-vehicle and energy company. The perp tracks its Nasdaq-listed share price.',
        AAPL: 'Apple, maker of the iPhone, Mac and a large services business. The perp tracks its Nasdaq-listed share price.',
        US500: 'Tracks the S&P 500, an index of 500 large US companies weighted by market value.',
        US100:
          'Tracks the Nasdaq-100, the 100 largest non-financial companies on the Nasdaq, weighted toward technology.',
        US30: 'Tracks the Dow Jones Industrial Average, 30 large US blue-chip companies weighted by share price.',
        XAU: 'Spot gold, priced in US dollars per troy ounce.',
        WTI: 'West Texas Intermediate crude oil, the main US oil benchmark, priced per barrel.',
        EURUSD: 'The euro against the US dollar, the most traded currency pair in the world.',
        GBPUSD: 'The British pound against the US dollar.',
        USDJPY: 'The US dollar against the Japanese yen.',
      },
      Fo = {
        BTC: 'bitcoin',
        ETH: 'ethereum',
        SOL: 'solana',
        SUI: 'sui',
        HYPE: 'hyperliquid',
        PEPE: 'pepe',
        XRP: 'ripple',
        DOGE: 'dogecoin',
      },
      kp = {
        NVDA: 'NVDA',
        TSLA: 'TSLA',
        AAPL: 'AAPL',
        US500: '%5EGSPC',
        US100: '%5ENDX',
        US30: '%5EDJI',
        XAU: 'GC%3DF',
        WTI: 'CL%3DF',
        EURUSD: 'EURUSD%3DX',
        GBPUSD: 'GBPUSD%3DX',
        USDJPY: 'JPY%3DX',
      },
      Cp = {
        BTC: 'BTCUSD',
        ETH: 'ETHUSD',
        SOL: 'SOLUSD',
        SUI: 'SUIUSD',
        HYPE: 'HYPEUSD',
        PEPE: 'PEPEUSD',
        XRP: 'XRPUSD',
        DOGE: 'DOGEUSD',
        NVDA: 'NASDAQ-NVDA',
        TSLA: 'NASDAQ-TSLA',
        AAPL: 'NASDAQ-AAPL',
        US500: 'SPX',
        US100: 'NDX',
        US30: 'DJI',
        XAU: 'XAUUSD',
        WTI: 'USOIL',
        EURUSD: 'EURUSD',
        GBPUSD: 'GBPUSD',
        USDJPY: 'USDJPY',
      },
      eF = U.mTab || 'book',
      Ev = [
        ['book', 'Order book'],
        ['stats', 'Stats'],
        ['info', 'Info'],
        ['socials', 'Socials'],
      ].map(function (l) {
        var o = eF === l[0]
        return {
          label: l[1],
          cls: 'm-tab' + (o ? ' is-on' : ''),
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              mTab: l[0],
            })
          },
        }
      }),
      oh = function (l) {
        var o =
            l.venues ||
            activeVenues.map(function (v) {
              return v.id
            }),
          B = activeVenues.filter(function (v) {
            return o.indexOf(v.id) > -1
          }),
          Q = B.map(function (v) {
            return (qt[v.id] && qt[v.id].interval) || 1
          })
            .filter(function (v, j, b) {
              return b.indexOf(v) === j
            })
            .sort(function (v, j) {
              return v - j
            })
            .map(function (v) {
              return v + 'h'
            }),
          p = Fo[l.sym]
            ? {
                label: 'Research on CoinGecko',
                sub: 'Supply, holders, project links',
                href: 'https://www.coingecko.com/en/coins/' + Fo[l.sym],
              }
            : {
                label: 'Research on Yahoo Finance',
                sub: l.cat === 'Forex' ? 'Rates, history and news' : 'Financials, history and news',
                href: 'https://finance.yahoo.com/quote/' + kp[l.sym],
              },
          c = [
            p,
            {
              label: 'Chart on TradingView',
              sub: 'Full charting and indicators',
              href: 'https://www.tradingview.com/symbols/' + (Cp[l.sym] || l.sym + 'USD') + '/',
            },
          ]
        return (
          c.forEach(function (v) {
            v.open = function (j) {
              ;(j && j.preventDefault && j.preventDefault(),
                s.setState({
                  iab: {
                    kind: 'web',
                    url: v.href,
                    name: v.label.replace(/^(Research on|Chart on) /, ''),
                  },
                  iabStack: [],
                  iabFwd: [],
                }))
            }
          }),
          {
            name: l.name,
            cat: l.cat,
            about: _F[l.sym] || '',
            rows: [
              {
                k: 'Max Leverage',
                v: l.max + 'x',
              },
              {
                k: 'Funding',
                v: 'Every ' + Q.join(' or '),
              },
              {
                k: '24h Volume',
                v: l.vol,
              },
              {
                k: 'Open Interest',
                v: l.oi,
              },
              {
                k: 'Venues',
                v: String(B.length),
              },
              {
                k: 'Quoted in',
                v: 'USD',
              },
            ],
            venues: B.map(function (v) {
              return {
                logo: v.logo,
                name: v.name,
              }
            }),
            links: c,
          }
        )
      },
      Rv =
        C.venues ||
        activeVenues.map(function (l) {
          return l.id
        }),
      Dp = activeVenues.filter(function (l) {
        return Rv.indexOf(l.id) > -1
      }),
      nx = Dp.map(function (l) {
        return (qt[l.id] && qt[l.id].interval) || 1
      })
        .filter(function (l, o, B) {
          return B.indexOf(l) === o
        })
        .sort(function (l, o) {
          return l - o
        })
        .map(function (l) {
          return l + 'h'
        }),
      Ra = Fo[C.sym]
        ? {
            label: 'Research on CoinGecko',
            sub: 'Supply, holders, project links',
            href: 'https://www.coingecko.com/en/coins/' + Fo[C.sym],
          }
        : {
            label: 'Research on Yahoo Finance',
            sub: C.cat === 'Forex' ? 'Rates, history and news' : 'Financials, history and news',
            href: 'https://finance.yahoo.com/quote/' + kp[C.sym],
          },
      tn = {
        name: C.name,
        cat: C.cat,
        about: _F[C.sym] || '',
        rows: [
          {
            k: 'Max Leverage',
            v: C.max + 'x',
          },
          {
            k: 'Funding',
            v: 'Every ' + nx.join(' or '),
          },
          {
            k: '24h Volume',
            v: C.vol,
          },
          {
            k: 'Open Interest',
            v: C.oi,
          },
          {
            k: 'Venues',
            v: String(Dp.length),
          },
          {
            k: 'Quoted in',
            v: 'USD',
          },
        ],
        venues: Dp.map(function (l) {
          return {
            logo: l.logo,
            name: l.name,
          }
        }),
        links: [
          Ra,
          {
            label: 'Chart on TradingView',
            sub: 'Full charting and indicators',
            href: 'https://www.tradingview.com/symbols/' + (Cp[C.sym] || C.sym + 'USD') + '/',
          },
        ],
      },
      Ee = function (l) {
        ;(s.setState({
          toast: {
            text: l,
            id: Date.now(),
          },
        }),
          clearTimeout(s._toastT),
          (s._toastT = setTimeout(function () {
            s.setState({
              toast: null,
            })
          }, 3600)))
      },
      ja = function () {
        Ee('This is not connected in the preview yet.')
      },
      Ma = 'positions',
      $l = w ? 'spotOrders' : 'orders',
      KF = function () {
        if (!zl) {
          var l = new Date(),
            o = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            B =
              o[l.getUTCMonth()] +
              ' ' +
              l.getUTCDate() +
              ', ' +
              padTwoDigits(l.getUTCHours()) +
              ':' +
              padTwoDigits(l.getUTCMinutes()),
            Q = k ? 'long' : 'short'
          if (w && U.otype !== 'limit') {
            var p = (U.holdings || []).slice(),
              c = p.filter(function (ne) {
                return ne.sym === C.sym
              })[0],
              v = Xn.qty,
              j = Xn.avg,
              b = (Tr * Fe.fee) / 100,
              D = null
            ;(k
              ? c
                ? (p = p.map(function (ne) {
                    return ne === c
                      ? Object.assign({}, ne, {
                          qty: ne.qty + v,
                          avg: (ne.avg * ne.qty + j * v) / (ne.qty + v),
                        })
                      : ne
                  }))
                : (p = p.concat([
                    {
                      sym: C.sym,
                      qty: v,
                      avg: j,
                    },
                  ]))
              : ((v = Math.min(v, c ? c.qty : 0)),
                (D = c ? (j - c.avg) * v : 0),
                (p = p
                  .map(function (ne) {
                    return ne === c
                      ? Object.assign({}, ne, {
                          qty: ne.qty - v,
                        })
                      : ne
                  })
                  .filter(function (ne) {
                    return ne.qty > 1e-9
                  }))),
              spotTradeHistory.unshift({
                time: B,
                sym: C.sym,
                venue: Fe.id,
                action: k ? 'Buy' : 'Sell',
                side: Q,
                price: j,
                qty: v,
                fee: b,
                pnl: D,
              }),
              s.setState({
                holdings: p,
                spotCash: (U.spotCash || 0) + (k ? -(v * j) - b : v * j - b),
                sheet: 'closed',
              }),
              Ee(
                (k ? 'Bought ' : 'Sold ') +
                  formatQuantity(v) +
                  ' ' +
                  C.sym +
                  ' at $' +
                  formatPrice(j) +
                  ' on ' +
                  Fe.name +
                  '.',
              ))
            return
          }
          if (U.otype === 'limit') {
            var L = parseFloat(U.limit) || Nn,
              T = Tr / L,
              W = {
                id: 'o' + Date.now(),
                sym: C.sym,
                venue: Fe.id,
                side: Q,
                type: 'Limit',
                price: L,
                qty: T,
                filled: 0,
                placed: B,
                tp: Wl.tp,
                sl: Wl.sl,
              },
              S = Object.assign({}, mQ)
            ;((S[$l] = [W].concat(U[$l])),
              (S.sheet = 'closed'),
              s.setState(S),
              Ee(
                'Limit ' +
                  (k ? 'buy' : 'sell') +
                  ' placed: ' +
                  formatQuantity(T) +
                  ' ' +
                  C.sym +
                  ' at $' +
                  formatPrice(L) +
                  ' on ' +
                  Fe.name +
                  (Wl.tp != null || Wl.sl != null ? ' with TP / SL.' : '.'),
              ))
            return
          }
          var Y = (U[Ma] || []).slice(),
            de = Xn.qty,
            ue = Xn.avg,
            J,
            Ne = Y.filter(function (ne) {
              return ne.sym === C.sym && ne.venue === Fe.id && ne.side === Q
            })[0],
            ce = Y.filter(function (ne) {
              return ne.sym === C.sym && ne.venue === Fe.id && ne.side !== Q
            })[0]
          ;(ce &&
            (de < ce.qty - 1e-9
              ? ((Y = Y.map(function (ne) {
                  return ne === ce
                    ? Object.assign({}, ne, {
                        qty: ne.qty - de,
                      })
                    : ne
                })),
                (J =
                  'Reduced ' +
                  C.sym +
                  ' ' +
                  ce.side +
                  ' by ' +
                  formatQuantity(de) +
                  ' ' +
                  C.sym +
                  ' on ' +
                  Fe.name +
                  '.'),
                (de = 0))
              : ((Y = Y.filter(function (ne) {
                  return ne !== ce
                })),
                (de = de - ce.qty),
                (J = 'Closed ' + C.sym + ' ' + ce.side + ' on ' + Fe.name + '.'))),
            de > 1e-9 && !U.reduceOnly
              ? (Ne
                  ? (Y = Y.map(function (ne) {
                      return ne === Ne
                        ? Object.assign({}, ne, {
                            entry: (ne.entry * ne.qty + ue * de) / (ne.qty + de),
                            qty: ne.qty + de,
                            lev: $,
                            tp: Wl.tp != null ? Wl.tp : ne.tp,
                            sl: Wl.sl != null ? Wl.sl : ne.sl,
                          })
                        : ne
                    }))
                  : (Y = [
                      {
                        id: 'p' + Date.now(),
                        sym: C.sym,
                        venue: Fe.id,
                        side: Q,
                        lev: $,
                        qty: de,
                        entry: ue,
                        tp: Wl.tp,
                        sl: Wl.sl,
                      },
                    ].concat(Y)),
                (J =
                  (J ? J + ' ' : '') +
                  (k ? 'Bought ' : 'Sold ') +
                  formatQuantity(de) +
                  ' ' +
                  C.sym +
                  ' at $' +
                  formatPrice(ue) +
                  ' on ' +
                  Fe.name +
                  '.' +
                  (Wl.tp != null || Wl.sl != null ? ' TP / SL set.' : '')))
              : J || (J = 'Nothing to reduce on ' + Fe.name + '.'),
            perpTradeHistory.unshift({
              time: B,
              sym: C.sym,
              venue: Fe.id,
              action: ce ? 'Close ' + ce.side : 'Open ' + Q,
              side: Q,
              price: ue,
              qty: Xn.qty,
              fee: (Tr * Fe.fee) / 100,
              pnl: ce ? (ce.side === 'long' ? ue - ce.entry : ce.entry - ue) * Math.min(Xn.qty, ce.qty) : null,
            }))
          var Qe = Object.assign({}, mQ)
          ;((Qe[Ma] = Y), (Qe.sheet = 'closed'), s.setState(Qe), Ee(J))
        }
      },
      vr = U.tpslFor,
      wi = vr
        ? Pa.filter(function (l) {
            return l.id === vr
          })[0]
        : null,
      bl = {
        open: !1,
      },
      Ia = vr
        ? U[Ma].filter(function (l) {
            return l.id === vr
          })[0]
        : null
    if (wi && Ia) {
      var ei = Ia.side === 'long' ? 1 : -1,
        Uo = parseFloat(wi.markText.replace(/[$,]/g, '')),
        Bo = parseFloat(String(U.tsTp != null ? U.tsTp : Ia.tp || '').replace(/,/g, '')),
        xs = parseFloat(String(U.tsSl != null ? U.tsSl : Ia.sl || '').replace(/,/g, '')),
        dd = function (l) {
          return isFinite(l) && l > 0 ? (l - Ia.entry) * Ia.qty * ei : null
        },
        $F = dd(Bo),
        Ps = dd(xs),
        eU = ''
      ;(isFinite(Bo) && Bo > 0 && (Bo - Uo) * ei <= 0
        ? (eU = 'Take profit must be ' + (ei > 0 ? 'above' : 'below') + ' the mark price.')
        : isFinite(xs) &&
          xs > 0 &&
          (xs - Uo) * ei >= 0 &&
          (eU = 'Stop loss must be ' + (ei > 0 ? 'below' : 'above') + ' the mark price.'),
        (bl = {
          open: !0,
          logo: wi.logo,
          title: wi.sym + '-PERP ' + wi.levText,
          side: wi.sideLabel,
          sideCls: wi.sideCls,
          entry: wi.entryText,
          mark: wi.markText,
          tp: U.tsTp != null ? U.tsTp : Ia.tp ? String(Ia.tp) : '',
          sl: U.tsSl != null ? U.tsSl : Ia.sl ? String(Ia.sl) : '',
          tpHint: formatPrice(Uo * (1 + 0.05 * ei)).replace(/,/g, ''),
          slHint: formatPrice(Uo * (1 - 0.03 * ei)).replace(/,/g, ''),
          tpEst: $F == null ? '' : formatSignedUsd($F),
          tpCls: $F != null && $F < 0 ? 'down' : '',
          slEst: Ps == null ? '' : formatSignedUsd(Ps),
          slCls: Ps != null && Ps < 0 ? 'down' : '',
          onTp: function (l) {
            s.setState({
              tsTp: l.target.value.replace(/[^0-9.]/g, ''),
            })
          },
          onSl: function (l) {
            s.setState({
              tsSl: l.target.value.replace(/[^0-9.]/g, ''),
            })
          },
          hasErr: !!eU,
          err: eU,
          saveDisabled: !!eU,
          close: function () {
            s.setState({
              tpslFor: null,
              tsTp: null,
              tsSl: null,
            })
          },
          clear: function () {
            var l = {}
            ;((l[Ma] = U[Ma].map(function (o) {
              return o.id === vr
                ? Object.assign({}, o, {
                    tp: null,
                    sl: null,
                  })
                : o
            })),
              (l.tpslFor = null),
              (l.tsTp = null),
              (l.tsSl = null),
              s.setState(l),
              Ee('TP / SL removed from ' + wi.sym + '-PERP.'))
          },
          save: function () {
            if (!eU) {
              var l = {}
              ;((l[Ma] = U[Ma].map(function (o) {
                return o.id === vr
                  ? Object.assign({}, o, {
                      tp: isFinite(Bo) && Bo > 0 ? Bo : null,
                      sl: isFinite(xs) && xs > 0 ? xs : null,
                    })
                  : o
              })),
                (l.tpslFor = null),
                (l.tsTp = null),
                (l.tsSl = null),
                s.setState(l),
                Ee('TP / SL saved on ' + wi.sym + '-PERP.'))
            }
          },
        }))
    }
    var Fh = {
        show: !!U.toast,
        text: U.toast ? U.toast.text : '',
      },
      qs = createSeededRandom(hashString(C.sym + 'soc' + Math.floor(U.now / 36e5))),
      tF = Math.max(4, Math.min(96, Math.round(50 + C.chg * 6 + (qs() - 0.5) * 18 + (Fe.fund > 0 ? 6 : -6)))),
      Uh = function (l) {
        return l < 25
          ? ['Extreme fear', 'fg-xf']
          : l < 45
            ? ['Fear', 'fg-f']
            : l <= 55
              ? ['Neutral', 'fg-n']
              : l <= 75
                ? ['Greed', 'fg-g']
                : ['Extreme greed', 'fg-xg']
      },
      jr = function (l) {
        return Math.max(1, Math.min(99, Math.round(l)))
      },
      bn = Uh(tF),
      ti = [
        ['Mira', '@0xmira'],
        ['Delta Neutral', '@deltaneutral'],
        ['Perp Wizard', '@perpwizard'],
        ['Chart Brew', '@chartbrew'],
        ['Ola', '@ola_trades'],
        ['Funding Fiend', '@fundingfiend'],
        ['Basis Ben', '@basisben'],
        ['Lin', '@lin_onchain'],
        ['Tape Reader', '@tapereader'],
        ['Nadia', '@nadia_macro'],
      ],
      tU = ['X', 'Farcaster', 'Reddit', 'Telegram'],
      Li = ['#2a56d6', '#5b3fd6', '#16736a', '#9a5410', '#9c2f5e', '#475566'],
      aU = C.name,
      Wn = C.sym,
      nU = C.cat === 'Crypto',
      aF = [
        [
          'bull',
          Wn +
            ' reclaimed the range high on real volume. Funding is still reasonable, so this is not a crowded long yet.',
        ],
        [
          'bear',
          'Open interest on ' +
            Wn +
            ' keeps climbing while price stalls. That is how you get a flush. Watching ' +
            formatPrice(C.price * 0.97) +
            '.',
        ],
        [
          'bull',
          'Best fill on ' + Wn + ' today came from ' + Fe.name + ' by a few bps. Aggregation actually matters on size.',
        ],
        [
          'neut',
          Wn +
            ' chopping between ' +
            formatPrice(C.price * 0.985) +
            ' and ' +
            formatPrice(C.price * 1.015) +
            '. No edge until one side breaks.',
        ],
        ['bull', 'Shorts paying longs on two venues for ' + Wn + '. Carry trade is open if you can stomach the vol.'],
        ['bear', 'Took profit on my ' + Wn + ' long. Momentum fading on the 4h, will re-enter lower.'],
        [
          'bull',
          (nU ? 'Whales added size on-chain overnight. ' : 'Flows into ' + aU + ' look steady into the open. ') +
            'I like dips here.',
        ],
        ['neut', 'Anyone else seeing the basis on ' + Wn + ' widen between CEX and DEX? Feels like an arb window.'],
      ],
      Bd = nU
        ? ['CoinDesk', 'The Block', 'Decrypt', 'Invezz', 'Benzinga', 'Cointelegraph']
        : ['Reuters', 'Bloomberg', 'Benzinga', 'MarketWatch', 'Invezz', 'CNBC'],
      SB = {
        CoinDesk: 'coindesk.com',
        'The Block': 'theblock.co',
        Decrypt: 'decrypt.co',
        Invezz: 'invezz.com',
        Benzinga: 'benzinga.com',
        Cointelegraph: 'cointelegraph.com',
        Reuters: 'reuters.com',
        Bloomberg: 'bloomberg.com',
        MarketWatch: 'marketwatch.com',
        CNBC: 'cnbc.com',
      },
      Uc = [
        [aU + ' jumps ' + (Math.abs(C.chg) * 3 + 4).toFixed(0) + '% as a short squeeze fuels the rally', ['BTC']],
        [
          Wn + ' holds key support, but weak momentum could trigger another ' + (6 + Math.round(qs() * 8)) + '% slide',
          [],
        ],
        ['Funding flips positive on ' + Wn + ' perps as open interest climbs to a monthly high', []],
        [
          nU
            ? 'Large holders add ' + (20 + Math.round(qs() * 80)) + 'M ' + Wn + ' in 24 hours, on-chain data shows'
            : aU + ' options traders pay up for upside into earnings season',
          nU ? ['ETH'] : [],
        ],
        ['Analysts eye $' + formatPrice(C.price * 1.12) + ' as ' + aU + ' breaks out of a three-week range', []],
        [
          nU
            ? 'Forget the majors: ' + Wn + ' is outrunning Bitcoin and XRP this week'
            : 'Why ' + aU + ' is outperforming the broader market this quarter',
          nU ? ['BTC', 'XRP'] : ['US500'],
        ],
        [Wn + ' volatility compresses to a 30-day low ahead of the next macro print', []],
        ['Perp traders split on ' + Wn + ' as long/short ratio hits ' + (0.8 + qs() * 0.6).toFixed(2), []],
      ],
      dh = 864e5,
      ki = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      Tp = function (l) {
        var o = lt(l)
        return {
          sym: l,
          logo: logos[l.toLowerCase()],
          price: formatPrice(o.price),
          chg: (o.chg >= 0 ? '+' : '') + o.chg.toFixed(2) + '%',
          dir: o.chg >= 0 ? 'up' : 'down',
          trade: function () {
            ;(s.setState({
              iab: null,
            }),
              Me(l)())
          },
        }
      },
      nF = Uc.map(function (l, o) {
        var B = Bd[o % Bd.length],
          Q = new Date(U.now - (o * 2.6 + qs() * 2) * dh),
          p = [Wn].concat(
            l[1].filter(function (c) {
              return c !== Wn && at(c)
            }),
          )
        return {
          title: l[0],
          source: B,
          date: ki[Q.getUTCMonth()] + ' ' + Q.getUTCDate(),
          logos: p.map(function (c) {
            return logos[c.toLowerCase()]
          }),
          syms: p,
          open: function () {
            s.setState({
              iab: {
                kind: 'news',
                i: o,
              },
              iabStack: [],
              iabFwd: [],
            })
          },
        }
      }),
      _s = aF.map(function (l, o) {
        var B = ti[(hashString(Wn) + o * 3) % ti.length],
          Q = Math.round(4 + o * 37 + qs() * 30)
        return {
          avatar: generateAvatar(B[1]),
          name: B[0],
          handle: B[1],
          ini: B[0]
            .split(' ')
            .map(function (p) {
              return p[0]
            })
            .join('')
            .slice(0, 2)
            .toUpperCase(),
          color: Li[(o + hashString(Wn)) % Li.length],
          platform: tU[(o + hashString(Wn)) % tU.length],
          ago: Q < 60 ? Q + 'm' : Math.round(Q / 60) + 'h',
          text: l[1],
          tag: l[0] === 'bull' ? 'Bullish' : l[0] === 'bear' ? 'Bearish' : 'Neutral',
          tagCls: 'post-tag t-' + l[0],
          likes: formatCompact(40 + qs() * 2400),
          replies: String(Math.round(3 + qs() * 140)),
          open: function () {
            s.setState({
              iab: {
                kind: 'post',
                i: o,
              },
              iabStack: [],
              iabFwd: [],
            })
          },
        }
      }),
      Ap = aF.filter(function (l) {
        return l[0] === 'bull'
      }).length,
      Bh = U.socView || 'posts',
      sx = Math.round((nU ? 4e3 : 1500) * (1 + qs()) * (C.sym === 'BTC' || C.sym === 'ETH' ? 4 : 1)),
      Qo = (qs() - 0.35) * 60,
      Ks = {
        updated: padTwoDigits(new Date(U.now).getUTCHours()) + ':00 UTC',
        fg: {
          score: String(tF),
          label: bn[0],
          cls: 'fg-label ' + bn[1],
          pos: tF,
          yday: String(jr(tF - 6 + qs() * 12)),
          week: String(jr(tF - 15 + qs() * 30)),
          month: String(jr(tF - 25 + qs() * 50)),
          comps: [
            ['Social sentiment', (Ap / aF.length) * 100 + (qs() - 0.5) * 10],
            ['Price momentum', 50 + C.chg * 9],
            ['Funding and positioning', 50 + Fe.fund * 900],
            ['Volatility', 30 + qs() * 50],
          ].map(function (l) {
            return {
              k: l[0],
              v: String(jr(l[1])),
            }
          }),
        },
        mentions: formatCompact(sx),
        mentionsChg: (Qo >= 0 ? '+' : '') + Qo.toFixed(0) + '% vs yesterday',
        mentionsCls: Qo >= 0 ? 'up' : 'down',
        bull: String(Math.round((Ap / aF.length) * 100 + (qs() - 0.5) * 8)),
        tabs: [
          ['posts', 'Posts', _s.length],
          ['news', 'News', nF.length],
        ].map(function (l) {
          var o = Bh === l[0]
          return {
            label: l[1],
            count: String(l[2]),
            cls: 'soc-tab' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                socView: l[0],
              })
            },
          }
        }),
        vPosts: Bh === 'posts',
        vNews: Bh === 'news',
        posts: _s,
        news: nF,
      },
      Fn = U.iab,
      Da = {
        open: !1,
        paras: [],
        assets: [],
        thread: [],
      },
      dc = function () {
        s.setState({
          iab: null,
        })
      }
    if (Fn && Fn.kind === 'news' && nF[Fn.i]) {
      var Qd = nF[Fn.i],
        Ep = SB[Qd.source] || 'news.example',
        Iv = C.chg >= 0
      Da = {
        open: !0,
        isReader: !0,
        isPost: !1,
        isWeb: !1,
        close: dc,
        siteName: Qd.source,
        domain: Ep,
        title: Qd.title,
        date: Qd.date,
        readTime: 3 + (Fn.i % 4) + ' min read',
        srcIni: Qd.source
          .split(' ')
          .map(function (l) {
            return l[0]
          })
          .join('')
          .slice(0, 2),
        lede:
          aU +
          ' ' +
          (Iv ? 'extended gains' : 'came under pressure') +
          ' as traders repositioned across major venues, with perpetual futures volume running ahead of spot.',
        paras: [
          'Open interest in ' +
            Wn +
            ' perpetuals rose over the session while funding rates stayed ' +
            (Fe.fund >= 0
              ? 'modestly positive, a sign that longs are paying to hold positions but not at extreme levels.'
              : 'slightly negative, suggesting shorts are crowded.'),
          'Analysts pointed to ' +
            formatPrice(C.price * 0.97) +
            ' as near-term support and ' +
            formatPrice(C.price * 1.05) +
            ' as the next level to watch. A clean break above it could pull in sidelined buyers, while a loss of support would likely trigger liquidations on leveraged longs.',
          'Liquidity remains fragmented across exchanges, and spreads between venues widened briefly during the move. Traders routing orders through aggregators saw tighter fills than those executing on a single book.',
        ],
        assets: Qd.syms.map(Tp),
        copy: function () {
          try {
            navigator.clipboard.writeText('https://' + Ep + '/')
          } catch {}
          Ee('Link copied.')
        },
      }
    } else if (Fn && Fn.kind === 'post' && _s[Fn.i]) {
      var _n = _s[Fn.i]
      Da = {
        open: !0,
        isReader: !1,
        isPost: !0,
        isWeb: !1,
        close: dc,
        siteName: _n.platform,
        domain:
          _n.platform === 'X'
            ? 'x.com'
            : _n.platform === 'Farcaster'
              ? 'warpcast.com'
              : _n.platform === 'Reddit'
                ? 'reddit.com'
                : 't.me',
        title: _n.name,
        name: _n.name,
        handle: _n.handle,
        avatar: _n.avatar,
        ini: _n.ini,
        color: _n.color,
        platform: _n.platform,
        date: _n.ago + ' ago',
        text: _n.text,
        tag: _n.tag,
        tagCls: _n.tagCls,
        likes: _n.likes,
        replies: _n.replies,
        thread: [0, 1, 2].map(function (l) {
          var o = ti[(hashString(_n.handle) + l * 2) % ti.length]
          return {
            handle: o[1],
            avatar: generateAvatar(o[1]),
            ini: o[0].slice(0, 2).toUpperCase(),
            color: Li[(l + 2) % Li.length],
            ago: (l + 1) * 7 + 'm',
            text: [
              'Agree, the bid looks real this time.',
              'Careful, funding can flip fast on this one.',
              'Where are you getting the best fills? ' + Fe.name + ' for me today.',
            ][l],
          }
        }),
        assets: [Tp(Wn)],
        copy: function () {
          Ee('Link copied.')
        },
      }
    } else if (Fn && Fn.kind === 'doc') {
      var Qh = {
          terms: [
            'Terms of Use',
            [
              'OpenFutures routes your orders to third-party venues. Each venue has its own rules, fees and risks, and your orders are subject to them.',
              'Perpetual futures are leveraged products. You can lose more than your margin on a position, and positions can be liquidated without notice when the mark price reaches your liquidation price.',
              'Spot assets, including tokenized stocks, ETFs, gold and currency stablecoins, are held through the venue that filled your order and carry that venue and issuer risk. Nothing in OpenFutures is investment advice.',
              'You are responsible for complying with the laws where you live. Access may be restricted in some regions.',
            ],
          ],
          privacy: [
            'Privacy Policy',
            [
              'We collect the information needed to run your account: your wallet or login identifiers, the venues you connect, your orders and positions, and basic device data.',
              'We use it to route orders, show your portfolio, keep the service secure and improve OpenFutures. We do not sell your personal data.',
              'You can ask for a copy of your data or ask us to delete it, subject to records we must keep by law.',
            ],
          ],
          cookies: [
            'Cookie Policy',
            [
              'OpenFutures uses essential cookies and local storage to keep you signed in, remember your settings such as theme and routing, and protect the service.',
              'We do not use advertising cookies. Optional analytics, if added, will ask for your consent separately.',
            ],
          ],
        },
        Vv = Qh[Fn.doc] || Qh.terms
      Da = {
        open: !0,
        isReader: !0,
        isPost: !1,
        isWeb: !1,
        close: dc,
        siteName: 'OpenFutures',
        domain: 'openfutures.app',
        title: Vv[0],
        date: 'Draft',
        readTime: 'Summary',
        srcIni: 'OF',
        lede: 'A plain-language summary. The full legal text will replace this before launch.',
        paras: Vv[1],
        assets: [],
        copy: function () {
          Ee('Link copied.')
        },
      }
    } else
      Fn &&
        Fn.kind === 'web' &&
        (Da = {
          open: !0,
          isReader: !1,
          isPost: !1,
          isWeb: !0,
          close: dc,
          siteName: Fn.name,
          domain: Fn.url.replace(/^https?:\/\//, '').split('/')[0],
          url: Fn.url,
          title: Fn.name,
          copy: function () {
            try {
              navigator.clipboard.writeText(Fn.url)
            } catch {}
            Ee('Link copied.')
          },
        })
    if (Da.open) {
      var cd = Fn.kind === 'web' ? Fn.url : 'https://' + (Da.domain || '') + '/',
        ch = s.props.browseProxy,
        ud = U.iabStack || [],
        hd = U.iabFwd || []
      ;((Da.url = cd),
        (Da.frameSrc = ch ? ch + '?url=' + encodeURIComponent(cd) + (U.iabNonce ? '&r=' + U.iabNonce : '') : cd),
        (Da.canLoad = !!ch),
        (Da.noLoad = !ch),
        (Da.backDis = !1),
        (Da.fwdDis = hd.length === 0),
        (Da.back = function () {
          ud.length
            ? s.setState({
                iab: ud[ud.length - 1],
                iabStack: ud.slice(0, -1),
                iabFwd: hd.concat([Fn]),
              })
            : s.setState({
                iab: null,
                iabStack: [],
                iabFwd: [],
              })
        }),
        (Da.fwd = function () {
          hd.length &&
            s.setState({
              iab: hd[hd.length - 1],
              iabFwd: hd.slice(0, -1),
              iabStack: ud.concat([Fn]),
            })
        }),
        (Da.close = function () {
          s.setState({
            iab: null,
            iabStack: [],
            iabFwd: [],
          })
        }),
        (Da.visit = function () {
          s.setState({
            iab: {
              kind: 'web',
              url: cd,
              name: Da.siteName,
            },
            iabStack: ud.concat([Fn]),
            iabFwd: [],
          })
        }),
        (Da.reload = function () {
          s.setState({
            iabNonce: Date.now(),
          })
        }),
        (Da.cycleText = function () {
          s.setState({
            iabText: ((U.iabText || 0) + 1) % 3,
          })
        }),
        (Da.rdCls = 'rd rd-t' + (U.iabText || 0) + (Fn.kind === 'doc' ? ' rd-doc' : '')),
        (Da.progCls = 'sf-prog ' + ((U.iabNonce || 0) % 2 ? 'pa' : 'pb')),
        (Da.share = function () {
          try {
            if (navigator.share) {
              navigator.share({
                title: Da.title || Da.siteName,
                url: cd,
              })
              return
            }
          } catch {}
          try {
            navigator.clipboard.writeText(cd)
          } catch {}
          Ee('Link copied.')
        }),
        Da.copy,
        (Da.copy = function () {
          try {
            navigator.clipboard.writeText(cd)
          } catch {}
          Ee('Link copied.')
        }))
    }
    tn.links.forEach(function (l) {
      l.open = function (o) {
        ;(o && o.preventDefault && o.preventDefault(),
          s.setState({
            iab: {
              kind: 'web',
              url: l.href,
              name: l.label.replace(/^(Research on|Chart on) /, ''),
            },
            iabStack: [],
            iabFwd: [],
          }))
      }
    })
    var ai = U.assetSheet,
      sF = ai ? lt(ai) : null,
      Rp = {
        open: !1,
        rows: [],
        venues: [],
        links: [],
      }
    if (sF) {
      var zv = oh(sF),
        Bc = !!(U.fav || {})[ai]
      Rp = Object.assign(
        {
          open: !0,
          sym: ai,
          logo: logos[ai.toLowerCase()],
          price: formatPrice(sF.price),
          chg: (sF.chg >= 0 ? '+' : '') + sF.chg.toFixed(2) + '%',
          dir: sF.chg >= 0 ? 'up' : 'down',
          favFill: Bc ? 'currentColor' : 'none',
          favPressed: Bc ? 'true' : 'false',
          toggleFav: function () {
            var l = Object.assign({}, U.fav)
            ;((l[ai] = !Bc),
              s.setState({
                fav: l,
              }),
              Ee((Bc ? 'Removed ' : 'Added ') + ai + ee + ' ' + (Bc ? 'from' : 'to') + ' your watchlist.'))
          },
          share: function () {
            s.setState({
              assetSheet: null,
              share: {
                kind: 'asset',
                sym: ai,
              },
              shMsg: null,
              shCopied: !1,
            })
          },
          close: function () {
            s.setState({
              assetSheet: null,
            })
          },
          trade: function () {
            ;(s.setState({
              assetSheet: null,
            }),
              Me(ai)())
          },
        },
        zv,
      )
    }
    var lx = {
        cls: 'tab tab-soc' + (U.ptab === 'socials' ? ' is-active' : ''),
        pressed: U.ptab === 'socials' ? 'true' : 'false',
        fg: Ks.fg.score + ' ' + Ks.fg.label,
        fgCls: 'st-fg ' + Ks.fg.cls.replace('fg-label ', ''),
        pick: function () {
          var l = U.vh || (typeof window < 'u' ? window.innerHeight : 900)
          s.setState({
            ptab: 'socials',
            dockOpen: !0,
            dockH: Math.max(U.dockH || 0, Math.min(480, Math.round(l * 0.5))),
          })
        },
      },
      uh = function (l) {
        var o = {
          mode: l,
          hover: null,
          tpslOn: !1,
          reduceOnly: !1,
          otype: U.otype === 'limit' ? 'limit' : 'market',
          hmDet: null,
          ptab:
            l === 'spot' && (U.ptab === 'positions' || U.ptab === 'funding')
              ? 'holdings'
              : l === 'perps' && U.ptab === 'holdings'
                ? 'positions'
                : U.ptab,
          hmView:
            U.hmView === 'positions' || U.hmView === 'holdings' ? (l === 'spot' ? 'holdings' : 'positions') : U.hmView,
          wview: l === 'spot' && U.wview === 'funding' ? 'markets' : U.wview,
        }
        s.setState(o)
      },
      Ip = {
        spotCls: 'ms-opt' + (w ? ' is-on' : ''),
        perpsCls: 'ms-opt' + (w ? '' : ' is-on'),
        spotPressed: w ? 'true' : 'false',
        perpsPressed: w ? 'false' : 'true',
        setSpot: function () {
          w || (uh('spot'), Ee('Spot on. You buy and hold the asset, from the same USDC balance.'))
        },
        setPerps: function () {
          w && (uh('perps'), Ee('Perps on. Go long or short with leverage.'))
        },
      },
      hh = function (l, o) {
        return {
          size: l.sizeText,
          roeA: (l.pnlCls === 'down' ? '▼ ' : '▲ ') + String(l.roeText).replace(/^[+-]/, ''),
          details: function () {
            s.setState({
              hmDet: {
                kind: 'pos',
                i: o,
              },
            })
          },
          sym: l.sym,
          lev: l.levText,
          logo: l.logo,
          side: l.sideLabel,
          sideCls: l.sideCls,
          venue: l.venueName,
          venueLogo: l.venueLogo,
          pnl: l.pnlText,
          roe: l.roeText,
          pnlCls: l.pnlCls,
        }
      },
      er = {
        pos: Pa.map(hh),
        here: Pa.map(function (l, o) {
          return {
            p: l,
            pi: o,
          }
        })
          .sort(function (l, o) {
            return (o.p.sym === C.sym) - (l.p.sym === C.sym)
          })
          .map(function (l) {
            return hh(l.p, l.pi)
          }),
        hasHere: !1,
        hereCount: '',
        ord: hl.map(function (l, o) {
          return {
            amount: l.amountText,
            details: function () {
              s.setState({
                hmDet: {
                  kind: 'ord',
                  i: o,
                },
              })
            },
            sym: l.sym,
            logo: l.logo,
            side: l.sideLabel,
            sideCls: l.sideCls,
            venue: l.venueName,
            venueLogo: l.venueLogo,
            price: l.priceText,
            type: l.type,
            filled: l.filledText,
          }
        }),
        hist: RU.slice(0, 30).map(function (l, o) {
          var B = du[o] || {},
            Q = B.pnl != null
          return {
            venueLogo: l.venueLogo,
            details: function () {
              s.setState({
                hmDet: {
                  kind: 'hist',
                  i: o,
                },
              })
            },
            sym: l.sym,
            logo: l.logo,
            action: B.action || '',
            sideCls: B.side === 'long' ? 'long' : 'short',
            time: l.time,
            big: Q ? formatSignedUsd(B.pnl) : l.priceText,
            sub: Q ? 'Realized' : l.amountText,
            pnlCls: Q ? (B.pnl >= 0 ? 'up' : 'down') : '',
          }
        }),
      }
    ;((er.here = w
      ? or
          .slice()
          .sort(function (l, o) {
            return (o.sym === C.sym) - (l.sym === C.sym)
          })
          .map(function (l) {
            return {
              details: function () {
                s.setState({
                  sym: l.sym,
                  side: 'short',
                  sheet: 'open',
                })
              },
              logo: l.logo,
              venueLogo: '',
              hasVenue: !1,
              sym: l.sym,
              sfx: '',
              lev: '',
              side: l.qtyN + ' ' + l.sym,
              sideCls: 'hold',
              pnl: (l.pl >= 0 ? '+$' : '-$') + l.pnlN.slice(1),
              pnlCls: l.pnlCls,
              roeA: (l.pl >= 0 ? '▲ ' : '▼ ') + Math.abs(l.pc).toFixed(2) + '%',
            }
          })
      : er.here.map(function (l) {
          return Object.assign(
            {
              sfx: '-PERP',
              hasVenue: !0,
            },
            l,
          )
        })),
      (er.pos = er.pos.map(function (l) {
        return Object.assign(
          {
            sfx: '-PERP',
            hasVenue: !0,
          },
          l,
        )
      })),
      (er.hereTitle = w ? 'Your holdings' : 'Open positions'),
      (er.hasHere = er.here.length > 0),
      (er.hereCount = String(er.here.length)))
    var co =
        U.aiChats && U.aiChats.length
          ? U.aiChats
          : [
              {
                id: 'c0',
                title: 'New Chat',
                msgs: [],
              },
            ],
      mh = U.aiCur || co[0].id,
      tr =
        co.filter(function (l) {
          return l.id === mh
        })[0] || co[0],
      Qc = U.aiLeft == null ? 25 : U.aiLeft,
      Oa = !!U.aiBusy,
      cc = function (l) {
        var o = l.toLowerCase(),
          B = null
        return (
          activeMarkets.forEach(function (Q) {
            var p = new RegExp('(^|[^a-z])' + Q.sym.toLowerCase() + '([^a-z]|$)')
            !B && (p.test(o) || o.indexOf(Q.name.toLowerCase()) > -1) && (B = Q)
          }),
          B
        )
      },
      ix = function () {
        var l = activeMarkets
            .map(function (Q) {
              return (
                Q.sym +
                ' ' +
                formatPrice(Q.price) +
                ' ' +
                (Q.chg >= 0 ? '+' : '') +
                Q.chg.toFixed(2) +
                '% vol ' +
                Q.vol +
                ' oi ' +
                Q.oi
              )
            })
            .join('; '),
          o =
            Pa.map(function (Q) {
              return (
                Q.sym +
                ' ' +
                Q.sideLabel +
                ' ' +
                Q.levText +
                ' size ' +
                Q.sizeText +
                ' entry ' +
                Q.entryText +
                ' mark ' +
                Q.markText +
                ' liq ' +
                Q.liqText +
                ' pnl ' +
                Q.pnlText +
                ' (' +
                Q.roeText +
                ') on ' +
                Q.venueName
              )
            }).join('; ') || 'none',
          B = Mi.all
            .map(function (Q) {
              return Q.name + ' ' + Q.fill + ' ' + Q.delta
            })
            .join('; ')
        return (
          'Mode: ' +
          (w ? 'Spot' : 'Perps') +
          '. Viewing ' +
          C.sym +
          ee +
          '. Equity ' +
          formatUsd(gm) +
          `.
Markets: ` +
          l +
          `
Positions: ` +
          o +
          `
Venue quotes for ` +
          C.sym +
          ' (best first): ' +
          B +
          `
Fear and greed for ` +
          C.sym +
          ': ' +
          Ks.fg.score +
          ' ' +
          Ks.fg.label +
          '.'
        )
      },
      ph = function (l) {
        var o = l.toLowerCase(),
          B = cc(l) || C,
          Q = qa(B),
          p = [],
          c = function (S) {
            return (S >= 0 ? '+' : '') + S.toFixed(2) + '%'
          }
        if (/position|risk|liquid|exposure|my (trades|book|pnl)|portfolio/.test(o)) {
          if (!Pa.length) return 'You have no open positions right now.'
          var v = Pa.reduce(function (S, Y) {
            return S + (parseFloat(Y.pnlText.replace(/[$,+]/g, '')) || 0)
          }, 0)
          p.push('You have ' + Pa.length + ' open positions, unrealized ' + formatSignedUsd(v) + '.')
          var j = null
          return (
            Pa.forEach(function (S) {
              var Y = parseFloat(S.markText.replace(/[$,]/g, '')),
                de = parseFloat(S.liqText.replace(/[$,]/g, '')),
                ue = (Math.abs(Y - de) / Y) * 100
              ;(p.push(
                '- ' +
                  S.sym +
                  '-PERP ' +
                  S.sideLabel.toLowerCase() +
                  ' ' +
                  S.levText +
                  ' on ' +
                  S.venueName +
                  ': ' +
                  S.pnlText +
                  ' (' +
                  S.roeText +
                  '), liquidation ' +
                  ue.toFixed(1) +
                  '% away',
              ),
                (!j || ue < j.d) &&
                  (j = {
                    p: S,
                    d: ue,
                  }))
            }),
            j &&
              p.push(
                'Closest to liquidation: ' +
                  j.p.sym +
                  '-PERP at ' +
                  j.d.toFixed(1) +
                  '% away. ' +
                  (j.d < 10
                    ? 'Consider adding margin, reducing size or setting a stop loss.'
                    : 'Nothing is close to liquidation.'),
              ),
            p.join(`
`)
          )
        }
        if (/gain|pump|top perform|up the most|winners/.test(o)) {
          var b = activeMarkets
            .slice()
            .sort(function (S, Y) {
              return Y.chg - S.chg
            })
            .slice(0, 5)
          return (
            `Top gainers in the last 24 hours:
` +
            b.map(function (S) {
              return '- ' + S.sym + ee + ' ' + c(S.chg) + ' at $' + formatPrice(S.price)
            }).join(`
`)
          )
        }
        if (/los|dump|worst|down the most|red/.test(o)) {
          var D = activeMarkets
            .slice()
            .sort(function (S, Y) {
              return S.chg - Y.chg
            })
            .slice(0, 5)
          return (
            `Biggest losers in the last 24 hours:
` +
            D.map(function (S) {
              return '- ' + S.sym + ee + ' ' + c(S.chg) + ' at $' + formatPrice(S.price)
            }).join(`
`)
          )
        }
        if (/explain|what is|what are|how does/.test(o) && /funding/.test(o))
          return `Funding is a payment between longs and shorts that keeps a perp’s price close to the spot price.
- When funding is positive, longs pay shorts. That usually means more traders are long.
- When it is negative, shorts pay longs.
- Rates differ by venue, so you can sometimes go long where funding is cheap and short where it is expensive. That is the "best carry" in Market Watch, Funding.`
        if (/funding|carry|rate/.test(o)) {
          if (cc(l)) {
            var L = Q.vm.slice().sort(function (S, Y) {
              return S.fh - Y.fh
            })
            return (
              B.sym +
              `-PERP funding per hour by venue:
` +
              L.map(function (S) {
                return '- ' + S.v.name + ' ' + c(S.fh)
              }).join(`
`) +
              `
Best carry: long on ` +
              L[0].v.name +
              ', short on ' +
              L[L.length - 1].v.name +
              ', spread ' +
              (Q.fSpread * 24 * 365).toFixed(1) +
              '% a year.'
            )
          }
          var T = activeMarkets
            .map(function (S) {
              return {
                y: S,
                st: qa(S),
              }
            })
            .sort(function (S, Y) {
              return Y.st.fSpread - S.st.fSpread
            })
            .slice(0, 4)
          return (
            `Widest funding spreads across venues right now (annualized):
` +
            T.map(function (S) {
              var Y = S.st.vm.slice().sort(function (de, ue) {
                return de.fh - ue.fh
              })
              return (
                '- ' +
                S.y.sym +
                '-PERP ' +
                (S.st.fSpread * 24 * 365).toFixed(1) +
                '%: long on ' +
                Y[0].v.name +
                ', short on ' +
                Y[Y.length - 1].v.name
              )
            }).join(`
`) +
            `
Carry trades still carry price and venue risk, and rates change every hour.`
          )
        }
        if (/venue|fill|cheap|route|where should|best price|execute/.test(o))
          return (
            'For ' +
            C.sym +
            ee +
            ` at your current size, venues ranked by all-in cost:
` +
            Mi.all.map(function (S, Y) {
              return '- ' + (Y + 1) + '. ' + S.name + ' ' + S.fill + (Y === 0 ? ' (best)' : ' ' + S.delta)
            }).join(`
`) +
            `
Ranking includes price, fee and depth for your size, and updates as the books move.`
          )
        if (/fear|greed|sentiment|mood|people saying|social/.test(o))
          return (
            'Fear and greed for ' +
            C.sym +
            ' is ' +
            Ks.fg.score +
            ', ' +
            Ks.fg.label.toLowerCase() +
            '. Yesterday it was ' +
            Ks.fg.yday +
            ', last week ' +
            Ks.fg.week +
            `.
` +
            Ks.fg.comps.map(function (S) {
              return '- ' + S.k + ': ' + S.v
            }).join(`
`) +
            `
` +
            Ks.bull +
            '% of recent posts are bullish. The Socials tab has the posts and news behind this.'
          )
        if (/spot|perps?|perpetual|leverage/.test(o))
          return (
            'OpenFutures has two modes on one USDC balance. Spot buys the asset itself: crypto, tokenized stocks, ETFs, gold and currency stablecoins, with no leverage and nothing to liquidate. Perps go long or short with leverage on the same markets, settled in USDC with funding every hour. Switch between them in the top bar. ' +
            (w ? 'You are in Spot now.' : 'You are in Perps now.')
          )
        var W = qa(B)
          .vm.slice()
          .sort(function (S, Y) {
            return S.fh - Y.fh
          })
        return (
          p.push(
            B.name +
              ' (' +
              B.sym +
              ee +
              ') is at $' +
              formatPrice(B.price) +
              ', ' +
              c(B.chg) +
              ' in the last 24 hours.',
          ),
          p.push('- 24h volume ' + B.vol + ', open interest ' + B.oi + ', up to ' + B.max + 'x leverage'),
          p.push(
            '- Funding per hour ranges from ' +
              c(W[0].fh) +
              ' on ' +
              W[0].v.name +
              ' to ' +
              c(W[W.length - 1].fh) +
              ' on ' +
              W[W.length - 1].v.name,
          ),
          B.sym === C.sym &&
            p.push(
              '- Fear and greed ' +
                Ks.fg.score +
                ' (' +
                Ks.fg.label.toLowerCase() +
                '), best venue right now ' +
                Mi.all[0].name,
            ),
          cc(l) ||
            p.push('I can also check your positions, rank venues for a fill, find funding carry, or list top movers.'),
          p.join(`
`)
        )
      },
      Wv = function (l, o, B, Q) {
        var p = (s.state.aiChats && s.state.aiChats.length ? s.state.aiChats : co).map(function (v) {
            if (v.id !== l) return v
            var j = v.msgs.slice()
            return (
              (j[o] = Object.assign({}, j[o], {
                text: B,
                pending: !Q,
              })),
              Object.assign({}, v, {
                msgs: j,
              })
            )
          }),
          c = {
            aiChats: p,
          }
        ;(Q && (c.aiBusy = !1), s.setState(c))
      },
      Ov = function (l) {
        var o = String(l || '').trim()
        if (!(!o || s.state.aiBusy || Qc <= 0)) {
          var B = tr.id,
            Q = tr.msgs.filter(function (Y) {
              return !Y.pending
            }),
            p = tr.msgs.length ? tr.title : o.length > 34 ? o.slice(0, 32) + '…' : o,
            c = Q.concat([
              {
                role: 'user',
                text: o,
              },
              {
                role: 'ai',
                text: '',
                pending: !0,
              },
            ]),
            v = c.length - 1,
            j = co.map(function (Y) {
              return Y.id === B
                ? Object.assign({}, Y, {
                    msgs: c,
                    title: p,
                  })
                : Y
            })
          ;(co.filter(function (Y) {
            return Y.id === B
          }).length ||
            (j = [
              {
                id: B,
                title: p,
                msgs: c,
              },
            ].concat(j)),
            s.setState({
              aiChats: j,
              aiCur: B,
              aiInput: '',
              aiBusy: !0,
              aiLeft: Qc - 1,
              aiMenu: !1,
            }),
            setTimeout(function () {
              var Y = document.getElementById('ai-body')
              Y && (Y.scrollTop = Y.scrollHeight)
            }, 30))
          var b = ix(),
            D = Q.slice(-8).map(function (Y) {
              return {
                role: Y.role === 'ai' ? 'assistant' : 'user',
                content: Y.text,
              }
            }),
            L =
              `You are OpenFutures AI, the assistant inside OpenFutures, a perpetual futures aggregator that routes orders to the cheapest of six venues. Answer in plain, short sentences, using the live data below. Use short "- " bullet lines for lists. Never use em dashes. Do not give personalized financial advice or tell the user to buy or sell; explain the data and the trade-offs instead.

Live data:
` + b,
            T = function (Y) {
              ;(Wv(B, v, Y, !0),
                setTimeout(function () {
                  var de = document.getElementById('ai-body')
                  de && (de.scrollTop = de.scrollHeight)
                }, 30))
            },
            W = function () {
              T(ph(o))
            }
          if (((s._aiAbort = typeof AbortController < 'u' ? new AbortController() : null), s.props.aiEndpoint)) {
            fetch(s.props.aiEndpoint, {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
              },
              body: JSON.stringify({
                system: L,
                messages: D.concat([
                  {
                    role: 'user',
                    content: o,
                  },
                ]),
              }),
              signal: s._aiAbort ? s._aiAbort.signal : undefined,
            })
              .then(function (Y) {
                return Y.ok ? Y.json() : Promise.reject(Y.status)
              })
              .then(function (Y) {
                T(Y && Y.text ? Y.text : ph(o))
              })
              .catch(function (Y) {
                ;(Y && Y.name === 'AbortError') || W()
              })
            return
          }
          if (s._sample) {
            var S = [
              {
                role: 'user',
                content:
                  L +
                  `

The user asks: ` +
                  (D.length
                    ? D.map(function (Y) {
                        return Y.role + ': ' + Y.content
                      }).join(`
`) +
                      `
user: `
                    : '') +
                  o,
              },
            ]
            s._sample(S, {
              onText: function (Y) {
                Wv(B, v, Y.text, !1)
              },
              signal: s._aiAbort ? s._aiAbort.signal : undefined,
              cache: !1,
              modelTier: 'quick',
            })
              .then(function (Y) {
                T(Y.text || ph(o))
              })
              .catch(function (Y) {
                if (Y && Y.code === 'cancelled') {
                  T((Y.text || '') + (Y.text ? '' : 'Stopped.'))
                  return
                }
                if (Y && Y.text) {
                  T(Y.text)
                  return
                }
                ;((s._sample = Y && Y.code === 'not_granted' ? null : s._sample), W())
              })
            return
          }
          setTimeout(W, 450)
        }
      },
      Zv = [
        ['▲', C.sym + ' market overview'],
        ['%', 'Best funding carry right now'],
        ['↑', 'Top gainers today'],
        ['↓', 'Biggest losers today'],
        ['⊕', 'Where is the best fill for ' + C.sym + '?'],
        ['!', 'Risk check on my positions'],
        ['◎', 'Fear and greed for ' + C.sym],
        ['?', 'Explain funding rates'],
        ['★', 'How is BTC doing?'],
        ['≡', 'Funding for SOL by venue'],
        ['⚖', 'Spot or Perps, what is the difference?'],
        ['→', 'What is moving the market?'],
      ],
      md = function (l, o) {
        var B = l.concat(l)
        return {
          cls: 'ai-track ' + (o ? 'rev' : ''),
          items: B.map(function (Q, p) {
            var c = p < l.length
            return {
              ic: Q[0],
              label: Q[1],
              tab: c ? 0 : -1,
              hidden: c ? 'false' : 'true',
              ask: function () {
                Ov(Q[1])
              },
            }
          }),
        }
      },
      wB = function (l) {
        return String(l || '')
          .replace(/\*\*/g, '')
          .replace(/\u2014/g, ', ')
          .split(
            `
`,
          )
          .filter(function (o) {
            return o.trim().length
          })
          .map(function (o) {
            var B = /^\s*[-*\u2022]\s+/.test(o)
            return {
              text: B ? o.replace(/^\s*[-*\u2022]\s+/, '') : o,
              cls: B ? 'ai-li' : '',
            }
          })
      },
      LB = {
        showLauncher: !U.aiOpen && !U.aiHidden,
        isOpen: !!U.aiOpen,
        launchCls: 'ai-launch scr-' + (U.screen || 'detail'),
        kbd:
          typeof navigator < 'u' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '')
            ? '⌘ /'
            : 'Ctrl /',
        open: function () {
          s.setState({
            aiOpen: !0,
            srch: !1,
          })
        },
        hide: function () {
          ;(s.setState({
            aiHidden: !0,
          }),
            Ee(
              'Assistant hidden. Press ' +
                (typeof navigator < 'u' && /Mac/.test(navigator.platform || '') ? '⌘' : 'Ctrl') +
                ' / to open it any time.',
            ))
        },
        close: function () {
          s.setState({
            aiOpen: !1,
            aiMenu: !1,
          })
        },
        panelCls: 'ai-panel' + (U.aiExpanded ? ' is-expanded' : ''),
        expandLabel: U.aiExpanded ? 'Shrink' : 'Expand',
        toggleExpand: function () {
          s.setState({
            aiExpanded: !U.aiExpanded,
          })
        },
        title: tr.msgs.length ? tr.title : 'New Chat',
        menuOpen: !!U.aiMenu,
        menuOpenStr: U.aiMenu ? 'true' : 'false',
        toggleMenu: function () {
          s.setState({
            aiMenu: !U.aiMenu,
          })
        },
        chats: co
          .filter(function (l) {
            return l.msgs.length
          })
          .map(function (l) {
            return {
              title: l.title,
              meta: Math.ceil(l.msgs.length / 2) + ' questions',
              cls: 'ai-mi' + (l.id === tr.id ? ' is-on' : ''),
              pick: function () {
                s.setState({
                  aiCur: l.id,
                  aiMenu: !1,
                })
              },
            }
          })
          .concat(
            co.filter(function (l) {
              return l.msgs.length
            }).length
              ? []
              : [
                  {
                    title: 'No Chats Yet',
                    meta: 'Ask something to start',
                    cls: 'ai-mi muted',
                    pick: function () {
                      s.setState({
                        aiMenu: !1,
                      })
                    },
                  },
                ],
          ),
        newChat: function () {
          if (!tr.msgs.length) {
            s.setState({
              aiMenu: !1,
            })
            return
          }
          var l = 'c' + Date.now()
          s.setState({
            aiChats: [
              {
                id: l,
                title: 'New Chat',
                msgs: [],
              },
            ].concat(co),
            aiCur: l,
            aiMenu: !1,
            aiInput: '',
          })
        },
        empty: !tr.msgs.length,
        msgs: tr.msgs.map(function (l) {
          var o = l.role === 'ai'
          return {
            isAi: o,
            cls: 'ai-msg ' + (o ? 'ai-a' : 'ai-u') + (l.pending ? ' pending' : ''),
            lines:
              l.pending && !l.text
                ? [
                    {
                      text: 'Thinking…',
                      cls: 'ai-think',
                    },
                  ]
                : wB(l.text),
            canCopy: o && !l.pending && !!l.text,
            copy: function () {
              try {
                navigator.clipboard.writeText(l.text)
              } catch {}
              Ee('Answer copied.')
            },
          }
        }),
        rows: [md(Zv.slice(0, 6), 0), md(Zv.slice(6), 1)],
        input: U.aiInput || '',
        onInput: function (l) {
          s.setState({
            aiInput: l.target.value,
          })
        },
        submit: function (l) {
          ;(l && l.preventDefault && l.preventDefault(), Ov(s.state.aiInput))
        },
        busy: Oa,
        idle: !Oa,
        sendDisabled: !(U.aiInput || '').trim() || Qc <= 0,
        stop: function () {
          try {
            s._aiAbort && s._aiAbort.abort()
          } catch {}
          s.setState({
            aiBusy: !1,
          })
        },
        left: String(Qc),
      },
      lF = 5,
      sU = U.obStep || 0,
      Kn = Math.max(0, Math.min(lF - 1, sU - 1)),
      uo = function (l) {
        try {
          localStorage.setItem('openfutures-routing', l)
        } catch {}
        s.setState({
          routing: l,
        })
      },
      uc = function (l) {
        try {
          localStorage.setItem('openfutures-prefvenue', l)
        } catch {}
        var o = Object.assign({}, U.venue)
        ;(Object.keys(o).forEach(function (B) {
          o[B] === 'best' && delete o[B]
        }),
          s.setState({
            prefVenue: l,
          }))
      },
      Vp = function (l) {
        return function (o) {
          ;(o && o.preventDefault && o.preventDefault(),
            o && o.stopPropagation && o.stopPropagation(),
            s.setState({
              iab: {
                kind: 'doc',
                doc: l,
              },
              iabStack: [],
              iabFwd: [],
            }))
        }
      },
      hc = function (l) {
        s.setState({
          obStep: Math.max(1, Math.min(lF, l)),
        })
        var o = typeof document < 'u' && document.getElementById('ob-track')
        o && o.style.setProperty('--drag', '0px')
      },
      Yv = ['BTC', 'ETH', 'SOL', 'HYPE', 'NVDA', 'US500', 'XAU', 'EURUSD'],
      vh = Mi.all[0] || {},
      zp = function () {
        var l = new Date(),
          o = l.toISOString()
        try {
          localStorage.setItem('openfutures-onboarded', o)
        } catch {}
        var B = Date.now()
        ;(s.setState({
          obOpen: !1,
          obStep: 0,
          termsAt: o,
          celebrate: B,
        }),
          clearTimeout(s._celT),
          (s._celT = setTimeout(function () {
            s.state.celebrate === B &&
              s.setState({
                celebrate: null,
              })
          }, 6500)))
      },
      rx = {
        open: !!U.obOpen,
        isTerms: sU === 0,
        isTour: sU > 0,
        t1Cls: 'ob-check' + (U.obT1 ? ' is-on' : ''),
        t1Str: U.obT1 ? 'true' : 'false',
        toggleT1: function (l) {
          ;(l && l.target && l.target.tagName === 'A') ||
            s.setState({
              obT1: !U.obT1,
              obDeclined: !1,
            })
        },
        t2Cls: 'ob-check' + (U.obT2 ? ' is-on' : ''),
        t2Str: U.obT2 ? 'true' : 'false',
        toggleT2: function (l) {
          ;(l && l.target && l.target.tagName === 'A') ||
            s.setState({
              obT2: !U.obT2,
              obDeclined: !1,
            })
        },
        openTerms: Vp('terms'),
        openPrivacy: Vp('privacy'),
        openCookies: Vp('cookies'),
        declined: !!U.obDeclined,
        decline: function () {
          s.setState({
            obDeclined: !0,
          })
        },
        acceptDis: !(U.obT1 && U.obT2),
        accept: function () {
          U.obT1 &&
            U.obT2 &&
            s.setState({
              obStep: 1,
              termsAt: new Date().toISOString(),
            })
        },
        stepText: 'Step ' + (Kn + 1) + ' of ' + lF,
        idx: String(Kn),
        h1: Kn === 0 ? 'false' : 'true',
        h2: Kn === 1 ? 'false' : 'true',
        h3: Kn === 2 ? 'false' : 'true',
        h4: Kn === 3 ? 'false' : 'true',
        h5: Kn === 4 ? 'false' : 'true',
        skip: zp,
        finish: zp,
        prev: function () {
          hc(sU - 1)
        },
        next: function () {
          hc(sU + 1)
        },
        prevDis: Kn === 0,
        notLast: Kn < lF - 1,
        isLast: Kn === lF - 1,
        dots: [0, 1, 2, 3, 4].map(function (l) {
          return {
            cls: 'ob-dot' + (l === Kn ? ' is-on' : ''),
            on: l === Kn ? 'true' : 'false',
            label: 'Step ' + (l + 1),
            go: function () {
              hc(l + 1)
            },
          }
        }),
        down: function (l) {
          if (!(l.target && l.target.closest && l.target.closest('button'))) {
            ;((s._obX = l.clientX), (s._obW = l.currentTarget.offsetWidth || 1))
            try {
              l.currentTarget.setPointerCapture(l.pointerId)
            } catch {}
          }
        },
        move: function (l) {
          if (s._obX != null) {
            var o = l.clientX - s._obX,
              B = document.getElementById('ob-track')
            B &&
              (B.classList.add('is-drag'),
              B.style.setProperty('--drag', ((Kn === 0 && o > 0) || (Kn === lF - 1 && o < 0) ? o * 0.3 : o) + 'px'))
          }
        },
        up: function (l) {
          if (s._obX != null) {
            var o = l.clientX - s._obX,
              B = s._obW || 1
            s._obX = null
            var Q = document.getElementById('ob-track')
            ;(Q && (Q.classList.remove('is-drag'), Q.style.setProperty('--drag', '0px')),
              Math.abs(o) > Math.min(80, B * 0.18) && hc(sU + (o < 0 ? 1 : -1)))
          }
        },
        venues: activeVenues.map(function (l, o) {
          var B = Mi.all.filter(function (Q) {
            return Q.name === l.name
          })[0]
          return {
            logo: l.logo,
            px: B ? B.fill : '',
          }
        }),
        bestName: vh.name ? vh.name + ' ' + vh.fill : '',
        routeCls: 'ob-switch' + (U.routing === 'off' ? '' : ' is-on'),
        routeStr: U.routing === 'off' ? 'false' : 'true',
        routeOff: U.routing === 'off',
        routeSub: U.routing === 'off' ? 'Off' : 'On, cheapest venue',
        toggleRoute: function () {
          uo(U.routing === 'off' ? 'smart' : 'off')
        },
        venuePick: activeVenues.map(function (l) {
          var o = (U.prefVenue || 'hyperliquid') === l.id
          return {
            logo: l.logo,
            name: l.name,
            cls: 'ob-venue' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              uc(l.id)
            },
          }
        }),
        spotCls: 'ob-mode' + (w ? ' is-on' : ''),
        spotStr: w ? 'true' : 'false',
        pickSpot: function () {
          uh('spot')
        },
        perpsCls: 'ob-mode' + (w ? '' : ' is-on'),
        perpsStr: w ? 'false' : 'true',
        pickPerps: function () {
          uh('perps')
        },
        themes: [
          ['dark', 'Dark'],
          ['light', 'Light'],
        ].map(function (l) {
          var o = (U.theme || 'dark') === l[0]
          return {
            label: l[1],
            sw: 'ob-tsw sw-' + l[0],
            cls: 'ob-theme' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              try {
                localStorage.setItem('openfutures-theme', l[0])
              } catch {}
              s.setState({
                theme: l[0],
              })
            },
          }
        }),
        watch: Yv.map(function (l) {
          var o = !!(U.fav || {})[l]
          return {
            sym: l,
            logo: logos[l.toLowerCase()],
            cls: 'ob-wchip' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              var B = Object.assign({}, U.fav)
              ;((B[l] = !o),
                s.setState({
                  fav: B,
                }))
            },
          }
        }),
        summary: [
          {
            k: 'Order routing',
            v:
              U.routing === 'off'
                ? (
                    activeVenues.filter(function (l) {
                      return l.id === (U.prefVenue || 'hyperliquid')
                    })[0] || {}
                  ).name + ' only'
                : 'Smart routing',
          },
          {
            k: 'App mode',
            v: w ? 'Spot' : 'Perps',
          },
          {
            k: 'Theme',
            v: (U.theme || 'dark') === 'light' ? 'Light' : 'Dark',
          },
          {
            k: 'Watchlist',
            v:
              Object.keys(U.fav || {}).filter(function (l) {
                return U.fav[l]
              }).length + ' markets',
          },
        ],
      },
      kB = U.termsAt ? new Date(U.termsAt) : null,
      Gv = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      ox = {
        open: !!U.stOpen,
        openIt: function () {
          s.setState({
            stOpen: !0,
            profile: !1,
          })
        },
        close: function () {
          s.setState({
            stOpen: !1,
          })
        },
        termsLine: kB
          ? 'Terms, privacy and cookies accepted ' +
            Gv[kB.getUTCMonth()] +
            ' ' +
            kB.getUTCDate() +
            ', ' +
            kB.getUTCFullYear()
          : 'Terms not yet accepted',
        replay: function () {
          s.setState({
            stOpen: !1,
            obOpen: !0,
            obStep: 1,
          })
        },
      },
      Wp = function () {
        s.setState({
          chartFs: !0,
          aiOpen: !1,
        })
        try {
          var l = document.documentElement,
            o = l.requestFullscreen || l.webkitRequestFullscreen
          if (o) {
            var B = o.call(l),
              Q = function () {
                try {
                  I &&
                    screen.orientation &&
                    screen.orientation.lock &&
                    screen.orientation.lock('landscape').catch(function () {})
                } catch {}
              }
            B && B.then ? B.then(Q).catch(function () {}) : Q()
          }
        } catch {}
      },
      jh = function () {
        s.setState({
          chartFs: !1,
        })
        try {
          screen.orientation && screen.orientation.unlock && screen.orientation.unlock()
        } catch {}
        try {
          var l = document.fullscreenElement || document.webkitFullscreenElement
          l && (document.exitFullscreen || document.webkitExitFullscreen).call(document)
        } catch {}
      },
      CB = {
        show: !!U.celebrate,
        bits: [],
      }
    if (U.celebrate) {
      for (
        var iF = createSeededRandom(hashString('cel' + U.celebrate)),
          DB = ['#2d63f5', '#d7303a', 'var(--text)', '#6f97ff', 'var(--text-3)', '#ff6166'],
          kF = 0;
        kF < 90;
        kF++
      ) {
        var Op = 5 + Math.round(iF() * 7),
          Jv = iF() < 0.5 ? Op : Math.round(Op * (0.4 + iF() * 0.5))
        CB.bits.push({
          cls: 'cel-bit' + (iF() < 0.3 ? ' sway' : ''),
          st:
            'left: ' +
            (iF() * 100).toFixed(1) +
            '%; width: ' +
            Op +
            'px; height: ' +
            Jv +
            'px; background: ' +
            DB[kF % DB.length] +
            '; animation-delay: ' +
            (iF() * 1.1).toFixed(2) +
            's; animation-duration: ' +
            (2.4 + iF() * 2).toFixed(2) +
            's; --r: ' +
            Math.round(360 + iF() * 900) +
            'deg; --x: ' +
            Math.round((iF() - 0.5) * 160) +
            'px',
        })
      }
      ;((CB.sub =
        "You're all set" +
        (U.user ? ', ' + U.user : ', kai.trades') +
        '. ' +
        (w ? 'Spot' : 'Perps') +
        ', ' +
        (U.routing === 'off'
          ? ((
              activeVenues.filter(function (l) {
                return l.id === U.prefVenue
              })[0] || {}
            ).name || 'one venue') + ' only'
          : 'smart routing on') +
        '.'),
        (CB.close = function () {
          s.setState({
            celebrate: null,
            celText: null,
          })
        }),
        (CB.title = U.celText ? "You're funded" : 'Welcome to OpenFutures'),
        U.celText && (CB.sub = U.celText))
    }
    var ia = [
        {
          id: 'ma20',
          name: 'MA 20',
          desc: 'Simple moving average',
          color: '#e5b75a',
          g: 'o',
        },
        {
          id: 'ma50',
          name: 'MA 50',
          desc: 'Simple moving average',
          color: '#b49cff',
          g: 'o',
        },
        {
          id: 'ema200',
          name: 'EMA 200',
          desc: 'Exponential moving average',
          color: '#4fd1b8',
          g: 'o',
        },
        {
          id: 'bb',
          name: 'Bollinger Bands',
          desc: '20, 2 standard deviations',
          color: '#8b8b88',
          g: 'o',
        },
        {
          id: 'vwap',
          name: 'VWAP',
          desc: 'Volume weighted average price',
          color: '#f0a35a',
          g: 'o',
        },
        {
          id: 'vol',
          name: 'Volume',
          desc: 'Bars under the price',
          color: '#3b6ff6',
          g: 'o',
        },
        {
          id: 'rsi',
          name: 'RSI 14',
          desc: 'Relative strength, 70 and 30 lines',
          color: '#b49cff',
          g: 'p',
        },
        {
          id: 'macd',
          name: 'MACD',
          desc: '12, 26, 9 with histogram',
          color: '#6f97ff',
          g: 'p',
        },
      ],
      pd = U.ind || {
        vol: !0,
      },
      lU = U.taTool || 'cursor',
      xh = U.draws || {},
      TB = xh[C.sym] || [],
      Zp = [
        ['cursor', 'Pointer'],
        ['trend', 'Trend line'],
        ['ray', 'Ray'],
        ['hline', 'Horizontal line'],
        ['fib', 'Fibonacci retracement'],
        ['rect', 'Rectangle'],
        ['measure', 'Measure'],
      ],
      mc = {
        cursor: '↖',
        trend: '╱',
        ray: '↗',
        hline: '―',
        fib: '≡',
        rect: '▭',
        measure: '⇔',
      },
      gh = {
        trend: 1,
        ray: 1,
        fib: 1,
        rect: 1,
        measure: 1,
      },
      AB = {
        show: Ki === 'price' && !s.props.tvWidget,
        menu: !!U.taMenu,
        menuStr: U.taMenu ? 'true' : 'false',
        toggleMenu: function () {
          s.setState({
            taMenu: !U.taMenu,
          })
        },
        indCls: 'ta-ind' + (U.taMenu ? ' is-open' : ''),
        count: String(
          ia.filter(function (l) {
            return pd[l.id]
          }).length,
        ),
        groups: [
          ['o', 'On the price'],
          ['p', 'Below the price'],
        ].map(function (l) {
          return {
            title: l[1],
            items: ia
              .filter(function (o) {
                return o.g === l[0]
              })
              .map(function (o) {
                var B = !!pd[o.id]
                return {
                  name: o.name,
                  desc: o.desc,
                  color: o.color,
                  on: B ? 'true' : 'false',
                  cls: 'ta-mi' + (B ? ' is-on' : ''),
                  toggle: function () {
                    var Q = Object.assign({}, pd)
                    ;((Q[o.id] = !B),
                      s.setState({
                        ind: Q,
                      }))
                  },
                }
              }),
          }
        }),
        tools: Zp.map(function (l) {
          var o = lU === l[0]
          return {
            label: l[1],
            icon: mc[l[0]],
            cls: 'ta-tool' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              ;((s._taPend = null),
                s.setState({
                  taTool: l[0],
                  taMenu: !1,
                  taPend: !1,
                }))
            },
          }
        }),
        noDraw: TB.length === 0,
        clear: function () {
          var l = Object.assign({}, xh)
          ;((l[C.sym] = []),
            s.setState({
              draws: l,
            }),
            Ee('Drawings removed from ' + C.sym + ee + '.'))
        },
        hint:
          lU === 'cursor'
            ? TB.length
              ? TB.length + ' drawing' + (TB.length > 1 ? 's' : '')
              : ''
            : U.taPend
              ? 'Click the second point'
              : gh[lU]
                ? 'Click the first point'
                : 'Click a price level',
        hasHint: lU !== 'cursor',
        legend: (s._taLegend || []).filter(function (l) {
          return pd[l.id]
        }),
      }
    s._taState = {
      ind: pd,
      tool: lU,
      draws: TB,
      sym: C.sym,
      IND: ia,
    }
    var Yp = [
        ['1d', '15m', 96],
        ['5d', '4H', 30],
        ['1m', '1D', 30],
        ['3m', '1D', 90],
        ['6m', '1W', 26],
        ['1y', '1W', 52],
        ['All', '1W', 0],
      ],
      Fx = Yp.map(function (l) {
        var o = U.chRange === l[0]
        return {
          label: l[0],
          cls: 'chf-b' + (o ? ' is-on' : ''),
          pressed: o ? 'true' : 'false',
          pick: function () {
            ;((s._rangeKey = null),
              s.setState({
                tf: l[1],
                chRange: l[0],
              }))
          },
        }
      }),
      Gp = U.chScale || 'normal',
      fh = U.chAuto !== !1,
      Hv = [
        ['pct', '%', 'Percentage scale'],
        ['log', 'log', 'Logarithmic scale'],
        ['auto', 'auto', 'Fit the price scale automatically'],
      ].map(function (l) {
        var o = l[0] === 'auto' ? fh : Gp === l[0]
        return {
          label: l[1],
          title: l[2],
          cls: 'chf-b' + (o ? ' is-on' : ''),
          pressed: o ? 'true' : 'false',
          pick: function () {
            l[0] === 'auto'
              ? s.setState({
                  chAuto: !fh,
                })
              : s.setState({
                  chScale: Gp === l[0] ? 'normal' : l[0],
                })
          },
        }
      }),
      Va = new Date(U.now),
      Jp =
        padTwoDigits(Va.getUTCHours()) +
        ':' +
        padTwoDigits(Va.getUTCMinutes()) +
        ':' +
        padTwoDigits(Va.getUTCSeconds()) +
        ' UTC',
      gs = Yp.filter(function (l) {
        return l[0] === U.chRange
      })[0]
    s._tvData &&
      ((s._tvData.scale = Gp),
      (s._tvData.auto = fh),
      (s._tvData.rangeBars = gs && gs[1] === U.tf ? gs[2] : null),
      (s._tvData.rangeId = U.chRange || ''))
    var Hp = function (l, o, B) {
        B = B || {}
        var Q = 0,
          p = o.map(function (c) {
            c.val !== c.def && Q++
            var v = 'pfb-' + l + '-' + c.id,
              j = U.ddOpen === v,
              b =
                c.opts.filter(function (D) {
                  return D.v === c.val
                })[0] || c.opts[0]
            return {
              label: c.label,
              cur: b.short || b.label,
              curM: b.m || b.short || b.label,
              open: j,
              openStr: j ? 'true' : 'false',
              btnCls: 'dd-btn pfb-chip' + (j ? ' is-open' : '') + (c.val !== c.def ? ' is-set' : ''),
              toggle: function () {
                s.setState({
                  ddOpen: j ? null : v,
                })
              },
              close: function () {
                s.setState({
                  ddOpen: null,
                })
              },
              opts: c.opts.map(function (D) {
                var L = D.v === c.val
                return {
                  label: D.label,
                  tag: D.tag || '',
                  hasTag: !!D.tag,
                  cls: 'dd-opt' + (L ? ' is-on' : ''),
                  sel: L ? 'true' : 'false',
                  pick: function () {
                    s.setState(
                      Object.assign(
                        {
                          ddOpen: null,
                        },
                        c.set(D.v),
                      ),
                    )
                  },
                }
              }),
            }
          })
        return {
          items: p,
          count: String(Q),
          hasCount: Q > 0,
          clearDis: Q === 0,
          hasCsv: !!B.csv,
          csv: B.csv || function () {},
          csvLabel: B.csvLabel || '',
          clear: function () {
            var c = {
              ddOpen: null,
            }
            ;(o.forEach(function (v) {
              v.val !== v.def && Object.assign(c, v.set(v.def))
            }),
              s.setState(c))
          },
        }
      },
      Ux = [
        ['1M', 'Last 30 days', '30D'],
        ['3M', 'Last 3 months', '3M'],
        ['6M', 'Last 6 months', '6M'],
        ['1Y', 'Last year', '1Y'],
      ],
      pc = 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
      Mh = 'M4 6h16M7 12h10M10 18h4',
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
      da = 365,
      EB = 864e5,
      jc = Math.floor(U.now / EB) * EB,
      Pv = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      qv = function (l) {
        var o = new Date(jc - (da - 1 - l) * EB)
        return o.getUTCMonth() + 1 + '/' + o.getUTCDate() + '/' + String(o.getUTCFullYear()).slice(2)
      },
      qp = function (l) {
        var o = new Date(jc - (da - 1 - l) * EB)
        return Pv[o.getUTCMonth()] + ' ' + o.getUTCDate()
      },
      an = function (l, o, B, Q, p) {
        for (var c = createSeededRandom(hashString(l)), v = new Array(da), j = 0, b = [], D = 0; D < da; D++)
          ((j += (c() - 0.5) * Q), b.push(j))
        for (var L = 0; L < da; L++) {
          var T = da - 1 - L,
            W = Math.exp(-T * B + b[L] - b[da - 1])
          ;(p && c() < 0.05 && (W *= 1.6 + c() * 1.8), (v[L] = o * W))
        }
        return ((v[da - 1] = o), v)
      },
      xr = [
        ['Crypto', '#3b6ff6'],
        ['Stocks', '#e5b75a'],
        ['Indices', '#4fd1b8'],
        ['Commodities', '#f0a35a'],
        ['Forex', '#b49cff'],
      ],
      oF = w
        ? {
            binance: '#e5b75a',
            coinbase: '#3b6ff6',
            kraken: '#7c5cff',
            hyperliquid: '#4fd1b8',
            uniswap: '#f0a35a',
            jupiter: '#b49cff',
          }
        : {
            binance: '#e5b75a',
            okx: '#c9c9c7',
            hyperliquid: '#4fd1b8',
            lighter: '#3b6ff6',
            variational: '#b49cff',
            dydx: '#7c5cff',
          },
      FF = {},
      Sn = {},
      _v = {}
    ;(xr.forEach(function (l) {
      FF[l[0]] = {
        oi: 0,
        vol: 0,
      }
    }),
      activeVenues.forEach(function (l) {
        Sn[l.id] = {
          oi: 0,
          vol: 0,
          liq: 0,
          fsum: 0,
          fw: 0,
          longs: 0,
          top: null,
          mk: 0,
        }
      }),
      activeMarkets.forEach(function (l) {
        var o = qa(l),
          B = o.w0.oi,
          Q = o.w0.vol,
          p =
            FF[l.cat] ||
            (FF[l.cat] = {
              oi: 0,
              vol: 0,
            })
        ;((p.oi += B),
          (p.vol += Q),
          o.vm.forEach(function (c) {
            var v = Sn[c.v.id]
            if (v) {
              var j = B * c.sh
              ;((v.oi += j),
                (v.vol += Q * c.sh),
                (v.fsum += c.fh * j),
                (v.fw += j),
                (v.mk += 1),
                (!v.top || j > v.top.oi) &&
                  (v.top = {
                    x: l,
                    oi: j,
                  }))
              var b = _v[c.v.id] || (_v[c.v.id] = {}),
                D =
                  b[l.cat] ||
                  (b[l.cat] = {
                    fsum: 0,
                    fw: 0,
                  })
              ;((D.fsum += c.fh * j), (D.fw += j))
            }
          }))
      }))
    var ua = sB,
      Dn = (U.mwMetric || {})[ua] || (ua === 'funding' ? 'venue' : 'oi'),
      Sh = ua === 'markets' ? 'cat' : 'venue',
      dx = 'area',
      iU = (U.mwOff || {})[ua + Sh + Dn] || {},
      Sl = [],
      ni = activeVenues.filter(function (l) {
        return !0
      })
    if (
      (ua === 'funding'
        ? (Dn === 'venue'
            ? activeVenues.forEach(function (l) {
                var o = Sn[l.id],
                  B = o,
                  Q = B.fw ? (B.fsum / B.fw) * 24 * 365 : 0,
                  p = an('fv' + l.id, 1, 0, 0.035)
                Sl.push({
                  name: l.name,
                  color: oF[l.id],
                  logo: l.logo,
                  data: p.map(function (c, v) {
                    var j = da - 1 - v
                    return Q * (1 + 0.18 * Math.sin(j / 14 + l.name.length) * Math.min(1, j / 20)) * c
                  }),
                })
              })
            : xr.forEach(function (l) {
                var o = activeMarkets.filter(function (Q) {
                    return Q.cat === l[0]
                  }),
                  B =
                    (o.reduce(function (Q, p) {
                      var c = qa(p)
                      return (
                        Q +
                        c.vm.reduce(function (v, j) {
                          return v + j.fh
                        }, 0) /
                          c.vm.length
                      )
                    }, 0) /
                      (o.length || 1)) *
                    24 *
                    365
                Sl.push({
                  name: l[0],
                  color: l[1],
                  data: an('fc' + l[0], 1, 0, 0.03).map(function (Q, p) {
                    var c = da - 1 - p
                    return B * (1 + 0.2 * Math.sin(c / 16 + l[0].length) * Math.min(1, c / 20)) * Q
                  }),
                })
              }),
          Gr !== 'apr' &&
            (Sl = Sl.map(function (l) {
              return Object.assign({}, l, {
                data: l.data.map(function (o) {
                  return (o / (24 * 365)) * fu
                }),
              })
            })))
        : ua === 'exchanges'
          ? ni.forEach(function (l) {
              var o = Sn[l.id],
                B = Dn === 'vol' ? o.vol : Dn === 'liq' ? o.vol * 0.012 : o.oi
              Sl.push({
                name: l.name,
                color: oF[l.id],
                logo: l.logo,
                data: an(
                  'mv' + l.id + Dn,
                  B,
                  qt[l.id].type === 'DEX' ? 0.0062 : 0.0031,
                  Dn === 'oi' ? 0.035 : 0.09,
                  Dn === 'liq',
                ),
              })
            })
          : xr.forEach(function (l) {
              var o = FF[l[0]] || {
                  oi: 0,
                  vol: 0,
                },
                B = Dn === 'vol' ? o.vol : Dn === 'liq' ? o.vol * 0.012 : o.oi
              Sl.push({
                name: l[0],
                color: l[1],
                data: an(
                  'mc' + l[0] + Dn,
                  B,
                  l[0] === 'Crypto' ? 0.003 : 0.0068,
                  Dn === 'oi' ? 0.03 : 0.09,
                  Dn === 'liq',
                ),
              })
            }),
      ua === 'exchanges' && Dn === 'share')
    ) {
      for (var Kv = [], _p = 0; _p < da; _p++)
        Kv.push(
          Sl.reduce(function (l, o) {
            return l + o.data[_p]
          }, 0) || 1,
        )
      Sl = Sl.map(function (l) {
        return Object.assign({}, l, {
          data: l.data.map(function (o, B) {
            return (o / Kv[B]) * 100
          }),
        })
      })
    }
    var Ts = ua === 'funding',
      rU = ua === 'exchanges' && Dn === 'share',
      xc = function (l) {
        return Ts
          ? (l >= 0 ? '+' : '') + l.toFixed(Gr === 'apr' ? 2 : 4) + '%'
          : rU
            ? l.toFixed(1) + '%'
            : '$' + formatCompact(l)
      },
      wh = U.mwRange || '3M',
      Kp =
        {
          '1M': 30,
          '3M': 90,
          '6M': 180,
          '1Y': 365,
        }[wh] || 90,
      Lh =
        {
          '1M': 'last 30 days',
          '3M': 'last 3 months',
          '6M': 'last 6 months',
          '1Y': 'last year',
        }[wh] || 'last 3 months',
      ho = [1 - (Kp - 1) / (da - 1), 1],
      rl = Math.round(ho[0] * (da - 1)),
      is = Math.max(rl + 6, Math.round(ho[1] * (da - 1))),
      mo = Sl.filter(function (l) {
        return !iU[l.name]
      }),
      kh = is - rl + 1,
      RB = function (l) {
        return ((l - rl) / (kh - 1)) * 1e3
      },
      Ch = 0,
      vd = 0
    if (Ts)
      mo.forEach(function (l) {
        for (var o = rl; o <= is; o++) ((Ch = Math.min(Ch, l.data[o])), (vd = Math.max(vd, l.data[o])))
      })
    else
      for (var $p = rl; $p <= is; $p++)
        vd = Math.max(
          vd,
          mo.reduce(function (l, o) {
            return l + o.data[$p]
          }, 0),
        )
    var $v = function (l) {
        var o = Math.pow(10, Math.floor(Math.log10(l / 4 || 1))),
          B = l / 4 / o
        return (B < 1.5 ? 1 : B < 3 ? 2 : B < 7 ? 5 : 10) * o
      },
      po = $v(vd - Ch || 1),
      e0 = Ts ? Math.floor(Ch / po) * po : 0,
      IB = Math.ceil((vd * 1.04) / po) * po || po
    rU && ((e0 = 0), (IB = 100), (po = 25))
    var gc = function (l) {
        return 8 + ((IB - l) / (IB - e0)) * 272
      },
      fc = [],
      Dh = new Array(da).fill(0)
    if (Ts)
      mo.forEach(function (l) {
        for (var o = '', B = rl; B <= is; B++)
          o += (B === rl ? 'M' : 'L') + RB(B).toFixed(1) + ' ' + gc(l.data[B]).toFixed(1)
        fc.push({
          d: o,
          fill: 'none',
          stroke: l.color,
          sw: '2',
        })
      })
    else {
      var Xo
      mo.forEach(function (o) {
        for (var B = '', Q = '', p = rl; p <= is; p++)
          B += (p === rl ? 'M' : 'L') + RB(p).toFixed(1) + ' ' + gc(Dh[p] + o.data[p]).toFixed(1)
        for (var c = is; c >= rl; c--) Q += 'L' + RB(c).toFixed(1) + ' ' + gc(Dh[c]).toFixed(1)
        for (var v = B, j = rl; j <= is; j++) Dh[j] += o.data[j]
        ;(fc.push({
          d: B + Q + 'Z',
          fill: o.color,
          stroke: 'none',
          sw: '0',
          op: '0.55',
        }),
          fc.push({
            d: v,
            fill: 'none',
            stroke: o.color,
            sw: '1.5',
            op: '1',
          }))
      })
    }
    fc.forEach(function (l) {
      l.op == null && (l.op = '1')
    })
    for (var Th = [], vo = e0; vo <= IB + 1e-9; vo += po)
      Th.push({
        y: (gc(vo) / 2.88).toFixed(2),
        label: Ts
          ? (vo >= 0 ? '+' : '') +
            (Math.abs(vo) < 1e-9 ? '0' : vo.toFixed(po >= 1 ? 0 : Math.min(4, Math.ceil(-Math.log10(po) - 1e-9)))) +
            '%'
          : rU
            ? vo + '%'
            : '$' + formatCompact(vo),
      })
    for (var ej = [], ol = 0; ol < 5; ol++) {
      var Ah = Math.round(rl + ((kh - 1) * ol) / 4)
      ej.push({
        x: (RB(Ah) / 10).toFixed(2),
        label: qp(Ah),
        cls: ol === 0 ? 'first' : ol === 4 ? 'last' : '',
      })
    }
    var oU = U.mwHover != null && U.mwHover >= rl && U.mwHover <= is && U.mwHoverView === ua ? U.mwHover : null,
      t0 = {
        show: oU != null,
      }
    if (oU != null) {
      var a0 = mo
          .map(function (l) {
            return {
              name: l.name,
              color: l.color,
              raw: l.data[oU],
              val: xc(l.data[oU]),
            }
          })
          .sort(function (l, o) {
            return o.raw - l.raw
          }),
        tj = a0.reduce(function (l, o) {
          return l + o.raw
        }, 0),
        n0 = RB(oU) / 10
      t0 = {
        show: !0,
        date: qv(oU),
        total: Ts ? 'Avg ' + xc(tj / (a0.length || 1)) : rU ? '100%' : xc(tj),
        rows: a0,
        left: n0.toFixed(2),
        side: n0 > 55 ? 'mwTip-l' : 'mwTip-r',
        vline: (RB(oU) / 10).toFixed(2),
      }
    }
    for (var Mc = [], AB = 0; AB < da; AB++)
      Mc.push(
        Sl.reduce(function (o, B) {
          return o + (Ts ? B.data[AB] / Sl.length : B.data[AB])
        }, 0),
      )
    var Eh = Math.min.apply(null, Mc),
      ar = Math.max.apply(null, Mc),
      Rh = ''
    Mc.forEach(function (l, o) {
      Rh +=
        (o ? 'L' : 'M') + ((o / (da - 1)) * 1e3).toFixed(1) + ' ' + (36 - ((l - Eh) / (ar - Eh || 1)) * 30).toFixed(1)
    })
    var Nc = Rh + 'L1000 40L0 40Z',
      Ci = function (l, o) {
        var B = Object.assign({}, U.mwWin)
        ;((B[ua] = [Math.max(0, Math.min(l, o - 0.04)), Math.min(1, Math.max(o, l + 0.04))]),
          s.setState({
            mwWin: B,
          }))
      },
      aj = function (l, o) {
        return function () {
          var B = Object.assign({}, U[l])
          B[ua] = o
          var Q = {}
          ;((Q[l] = B), (Q.mwHover = null), s.setState(Q))
        }
      },
      Bx =
        ua === 'funding'
          ? [
              ['venue', 'Venue'],
              ['cat', 'Asset Class'],
            ]
          : ua === 'exchanges'
            ? [
                ['oi', 'Open Interest'],
                ['vol', 'Volume'],
                ['share', 'Share'],
                ['liq', 'Liquidations'],
              ]
            : [
                ['oi', 'Open Interest'],
                ['vol', 'Volume'],
                ['liq', 'Liquidations'],
              ],
      VB = {
        oi: 'M4 18h16M7 18V9M12 18V5M17 18v-6',
        vol: 'M3 20h18M6 16v-4M10 16V7M14 16v-6M18 16V4',
        liq: 'M13 2 4 14h7l-1 8 9-12h-7z',
        share: 'M21 12A9 9 0 1 1 12 3M12 3v9h9',
        venue: 'M4 21V9l8-5 8 5v12M9 21v-6h6v6',
        cat: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
      },
      nj =
        ua === 'funding'
          ? (Gr === 'apr' ? 'Annualized' : Gr === '8h' ? 'Per 8 hours' : 'Per hour') +
            ', daily, ' +
            Lh +
            ', by ' +
            (Dn === 'venue' ? 'venue' : 'asset class')
          : ua === 'exchanges'
            ? 'Daily, ' + Lh + ', all venues'
            : 'Daily, ' + Lh + ', by asset class',
      Qx = mo.reduce(function (l, o) {
        return l + o.data[da - 1]
      }, 0),
      yc = {
        sub: nj,
        help:
          ua === 'funding'
            ? 'Funding rates over the range. Positive means longs pay shorts. Hover to read every series and tap a legend item to hide it.'
            : 'Hover or drag across the chart to read every series. Tap a legend item to hide it.',
        hasHeadline: !Ts && !rU,
        title:
          ua === 'funding'
            ? 'Funding Rates (%)'
            : ua === 'exchanges'
              ? Dn === 'share'
                ? 'Share of Open Interest by Venue'
                : (Dn === 'vol' ? '24h Volume' : Dn === 'liq' ? 'Liquidations' : 'Open Interest') + ' by Venue'
              : Dn === 'vol'
                ? 'Total 24h Volume'
                : Dn === 'liq'
                  ? 'Total Liquidations'
                  : 'Total Open Interest',
        headline: Ts || rU ? '' : xc(Qx),
        metricLbl: ua === 'funding' ? 'Group by' : 'Metric',
        metrics: Bx.map(function (l) {
          var o = Dn === l[0]
          return {
            ic: VB[l[0]] || '',
            label: l[1],
            short:
              {
                oi: 'OI',
                vol: 'Volume',
                liq: 'Liquidations',
                share: 'Share',
                venue: 'Venue',
                cat: 'Asset Class',
              }[l[0]] || l[1],
            cls: o ? 'is-active' : '',
            pressed: o ? 'true' : 'false',
            pick: aj('mwMetric', l[0]),
          }
        }),
        hasSeg: ua === 'markets',
        segs: [
          ['cat', 'Asset Class'],
          ['venue', 'Venue'],
        ].map(function (l) {
          var o = Sh === l[0]
          return {
            label: l[1],
            cls: 'mwc-opt' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: aj('mwSeg', l[0]),
          }
        }),
        hasType: !Ts,
        types: [
          ['area', 'Area'],
          ['bar', 'Bar'],
        ].map(function (l) {
          var o = dx === l[0]
          return {
            ic: l[0] === 'area' ? 'M3 20h18M3 16l5-6 4 3 4-6 5 5v8H3z' : 'M6 20V12M12 20V6M18 20v-9',
            label: l[1],
            cls: 'mwc-type' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                mwType: l[0],
              })
            },
          }
        }),
        legend: Sl.map(function (l) {
          var o = !!iU[l.name]
          return {
            name: l.name,
            color: l.color,
            cls: 'mwc-lg' + (o ? ' is-off' : ''),
            pressed: o ? 'false' : 'true',
            toggle: function () {
              var B = Object.assign({}, U.mwOff),
                Q = Object.assign({}, B[ua + Sh + Dn])
              ;((Q[l.name] = !o),
                !Sl.every(function (p) {
                  return Q[p.name]
                }) &&
                  ((B[ua + Sh + Dn] = Q),
                  s.setState({
                    mwOff: B,
                  })))
            },
          }
        }),
        paths: fc,
        yTicks: Th,
        xTicks: ej,
        zeroY: Ts ? (gc(0) / 2.88).toFixed(2) : '',
        hasZero: Ts,
        tip: t0,
        move: function (l) {
          var o = l.currentTarget.getBoundingClientRect(),
            B = Math.max(0, Math.min(1, (l.clientX - o.left) / o.width)),
            Q = Math.round(rl + B * (kh - 1))
          ;(s._mwH !== Q || U.mwHoverView !== ua) &&
            ((s._mwH = Q),
            s.setState({
              mwHover: Q,
              mwHoverView: ua,
            }))
        },
        leave: function (l) {
          ;(l && l.pointerType === 'touch') ||
            ((s._mwH = null),
            s.setState({
              mwHover: null,
            }))
        },
        mini: Rh,
        miniArea: Nc,
        winL: (ho[0] * 100).toFixed(2),
        winW: ((ho[1] - ho[0]) * 100).toFixed(2),
        bDown: function (l) {
          var o = l.currentTarget.getBoundingClientRect(),
            B = (l.clientX - o.left) / o.width,
            Q = ho[0],
            p = ho[1],
            c = Math.abs(B - Q) < 0.025 ? 'l' : Math.abs(B - p) < 0.025 ? 'r' : B > Q && B < p ? 'm' : 'n'
          if (c === 'n') {
            var v = p - Q
            ;((Q = Math.max(0, Math.min(1 - v, B - v / 2))), Ci(Q, Q + v), (c = 'm'), (p = Q + v))
          }
          s._brush = {
            mode: c,
            f0: B,
            a: Q,
            b: p,
            w: o.width,
            l: o.left,
          }
          try {
            l.currentTarget.setPointerCapture(l.pointerId)
          } catch {}
        },
        bMove: function (l) {
          var o = s._brush
          if (o) {
            var B = (l.clientX - o.l) / o.w,
              Q = B - o.f0
            if (o.mode === 'l') Ci(Math.max(0, o.a + Q), o.b)
            else if (o.mode === 'r') Ci(o.a, Math.min(1, o.b + Q))
            else {
              var p = o.b - o.a,
                c = Math.max(0, Math.min(1 - p, o.a + Q))
              Ci(c, c + p)
            }
          }
        },
        bUp: function () {
          s._brush = null
        },
        ranges: [
          ['1M', 30],
          ['3M', 90],
          ['6M', 180],
        ].map(function (l) {
          var o = Math.abs((ho[1] - ho[0]) * (da - 1) - (l[1] - 1)) < 2 && ho[1] > 0.995
          return {
            label: l[0],
            cls: 'mwc-r' + (o ? ' is-on' : ''),
            pick: function () {
              Ci(1 - (l[1] - 1) / (da - 1), 1)
            },
          }
        }),
        rangeText: qp(rl) + ' to ' + qp(is),
        copy: function () {
          for (
            var l = ['Date']
                .concat(
                  mo.map(function (Q) {
                    return Q.name
                  }),
                )
                .join(','),
              o = [l],
              B = rl;
            B <= is;
            B++
          )
            o.push(
              [qv(B)]
                .concat(
                  mo.map(function (Q) {
                    return Ts || rU ? Q.data[B].toFixed(4) : Math.round(Q.data[B])
                  }),
                )
                .join(','),
            )
          try {
            navigator.clipboard.writeText(
              o.join(`
`),
            )
          } catch {}
          Ee('CSV for ' + kh + ' days copied to the clipboard.')
        },
      },
      FU = function (l) {
        var o = l[da - 31],
          B = l[da - 1]
        return o ? ((B - o) / Math.abs(o)) * 100 : 0
      },
      sj = function (l) {
        var o = new Array(da).fill(0)
        return (
          l.forEach(function (B) {
            B.data.forEach(function (Q, p) {
              o[p] += Q
            })
          }),
          o
        )
      },
      cx = function (l) {
        if (!l) return ''
        var o = l.slice(-60),
          B = Math.min.apply(null, o),
          Q = Math.max.apply(null, o),
          p = ''
        return (
          o.forEach(function (c, v) {
            p +=
              (v ? 'L' : 'M') +
              ((v / (o.length - 1)) * 100).toFixed(1) +
              ' ' +
              (22 - ((c - B) / (Q - B || 1)) * 18).toFixed(1)
          }),
          p
        )
      },
      Tn = function (l, o, B, Q, p, c) {
        var v = Q >= 0
        return {
          spark: cx(c),
          hasSpark: !!c,
          sparkCol: c && c[c.length - 1] < c[c.length - 31] ? 'var(--c-dn)' : 'var(--c-up)',
          label: l,
          help: o,
          value: B,
          hasChg: Q != null,
          chg: Q == null ? '' : (v ? '▲ ' : '▼ ') + Math.abs(Q).toFixed(2) + '%',
          chgCls: v ? 'up' : 'down',
          sub: p || 'from 30d ago',
        }
      },
      lj = sj(
        xr.map(function (l) {
          return {
            data: an(
              'mc' + l[0] + 'oi',
              (
                FF[l[0]] || {
                  oi: 0,
                }
              ).oi,
              l[0] === 'Crypto' ? 0.003 : 0.0068,
              0.03,
            ),
          }
        }),
      ),
      s0 = sj(
        xr.map(function (l) {
          return {
            data: an(
              'mc' + l[0] + 'vol',
              (
                FF[l[0]] || {
                  vol: 0,
                }
              ).vol,
              l[0] === 'Crypto' ? 0.003 : 0.0068,
              0.09,
            ),
          }
        }),
      ),
      gr = activeVenues.reduce(function (l, o) {
        return l + Sn[o.id].oi
      }, 0),
      UF = activeVenues.reduce(function (l, o) {
        return l + Sn[o.id].vol
      }, 0),
      ij = activeVenues
        .filter(function (l) {
          return qt[l.id].type === 'DEX'
        })
        .reduce(function (l, o) {
          return l + Sn[o.id].oi
        }, 0),
      rj = activeVenues.slice().sort(function (l, o) {
        return Sn[o.id].oi - Sn[l.id].oi
      })[0],
      zB =
        (activeVenues.reduce(function (l, o) {
          return l + Sn[o.id].fsum
        }, 0) /
          (gr || 1)) *
        24 *
        365
    activeMarkets.filter(function (l) {
      var o = qa(l)
      return (
        o.vm.reduce(function (B, Q) {
          return B + Q.fh
        }, 0) > 0
      )
    }).length
    var jd = activeMarkets
        .map(function (l) {
          var o = qa(l),
            B = o.vm.slice().sort(function (Q, p) {
              return Q.fh - p.fh
            })
          return {
            x: l,
            lo: B[0],
            hi: B[B.length - 1],
            apr: o.fSpread * 24 * 365,
          }
        })
        .sort(function (l, o) {
          return o.apr - l.apr
        }),
      xd = activeVenues
        .map(function (l) {
          return qt[l.id].lat
        })
        .sort(function (l, o) {
          return l - o
        }),
      gd = lj,
      WB = s0,
      Ih = gr,
      OB = UF,
      l0 = an('liqk', 1, 0.001, 0.12, !0),
      ZB = zB,
      oj = activeMarkets,
      YB = jd
    YB.length || (YB = jd)
    var Fj = oj.filter(function (l) {
        var o = qa(l)
        return (
          o.vm.reduce(function (B, Q) {
            return B + Q.fh
          }, 0) > 0
        )
      }).length,
      bc =
        ua === 'markets'
          ? [
              Tn(
                'Open Interest',
                'Value of all open perpetual positions across every venue OpenFutures routes to.',
                '$' + formatCompact(Ih),
                FU(gd),
                null,
                gd,
              ),
              Tn(
                '24h Volume',
                'Notional traded in the last 24 hours across all venues.',
                '$' + formatCompact(OB),
                FU(WB),
                null,
                WB,
              ),
              Tn(
                'Liquidations, 24h',
                'Positions force-closed in the last 24 hours.',
                '$' + formatCompact(OB * 0.012),
                FU(l0),
                null,
                l0,
              ),
              Tn(
                'Funding APR',
                'Open-interest-weighted average funding rate, annualized. Positive means longs pay shorts.',
                (ZB >= 0 ? '+' : '') + ZB.toFixed(2) + '%',
                null,
                'Weighted by open interest',
              ),
              Tn(
                'Markets Live',
                'Perpetual markets currently quoting on at least one venue.',
                String(activeMarkets.length),
                null,
                activeVenues.length + ' venues connected',
              ),
            ]
          : ua === 'exchanges'
            ? [
                Tn(
                  'DEX Share of OI',
                  'Share of open interest held on on-chain venues.',
                  ((ij / (gr || 1)) * 100).toFixed(1) + '%',
                  4.2,
                  'points from 30d ago',
                ),
                Tn(
                  'Leading Venue',
                  'The venue with the most open interest right now.',
                  rj.name,
                  null,
                  ((Sn[rj.id].oi / (gr || 1)) * 100).toFixed(1) + '% of all OI',
                ),
                Tn(
                  'Volume to OI',
                  'Daily turnover: 24h volume divided by open interest. Higher means more active trading.',
                  (UF / (gr || 1)).toFixed(2) + 'x',
                  FU(s0) - FU(lj),
                ),
                Tn(
                  'Median Feed Latency',
                  'Median time for a price update to reach OpenFutures.',
                  xd[Math.floor(xd.length / 2)] + ' ms',
                  null,
                  'Fastest ' + xd[0] + ' ms',
                ),
                Tn(
                  'Markets Listed',
                  'Unique market listings across all venues.',
                  String(
                    activeVenues.reduce(function (l, o) {
                      return l + Sn[o.id].mk
                    }, 0),
                  ),
                  null,
                  'Across ' + activeVenues.length + ' venues',
                ),
              ]
            : [
                Tn(
                  'Funding APR',
                  'Open-interest-weighted average funding rate, annualized.',
                  (ZB >= 0 ? '+' : '') + ZB.toFixed(2) + '%',
                  null,
                  'Positive: longs pay shorts',
                ),
                Tn(
                  'Longs Paying',
                  'Markets where the average rate across venues is positive.',
                  Fj + ' of ' + oj.length,
                  null,
                  'markets right now',
                ),
                Tn(
                  'Widest Spread',
                  'Largest gap between the cheapest and most expensive venue for the same market.',
                  YB[0].apr.toFixed(1) + '%',
                  null,
                  YB[0].x.sym + '-PERP, annualized',
                ),
                Tn(
                  'Best Carry on $10K',
                  'Estimated yearly funding collected on $10,000 by going long on the cheapest venue and short on the priciest.',
                  '$' + Math.round(YB[0].apr * 100).toLocaleString('en-US'),
                  null,
                  'Before fees and price risk',
                ),
                Tn(
                  'Venues Quoting',
                  'Venues with live funding data.',
                  activeVenues.filter(function (l) {
                    return qt[l.id].ok
                  }).length +
                    ' of ' +
                    activeVenues.length,
                  null,
                  'feeds live',
                ),
              ]
    if (w) {
      var Uj = (function () {
          var l = 0,
            o = 0
          return (
            activeMarkets.forEach(function (B) {
              var Q = qa(B)
              ;((l += Q.gap * Q.w0.vol), (o += Q.w0.vol))
            }),
            o ? l / o : 0
          )
        })(),
        ux = activeVenues
          .filter(function (l) {
            return qt[l.id].type === 'DEX'
          })
          .reduce(function (l, o) {
            return l + Sn[o.id].vol
          }, 0),
        Sc = activeVenues.slice().sort(function (l, o) {
          return Sn[o.id].vol - Sn[l.id].vol
        })[0],
        dj = activeVenues.slice().sort(function (l, o) {
          return l.fee - o.fee
        })[0]
      bc =
        ua === 'exchanges'
          ? [
              Tn(
                'DEX Share of Volume',
                'Share of spot volume traded on on-chain venues.',
                ((ux / (UF || 1)) * 100).toFixed(1) + '%',
                3.1,
                'points from 30d ago',
              ),
              Tn(
                'Leading Venue',
                'The venue with the most spot volume right now.',
                Sc.name,
                null,
                ((Sn[Sc.id].vol / (UF || 1)) * 100).toFixed(1) + '% of all volume',
              ),
              Tn(
                'Lowest Taker Fee',
                'The cheapest venue to buy or sell at market.',
                dj.fee.toFixed(2) + '%',
                null,
                dj.name,
              ),
              Tn(
                'Median Feed Latency',
                'Median time for a price update to reach OpenFutures.',
                xd[Math.floor(xd.length / 2)] + ' ms',
                null,
                'Fastest ' + xd[0] + ' ms',
              ),
            ]
          : [
              Tn(
                '24h Volume',
                'Spot notional traded in the last 24 hours across all venues.',
                '$' + formatCompact(OB),
                FU(WB),
                null,
                WB,
              ),
              Tn(
                'Order Book Depth',
                'Resting bids and asks within 2% of the mid price, summed across venues.',
                '$' + formatCompact(Ih),
                FU(gd),
                null,
                gd,
              ),
              Tn(
                'Price Gap',
                'Volume weighted gap between the highest and lowest venue price for the same market.',
                Uj.toFixed(1) + ' bps',
                null,
                'Across venues',
              ),
              Tn(
                'Markets Live',
                'Spot markets quoting on at least one venue.',
                String(activeMarkets.length),
                null,
                activeVenues.length + ' venues connected',
              ),
            ]
    }
    bc = bc.slice(0, 4)
    var Bj = activeVenues
        .slice()
        .sort(function (l, o) {
          return Sn[o.id].oi - Sn[l.id].oi
        })
        .map(function (l, o) {
          for (
            var B = Sn[l.id],
              Q = createSeededRandom(hashString('exc' + l.id)),
              p = an('mv' + l.id + 'oi', B.oi, qt[l.id].type === 'DEX' ? 0.0062 : 0.0031, 0.035),
              c = FU(p),
              v = (w ? B.vol / (UF || 1) : B.oi / (gr || 1)) * 100,
              j = 0.85 + Q() * 0.5,
              b = B.fw ? (B.fsum / B.fw) * 24 * 365 : 0,
              D = '',
              L = da - 60;
            L < da;
            L++
          ) {
            var T = Math.min.apply(null, p.slice(da - 60)),
              W = Math.max.apply(null, p.slice(da - 60))
            D +=
              (L === da - 60 ? 'M' : 'L') +
              (((L - (da - 60)) / 59) * 100).toFixed(1) +
              ' ' +
              (26 - ((p[L] - T) / (W - T || 1)) * 22).toFixed(1)
          }
          return {
            oiRaw: B.oi,
            name: l.name,
            logo: l.logo,
            type: qt[l.id].type,
            oi: '$' + formatCompact(B.oi),
            chg: (c >= 0 ? '▲ ' : '▼ ') + Math.abs(c).toFixed(1) + '%',
            chgCls: c >= 0 ? 'up' : 'down',
            vol: '$' + formatCompact(B.vol),
            share: v.toFixed(1) + '%',
            shareW: Math.max(2, v).toFixed(1),
            color: oF[l.id],
            ls: w ? ((j / (1 + j)) * 100).toFixed(1) : j.toFixed(2),
            lsCls: j >= 1 ? 'up' : 'down',
            funding: w ? l.fee.toFixed(2) : (b >= 0 ? '+' : '') + b.toFixed(1),
            fundCls: w ? '' : b >= 0 ? 'up' : 'down',
            liq: w ? formatCompact(B.vol / 900) : '$' + formatCompact(B.vol * (0.008 + Q() * 0.01)),
            volRaw: B.vol,
            turn: (B.vol / (B.oi || 1)).toFixed(2) + 'x',
            top: B.top ? B.top.x.sym : '',
            topLogo: B.top ? logos[B.top.x.sym.toLowerCase()] : '',
            lat: qt[l.id].lat + ' ms',
            latCls: qt[l.id].ok ? '' : 'down',
            spark: D,
            sparkCol: c >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
            markets: B.mk,
            area: D + 'L100 28L0 28Z',
            rank: '#' + (o + 1) + ' of ' + activeVenues.length,
            headline:
              (o === 0 ? 'The largest venue. ' : '') +
              'Open interest is ' +
              (c >= 0 ? 'up ' : 'down ') +
              Math.abs(c).toFixed(1) +
              '% in 30 days, ' +
              (j > 1.05
                ? 'more traders are long'
                : j < 0.95
                  ? 'more traders are short'
                  : 'longs and shorts are balanced') +
              ', and ' +
              (b >= 0 ? 'longs pay shorts ' : 'shorts pay longs ') +
              Math.abs(b).toFixed(1) +
              '% a year.',
            trend: 'Open interest ' + (c >= 0 ? 'up ' : 'down ') + Math.abs(c).toFixed(1) + '% in 30 days',
            lsHint: j > 1.05 ? 'More traders long' : j < 0.95 ? 'More traders short' : 'Longs and shorts balanced',
            fundHint: b >= 0 ? 'Longs pay shorts' : 'Shorts pay longs',
            turnHint:
              B.vol / (B.oi || 1) >= 2 ? 'Busy: volume well above open interest' : 'Volume relative to open interest',
            latLabel: (qt[l.id].ok ? 'Live, ' : 'Delayed, ') + qt[l.id].lat + ' ms',
            latChip: 'exc-live' + (qt[l.id].ok ? '' : ' slow'),
          }
        }),
      wc = jd
        .filter(function (l) {
          return !U.cyCat || l.x.cat === U.cyCat
        })
        .slice(0, 6)
        .map(function (l) {
          return {
            sym: l.x.sym,
            logo: logos[l.x.sym.toLowerCase()],
            longName: l.lo.v.name,
            longLogo: l.lo.v.logo,
            shortName: l.hi.v.name,
            shortLogo: l.hi.v.logo,
            apr: l.apr.toFixed(1) + '%',
            est: '$' + Math.round(l.apr * 100).toLocaleString('en-US'),
            longRate: (l.lo.fh * 24 * 365 >= 0 ? '+' : '') + (l.lo.fh * 24 * 365).toFixed(1) + '%',
            shortRate: (l.hi.fh * 24 * 365 >= 0 ? '+' : '') + (l.hi.fh * 24 * 365).toFixed(1) + '%',
            trade: function () {
              ;(s.setState({
                screen: 'detail',
              }),
                Me(l.x.sym)())
            },
          }
        }),
      wl = {
        kpis: bc,
        chart: yc,
        exCards: Bj,
        carry: wc,
      },
      Ll = 365,
      UU = Math.floor(U.now / 864e5) * 864e5,
      Vh = function (l) {
        var o = new Date(UU - (Ll - 1 - l) * 864e5)
        return o.getUTCMonth() + 1 + '/' + o.getUTCDate() + '/' + String(o.getUTCFullYear()).slice(2)
      },
      fd = w
        ? ['BTC', 'ETH', 'SOL', 'HYPE', 'NVDA', 'TSLA', 'SPY', 'XAU', 'QQQ', 'EUR']
        : ['BTC', 'ETH', 'SOL', 'HYPE', 'NVDA', 'TSLA', 'US500', 'XAU', 'WTI', 'EURUSD'],
      hx = [
        '#e5b75a',
        '#7ea0ff',
        '#4fd1b8',
        '#2bb3a3',
        '#9ccc65',
        '#e5484d',
        '#c9c9c7',
        '#f0a35a',
        '#b49cff',
        '#6f97ff',
      ],
      Qj = {
        Crypto: 0.035,
        Stocks: 0.02,
        Indices: 0.009,
        Commodities: 0.014,
        Forex: 0.004,
      },
      GB = fd
        .filter(function (l) {
          var o = lt(l)
          return o && !0
        })
        .map(function (l, o) {
          var B = fd.indexOf(l),
            Q = lt(l)
          if (!Q) return null
          for (var p = createSeededRandom(hashString('pf' + l)), c = 0, v = [], j = 0; j < Ll; j++)
            ((c += (p() - 0.48) * (Qj[Q.cat] || 0.02)), v.push(c))
          var b = v.map(function (D) {
            return Q.price * Math.exp(D - v[Ll - 1])
          })
          return {
            sym: l,
            name: Q.name,
            logo: logos[l.toLowerCase()],
            color: hx[B],
            data: b,
          }
        })
        .filter(Boolean),
      cj = Math.max(0, Ll - 1 - Math.round((UU - Date.UTC(new Date(UU).getUTCFullYear(), 0, 1)) / 864e5)),
      i0 = {
        '1M': Ll - 31,
        '3M': Ll - 91,
        '6M': Ll - 181,
        YTD: cj,
        '1Y': 0,
      },
      dU = U.pfRange || '3M',
      Lc = U.pfOff || {},
      kc = U.pfHi || null,
      fr = U.pfSort || {
        col: dU,
        dir: -1,
      },
      mx = function (l, o) {
        var B = l.data[i0[o]],
          Q = l.data[Ll - 1]
        return (Q / B - 1) * 100
      },
      nr = i0[dU],
      Cc = Ll - nr,
      zh = GB.filter(function (l) {
        return !Lc[l.sym]
      }),
      Md = 0,
      JB = 0
    zh.forEach(function (l) {
      for (var o = l.data[nr], B = nr; B < Ll; B++) {
        var Q = (l.data[B] / o - 1) * 100
        ;(Q < Md && (Md = Q), Q > JB && (JB = Q))
      }
    })
    for (
      var BU = (function (l) {
          var o = Math.pow(10, Math.floor(Math.log10(l / 4 || 1))),
            B = l / 4 / o
          return (B < 1.5 ? 1 : B < 3 ? 2 : B < 7 ? 5 : 10) * o
        })(JB - Md || 1),
        Wh = Math.floor(Md / BU) * BU,
        jo = Math.ceil(JB / BU) * BU || BU,
        dF = function (l) {
          return 8 + ((jo - l) / (jo - Wh || 1)) * 264
        },
        xo = function (l) {
          return ((l - nr) / (Cc - 1)) * 1e3
        },
        Dc = GB.map(function (l) {
          if (Lc[l.sym]) return null
          for (var o = l.data[nr], B = '', Q = nr; Q < Ll; Q++)
            B += (Q === nr ? 'M' : 'L') + xo(Q).toFixed(1) + ' ' + dF((l.data[Q] / o - 1) * 100).toFixed(1)
          return {
            d: B,
            color: l.color,
            w: kc === l.sym ? '3' : '1.6',
            op: kc && kc !== l.sym ? '0.18' : '1',
          }
        }).filter(Boolean),
        HB = [],
        il = Wh;
      il <= jo + 1e-9;
      il += BU
    )
      HB.push({
        y: (dF(il) / 2.8).toFixed(2),
        label: (il > 0 ? '+' : '') + il.toFixed(BU < 1 ? 1 : 0) + '%',
        zero: Math.abs(il) < 1e-9,
      })
    for (var BF = [], Tc = 0; Tc < 5; Tc++) {
      var r0 = Math.round(nr + ((Cc - 1) * Tc) / 4)
      BF.push({
        x: (xo(r0) / 10).toFixed(2),
        label: Vh(r0),
        cls: Tc === 0 ? 'first' : Tc === 4 ? 'last' : '',
      })
    }
    var QU = function (l) {
        return (l >= 0 ? '▲ ' : '▼ ') + Math.abs(l).toFixed(2) + '%'
      },
      px = GB.map(function (l) {
        var o = {
          sym: l.sym,
          name: l.name,
          logo: l.logo,
          color: l.color,
          raw: {},
        }
        return (
          ['1M', '3M', '6M', '1Y'].forEach(function (B) {
            o.raw[B] = mx(l, B)
          }),
          o
        )
      })
        .sort(function (l, o) {
          return (l.raw[fr.col] - o.raw[fr.col]) * fr.dir
        })
        .map(function (l, o) {
          var B = !!Lc[l.sym]
          return {
            num: String(o + 1),
            sym: l.sym,
            logo: l.logo,
            color: l.color,
            cls: 'pf-tr pf-row' + (B ? ' is-off' : '') + (kc === l.sym ? ' is-hi' : ''),
            pressed: B ? 'false' : 'true',
            cells: ['1M', '3M', '6M', '1Y'].map(function (Q) {
              return {
                v: QU(l.raw[Q]),
                cls: (l.raw[Q] >= 0 ? 'up' : 'down') + (Q === dU ? ' is-sel' : ''),
              }
            }),
            toggle: function () {
              var Q = Object.assign({}, Lc)
              ;((Q[l.sym] = !B),
                !GB.every(function (p) {
                  return Q[p.sym]
                }) &&
                  s.setState({
                    pfOff: Q,
                  }))
            },
            enter: function () {
              s.state.pfHi !== l.sym &&
                s.setState({
                  pfHi: l.sym,
                })
            },
            leave: function () {
              s.state.pfHi &&
                s.setState({
                  pfHi: null,
                })
            },
          }
        }),
      uj = {
        sub: 'Price change since ' + Vh(nr) + ', ' + (GB.length + ' markets'),
        ranges: ['1M', '3M', '6M', '1Y'].map(function (l) {
          var o = dU === l
          return {
            label: l,
            cls: 'mwc-opt' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                pfRange: l,
                pfSort: {
                  col: l,
                  dir: -1,
                },
              })
            },
          }
        }),
        heads: ['1M', '3M', '6M', '1Y'].map(function (l) {
          var o = fr.col === l
          return {
            label: l,
            cls: 'pf-sort' + (o ? ' is-on' : '') + (l === dU ? ' is-sel' : ''),
            arrow: o ? (fr.dir < 0 ? '▾' : '▴') : '↕',
            pick: function () {
              s.setState({
                pfSort: {
                  col: l,
                  dir: o ? -fr.dir : -1,
                },
              })
            },
          }
        }),
        lines: Dc,
        yTicks: HB,
        xTicks: BF,
        rows: px,
        asOf: 'as of ' + Vh(Ll - 1),
        move: function (l) {
          var o = l.currentTarget.getBoundingClientRect(),
            B = Math.max(0, Math.min(1, (l.clientX - o.left) / o.width)),
            Q = Math.round(nr + B * (Cc - 1))
          s.state.pfHov !== Q &&
            s.setState({
              pfHov: Q,
            })
        },
        leave: function (l) {
          ;(l && l.pointerType === 'touch') ||
            s.setState({
              pfHov: null,
            })
        },
        tip:
          U.pfHov != null && U.pfHov >= nr
            ? (function () {
                var l = U.pfHov,
                  o = xo(l) / 10
                return {
                  show: !0,
                  left: o.toFixed(2),
                  side: o > 55 ? 'tip-l' : 'tip-r',
                  date: Vh(l),
                  rows: zh
                    .map(function (B) {
                      var Q = (B.data[l] / B.data[nr] - 1) * 100
                      return {
                        name: B.sym,
                        color: B.color,
                        raw: Q,
                        val: (Q >= 0 ? '+' : '') + Q.toFixed(2) + '%',
                        cls: Q >= 0 ? 'up' : 'down',
                      }
                    })
                    .sort(function (B, Q) {
                      return Q.raw - B.raw
                    }),
                }
              })()
            : {
                show: !1,
              },
      },
      cU = U.lgTab || 'venues',
      Nd = U.lgSort || 'oi',
      XB = [],
      PB = function (l, o, B) {
        var Q = an(l, o, B, 0.035)
        return (Q[da - 1] / Q[da - 31] - 1) * 100
      }
    cU === 'venues'
      ? activeVenues.forEach(function (l) {
          var o = Sn[l.id]
          XB.push({
            name: l.name,
            logo: l.logo,
            venue: !0,
            count: o.mk,
            countLbl: 'markets',
            oi: o.oi,
            vol: o.vol,
            d30: PB('mv' + l.id + 'oi', o.oi, qt[l.id].type === 'DEX' ? 0.0062 : 0.0031),
            open: function () {
              s.setState({
                wview: 'exchanges',
              })
            },
          })
        })
      : cU === 'markets'
        ? activeMarkets.forEach(function (l) {
            var o = qa(l)
            XB.push({
              name: l.sym + ee,
              logo: logos[l.sym.toLowerCase()],
              count: o.vm.length,
              countLbl: 'venues',
              oi: o.w0.oi,
              vol: o.w0.vol,
              d30: PB('lgm' + l.sym, o.w0.oi, l.cat === 'Crypto' ? 0.003 : 0.0068),
              open: function () {
                ;(s.setState({
                  screen: 'detail',
                }),
                  Me(l.sym)())
              },
            })
          })
        : xr.forEach(function (l) {
            var o = activeMarkets.filter(function (Q) {
                return Q.cat === l[0]
              }),
              B = FF[l[0]] || {
                oi: 0,
                vol: 0,
              }
            XB.push({
              name: l[0],
              dot: l[1],
              count: o.length,
              countLbl: 'markets',
              oi: B.oi,
              vol: B.vol,
              d30: PB('mc' + l[0] + 'oi', B.oi, l[0] === 'Crypto' ? 0.003 : 0.0068),
              open: function () {
                s.setState({
                  wcat: l[0],
                  wview: 'markets',
                })
              },
            })
          })
    var Oh =
      XB.reduce(function (l, o) {
        return l + o.oi
      }, 0) || 1
    XB.sort(function (l, o) {
      return Nd === 'vol'
        ? o.vol - l.vol
        : Nd === 'd30'
          ? o.d30 - l.d30
          : Nd === 'count'
            ? o.count - l.count
            : o.oi - l.oi
    })
    var Ac = {
        tabs: [
          ['venues', 'Venues'],
          ['markets', 'Markets'],
          ['classes', 'Asset Classes'],
        ].map(function (l) {
          var o = cU === l[0]
          return {
            label: l[1],
            cls: 'lg-tab' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                lgTab: l[0],
              })
            },
          }
        }),
        heads: [
          ['count', cU === 'markets' ? 'Venues' : 'Markets'],
          ['oi', 'Open Interest'],
          ['vol', '24h Volume'],
          ['d30', '30D'],
          ['share', 'Share'],
        ].map(function (l) {
          return (
            Nd === l[0] || l[0],
            {
              label: l[1],
              cls: 'lg-h' + (Nd === l[0] ? ' is-on' : '') + (l[0] === 'share' ? ' no-sort' : ''),
              pick: function () {
                l[0] !== 'share' &&
                  s.setState({
                    lgSort: l[0],
                  })
              },
            }
          )
        }),
        rows: XB.map(function (l, o) {
          var B = (l.oi / Oh) * 100
          return {
            rank: String(o + 1),
            name: l.name,
            logo: l.logo || '',
            hasLogo: !!l.logo,
            dot: l.dot || '',
            hasDot: !!l.dot,
            venue: l.venue ? '1' : '',
            count: String(l.count),
            oi: '$' + formatCompact(l.oi),
            vol: '$' + formatCompact(l.vol),
            d30: QU(l.d30),
            d30Cls: l.d30 >= 0 ? 'up' : 'down',
            share: B.toFixed(1) + '%',
            shareW: Math.max(1.5, B).toFixed(1),
            open: l.open,
          }
        }),
      },
      uU = 52,
      qB = U.mwRange || '3M',
      Zh = 'all',
      Ec = 'all',
      si = qB === '1M' ? 5 : qB === '3M' ? 13 : qB === '6M' ? 26 : 52,
      Rc = {}
    activeVenues.forEach(function (l) {
      Rc[l.id] = {}
      var o = 0
      ;(activeMarkets.forEach(function (B) {
        var Q = qa(B),
          p = Q.vm.filter(function (v) {
            return v.v.id === l.id
          })[0]
        if (p) {
          var c = Q.w0.vol * p.sh
          ;((Rc[l.id][B.cat] = (Rc[l.id][B.cat] || 0) + c), (o += c))
        }
      }),
        Object.keys(Rc[l.id]).forEach(function (B) {
          Rc[l.id][B] /= o || 1
        }))
    })
    for (
      var hU = ni.map(function (l) {
          for (
            var o = an('wk' + l.id, Sn[l.id].vol, qt[l.id].type === 'DEX' ? 0.0045 : 0.0018, 0.08, !0),
              B = createSeededRandom(hashString('wkx' + l.id)),
              Q = [],
              p = 0;
            p < uU;
            p++
          ) {
            for (var c = 0, v = 0; v < 7; v++) {
              var j = da - 1 - (uU - 1 - p) * 7 + v - 6,
                b = j >= 0 ? o[j] : o[0] * Math.exp(j * (qt[l.id].type === 'DEX' ? 0.0045 : 0.0018)) * (0.8 + B() * 0.4)
              c += b
            }
            Q.push(c * 1)
          }
          return {
            id: l.id,
            name: l.name,
            logo: l.logo,
            color: oF[l.id],
            weeks: Q.slice(uU - si),
          }
        }),
        a = function (l) {
          return l >= 1e12 ? '$' + (l / 1e12).toFixed(2) + 'T' : '$' + formatCompact(l)
        },
        n = 0,
        i = 0;
      i < si;
      i++
    )
      n = Math.max(
        n,
        hU.reduce(function (l, o) {
          return l + o.weeks[i]
        }, 0),
      )
    var r = (function (l) {
        var o = Math.pow(10, Math.floor(Math.log10(l / 4 || 1))),
          B = l / 4 / o
        return (B < 1.5 ? 1 : B < 3 ? 2 : B < 7 ? 5 : 10) * o
      })(n || 1),
      F = Math.ceil((n * 1.04) / r) * r || r,
      d = function (l) {
        return 280 - (l / F) * 272
      },
      h = 1e3 / si,
      g = new Array(si).fill(0),
      V = hU.map(function (l) {
        for (var o = '', B = 0; B < si; B++) {
          var Q = d(g[B]),
            p = d(g[B] + l.weeks[B])
          ;((o +=
            'M' +
            (B * h + h * 0.1).toFixed(1) +
            ' ' +
            Q.toFixed(1) +
            'V' +
            p.toFixed(1) +
            'H' +
            (B * h + h * 0.9).toFixed(1) +
            'V' +
            Q.toFixed(1) +
            'Z'),
            (g[B] += l.weeks[B]))
        }
        return {
          d: o,
          color: l.color,
        }
      }),
      _ = function (l) {
        var o = new Date(UU - (si - 1 - l) * 7 * 864e5)
        return si > 26
          ? oe[o.getUTCMonth()] + ' ' + String(o.getUTCFullYear())
          : oe[o.getUTCMonth()] + ' ' + o.getUTCDate()
      },
      oe = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      je = U.wkHover != null && U.wkHover < si ? U.wkHover : null,
      H = g.reduce(function (l, o) {
        return l + o
      }, 0),
      se = {
        sub: 'Weekly, ' + Lh + ', all venues',
        total: a(H),
        paths: V,
        yTicks: [0, 1, 2, 3, 4].map(function (l) {
          var o = (F * l) / 4
          return {
            y: (d(o) / 2.8).toFixed(2),
            label: a(o),
          }
        }),
        xTicks: [0, 1, 2, 3, 4].map(function (l) {
          var o = Math.round(((si - 1) * l) / 4)
          return {
            x: (((o + 0.5) * h) / 10).toFixed(2),
            label: _(o),
            cls: l === 0 ? 'first' : l === 4 ? 'last' : '',
          }
        }),
        legend: hU.map(function (l) {
          return {
            name: l.name,
            color: l.color,
          }
        }),
        periods: [
          ['3M', '3M'],
          ['6M', '6M'],
          ['1Y', '1Y'],
        ].map(function (l) {
          var o = qB === l[0]
          return {
            label: l[1],
            cls: 'wk-o' + (o ? ' is-on' : ''),
            pick: function () {
              s.setState({
                wkPeriod: l[0],
                wkHover: null,
              })
            },
          }
        }),
        venues: [
          {
            id: 'all',
            name: 'All',
          },
        ]
          .concat(
            activeVenues.map(function (l) {
              return {
                id: l.id,
                name: l.name,
                logo: l.logo,
              }
            }),
          )
          .map(function (l) {
            var o = Zh === l.id
            return {
              label: l.name,
              logo: l.logo || '',
              hasLogo: !!l.logo,
              cls: 'wk-o' + (o ? ' is-on' : ''),
              pick: function () {
                s.setState({
                  wkVenue: l.id,
                  wkHover: null,
                })
              },
            }
          }),
        cats: [['all', 'All']]
          .concat(
            xr.map(function (l) {
              return [l[0], l[0]]
            }),
          )
          .map(function (l) {
            var o = Ec === l[0]
            return {
              label: l[1],
              cls: 'wk-o' + (o ? ' is-on' : ''),
              pick: function () {
                s.setState({
                  wkCat: l[0],
                  wkHover: null,
                })
              },
            }
          }),
        canReset: qB !== '1Y' || Zh !== 'all' || Ec !== 'all',
        reset: function () {
          s.setState({
            wkPeriod: '1Y',
            wkVenue: 'all',
            wkCat: 'all',
            wkHover: null,
          })
        },
        move: function (l) {
          var o = l.currentTarget.getBoundingClientRect(),
            B = Math.max(0, Math.min(si - 1, Math.floor(((l.clientX - o.left) / o.width) * si)))
          s.state.wkHover !== B &&
            s.setState({
              wkHover: B,
            })
        },
        leave: function (l) {
          ;(l && l.pointerType === 'touch') ||
            s.setState({
              wkHover: null,
            })
        },
        tip:
          je == null
            ? {
                show: !1,
              }
            : {
                show: !0,
                left: (((je + 0.5) * h) / 10).toFixed(2),
                side: (je + 0.5) / si > 0.55 ? 'tip-l' : 'tip-r',
                date:
                  'Week of ' +
                  (function () {
                    var l = new Date(UU - (si - 1 - je) * 7 * 864e5 - 5184e5)
                    return oe[l.getUTCMonth()] + ' ' + l.getUTCDate()
                  })(),
                total:
                  '$' +
                  formatCompact(
                    hU.reduce(function (l, o) {
                      return l + o.weeks[je]
                    }, 0),
                  ),
                rows: hU
                  .map(function (l) {
                    return {
                      name: l.name,
                      color: l.color,
                      raw: l.weeks[je],
                      val: '$' + formatCompact(l.weeks[je]),
                    }
                  })
                  .sort(function (l, o) {
                    return o.raw - l.raw
                  }),
              },
      },
      Oe = ss('league-' + cU, Ac.rows)
    ;((Ac.rows = Oe.rows), (Ac.pager = Oe.pager), (wl.perf = uj), (wl.league = Ac), (wl.weekly = se))
    var _e = function (l, o, B) {
        var Q = U.ddOpen === l,
          p = B.filter(function (c) {
            return c.on
          })[0] ||
            B[0] || {
              label: '',
            }
        return {
          label: o,
          cur: p.label,
          open: Q,
          openStr: Q ? 'true' : 'false',
          btnCls: 'dd-btn' + (Q ? ' is-open' : ''),
          toggle: function () {
            s.setState({
              ddOpen: Q ? null : l,
            })
          },
          close: function () {
            s.setState({
              ddOpen: null,
            })
          },
          opts: B.map(function (c) {
            return {
              label: c.label,
              count: c.count == null ? '' : String(c.count),
              logo: c.logo || '',
              hasLogo: !!c.logo,
              cls: 'dd-opt' + (c.on ? ' is-on' : ''),
              sel: c.on ? 'true' : 'false',
              pick: function () {
                ;(c.pick(),
                  s.setState({
                    ddOpen: null,
                  }))
              },
            }
          }),
        }
      },
      Lt = function (l) {
        return l.pressed === 'true' || / is-on| is-active/.test(' ' + (l.cls || ''))
      },
      P = function (l, o) {
        return [
          {
            label: 'All asset classes',
            on: !l,
            pick: function () {
              var B = {}
              ;((B[o] = null), s.setState(B))
            },
          },
        ].concat(
          xr.map(function (B) {
            return {
              label: B[0],
              on: l === B[0],
              pick: function () {
                var Q = {}
                ;((Q[o] = B[0]), s.setState(Q))
              },
            }
          }),
        )
      }
    wl.dd = {
      seg: _e(
        'seg',
        'Group by',
        yc.segs.map(function (l) {
          return {
            label: l.label,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      metric: _e(
        'metric',
        yc.metricLbl,
        yc.metrics.map(function (l) {
          return {
            label: l.label,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      pfCat: _e('pfCat', 'Show', P(U.pfCat, 'pfCat')),
      cyCat: _e('cyCat', 'Show', P(U.cyCat, 'cyCat')),
      wkPeriod: _e(
        'wkPeriod',
        'Period',
        se.periods.map(function (l) {
          return {
            label: l.label,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      wkVenue: _e(
        'wkVenue',
        'Venue',
        se.venues.map(function (l) {
          return {
            label: l.label,
            logo: l.logo,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      wkCat: _e(
        'wkCat',
        'Category',
        se.cats.map(function (l) {
          return {
            label: l.label,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      mcat: _e(
        'mcat',
        'Category',
        Zl.map(function (l) {
          return {
            label: l.label,
            count: l.count,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      xtype: _e(
        'xtype',
        'Type',
        kv.map(function (l) {
          return {
            label: l.label,
            count: l.count,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
      funit: _e(
        'funit',
        'Rate',
        LQ.map(function (l) {
          return {
            label: l.label === 'APR' ? 'Annualized' : 'Per ' + l.label,
            on: Lt(l),
            pick: l.pick,
          }
        }),
      ),
    }
    var Z = [
      {
        id: 'range',
        label: 'Range',
        val: wh,
        def: '3M',
        opts: Ux.map(function (l) {
          return {
            v: l[0],
            label: l[1],
            tag: l[2],
            short: l[0],
          }
        }),
        set: function (l) {
          return {
            mwRange: l,
            mwHover: null,
            pfHov: null,
            wkHover: null,
            pfSort: null,
          }
        },
      },
    ]
    ;(ua !== 'exchanges' &&
      Z.push({
        id: 'cat',
        label: 'Asset class',
        val: U.wcat || 'all',
        def: 'all',
        opts: marketCategoryFilters.map(function (l) {
          return {
            v: l[0],
            label: l[0] === 'all' ? 'All asset classes' : l[1],
            short: l[0] === 'all' ? 'All' : l[1],
            m: l[0] === 'all' ? 'All assets' : l[1],
          }
        }),
        set: function (l) {
          return {
            wcat: l,
            pfOff: {},
            mwHover: null,
          }
        },
      }),
      ua === 'exchanges' &&
        Z.push({
          id: 'vtype',
          label: 'Venue type',
          val: U.xcat || 'all',
          def: 'all',
          opts: [
            ['all', 'All venues', 'All', 'All venues'],
            ['DEX', 'On-chain venues (DEX)', 'DEX', 'DEX venues'],
            ['CEX', 'Centralized venues (CEX)', 'CEX', 'CEX venues'],
          ].map(function (l) {
            return {
              v: l[0],
              label: l[1],
              short: l[2],
              m: l[3],
            }
          }),
          set: function (l) {
            return {
              xcat: l,
              mwHover: null,
              vxOpen: null,
            }
          },
        }),
      ua === 'funding' &&
        Z.push({
          id: 'rate',
          label: 'Rate',
          val: U.funit || 'apr',
          def: 'apr',
          opts: [
            ['apr', 'Annualized', 'APR', 'APR'],
            ['8h', 'Per 8 hours', '8h', 'Per 8h'],
            ['1h', 'Per hour', '1h', 'Per 1h'],
          ].map(function (l) {
            return {
              v: l[0],
              label: l[1],
              short: l[2],
              m: l[3],
            }
          }),
          set: function (l) {
            return {
              funit: l,
              mwHover: null,
            }
          },
        }),
      (wl.F = Hp('mw-' + ua, Z, {
        csv: yc.copy,
        csvLabel: 'Copy chart data as CSV',
      })))
    for (var X = [], xe = 0; xe < da; xe++) X.push(jc - (da - 1 - xe) * EB)
    var Ge = function (l) {
        return '$' + formatCompact(l)
      },
      sa = function (l) {
        return xr.map(function (o) {
          var B = FF[o[0]] || {
              oi: 0,
              vol: 0,
            },
            Q = o[0] === 'Crypto' ? 0.003 : 0.0068
          return {
            name: o[0],
            color: o[1],
            data:
              l === 'oi'
                ? an('mc' + o[0] + 'oi', B.oi, Q, 0.03)
                : l === 'vol'
                  ? an('mc' + o[0] + 'vol', B.vol, Q, 0.09)
                  : an('mc' + o[0] + 'liq', B.vol * 0.012, Q, 0.09, !0),
          }
        })
      },
      rt = function (l) {
        return activeVenues.map(function (o) {
          var B = Sn[o.id],
            Q = qt[o.id].type === 'DEX' ? 0.0062 : 0.0031,
            p = l === 'vol' ? B.vol : l === 'liq' ? B.vol * 0.012 : B.oi
          return {
            name: o.name,
            color: oF[o.id],
            logo: o.logo,
            data: an('mv' + o.id + l, p, Q, l === 'oi' ? 0.035 : 0.09, l === 'liq'),
          }
        })
      },
      yt = [
        {
          v: 'apr',
          txt: 'APR',
          aria: 'Annualized',
        },
        {
          v: '8h',
          txt: '8h',
          aria: 'Per 8 hours',
        },
        {
          v: '1h',
          txt: '1h',
          aria: 'Per hour',
        },
      ],
      $n = function (l, o) {
        return o === '8h' ? (l / (24 * 365)) * 8 : o === '1h' ? l / (24 * 365) : l
      },
      Na = function (l) {
        return function (o) {
          return (o >= 0 ? '+' : '') + o.toFixed(l === 'apr' ? 1 : 4) + '%'
        }
      },
      mU = function () {
        return activeVenues.map(function (l) {
          var o = Sn[l.id],
            B = o.fw ? (o.fsum / o.fw) * 24 * 365 : 0,
            Q = an('fv' + l.id, 1, 0, 0.035)
          return {
            name: l.name,
            color: oF[l.id],
            logo: l.logo,
            data: Q.map(function (p, c) {
              var v = da - 1 - c
              return B * (1 + 0.18 * Math.sin(v / 14 + l.name.length) * Math.min(1, v / 20)) * p
            }),
          }
        })
      },
      vx = function () {
        return xr.map(function (l) {
          var o = activeMarkets.filter(function (Q) {
              return Q.cat === l[0]
            }),
            B =
              (o.reduce(function (Q, p) {
                var c = qa(p)
                return (
                  Q +
                  c.vm.reduce(function (v, j) {
                    return v + j.fh
                  }, 0) /
                    c.vm.length
                )
              }, 0) /
                (o.length || 1)) *
              24 *
              365
          return {
            name: l[0],
            color: l[1],
            data: an('fc' + l[0], 1, 0, 0.03).map(function (Q, p) {
              var c = da - 1 - p
              return B * (1 + 0.2 * Math.sin(c / 16 + l[0].length) * Math.min(1, c / 20)) * Q
            }),
          }
        })
      }
    if (w && ua !== 'exchanges') {
      var d1 = sa('oi'),
        B1 = sa('vol')
      wl.cards = [
        Cn({
          id: 'sm-vol',
          snap: 'spot-volume-by-asset-class',
          title: 'Volume by Asset Class',
          sub: 'Spot trading volume over time, by asset class.',
          series: B1,
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: Ge,
        }),
        Cn({
          id: 'sm-dep',
          snap: 'depth-by-asset-class',
          title: 'Order Book Depth by Asset Class',
          sub: 'Resting orders within 2% of the mid price, by asset class.',
          series: d1,
          dates: X,
          agg: 'last',
          fmt: Ge,
        }),
        Cn({
          id: 'sm-ven',
          snap: 'spot-volume-by-venue',
          title: 'Volume by Venue',
          sub: 'Spot trading volume over time, by venue.',
          series: rt('vol'),
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: Ge,
        }),
        Cn({
          id: 'sm-turn',
          snap: 'volume-to-depth',
          kind: 'lines',
          title: 'Volume to Depth by Asset Class (x)',
          sub: 'Daily volume divided by order book depth, by asset class.',
          help: 'Higher means the book turns over faster. Hover to read every class.',
          series: d1.map(function (l, o) {
            return {
              name: l.name,
              color: l.color,
              data: l.data.map(function (B, Q) {
                return B ? B1[o].data[Q] / B : 0
              }),
            }
          }),
          dates: X,
          agg: 'avg',
          zeroBase: !1,
          fmt: function (l) {
            return l.toFixed(1) + 'x'
          },
          fmtAxis: function (l) {
            return l.toFixed(0) + 'x'
          },
        }),
      ]
    } else if (w)
      wl.cards = [
        Cn({
          id: 'sx-vol',
          snap: 'spot-volume-by-venue',
          title: 'Volume by Venue',
          sub: 'Spot trading volume over time, by venue.',
          series: rt('vol'),
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: Ge,
        }),
        Cn({
          id: 'sx-dep',
          snap: 'depth-by-venue',
          title: 'Order Book Depth by Venue',
          sub: 'Resting orders within 2% of the mid price, by venue.',
          series: rt('oi'),
          dates: X,
          agg: 'last',
          fmt: Ge,
        }),
        Cn({
          id: 'sx-trd',
          snap: 'trades-by-venue',
          title: 'Trades by Venue',
          sub: 'Number of spot fills over time, by venue.',
          series: rt('vol').map(function (l) {
            return Object.assign({}, l, {
              data: l.data.map(function (o) {
                return o / 900
              }),
            })
          }),
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: function (l) {
            return formatCompact(l)
          },
        }),
        Cn({
          id: 'sx-lat',
          snap: 'spot-latency-by-venue',
          kind: 'lines',
          title: 'Feed Latency by Venue (ms)',
          sub: 'Median time for a price update to reach OpenFutures, by venue.',
          series: activeVenues.map(function (l) {
            return {
              name: l.name,
              color: oF[l.id],
              logo: l.logo,
              data: an('lat' + l.id, qt[l.id].lat, 0, 0.05),
            }
          }),
          dates: X,
          agg: 'avg',
          zeroBase: !1,
          fmt: function (l) {
            return Math.round(l) + ' ms'
          },
          fmtAxis: function (l) {
            return Math.round(l) + ''
          },
        }),
      ]
    else if (ua === 'markets') {
      var Q1 = sa('oi'),
        c1 = sa('vol')
      wl.cards = [
        Cn({
          id: 'mk-oi',
          snap: 'oi-by-asset-class',
          title: 'Open Interest by Asset Class',
          sub: 'Value of open perpetual positions over time, by asset class.',
          series: Q1,
          dates: X,
          agg: 'last',
          fmt: Ge,
        }),
        Cn({
          id: 'mk-vol',
          snap: 'volume-by-asset-class',
          title: 'Volume by Asset Class',
          sub: 'Perpetual trading volume over time, by asset class.',
          series: c1,
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: Ge,
        }),
        Cn({
          id: 'mk-liq',
          snap: 'liquidations-by-asset-class',
          title: 'Liquidations by Asset Class',
          sub: 'Positions closed by force over time, by asset class.',
          series: sa('liq'),
          dates: X,
          agg: 'sum',
          defGran: 'w',
          fmt: Ge,
        }),
        Cn({
          id: 'mk-turn',
          snap: 'turnover-by-asset-class',
          kind: 'lines',
          title: 'Turnover by Asset Class (x)',
          sub: 'Daily volume divided by open interest, by asset class.',
          help: 'Higher means positions change hands more often. Hover to read every class.',
          series: Q1.map(function (l, o) {
            return {
              name: l.name,
              color: l.color,
              data: l.data.map(function (B, Q) {
                return B ? c1[o].data[Q] / B : 0
              }),
            }
          }),
          dates: X,
          agg: 'avg',
          zeroBase: !1,
          fmt: function (l) {
            return l.toFixed(2) + 'x'
          },
          fmtAxis: function (l) {
            return l.toFixed(1) + 'x'
          },
        }),
      ]
    } else
      ua === 'exchanges'
        ? (wl.cards = [
            Cn({
              id: 'ex-oi',
              snap: 'oi-by-venue',
              title: 'Open Interest by Venue',
              sub: 'Value of open perpetual positions over time, by venue.',
              series: rt('oi'),
              dates: X,
              agg: 'last',
              fmt: Ge,
            }),
            Cn({
              id: 'ex-vol',
              snap: 'volume-by-venue',
              title: 'Volume by Venue',
              sub: 'Perpetual trading volume over time, by venue.',
              series: rt('vol'),
              dates: X,
              agg: 'sum',
              defGran: 'w',
              fmt: Ge,
            }),
            Cn({
              id: 'ex-liq',
              snap: 'liquidations-by-venue',
              title: 'Liquidations by Venue',
              sub: 'Positions closed by force over time, by venue.',
              series: rt('liq'),
              dates: X,
              agg: 'sum',
              defGran: 'w',
              fmt: Ge,
            }),
            Cn({
              id: 'ex-lat',
              snap: 'latency-by-venue',
              kind: 'lines',
              title: 'Feed Latency by Venue (ms)',
              sub: 'Median time for a price update to reach OpenFutures, by venue.',
              series: activeVenues.map(function (l) {
                return {
                  name: l.name,
                  color: oF[l.id],
                  logo: l.logo,
                  data: an('lat' + l.id, qt[l.id].lat, 0, 0.05),
                }
              }),
              dates: X,
              agg: 'avg',
              zeroBase: !1,
              fmt: function (l) {
                return Math.round(l) + ' ms'
              },
              fmtAxis: function (l) {
                return Math.round(l) + ''
              },
            }),
          ])
        : (wl.cards = [
            Cn({
              id: 'fu-ven',
              snap: 'funding-by-venue',
              kind: 'lines',
              title: 'Funding Rate by Venue (%)',
              sub: 'Open-interest-weighted funding rate over time, by venue.',
              help: 'Positive means longs pay shorts. Switch between annualized, 8 hour and hourly rates under the chart.',
              series: mU(),
              dates: X,
              agg: 'avg',
              modes: yt,
              mapMode: $n,
              fmtFor: Na,
            }),
            Cn({
              id: 'fu-cat',
              snap: 'funding-by-asset-class',
              kind: 'lines',
              title: 'Funding Rate by Asset Class (%)',
              sub: 'Average funding rate over time, by asset class.',
              help: 'Positive means longs pay shorts. Switch between annualized, 8 hour and hourly rates under the chart.',
              series: vx(),
              dates: X,
              agg: 'avg',
              modes: yt,
              mapMode: $n,
              fmtFor: Na,
            }),
          ])
    ;((wl.tdd = {
      mcat: rF(
        't-mcat',
        'Asset class',
        Mh,
        marketCategoryFilters.map(function (l) {
          return {
            v: l[0],
            label: l[0] === 'all' ? 'All asset classes' : l[1],
          }
        }),
        U.wcat || 'all',
        function (l) {
          return {
            wcat: l,
          }
        },
      ),
      fcat: rF(
        't-fcat',
        'Asset class',
        Mh,
        marketCategoryFilters.map(function (l) {
          return {
            v: l[0],
            label: l[0] === 'all' ? 'All asset classes' : l[1],
          }
        }),
        U.wcat || 'all',
        function (l) {
          return {
            wcat: l,
          }
        },
      ),
      vtype: rF(
        't-vtype',
        'Venue type',
        Mh,
        [
          {
            v: 'all',
            label: 'All venues',
          },
          {
            v: 'DEX',
            label: 'DEX venues',
          },
          {
            v: 'CEX',
            label: 'CEX venues',
          },
        ],
        U.xcat || 'all',
        function (l) {
          return {
            xcat: l,
            vxOpen: null,
          }
        },
      ),
      rate: bh('Rate', yt, U.funit || 'apr', function (l) {
        return {
          funit: l,
        }
      }),
    }),
      (wl.perf.per = rF(
        'pf-per',
        'Period',
        pc,
        [
          {
            v: '1M',
            label: 'Last 30 days',
          },
          {
            v: '3M',
            label: 'Last 3 months',
          },
          {
            v: '6M',
            label: 'Last 6 months',
          },
          {
            v: '1Y',
            label: 'Last year',
          },
        ],
        dU,
        function (l) {
          return {
            pfRange: l,
            pfSort: null,
            pfHov: null,
          }
        },
      )),
      (wl.snap = function (l) {
        var o = l.currentTarget,
          B = o.closest('.snap-card')
        B &&
          ((o.disabled = !0),
          Ee('Rendering a 4K snapshot…'),
          exportElementSnapshot(
            B,
            'openfutures-' + (B.getAttribute('data-snap') || 'chart') + '.png',
            s._dl || null,
            function (Q, p) {
              ;((o.disabled = !1), Ee(Q ? 'Snapshot saved.' : p || 'This browser blocked the snapshot.'))
            },
          ))
      }))
    var As = parseFloat(U.lpAmt) || 0,
      o0 = Math.max(0, G),
      Yh = [
        ['noob', 'Noob', 5e3, 100],
        ['fish', 'Fish', 1e4, 200],
        ['dolphin', 'Dolphin', 25e3, 500],
        ['shark', 'Shark', 5e4, 750],
        ['whale', 'Whale', 1e5, 1e3],
      ],
      jf = Yh.map(function (l) {
        return [l[2], l[3]]
      }),
      Es = {
        target: 0.1,
        daily: 0.03,
        max: 0.06,
        split: 0.8,
        retryOff: 0.3,
      },
      jx = new Date(U.now),
      yd = monthNames[jx.getUTCMonth()] + ' ' + jx.getUTCDate() + ', ' + jx.getUTCFullYear(),
      go = function (l) {
        return (
          Yh.filter(function (o) {
            return o[2] === l
          })[0] || Yh[2]
        )
      },
      hj = U.ppPlan || 25e3,
      Qn = nt - ve.size,
      Gh = ve.size * Es.target,
      u1 = Qn >= Gh,
      xx = aa <= 0 ? 'max' : la <= 0 ? 'daily' : '',
      h1 = (ve.status === 'eval' || ve.status === 'funded') && !!xx,
      nn = ve.status === 'none' ? 'choose' : h1 ? 'failed' : ve.status === 'eval' ? (u1 ? 'passed' : 'eval') : 'funded',
      _B = ve.history || [],
      Di = ve.payouts || [],
      m1 = ve.retry || null,
      gn = Object.assign(
        {
          deposit: 0,
          shares: 0,
          pending: 0,
          log: [],
        },
        U.lp || {},
      ),
      p1 = function (l, o, B) {
        return [
          {
            t: yd,
            text: l,
            amt: o,
            kind: B,
          },
        ]
          .concat(gn.log || [])
          .slice(0, 20)
      },
      fo = 1.0874 + (Math.floor(U.now / 864e5) % 30) * 4e-4,
      mj = an('vault-share', fo, 42e-5, 0.002).slice(-90),
      gx = Math.min.apply(null, mj),
      v1 = Math.max.apply(null, mj),
      fx = ''
    mj.forEach(function (l, o) {
      fx +=
        (o ? 'L' : 'M') +
        ((o / (mj.length - 1)) * 1e3).toFixed(1) +
        ' ' +
        (262 - ((l - gx) / (v1 - gx || 1)) * 240).toFixed(1)
    })
    var j1 = 946e4,
      xf = 31 + (ve.status === 'funded' ? 1 : 0),
      x1 = 587e4 + (ve.status === 'funded' ? ve.size : 0),
      gf = (x1 / j1) * 100,
      Mx = function (l) {
        return m1 && m1.size === l[2] ? Math.round(l[3] * (1 - Es.retryOff)) : l[3]
      },
      bd = go(hj),
      pj = Mx(bd),
      ff = pj < bd[3],
      ya = function (l) {
        return '$' + Math.round(l).toLocaleString('en-US')
      },
      Mf = function (l, o) {
        ;(s.setState({
          pa: {
            status: 'eval',
            size: l[2],
            tier: l[0],
            fee: o,
            realized: 0,
            dayStart: l[2],
            startedAt: yd,
            history: _B,
            payouts: [],
            retry: null,
          },
          propPositions: [],
          account: 'prop',
          ppPlan: l[2],
        }),
          Ee(l[1] + ' evaluation started on a ' + ya(l[2]) + ' account. Fee: ' + ya(o) + '.'))
      },
      Nx = function (l) {
        return [
          {
            tier: go(ve.size)[1],
            size: ya(ve.size),
            fee: ya(ve.fee || go(ve.size)[3]),
            started: ve.startedAt || yd,
            ended: yd,
            result: l,
            resultCls: 'pp-res ' + l.toLowerCase().replace(/ .*/, ''),
            pnl: (Qn >= 0 ? '+' : '−') + ya(Math.abs(Qn)).slice(1),
          },
        ].concat(_B)
      },
      Ic = []
    ;((function () {
      for (var l = createSeededRandom(hashString('vault-traders')), o = '0123456789abcdef', B = 0; B < 31; B++) {
        for (var Q = '0x', p = 0; p < 4; p++) Q += o[Math.floor(l() * 16)]
        Q += '…'
        for (var c = 0; c < 2; c++) Q += o[Math.floor(l() * 16)]
        var v = jf[Math.floor(l() * 4)][0],
          j = (l() - 0.35) * 0.14,
          b = Math.max(0, Math.min(1, l() * 0.9)),
          D = j > 0.06 && l() > 0.5 ? 'Payout due' : 'Funded'
        Ic.push({
          name:
            [
              'kai',
              'nova',
              'zed',
              'mira',
              'ola',
              'tunde',
              'lena',
              'rio',
              'sasha',
              'ikenna',
              'yuki',
              'dami',
              'theo',
              'ana',
              'femi',
              'jules',
            ].at(Math.floor(l() * 16)) +
            ['.trades', '_fx', '.perps', 'capital', '_q', '.alpha', 'x', '.desk'].at(Math.floor(l() * 8)) +
            (l() > 0.6 ? String(Math.floor(l() * 90) + 10) : ''),
          size: v,
          pnl: j,
          dd: b,
          st: D,
          days: 6 + Math.floor(l() * 80),
        })
      }
    })(),
      ve.status === 'funded' &&
        Ic.unshift({
          name: 'You',
          size: ve.size,
          pnl: Qn / ve.size,
          dd: Math.max(0, (ve.size - nt) / (ve.size * Es.max)),
          st: 'Funded',
          days: ve.days || 1,
          you: !0,
        }),
      U.ppAcc &&
        (Ic = Ic.filter(function (l) {
          return l.size === U.ppAcc
        })))
    var F0 = U.ppSort || 'size'
    Ic.sort(function (l, o) {
      return F0 === 'pnl' ? o.pnl - l.pnl : F0 === 'days' ? o.days - l.days : o.size - l.size
    })
    var g1 = ss(
        'vault-traders',
        Ic.map(function (l) {
          return {
            get av() {
              return l.you ? U.avatar || logos.pfp : generateAvatar(l.name)
            },
            name: l.name,
            you: !!l.you,
            rowCls: 'pv-tr' + (l.you ? ' is-you' : ''),
            size: l.size.toLocaleString('en-US'),
            pnl: (l.pnl >= 0 ? '▲ ' : '▼ ') + Math.abs(l.pnl * 100).toFixed(2),
            pnlCls: l.pnl >= 0 ? 'up' : 'down',
            dd: (l.dd * 100).toFixed(0),
            ddW: Math.max(2, l.dd * 100).toFixed(0),
            ddCls: l.dd > 0.75 ? 'down' : l.dd > 0.5 ? 'warn' : 'ok',
            st: l.st,
            stCls: 'pv-st' + (l.st === 'Payout due' ? ' due' : ''),
            days: String(l.days),
          }
        }),
      ),
      Nf = [
        ['choose', 'Choose a Tier'],
        ['eval', 'Evaluation'],
        ['funded', 'Funded'],
        ['payout', 'Payouts'],
      ],
      f1 = nn === 'choose' || nn === 'failed' ? 0 : nn === 'eval' || nn === 'passed' ? 1 : Di.length ? 3 : 2,
      Sd = {
        tabs: [],
        isTrade: !0,
        isLp: !1,
        pst: (function () {
          var l = nn === 'funded',
            o = Di.length > 0,
            B = go(ve.size)[1],
            Q = [
              {
                label: 'Choose a Tier',
                sub:
                  nn === 'choose'
                    ? 'Pick an account size from $5K to $100K'
                    : B + ', ' + ya(ve.size) + ' account, paid ' + ya(ve.fee || go(ve.size)[3]),
                state: nn === 'choose' ? 'cur' : 'done',
              },
              {
                label: 'Pass the Evaluation',
                sub:
                  nn === 'choose'
                    ? 'Reach +10% without breaking a loss limit'
                    : nn === 'failed'
                      ? 'Failed: ' + (xx === 'max' ? 'drawdown floor reached' : 'daily loss limit reached')
                      : nn === 'passed'
                        ? 'Target reached. Claim your funded account'
                        : nn === 'eval'
                          ? (Qn >= 0 ? '+' : '−') + ya(Math.abs(Qn)).slice(1) + ' of ' + ya(Gh) + ' target'
                          : 'Passed',
                state: nn === 'choose' ? 'next' : nn === 'failed' ? 'fail' : nn === 'funded' ? 'done' : 'cur',
              },
              {
                label: 'Trade Funded',
                sub: l
                  ? 'Funded since ' + (ve.fundedAt || ve.startedAt || yd) + '. Equity ' + formatUsd(nt)
                  : 'Trade the vault’s capital inside the same limits',
                state: l ? (o ? 'done' : 'cur') : 'next',
              },
              {
                label: 'Take Payouts',
                sub: l
                  ? o
                    ? Di.length +
                      ' paid, ' +
                      ya(
                        Di.reduce(function (c, v) {
                          return c + v.mine
                        }, 0),
                      ) +
                      ' to you'
                    : 'Request one anytime. You keep 80%'
                  : 'Request anytime. You keep 80% of profit',
                state: l ? 'cur' : 'next',
              },
            ],
            p = U.ppOpen || {}
          return Q.map(function (c, v) {
            var j = c.state === 'cur' || c.state === 'fail',
              b = p[v] == null ? j : p[v]
            return {
              n: String(v + 1),
              label: c.label,
              sub: c.sub,
              cls: 'pj-step ' + c.state + (b ? ' is-open' : ''),
              open: b,
              expanded: b ? 'true' : 'false',
              isDone: c.state === 'done',
              isFail: c.state === 'fail',
              isNum: c.state !== 'done' && c.state !== 'fail',
              toggle: function () {
                var D = Object.assign({}, s.state.ppOpen || {})
                ;((D[v] = !b),
                  s.setState({
                    ppOpen: D,
                  }))
              },
            }
          })
        })(),
        jkpis: (ve.status === 'none'
          ? [
              ['Account Sizes', '$5K to $100K', 'Five tiers, from Noob to Whale'],
              ['Profit Target (%)', '10', 'Reach this to pass the one-phase evaluation'],
              ['Max Drawdown (%)', '6', 'Static, measured from the starting balance'],
              ['Daily Loss (%)', '3', 'Resets at 00:00 UTC'],
              ['Profit Split (%)', '80', 'Paid on request, anytime'],
            ]
          : [
              ['Tier', go(ve.size)[1] + ', ' + ya(ve.size), 'Your current account'],
              ['Equity (USD)', Math.round(nt).toLocaleString('en-US'), 'Balance plus open PnL'],
              [
                'PnL (USD)',
                (Qn >= 0 ? '+' : '−') + Math.round(Math.abs(Qn)).toLocaleString('en-US'),
                'Change since the starting balance',
              ],
              ['Drawdown Left (USD)', Math.round(aa).toLocaleString('en-US'), 'Room before the static 6% floor'],
              [
                'Paid to You (USD)',
                Math.round(
                  Di.reduce(function (l, o) {
                    return l + o.mine
                  }, 0),
                ).toLocaleString('en-US'),
                'Your 80% from every payout',
              ],
            ]
        ).map(function (l) {
          return {
            k: l[0],
            v: l[1],
            info: l[2],
            cls: l[0] === 'PnL (USD)' ? (Qn >= 0 ? 'up' : 'down') : '',
          }
        }),
        dash: (function () {
          if (ve.status === 'none')
            return {
              has: !1,
            }
          for (
            var l = hashString('pp-eq-' + ve.size + '-' + (ve.startedAt || '')),
              o = createSeededRandom(l),
              B = 22,
              Q = [],
              p = ve.size,
              c = 0;
            c < B;
            c++
          )
            ((p += (o() - 0.46) * ve.size * 0.006), Q.push(p))
          var v = nt - Q[B - 1]
          ;((Q = Q.map(function (he, le) {
            return he + v * (le / (B - 1))
          })),
            (Q[0] = ve.size),
            (Q[B - 1] = nt))
          var j = ve.status !== 'funded',
            b = ve.size * (1 + Es.target),
            D = ve.size * (1 - Es.max),
            L = Math.min(D, Math.min.apply(null, Q)) - ve.size * 0.006,
            T = Math.max(j ? b : ve.size, Math.max.apply(null, Q)) + ve.size * 0.006,
            W = function (he) {
              return (he / (B - 1)) * 1e3
            },
            S = function (he) {
              return 270 - ((he - L) / (T - L)) * 260
            },
            Y = Q.map(function (he, le) {
              return (le ? 'L' : 'M') + W(le).toFixed(1) + ' ' + S(he).toFixed(1)
            }).join(''),
            de = Math.floor(U.now / 864e5) * 864e5 - (B - 1) * 864e5,
            ue = function (he) {
              var le = new Date(de + he * 864e5)
              return monthNames[le.getUTCMonth()] + ' ' + le.getUTCDate()
            },
            J = U.ppHov == null ? null : U.ppHov,
            Ne = {
              show: !1,
            }
          if (J != null) {
            var ce = Q[J],
              Qe = W(J) / 10
            Ne = {
              show: !0,
              left: Qe.toFixed(2),
              side: Qe > 55 ? 'side-l' : 'side-r',
              date: ue(J),
              total: formatUsd(ce),
              rows: [
                {
                  name: 'PnL',
                  color: ce >= ve.size ? 'var(--c-up)' : 'var(--c-dn)',
                  val: (ce >= ve.size ? '+' : '−') + formatUsd(Math.abs(ce - ve.size)),
                },
              ]
                .concat(
                  ve.status !== 'funded'
                    ? [
                        {
                          name: 'To target',
                          color: 'var(--c-up)',
                          val: formatUsd(Math.max(0, ve.size * 1.1 - ce)),
                        },
                      ]
                    : [],
                )
                .concat([
                  {
                    name: 'Above floor',
                    color: 'var(--c-dn)',
                    val: formatUsd(Math.max(0, ce - ve.size * 0.94)),
                  },
                ]),
            }
          }
          for (var ne = [], We = 1; We < B; We++)
            ne.push({
              i: We,
              pnl: Q[We] - Q[We - 1],
              eq: Q[We],
            })
          ;(ne.filter(function (he) {
            return he.pnl > 0
          }).length,
            ne.reduce(function (he, le) {
              return le.pnl > he.pnl ? le : he
            }, ne[0]))
          var Nt = Math.max(0, Math.min(100, (Qn / Gh) * 100)),
            Re = (U.propPositions || []).map(function (he) {
              var le = Et(he.sym, he.venue),
                et = (le - he.entry) * he.qty * (he.side === 'long' ? 1 : -1)
              return {
                sym: he.sym + '-PERP',
                side: he.side === 'long' ? 'Long' : 'Short',
                sideCls: he.side === 'long' ? 'up' : 'down',
                size: (he.qty * he.entry).toLocaleString('en-US', {
                  maximumFractionDigits: 0,
                }),
                entry: he.entry.toLocaleString('en-US', {
                  maximumFractionDigits: 2,
                }),
                mark: le.toLocaleString('en-US', {
                  maximumFractionDigits: 2,
                }),
                pnl:
                  (et >= 0 ? '+' : '−') +
                  Math.abs(et).toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  }),
                pnlCls: et >= 0 ? 'up' : 'down',
                lev: he.lev + 'x',
              }
            }),
            K = U.ppDock || 'positions'
          return {
            has: !0,
            showTarget: j,
            line: Y,
            area: Y + 'L1000 280L0 280Z',
            targetY: S(b).toFixed(1),
            floorY: S(D).toFixed(1),
            startY: S(ve.size).toFixed(1),
            targetLbl: 'Target ' + formatUsd(b),
            floorLbl: 'Floor ' + formatUsd(D),
            targetTop: (S(b) / 2.8).toFixed(2),
            floorTop: (S(D) / 2.8).toFixed(2),
            startTop: (S(ve.size) / 2.8).toFixed(2),
            startLbl: 'Start ' + formatUsd(ve.size),
            xTicks: [0, 7, 14, 21].map(function (he) {
              return {
                x: (W(he) / 10).toFixed(2),
                label: ue(he),
                cls: he === 0 ? 'first' : he === 21 ? 'last' : '',
              }
            }),
            tip: Ne,
            move: function (he) {
              var le = he.currentTarget.getBoundingClientRect(),
                et = Math.max(0, Math.min(1, (he.clientX - le.left) / le.width)),
                ot = Math.round(et * (B - 1))
              s.state.ppHov !== ot &&
                s.setState({
                  ppHov: ot,
                })
            },
            leave: function (he) {
              ;(he && he.pointerType === 'touch') ||
                s.setState({
                  ppHov: null,
                })
            },
            dotX: J == null ? '0' : W(J).toFixed(1),
            dotY: J == null ? '0' : S(Q[J]).toFixed(1),
            hasDot: J != null,
            lineCol: nt >= ve.size ? 'var(--c-up)' : 'var(--c-dn)',
            tabs: [
              ['positions', 'Positions', (U.propPositions || []).length],
              ['daily', 'Daily PnL', ne.length],
              ['payouts', 'Payouts', Di.length],
              ['evals', 'Evaluations', _B.length],
            ].map(function (he) {
              var le = K === he[0]
              return {
                label: he[1],
                count: String(he[2]),
                cls: 'tab' + (le ? ' is-active' : ''),
                pressed: le ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    ppDock: he[0],
                  })
                },
              }
            }),
            isPos: K === 'positions',
            isDaily: K === 'daily',
            isPay: K === 'payouts',
            isEvals: K === 'evals',
            positions: Re,
            hasPos: Re.length > 0,
            noPos: Re.length === 0,
            daily: ne
              .slice()
              .reverse()
              .map(function (he, le) {
                return {
                  num: String(le + 1),
                  date: ue(he.i),
                  pnl: (he.pnl >= 0 ? '+' : '−') + Math.round(Math.abs(he.pnl)).toLocaleString('en-US'),
                  cls: he.pnl >= 0 ? 'up' : 'down',
                  eq: Math.round(he.eq).toLocaleString('en-US'),
                  bar: Math.min(100, (Math.abs(he.pnl) / (ve.size * 0.01)) * 100).toFixed(0),
                }
              }),
            tgtPct: Nt.toFixed(0),
          }
        })(),
        hasEvalPanel: nn === 'eval' || nn === 'passed',
        notFunded: nn !== 'funded',
        noHistory: _B.length === 0,
        badge: nn === 'funded' ? 'Funded' : nn === 'failed' ? 'Failed' : nn === 'passed' ? 'Passed' : 'Evaluation',
        badgeCls: 'pd-badge ' + nn,
        selTarget: ya(bd[2] * 1.1),
        selFloor: ya(bd[2] * 0.94),
        selDaily: ya(bd[2] * 0.03),
        lastPayout: Di.length ? 'Last payout ' + Di[0].date + ': ' + ya(Di[0].mine) + ' to you' : '',
        hasLast: Di.length > 0,
        histOpen: !!U.ppHist,
        histLabel: (U.ppHist ? 'Hide' : 'Show') + ' account history (' + _B.length + ')',
        toggleHist: function () {
          s.setState({
            ppHist: !s.state.ppHist,
          })
        },
        ruleLine: [
          ['10%', 'profit target'],
          ['6%', 'max drawdown'],
          ['3%', 'daily loss'],
          ['No', 'time limit'],
          ['80%', 'profit split'],
        ].map(function (l) {
          return {
            v: l[0],
            k: l[1],
          }
        }),
        stage: nn,
        isChoose: nn === 'choose',
        isEvalS: nn === 'eval',
        isPassed: nn === 'passed',
        isFailed: nn === 'failed',
        isFundedS: nn === 'funded',
        none: ve.status === 'none',
        hasAcct: nn === 'eval' || nn === 'passed' || nn === 'funded',
        isEval: ve.status === 'eval',
        isFunded: ve.status === 'funded',
        broken: h1,
        steps: Nf.map(function (l, o) {
          return {
            n: String(o + 1),
            label: l[1],
            cls: 'pp3-step' + (o < f1 ? ' done' : o === f1 ? ' is-on' : ''),
          }
        }),
        tiers: Yh.map(function (l) {
          var o = hj === l[2],
            B = Mx(l),
            Q = B < l[3]
          return {
            id: l[0],
            name: l[1],
            size: ya(l[2]),
            price: ya(B),
            was: ya(l[3]),
            disc: Q,
            cls: 'pj-tier' + (o ? ' is-on' : '') + (Q ? ' disc' : ''),
            pressed: o ? 'true' : 'false',
            target: ya(l[2] * Es.target),
            dd: ya(l[2] * Es.max),
            daily: ya(l[2] * Es.daily),
            pick: function () {
              s.setState({
                ppPlan: l[2],
              })
            },
          }
        }),
        rulesTable: [
          [
            'Account size (USD)',
            function (l) {
              return l[2].toLocaleString('en-US')
            },
          ],
          [
            'Price (USD)',
            function (l) {
              var o = Mx(l)
              return o.toLocaleString('en-US') + (o < l[3] ? ' (30% off)' : '')
            },
          ],
          [
            'Profit target',
            function (l) {
              return '10% (' + ya(l[2] * 0.1) + ')'
            },
          ],
          [
            'Max drawdown, static',
            function (l) {
              return '6% (' + ya(l[2] * 0.06) + ')'
            },
          ],
          [
            'Daily loss limit',
            function (l) {
              return '3% (' + ya(l[2] * 0.03) + ')'
            },
          ],
          [
            'Profit split',
            function () {
              return '80%'
            },
          ],
        ].map(function (l) {
          return {
            k: l[0],
            cells: Yh.map(function (o) {
              return {
                v: l[1](o),
                cls: hj === o[2] ? 'is-on' : '',
              }
            }),
          }
        }),
        tierHeads: Yh.map(function (l) {
          return {
            name: l[1],
            cls: hj === l[2] ? 'is-on' : '',
          }
        }),
        selName: bd[1],
        selSize: ya(bd[2]),
        selPrice: ya(pj),
        selWas: ya(bd[3]),
        selDisc: ff,
        ruleChips: [
          ['Profit target', '10%', 'Reach this to pass'],
          ['Max drawdown', '6%', 'Static: measured from your starting balance'],
          ['Daily loss', '3%', 'Resets at 00:00 UTC'],
          ['Time limit', 'None', 'Take as long as you need'],
          ['Profit split', '80%', 'Paid on request, anytime'],
        ].map(function (l) {
          return {
            k: l[0],
            v: l[1],
            info: l[2],
          }
        }),
        start: function () {
          Mf(bd, pj)
        },
        planFee: ya(pj),
        tierName: go(ve.size)[1],
        size: ya(ve.size),
        phase: ve.status === 'funded' ? 'Funded' : 'Evaluation',
        phaseCls: 'pp-phase' + (ve.status === 'funded' ? ' funded' : ''),
        equity: formatUsd(nt),
        pnl: formatSignedUsd(Qn),
        pnlCls: Qn >= 0 ? 'up' : 'down',
        pnlPct: (Qn >= 0 ? '+' : '') + ((Qn / ve.size) * 100).toFixed(2) + '%',
        startedAt: ve.startedAt || yd,
        checks: [
          ve.status === 'funded'
            ? null
            : {
                k: 'Profit target (USD)',
                v:
                  (Qn >= 0 ? '+' : '−') +
                  Math.abs(Qn).toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  }) +
                  ' of ' +
                  Gh.toLocaleString('en-US'),
                w: Math.max(0, Math.min(100, (Qn / Gh) * 100)).toFixed(0),
                cls: 'pp-ck' + (u1 ? ' ok' : ''),
                bar: 'up',
                info: 'Reach +10% to pass the evaluation',
              },
          {
            k: 'Daily loss left (USD)',
            v:
              la.toLocaleString('en-US', {
                maximumFractionDigits: 0,
              }) +
              ' of ' +
              (ve.size * Es.daily).toLocaleString('en-US'),
            w: Math.max(0, (la / (ve.size * Es.daily)) * 100).toFixed(0),
            cls: 'pp-ck' + (la > 0 ? ' ok' : ' bad'),
            bar: la / (ve.size * Es.daily) < 0.35 ? 'down' : 'flat',
            info: 'You can lose up to 3% of the account in one day. Resets at 00:00 UTC',
          },
          {
            k: 'Max drawdown left (USD)',
            v:
              aa.toLocaleString('en-US', {
                maximumFractionDigits: 0,
              }) +
              ' of ' +
              (ve.size * Es.max).toLocaleString('en-US'),
            w: Math.max(0, Math.min(100, (aa / (ve.size * Es.max)) * 100)).toFixed(0),
            cls: 'pp-ck' + (aa > 0 ? ' ok' : ' bad'),
            bar: aa / (ve.size * Es.max) < 0.35 ? 'down' : 'flat',
            info: 'Static: equity may never fall below ' + ya(ve.size * 0.94) + ', 6% under the starting balance',
          },
        ].filter(Boolean),
        floor: ya(ve.size * 0.94),
        evalNote: ya(Math.max(0, Gh - Qn)) + ' to the target. No time limit.',
        claim: function () {
          var l = Date.now()
          ;(s.setState({
            pa: Object.assign({}, ve, {
              status: 'funded',
              realized: 0,
              dayStart: ve.size,
              fundedAt: yd,
              history: Nx('Passed'),
            }),
            propPositions: [],
            celebrate: l,
            celText: 'You passed. Your ' + ya(ve.size) + ' ' + go(ve.size)[1] + ' account is funded.',
          }),
            clearTimeout(s._celT),
            (s._celT = setTimeout(function () {
              s.state.celebrate === l &&
                s.setState({
                  celebrate: null,
                })
            }, 6500)))
        },
        failReason:
          xx === 'max'
            ? 'Equity fell below the ' + ya(ve.size * 0.94) + ' drawdown floor.'
            : 'The 3% daily loss limit was reached.',
        failTitle: ve.status === 'funded' ? 'Funded account closed' : 'Evaluation failed',
        retryPrice: ya(Math.round(go(ve.size)[3] * (1 - Es.retryOff))),
        retryWas: ya(go(ve.size)[3]),
        retry: function () {
          var l = go(ve.size),
            o = Math.round(l[3] * (1 - Es.retryOff))
          ;(s.setState({
            pa: {
              status: 'eval',
              size: l[2],
              tier: l[0],
              fee: o,
              realized: 0,
              dayStart: l[2],
              startedAt: yd,
              history: Nx('Failed'),
              payouts: [],
              retry: null,
            },
            propPositions: [],
            account: 'prop',
          }),
            Ee('Retry started at 30% off: ' + ya(o) + '.'))
        },
        chooseAnother: function () {
          var l = go(ve.size)
          s.setState({
            pa: {
              status: 'none',
              size: l[2],
              history: Nx('Failed'),
              retry: {
                size: l[2],
              },
            },
            propPositions: [],
            ppPlan: l[2],
          })
        },
        reset: function () {
          s.setState({
            pa: {
              status: 'none',
              history: _B,
            },
            propPositions: [],
          })
        },
        share: formatUsd(Math.max(0, Qn) * Es.split),
        vaultShare: formatUsd(Math.max(0, Qn) * (1 - Es.split)),
        profitNow: formatUsd(Math.max(0, Qn)),
        noPayout: Qn <= 0,
        hasPayoutProfit: Qn > 0,
        requestPayout: function () {
          if (!(Qn <= 0)) {
            var l = Qn * Es.split
            ;(s.setState({
              pa: Object.assign({}, ve, {
                realized: (ve.realized || 0) - Qn,
                dayStart: ve.size,
                payouts: [
                  {
                    date: yd,
                    profit: Qn,
                    mine: l,
                    vault: Qn - l,
                  },
                ].concat(Di),
              }),
              propPositions: [],
            }),
              Ee('Payout of ' + formatUsd(l) + ' sent to your balance.'))
          }
        },
        payouts: Di.map(function (l, o) {
          return {
            num: String(o + 1),
            date: l.date,
            profit: Math.round(l.profit).toLocaleString('en-US'),
            mine: Math.round(l.mine).toLocaleString('en-US'),
            vault: Math.round(l.vault).toLocaleString('en-US'),
          }
        }),
        hasPayouts: Di.length > 0,
        noPayouts: Di.length === 0,
        paidTotal: Math.round(
          Di.reduce(function (l, o) {
            return l + o.mine
          }, 0),
        ).toLocaleString('en-US'),
        history: _B.map(function (l, o) {
          return Object.assign(
            {
              num: String(o + 1),
            },
            l,
          )
        }),
        hasHistory: _B.length > 0,
        goTrade: function () {
          s.setState({
            screen: 'detail',
            account: 'prop',
          })
        },
        positionsN: String((U.propPositions || []).length),
        kpis: [
          {
            label: 'Total Value Locked',
            value: '$' + formatCompact(j1),
            sub: 'USDC in the vault',
          },
          {
            label: 'APY, 30d',
            value: '18.4%',
            sub: 'Fees plus profit share',
          },
          {
            label: 'Share Price',
            value: '$' + fo.toFixed(4),
            sub: 'Per vault share',
          },
          {
            label: 'Utilization',
            value: gf.toFixed(1) + '%',
            sub: '$' + formatCompact(x1) + ' allocated',
          },
          {
            label: 'Funded Traders',
            value: String(xf),
            sub: 'Live accounts',
          },
        ],
        line: fx,
        lineArea: fx + 'L1000 280L0 280Z',
        hi: '$' + v1.toFixed(4),
        lo: '$' + gx.toFixed(4),
        sources: [
          {
            k: 'Evaluation fees',
            v: '+$48.2K',
            cls: 'up',
          },
          {
            k: 'Profit share from funded traders',
            v: '+$31.9K',
            cls: 'up',
          },
          {
            k: 'Funded losses',
            v: '-$14.6K',
            cls: 'down',
          },
          {
            k: 'Net to LPs, 30 days',
            v: '+$65.5K',
            cls: 'up strong',
          },
        ],
        risk: [
          {
            k: 'Loss cap per account',
            v: Es.max * 100 + '% of account size',
          },
          {
            k: 'Reserve buffer',
            v: '15% kept unallocated',
          },
          {
            k: 'Withdrawals',
            v: 'Settle at the daily epoch',
          },
          {
            k: 'Access',
            v: 'Permissionless, no minimum',
          },
        ],
        myValue: formatUsd(gn.shares * fo),
        myShares: gn.shares.toFixed(2) + ' shares',
        myEarned: formatSignedUsd(gn.shares * fo - gn.deposit),
        myEarnCls: gn.shares * fo - gn.deposit >= 0 ? 'up' : 'down',
        hasPending: gn.pending > 0,
        pending: formatUsd(gn.pending) + ' withdrawal settles at the next epoch',
        noShares: gn.shares <= 0,
        sheet: U.lpSheet || null,
        sheetOpen: !!U.lpSheet,
        isDep: U.lpSheet === 'deposit',
        sheetTitle: U.lpSheet === 'deposit' ? 'Deposit to the Vault' : 'Withdraw from the Vault',
        openDep: function () {
          s.setState({
            lpSheet: 'deposit',
            lpAmt: '',
          })
        },
        openWd: function () {
          s.setState({
            lpSheet: 'withdraw',
            lpAmt: '',
          })
        },
        closeSheet: function () {
          s.setState({
            lpSheet: null,
          })
        },
        amt: U.lpAmt || '',
        onAmt: function (l) {
          s.setState({
            lpAmt: l.target.value.replace(/[^0-9.]/g, ''),
          })
        },
        sheetMax: U.lpSheet === 'deposit' ? 'Available ' + formatUsd(o0) : 'In the vault ' + formatUsd(gn.shares * fo),
        quick: [25, 50, 100].map(function (l) {
          return {
            label: l === 100 ? 'Max' : l + '%',
            pick: function () {
              var o = U.lpSheet === 'deposit' ? o0 : gn.shares * fo
              s.setState({
                lpAmt: ((o * l) / 100).toFixed(2),
              })
            },
          }
        }),
        sheetCta: As
          ? U.lpSheet === 'deposit'
            ? As > o0
              ? 'More than your balance'
              : 'Deposit ' + formatUsd(As)
            : As > gn.shares * fo
              ? 'More than you hold'
              : 'Withdraw ' + formatUsd(As)
          : 'Enter an amount',
        sheetDis: !As || (U.lpSheet === 'deposit' ? As > o0 : As > gn.shares * fo),
        submit: function () {
          if (As)
            if (U.lpSheet === 'deposit') {
              if (As > o0) return
              ;(s.setState({
                lpSheet: null,
                lp: Object.assign({}, gn, {
                  deposit: gn.deposit + As,
                  shares: gn.shares + As / fo,
                  log: p1('Deposited', As, 'dep'),
                }),
              }),
                Ee('Deposited ' + formatUsd(As) + ' for ' + (As / fo).toFixed(2) + ' vault shares.'))
            } else {
              var l = gn.shares * fo
              if (As > l) return
              var o = As / l
              ;(s.setState({
                lpSheet: null,
                lp: Object.assign({}, gn, {
                  shares: gn.shares * (1 - o),
                  deposit: gn.deposit * (1 - o),
                  pending: gn.pending + As,
                  log: p1('Withdrawal requested', As, 'wd'),
                }),
              }),
                Ee('Withdrawal of ' + formatUsd(As) + ' queued for the next epoch.'))
            }
        },
        log: (gn.log || []).map(function (l) {
          return {
            t: l.t,
            text: l.text,
            amt: (l.kind === 'wd' ? '-' : '+') + formatUsd(Number(l.amt)),
            cls: 'cl-l ' + l.kind,
          }
        }),
        hasLog: (gn.log || []).length > 0,
        traders: g1.rows,
        tradersPager: g1.pager,
        sorts: [
          ['size', 'Account'],
          ['pnl', 'PnL'],
          ['days', 'Days'],
        ].map(function (l) {
          var o = F0 === l[0]
          return {
            label: l[1],
            cls: 'mwc-opt' + (o ? ' is-on' : ''),
            pick: function () {
              s.setState({
                ppSort: l[0],
              })
            },
          }
        }),
        sortBy: (function () {
          var l = {}
          return (
            ['size', 'pnl', 'days'].forEach(function (o) {
              var B = F0 === o
              l[o] = {
                cls: 'pv-sort' + (B ? ' is-on' : ''),
                arrow: B ? '▾' : '↕',
                pick: function () {
                  s.setState({
                    ppSort: o,
                  })
                },
              }
            }),
            l
          )
        })(),
        acc: rF(
          't-acc',
          'Account size',
          Mh,
          [
            {
              v: 0,
              label: 'All accounts',
            },
            {
              v: 5e3,
              label: '5K accounts',
            },
            {
              v: 1e4,
              label: '10K accounts',
            },
            {
              v: 25e3,
              label: '25K accounts',
            },
            {
              v: 5e4,
              label: '50K accounts',
            },
          ],
          U.ppAcc || 0,
          function (l) {
            return {
              ppAcc: l,
              tpg: Object.assign({}, s.state.tpg, {
                'vault-traders': 0,
              }),
            }
          },
        ),
        tradersSub:
          Ic.length +
          ' funded accounts, sorted by ' +
          {
            size: 'account size',
            pnl: 'PnL',
            days: 'days funded',
          }[F0],
        goProp: function () {
          s.setState({
            screen: 'prop',
          })
        },
        stripText:
          ve.status === 'none'
            ? 'Start an evaluation to trade vault capital'
            : (ve.status === 'funded' ? 'Funded ' : 'Evaluation ') +
              '$' +
              formatCompact(ve.size).replace('.00', '') +
              ' · daily loss left ' +
              formatUsd(la) +
              ' · max loss left ' +
              formatUsd(aa),
      }
    ;((Sd.ps0 = Sd.pst[0]), (Sd.ps1 = Sd.pst[1]), (Sd.ps2 = Sd.pst[2]), (Sd.ps3 = Sd.pst[3]))
    var pU = [90, 180, 270, 360, 720],
      M1 = {
        90: 7.4,
        180: 9.6,
        270: 11.9,
        360: 14.2,
        720: 18.1,
      },
      Mr = {
        90: '#7ea0ff',
        180: '#4fd1b8',
        270: '#e5b75a',
        360: '#b49cff',
        720: '#3b6ff6',
      },
      Rs = 864e5,
      fn = Math.floor(U.now / Rs) * Rs,
      rs = 90,
      KB = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      Ti = function (l) {
        var o = new Date(l)
        return KB[o.getUTCMonth()] + ' ' + o.getUTCDate() + ', ' + o.getUTCFullYear()
      },
      N1 = function (l) {
        var o = new Date(l)
        return KB[o.getUTCMonth()] + ' ' + o.getUTCDate()
      },
      Ya = function (l) {
        return Number(l).toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      },
      os = function (l) {
        return l >= 1e6 ? (l / 1e6).toFixed(2) + 'M' : l >= 1e3 ? (l / 1e3).toFixed(2) + 'K' : l.toFixed(2)
      },
      QF = pU.map(function (l) {
        var o = createSeededRandom(hashString('lqv-' + l)),
          B = Math.round((11e5 + o() * 16e5) * (l >= 360 ? 1.3 : 1)),
          Q = 0.55 + o() * 0.27,
          p = an('lqapr' + l, M1[l], 0, 0.012).slice(-rs),
          c = an('lqh' + l, B, 0.006, 0.03).slice(-rs),
          v = p[rs - 1],
          j = Math.min.apply(null, p.slice(-30)),
          b = Math.max.apply(null, p.slice(-30))
        return {
          term: l,
          deposits: B,
          alloc: B * Q,
          util: Q,
          apr: v,
          aprLo: j,
          aprHi: b,
          aprH: p,
          depH: c,
          unlockAt: fn + l * Rs,
          share: 1 + ((v / 100) * l) / 730,
        }
      }),
      wd = U.lqTermF || [],
      $B = U.lqSort || {
        k: 'dep',
        d: -1,
      },
      y1 = QF.filter(function (l) {
        return !wd.length || wd.indexOf(l.term) >= 0
      })
    y1.sort(function (l, o) {
      var B =
        $B.k === 'apr'
          ? l.apr - o.apr
          : $B.k === 'term'
            ? l.term - o.term
            : $B.k === 'liq'
              ? l.deposits - l.alloc - (o.deposits - o.alloc)
              : $B.k === 'util'
                ? l.util - o.util
                : l.deposits - o.deposits
      return B * $B.d
    })
    var yf = QF.reduce(function (l, o) {
      return l + o.deposits
    }, 0)
    U.lqSel
    var b1 = function (l) {
        return function () {
          s.setState({
            lqSheet: l.term,
            lqAmt: '',
          })
        }
      },
      U0 = y1.map(function (l, o) {
        return {
          rowCls: 'lq-row',
          select: b1(l),
          num: String(o + 1),
          vault: l.term + '-Day Vault',
          term: String(l.term),
          deposits: os(l.deposits),
          depositsUsd: '',
          liq: os(l.deposits - l.alloc),
          liqUsd: '',
          util: (l.util * 100).toFixed(1),
          utilW: (l.util * 100).toFixed(0),
          apr: l.apr.toFixed(2),
          range: l.aprLo.toFixed(2) + ' – ' + l.aprHi.toFixed(2),
          unlock: Ti(l.unlockAt),
          deposit: b1(l),
        }
      }),
      d0 = U.lqDD || null,
      S1 = (U.lqSearch || '').toLowerCase(),
      bf = pU
        .map(function (l) {
          var o = wd.indexOf(l) >= 0
          return {
            label: l + '-Day Vault',
            cls: 'lq-opt' + (o ? ' is-on' : ''),
            checked: o ? 'true' : 'false',
            pick: function () {
              var B = wd.slice(),
                Q = B.indexOf(l)
              ;(Q >= 0 ? B.splice(Q, 1) : B.push(l),
                s.setState({
                  lqTermF: B,
                }))
            },
          }
        })
        .filter(function (l) {
          return !S1 || l.label.toLowerCase().indexOf(S1) >= 0
        }),
      Sf = function () {
        var l = function (p, c) {
            var v = QF.filter(function (j) {
              return j.term === p
            })[0]
            return c < rs ? v.aprH[rs - 1 - c] : M1[p] - 0.3
          },
          o = function (p, c, v, j, b, D) {
            var L = fn - j * Rs
            return Object.assign(
              {
                id: p,
                term: c,
                amount: v,
                at: L,
                unlockAt: L + c * Rs,
                apr: l(c, j),
                status: b,
              },
              D || {},
            )
          },
          B = [
            o('s1', 270, 400, 18, 'active'),
            o('s2', 360, 1200, 41, 'active'),
            o('s3', 720, 2500, 64, 'active'),
            o('s4', 90, 600, 97, 'active'),
            o('s5', 180, 800, 152, 'active'),
            o('s6', 180, 500, 60, 'withdrawn', {
              earned: (((500 * l(180, 60)) / 100) * 38) / 365,
            }),
            o('s7', 90, 300, 130, 'withdrawn', {
              earned: (((300 * l(90, 130)) / 100) * 90) / 365,
            }),
          ],
          Q = []
        return (
          B.forEach(function (p) {
            Q.push({
              at: p.at,
              act: 'Deposit',
              term: p.term,
              amt: p.amount,
              apr: p.apr,
              pen: 0,
            })
          }),
          Q.push({
            at: fn - 22 * Rs,
            act: 'Early Exit',
            term: 180,
            amt: (500 + B[5].earned) * (1 - 0.0789),
            apr: B[5].apr,
            pen: (500 + B[5].earned) * 0.0789,
          }),
          Q.push({
            at: fn - 40 * Rs,
            act: 'Withdraw',
            term: 90,
            amt: 300 + B[6].earned,
            apr: B[6].apr,
            pen: 0,
          }),
          Q.push({
            at: fn - 7 * Rs,
            act: 'Unlock',
            term: 90,
            amt: 600 + (((600 * B[3].apr) / 100) * 90) / 365,
            apr: B[3].apr,
            pen: 0,
          }),
          Q.sort(function (p, c) {
            return c.at - p.at
          }),
          {
            lots: B,
            log: Q,
          }
        )
      },
      cn = Object.assign(
        {
          lots: [],
          log: [],
        },
        U.lq2 || Sf(),
      ),
      vj = cn.lots.map(function (l) {
        var o = Math.max(0, (fn - l.at) / Rs),
          B = l.term,
          Q = Math.max(0, Math.ceil((l.unlockAt - fn) / Rs)),
          p = Q <= 0,
          c = l.status === 'withdrawn' ? l.earned || 0 : (((l.amount * l.apr) / 100) * Math.min(o, B)) / 365,
          v = l.amount + c,
          j = p ? 0 : (10 * Q) / B
        return {
          term: l.term,
          aprNum: l.apr,
          daysLeft: l.status === 'withdrawn' || p ? '-' : String(Q),
          id: l.id,
          vault: l.term + '-Day Vault',
          on: Ti(l.at),
          unlock: Ti(l.unlockAt),
          deposited: Ya(l.amount),
          value: Ya(v),
          earned: '+' + Ya(c),
          apr: l.apr.toFixed(2),
          status: l.status === 'withdrawn' ? 'Withdrawn' : p ? 'Unlocked' : 'Locked',
          statusCls: 'lq-st ' + (l.status === 'withdrawn' ? 'done' : p ? 'free' : 'locked'),
          kind: l.status === 'withdrawn' ? 'done' : p ? 'free' : 'locked',
          canWithdraw: l.status !== 'withdrawn' && p,
          canExit: l.status !== 'withdrawn' && !p,
          pen: j,
          penTxt: j.toFixed(2) + '%',
          valueNum: v,
          earnedNum: c,
          withdraw: function () {
            ;(s.setState({
              lq2: Object.assign({}, cn, {
                lots: cn.lots.map(function (b) {
                  return b.id === l.id
                    ? Object.assign({}, b, {
                        status: 'withdrawn',
                        earned: c,
                      })
                    : b
                }),
                log: [
                  {
                    at: fn,
                    act: 'Withdraw',
                    term: l.term,
                    amt: v,
                    apr: l.apr,
                    pen: 0,
                  },
                ].concat(cn.log),
              }),
            }),
              Ee('Withdrew ' + Ya(v) + ' USDC to your balance.'))
          },
          exit: function () {
            s.setState({
              lqExit: l.id,
            })
          },
        }
      }),
      yx = U.lqPosF || 'all',
      bx = vj.filter(function (l) {
        return yx === 'all' || (yx === 'locked' ? l.kind === 'locked' : l.kind === 'free')
      }),
      w1 = ss('lq-lots', bx),
      L1 = ss(
        'lq-log',
        cn.log
          .filter(function (l) {
            return l.act
          })
          .map(function (l) {
            return {
              date: Ti(l.at),
              act: l.act,
              actCls: 'lq-act-chip ' + l.act.toLowerCase().replace(' ', '-'),
              vault: l.term + '-Day Vault',
              amt: (l.act === 'Deposit' ? '+' : l.act === 'Unlock' ? '' : '−') + Ya(l.amt),
              apr: l.apr ? l.apr.toFixed(2) : '-',
              pen: l.pen ? Ya(l.pen) : '-',
            }
          }),
      ),
      jj = U.lqTab || 'deposits',
      fs =
        QF.filter(function (l) {
          return l.term === U.lqSheet
        })[0] || null,
      Nr = parseFloat(U.lqAmt) || 0,
      eQ = Math.max(0, G),
      kl =
        vj.filter(function (l) {
          return l.id === U.lqExit
        })[0] || null,
      Cl = function (l) {
        return String(Math.round(l)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      },
      tQ = 864e5,
      xj = U.now || Date.now(),
      gj = new Date(xj),
      Vc = Date.UTC(gj.getUTCFullYear(), gj.getUTCMonth(), gj.getUTCDate()) - ((gj.getUTCDay() + 6) % 7) * tQ,
      zc = Vc + 7 * tQ,
      An = Math.max(1, Math.floor((Vc - Date.UTC(2026, 8, 21)) / (7 * tQ)) + 1),
      aQ = function (l) {
        var o = new Date(l)
        return tp[o.getUTCMonth()] + ' ' + o.getUTCDate()
      },
      k1 = function (l) {
        var o = l >>> 0 || 1
        return function () {
          return ((o = (Math.imul(o, 1664525) + 1013904223) >>> 0), o / 4294967296)
        }
      },
      C1 = [
        'tardfi',
        'crypto',
        'b1gbicep',
        'Kimera',
        'maven',
        'satoshi.sol',
        'perp.queen',
        'deltaneutral',
        'nightowl',
        'hodl4ever',
        'fundingfarmer',
        'basisbob',
        'longgamma',
        'vol.smile',
        'kaito',
        'moonboi',
        'sigma.trades',
        'anon.eth',
        'gigabrain',
        'liqhunter',
      ],
      wf = function (l) {
        var o = function (B) {
          for (var Q = '', p = 0; p < B; p++) Q += '0123456789abcdef'.charAt(Math.floor(l() * 16))
          return Q
        }
        return '0x' + o(2) + '…' + o(4)
      },
      Lf = function (l) {
        var o = Math.floor(l() * 360),
          B = (o + 40 + Math.floor(l() * 120)) % 360
        return 'linear-gradient(135deg, hsl(' + o + ' 70% 58%), hsl(' + B + ' 75% 48%))'
      },
      D1 = [
        ['trading', 'Trading', 'Trader'],
        ['ref', 'Referrals', 'Referrer'],
      ],
      Sx = D1.length,
      kf = [22e3, 3e3],
      Cf = [17199059, 125e4],
      T1 = [0.97, 0.45],
      fj = [
        [2300, 500],
        [3560, 620],
      ],
      Df = [645210, 21900],
      Tf = 'linear-gradient(135deg, #3b6ff6, #8aa9ff)',
      Mj = (function () {
        var l = k1(5521),
          o = [],
          B = {},
          Q,
          p,
          c
        for (Q = 0; Q < 120; Q++) {
          var v
          if (l() < 0.3) {
            var j = C1[Math.floor(l() * C1.length)]
            ;((B[j] = (B[j] || 0) + 1), (v = B[j] > 1 ? j + B[j] : j))
          } else v = wf(l)
          var b = {
              name: v,
              bg: Lf(l),
              you: !1,
              wk: [],
              sc: [],
            },
            D = Math.pow(0.962, Q) * (0.8 + l() * 0.4)
          for (c = 0; c < An - 1; c++) {
            var L = 0.7 + l() * 0.6,
              T = []
            for (p = 0; p < Sx; p++) T.push(l() < T1[p] ? Math.round(kf[p] * D * L * (0.4 + l() * 1.2)) : 0)
            b.wk.push(T)
          }
          for (p = 0; p < Sx; p++) b.sc.push(l() < T1[p] ? Math.round(Cf[p] * D * (0.4 + l() * 1.2)) : 0)
          o.push(b)
        }
        var W = {
          name: 'kai.trades',
          bg: Tf,
          you: !0,
          wk: [],
          sc: Df.slice(),
        }
        for (c = 0; c < An - 1; c++) W.wk.push((fj[c] || fj[fj.length - 1]).slice())
        return (o.push(W), o)
      })(),
      wx = function (l) {
        return l[0] + l[1]
      },
      A1 = function (l) {
        var o = [0, 0]
        return (
          l.wk.forEach(function (B) {
            for (var Q = 0; Q < Sx; Q++) o[Q] += B[Q]
          }),
          o
        )
      },
      cF = U.ptPer || 'all'
    cF !== 'all' && !(parseInt(cF, 10) >= 1 && parseInt(cF, 10) <= An) && (cF = 'all')
    for (
      var Lx = cF === String(An),
        kx = function (l) {
          return function (o) {
            return l === 'all' ? A1(o) : l === String(An) ? o.sc : o.wk[parseInt(l, 10) - 1] || [0, 0]
          }
        },
        E1 = function (l) {
          var o = Mj.map(function (B) {
            var Q = l(B)
            return {
              u: B,
              v: Q,
              total: wx(Q),
            }
          }).filter(function (B) {
            return B.total > 0
          })
          return (
            o.sort(function (B, Q) {
              return Q.total - B.total
            }),
            o.forEach(function (B, Q) {
              B.rk = Q + 1
            }),
            o
          )
        },
        R1 = function (l, o, B) {
          return (
            Object.defineProperty(l, 'av', {
              enumerable: !0,
              get: function () {
                return B ? U.avatar || logos.pfp : generateAvatar(o)
              },
            }),
            l
          )
        },
        I1 = function (l, o) {
          return 'pt-tr' + (l <= 3 ? ' is-top' : '') + (o ? ' is-you' : '')
        },
        Wc = Mj[Mj.length - 1],
        V1 = E1(kx('all')),
        Nj = V1.filter(function (l) {
          return l.u.you
        })[0],
        Af = wx(A1(Wc)),
        Cx = [
          {
            v: 'all',
            label: 'All time',
          },
        ],
        B0 = An;
      B0 >= 1;
      B0--
    )
      Cx.push({
        v: String(B0),
        label: 'Week ' + B0 + (B0 === An ? ', live' : ''),
      })
    for (
      var Ef = D1.map(function (l, o) {
          var B = (U.ptPerB || {})[l[0]] || String(An)
          B !== 'all' && !(parseInt(B, 10) >= 1 && parseInt(B, 10) <= An) && (B = String(An))
          var Q = kx(B),
            p = Mj.filter(function (L) {
              return Q(L)[o] > 0
            }).sort(function (L, T) {
              return Q(T)[o] - Q(L)[o]
            }),
            c = 0
          p.forEach(function (L, T) {
            L.you && (c = T + 1)
          })
          var v = p.map(function (L, T) {
              return R1(
                {
                  name: L.name,
                  score: Cl(Q(L)[o]),
                  cls: I1(T + 1, L.you),
                },
                L.name,
                L.you,
              )
            }),
            j = ss('pt-b' + o, v),
            b = l[0] === 'ref' ? 'Referral' : l[1],
            D = B === String(An)
          return {
            per: rF('t-pb-' + l[0], 'Period', pc, Cx, B, function (L) {
              var T = Object.assign({}, U.ptPerB),
                W = Object.assign({}, s.state.tpg)
              return (
                (T[l[0]] = L),
                (W['pt-b' + o] = 0),
                {
                  ptPerB: T,
                  tpg: W,
                }
              )
            }),
            key: l[0],
            title: D ? b : b + ', ' + (B === 'all' ? 'All time' : 'Week ' + B),
            help: D
              ? l[0] === 'ref'
                ? "This week's referral score, earned from the trading of people you referred. It converts into points when the week ends."
                : "This week's trading score, earned from your volume across every venue. It converts into points when the week ends."
              : (l[0] === 'ref' ? 'Referral points' : 'Trading points') +
                (B === 'all' ? ' earned this season.' : ' earned in week ' + B + '.'),
            unit: D ? 'Score' : 'Points',
            who: l[2],
            rows: j.rows,
            pager: j.pager,
            rank: c ? String(c) : '-',
            score: Cl(Q(Wc)[o]),
          }
        }),
        z1 = (U.ptQ || '').trim().toLowerCase(),
        Jh = U.ptSort || {
          k: 'total',
          d: -1,
        },
        Dx = E1(kx(cF)),
        W1 = function (l) {
          return Jh.k === 'total' ? l.total : l.v[parseInt(Jh.k, 10)]
        },
        O1 = Dx.slice().sort(function (l, o) {
          return (W1(l) - W1(o)) * Jh.d || l.rk - o.rk
        }),
        Rf = O1.filter(function (l) {
          return !z1 || l.u.name.toLowerCase().indexOf(z1) >= 0
        }),
        Z1 = Rf.map(function (l) {
          return R1(
            {
              rk: String(l.rk),
              name: l.u.name,
              c0: Cl(l.v[0]),
              c1: Cl(l.v[1]),
              total: Cl(l.total),
              cls: I1(l.rk, l.u.you),
            },
            l.u.name,
            l.u.you,
          )
        }),
        Y1 = ss('pt-gen', Z1),
        Q0 = Dx.filter(function (l) {
          return l.u.you
        })[0],
        If = Lx ? 'Score' : 'Points',
        yj = function (l) {
          return Object.assign(
            {
              tpg: Object.assign({}, s.state.tpg, {
                'pt-gen': 0,
              }),
            },
            l,
          )
        },
        Vf = 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
        G1 = 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
        Tx = [['all', 'All Time', G1]],
        bj = An;
      bj >= 1;
      bj--
    )
      Tx.push([String(bj), 'Week ' + bj, Vf])
    var J1 = U.ptTab || 'trading',
      zf = {
        trading: 'M3 17l6-6 4 4 8-8M15 7h6v6',
        lp: Vr.vaults,
        prop: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
        ref: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
        all: G1,
      },
      H1 = An > 1 ? wx(Wc.wk[An - 2]) : 0,
      Oc = {
        week: [
          {
            k: 'Week',
            v: String(An),
          },
          {
            k: 'Dates',
            v: aQ(Vc) + ' to ' + aQ(zc - tQ),
          },
          {
            k: 'Next Conversion',
            v: aQ(zc),
          },
          {
            k: 'Accruing This Week (Points)',
            v: '500,000',
          },
        ],
        weekLine: '500,000 points are shared across all traders every week, by score.',
        weekSub: 'Converts to points on ' + aQ(zc),
        boardsTitle: 'Leaderboards by Source',
        F: Hp('pts', [
          {
            id: 'per',
            label: 'Period',
            val: cF,
            def: String(An),
            opts: Tx.map(function (l) {
              return {
                v: l[0],
                label: l[0] === 'all' ? 'All time' : l[1] + (l[0] === String(An) ? ', live' : ''),
                short: l[0] === 'all' ? 'All time' : l[1],
              }
            }),
            set: function (l) {
              return {
                ptPer: l,
                tpg: Object.assign({}, s.state.tpg, {
                  'pt-gen': 0,
                  'pt-b0': 0,
                  'pt-b1': 0,
                  'pt-b2': 0,
                  'pt-b3': 0,
                }),
              }
            },
          },
        ]),
        weekNo: String(An),
        start: aQ(Vc),
        end: aQ(zc - tQ),
        prog: Math.max(0, Math.min(100, ((xj - Vc) / (zc - Vc)) * 100)).toFixed(1),
        range: aQ(Vc) + ' to ' + aQ(zc - tQ),
        left: (function () {
          var l = Math.max(0, zc - xj),
            o = Math.floor(l / tQ),
            B = Math.floor((l % tQ) / 36e5),
            Q = Math.floor((l % 36e5) / 6e4)
          return o > 0 ? o + 'd ' + B + 'h' : B + 'h ' + Q + 'm'
        })(),
        trd: Cl(Wc.sc[0]),
        ref: Cl(Wc.sc[1]),
        rk: Nj ? Cl(Nj.rk) : '-',
        rkOf: Cl(V1.length),
        lastWk: An > 1 ? Cl(H1) + ' last week' : 'First week',
        totTip:
          'Everything you have earned across ' +
          (An - 1) +
          (An - 1 === 1 ? ' converted week' : ' converted weeks') +
          '. Updates every Sunday at 00:00 UTC.',
        goTrade: ml(I ? 'home' : 'detail'),
        copyRef: function () {
          try {
            navigator.clipboard && navigator.clipboard.writeText('KAITRADES')
          } catch {}
          Ee('Referral code KAITRADES copied')
        },
        goBoard: function () {
          ;(s.setState({
            ptTab: 'all',
          }),
            setTimeout(function () {
              try {
                var l = document.querySelector('.pt-tabs')
                l &&
                  l.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
              } catch {}
            }, 30))
        },
        stats: [
          {
            label: 'Trading Score',
            value: Cl(Wc.sc[0]),
            noLink: !1,
            hasLink: !0,
            link: 'Trade',
            go: ml(I ? 'home' : 'detail'),
          },
          {
            label: 'Referral Score',
            value: Cl(Wc.sc[1]),
            noLink: !0,
            hasLink: !1,
            link: '',
            go: function () {},
          },
        ],
        total: Cl(Af),
        mini: [
          {
            k: 'Overall Rank',
            v: '#' + (Nj ? Nj.rk : '-'),
          },
          {
            k: 'Last Week (Points)',
            v: An > 1 ? Cl(H1) : '-',
          },
          {
            k: 'Weeks Converted',
            v: String(An - 1),
          },
        ],
        tab: J1,
        tabs: [
          ['trading', 'Trading'],
          ['ref', 'Referrals'],
          ['all', 'General'],
        ].map(function (l) {
          var o = J1 === l[0]
          return {
            ic: zf[l[0]],
            label: l[1],
            cls: o ? 'is-active' : '',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                ptTab: l[0],
              })
            },
          }
        }),
        boards: Ef,
        gen: {
          per: rF('t-pgen', 'Period', pc, Cx, cF, function (l) {
            return yj({
              ptPer: l,
            })
          }),
          title: cF === 'all' ? 'All Time Points' : 'Week ' + cF + (Lx ? ' Scores' : ' Points'),
          sub: Dx.length + ' traders ranked by total ' + (Lx ? 'score' : 'points') + ', all sources',
          periods: Tx.map(function (l) {
            var o = cF === l[0]
            return {
              ic: l[2],
              label: l[1],
              cls: o ? 'is-active' : '',
              pressed: o ? 'true' : 'false',
              pick: function () {
                s.setState(
                  yj({
                    ptPer: l[0],
                  }),
                )
              },
            }
          }),
          q: U.ptQ || '',
          onQ: function (l) {
            s.setState(
              yj({
                ptQ: l.target.value,
              }),
            )
          },
          heads: [
            ['0', 'Trading'],
            ['1', 'Referrals'],
            ['total', 'Total'],
          ].map(function (l) {
            var o = Jh.k === l[0]
            return {
              label: l[1] + ' (' + If + ')',
              cls: 'pt-h' + (o ? ' is-on' : ''),
              arrow: o ? (Jh.d < 0 ? '↓' : '↑') : '',
              pick: function () {
                s.setState(
                  yj({
                    ptSort: {
                      k: l[0],
                      d: o ? -Jh.d : -1,
                    },
                  }),
                )
              },
            }
          }),
          rows: Y1.rows,
          pager: Y1.pager,
          empty: Z1.length === 0,
          you: Q0
            ? {
                rk: String(Q0.rk),
                c0: Cl(Q0.v[0]),
                c1: Cl(Q0.v[1]),
                total: Cl(Q0.total),
              }
            : {
                rk: '-',
                c0: '-',
                c1: '-',
                total: '-',
              },
          findMe: function () {
            var l = -1
            ;(O1.forEach(function (o, B) {
              o.u.you && (l = B)
            }),
              s.setState({
                ptQ: '',
                tpg: Object.assign({}, s.state.tpg, {
                  'pt-gen': l < 0 ? 0 : Math.floor(l / 10),
                }),
              }))
          },
        },
      }
    s._chromeTheme !== (U.theme || 'dark') &&
      ((s._chromeTheme = U.theme || 'dark'), syncBrowserThemeMeta(s._chromeTheme))
    var Ai = U.now || Date.now(),
      Fl = Math.floor(Ai / 864e5),
      En = copyTraderHistoryDays,
      za = function (l, o) {
        return l.toLocaleString('en-US', {
          minimumFractionDigits: o,
          maximumFractionDigits: o,
        })
      },
      un = function (l, o) {
        var B = Math.round(Math.abs(l) * Math.pow(10, o)) / Math.pow(10, o)
        return (l < 0 && B !== 0 ? '-' : '+') + za(B, o)
      },
      On = function (l) {
        return l < 0 ? 'down' : 'up'
      },
      vU = function (l, o) {
        var B = parseFloat(l)
        return isFinite(B) ? B : o
      },
      Ld = function (l, o, B) {
        return Math.max(o, Math.min(B, l))
      },
      Ax = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ],
      Ex = function (l) {
        var o = new Date(l)
        return Ax[o.getUTCMonth()].slice(0, 3) + ' ' + o.getUTCDate()
      },
      Wf = function (l) {
        return l < 1
          ? Math.max(1, Math.round(l * 60)) + 'm'
          : l < 24
            ? Math.floor(l) + 'h ' + Math.round((l % 1) * 60) + 'm'
            : Math.floor(l / 24) + 'd ' + Math.round(l % 24) + 'h'
      },
      Sj = function (l) {
        return l < 60
          ? Math.max(1, Math.round(l)) + 'm ago'
          : l < 1440
            ? Math.floor(l / 60) + 'h ago'
            : Math.floor(l / 1440) + 'd ago'
      },
      wj = function (l) {
        return l >= 0.1 ? l.toFixed(2) : l >= 0.001 ? l.toFixed(3) : l > 0 ? '<0.001' : '0'
      },
      Of = {
        'perp.queen': {
          since: (Fl - 58) * 864e5,
          mode: 'prop',
          mult: '0.05',
          alloc: '300',
          lev: '5',
          dd: '15',
          open: !0,
          base: 300,
        },
        kaito: {
          since: (Fl - 34) * 864e5,
          mode: 'mult',
          mult: '0.02',
          alloc: '250',
          lev: '8',
          dd: '25',
          open: !1,
          base: 250,
        },
        nightowl: {
          since: (Fl - 17) * 864e5,
          mode: 'prop',
          mult: '0.05',
          alloc: '160',
          lev: '10',
          dd: '20',
          open: !1,
          base: 160,
        },
      },
      Zf = {
        maven: (Fl - 21) * 864e5,
        basisbob: (Fl - 44) * 864e5,
        deltaneutral: (Fl - 9) * 864e5,
        'vol.smile': (Fl - 3) * 864e5,
      },
      Dl = U.cpFollow || Of,
      kd = U.cpWatch || Zf,
      Rx = U.cpDraft || {},
      Hh = U.cpTips || {
        'perp.queen': 12,
        nightowl: 5,
      },
      X1 = Math.max(0, G),
      Ix = 0
    Object.keys(Dl).forEach(function (l) {
      Ix += vU(Dl[l].alloc, 0) - Dl[l].base
    })
    var Vx = Math.max(0, X1 - Ix),
      P1 = function (l) {
        var o = Dl[l],
          B = o ? vU(o.alloc, 0) - o.base : 0
        return Math.max(0, X1 - (Ix - B)) + (o ? o.base : 0)
      },
      Yf = function () {
        return {
          mode: 'prop',
          mult: '0.05',
          alloc: String(Math.floor(Math.min(250, Vx))),
          lev: '10',
          dd: '20',
          open: !1,
          base: 0,
        }
      },
      q1 = function (l) {
        return Dl[l] || Rx[l] || Yf()
      },
      zx = function (l, o) {
        if (Dl[l]) {
          var B = Object.assign({}, Dl)
          ;((B[l] = Object.assign({}, Dl[l], o)),
            s.setState({
              cpFollow: B,
            }))
        } else {
          var Q = Object.assign({}, Rx)
          ;((Q[l] = Object.assign({}, q1(l), o)),
            s.setState({
              cpDraft: Q,
            }))
        }
      },
      Wx = function (l, o) {
        var B = P1(l)
        return {
          mode: o.mode,
          alloc: Ld(vU(o.alloc, 0), 0, B),
          mult: Ld(vU(o.mult, 0), 0, 100),
          lev: Ld(vU(o.lev, 1), 1, 50),
          dd: Ld(vU(o.dd, 20), 1, 90),
          open: !!o.open,
          since: o.since,
          paused: !!o.paused,
          pausedAt: o.pausedAt,
        }
      },
      Gf = function (l, o, B) {
        for (
          var Q = Wx(l.id, B),
            p = Ld(En - (Fl - Math.floor(B.since / 864e5)), 0, En),
            c = Math.min(1, Q.lev / l.lev),
            v = B.pausedAt ? Math.floor(B.pausedAt / 864e5) : null,
            j = 0,
            b = Q.alloc,
            D = -1,
            L = [],
            T = p;
          T < En;
          T++
        ) {
          var W = Fl - (En - 1 - T),
            S = 0
          if (D < 0 && !(v != null && W >= v) && Q.alloc > 0) {
            var Y = Q.mode === 'prop' ? Q.alloc / o.eq[T] : Math.min(Q.mult, Q.alloc / (0.45 * o.eq[T]))
            ;((S = o.pnl[T] * Y * c), (j += S))
            var de = Q.alloc + j
            ;(de > b && (b = de), ((b - de) / b) * 100 >= Q.dd && (D = T))
          }
          L.push(j)
        }
        var ue = l.share ? 0.1 : 0,
          J = ue * Math.max(0, j),
          Ne = L.map(function (ce) {
            return ce - ue * Math.max(0, ce)
          })
        return {
          a: p,
          cum: L,
          net: Ne,
          gross: j,
          fee: J,
          pnl: j - J,
          stopped: D >= 0,
          alloc: Q.alloc,
        }
      },
      _1 = function (l, o, B, Q) {
        var p = Wx(l.id, B),
          c = o.eq[En],
          v = p.mode === 'prop' ? (c ? p.alloc / c : 0) : p.mult,
          j = p.alloc,
          b = 0,
          D = 0,
          L = 0,
          T = []
        return (
          buildTraderOpenPositions(l).forEach(function (W) {
            var S = findPerpMarket(W.sym),
              Y = S.price,
              de = W.mPct * c,
              ue = de * W.lev,
              J = ((W.dir * (Y - W.entry)) / W.entry) * ue,
              Ne = {
                p: W,
                mk: Y,
                ln: ue,
                their: J,
                ym: 0,
                yn: 0,
                yp: 0,
                st: '',
                cls: 'mute',
              }
            if (Q) Ne.st = Q
            else if (((U.cpClosed || {})[l.id] || {})[W.sym + ':' + W.openedAt]) Ne.st = 'Closed by you'
            else if (!p.open && W.openedAt < B.since) Ne.st = 'Not copied'
            else {
              var ce = de * v,
                Qe = 'Mirrored',
                ne = Math.min(W.lev, p.lev)
              ce > j && (j >= 5 ? ((ce = j), (Qe = 'Trimmed to budget')) : ((ce = 0), (Qe = 'Skipped, budget used')))
              var We = ce * ne
              ;(ce > 0 && We < 10 && ((ce = 0), (We = 0), (Qe = 'Skipped, below minimum')),
                ce > 0 && Qe === 'Mirrored' && ne < W.lev && (Qe = 'Capped at ' + ne + 'x'),
                (Ne.st = Qe),
                (Ne.ym = ce),
                (Ne.yn = We),
                ce > 0 &&
                  ((j -= ce),
                  (b += ce),
                  D++,
                  (Ne.yp = ((W.dir * (Y - W.entry)) / W.entry) * We),
                  (L += Ne.yp),
                  (Ne.cls = Qe === 'Mirrored' ? 'ok' : 'warn')))
            }
            T.push(Ne)
          }),
          {
            rows: T,
            tm: b,
            n: D,
            total: T.length,
            op: L,
            rho: v,
            LE: c,
          }
        )
      },
      Ox = copyTraders.map(function (l) {
        return l.id
      }),
      nQ = {},
      Lj = {}
    copyTraders.forEach(function (l) {
      var o = Dl[l.id]
      if (o) {
        var B = buildTraderHistory(l, Fl)
        ;((nQ[l.id] = Gf(l, B, o)), (Lj[l.id] = _1(l, B, o, nQ[l.id].stopped ? 'Stopped' : o.paused ? 'Paused' : '')))
      }
    })
    var kj = function (l, o, B, Q) {
        Q = Q || {}
        var p = o.length
        if (p < 2)
          return {
            has: !1,
            cls: 'cp-ch up',
            hov: !1,
          }
        var c = Math.min.apply(null, o),
          v = Math.max.apply(null, o)
        if (Q.noZero) {
          var j = (v - c || Math.abs(v) || 1) * 0.14
          ;((c -= j), (v += j))
        } else ((c = Math.min(0, c)), (v = Math.max(0, v)))
        var b = v - c || 1,
          D = 200,
          L = 16,
          T = function (Ne) {
            return L + (1 - (Ne - c) / b) * (D - 2 * L)
          },
          W = Q.noZero ? D : T(0),
          S = o.map(function (Ne, ce) {
            return ((ce / (p - 1)) * 1e3).toFixed(1) + ' ' + T(Ne).toFixed(1)
          }),
          Y = 'M' + S.join(' L'),
          de = U.cpHov && U.cpHov.id === l ? Ld(U.cpHov.i, 0, p - 1) : -1,
          ue = o[p - 1] >= o[0],
          J = de < 0 ? 0 : (de / (p - 1)) * 100
        return {
          has: !0,
          cls: 'cp-ch ' + (ue ? 'up' : 'dn'),
          line: Y,
          area: Y + ' L1000 ' + W.toFixed(1) + ' L0 ' + W.toFixed(1) + ' Z',
          zero: Q.noZero ? '' : 'M0 ' + W.toFixed(1) + ' L1000 ' + W.toFixed(1),
          ey: ((T(o[p - 1]) / D) * 100).toFixed(2),
          hov: de >= 0,
          hx: J.toFixed(2),
          hy: de < 0 ? '0' : ((T(o[de]) / D) * 100).toFixed(2),
          side: J > 55 ? 'tip-l' : 'tip-r',
          tipDate: de < 0 ? '' : Ex(B(de)) + (Q.note ? Q.note(de) : ''),
          tipVal: de < 0 ? '' : Q.fmt ? Q.fmt(o[de]) : un(o[de], 2),
          tipCls: de < 0 || Q.fmt ? '' : On(o[de]),
          x0: Ex(B(0)),
          x1: Ex(B(p - 1)),
          move: function (Ne) {
            var ce = Ne.currentTarget.getBoundingClientRect()
            if (ce.width) {
              var Qe = Ld(Math.round(((Ne.clientX - ce.left) / ce.width) * (p - 1)), 0, p - 1),
                ne = s.state.cpHov
              ;(!ne || ne.id !== l || ne.i !== Qe) &&
                s.setState({
                  cpHov: {
                    id: l,
                    i: Qe,
                  },
                })
            }
          },
          leave: function () {
            s.state.cpHov &&
              s.setState({
                cpHov: null,
              })
          },
        }
      },
      Jf = 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
      Zx = function (l, o) {
        return [
          ['7', '1W'],
          ['30', '1M'],
          ['90', '3M'],
        ].map(function (B) {
          var Q = o === B[0]
          return {
            ic: Jf,
            label: B[1],
            cls: Q ? 'is-active' : '',
            pressed: Q ? 'true' : 'false',
            pick: function () {
              var p = {}
              ;((p[l] = B[0]), (p.cpHov = null), s.setState(p))
            },
          }
        })
      },
      Hf = function (l, o) {
        return (
          Object.defineProperty(l, 'av', {
            enumerable: !0,
            get: function () {
              return generateAvatar(o)
            },
          }),
          l
        )
      },
      Yx = function (l) {
        l.length < 2 && (l = [0, 0])
        var o = buildSparklinePath(l, 100, 32, 3)
        return {
          path: o.line,
          color: l[l.length - 1] >= l[0] ? 'var(--c-up)' : 'var(--c-dn)',
        }
      },
      uF = Ox.filter(function (l) {
        return Dl[l]
      }),
      Zn = {
        eq: 0,
        alloc: 0,
        pnl: 0,
        open: 0,
        paid: 0,
      }
    ;(uF.forEach(function (l) {
      var o = nQ[l]
      ;((Zn.eq += o.alloc + o.pnl), (Zn.alloc += o.alloc), (Zn.pnl += o.pnl), (Zn.open += Lj[l].op), (Zn.paid += o.fee))
    }),
      Object.keys(Hh).forEach(function (l) {
        Zn.paid += Hh[l]
      }))
    var K1 = U.cpHR || '30',
      Xf = parseInt(K1, 10),
      Gx = []
    if (uF.length)
      for (var c0 = En - Xf - 1; c0 < En; c0++) {
        var ns = 0
        ;(uF.forEach(function (o) {
          var B = nQ[o]
          c0 >= B.a && c0 - B.a < B.net.length && (ns += B.net[c0 - B.a])
        }),
          Gx.push(ns))
      }
    var Pf = kj('hero', Gx, function (l) {
        return (Fl - (Gx.length - 1 - l)) * 864e5
      }),
      qf = {
        equity: za(Zn.eq, 2),
        pnlTxt: un(Zn.pnl, 2),
        pnlCls: On(Zn.pnl),
        subTxt: ' total PnL across ' + uF.length + (uF.length === 1 ? ' trader' : ' traders'),
        equityInt: za(Zn.eq, 2).split('.')[0],
        equityDec: '.' + za(Zn.eq, 2).split('.')[1],
        cls: Zn.pnl >= 0 ? 'is-up' : 'is-dn',
        hasChart: uF.length > 0,
        noChart: uF.length === 0,
        chart: Pf,
        ranges: Zx('cpHR', K1),
        metrics: [
          {
            k: 'Total PnL (USDC)',
            v: un(Zn.pnl, 2),
            cls: On(Zn.pnl),
          },
          {
            k: 'Allocated (USDC)',
            v: za(Zn.alloc, 2),
            cls: '',
          },
          {
            k: 'Available (USDC)',
            v: za(Vx, 2),
            cls: '',
          },
          {
            k: 'Open PnL (USDC)',
            v: un(Zn.open, 2),
            cls: On(Zn.open),
          },
          {
            k: 'Realized PnL (USDC)',
            v: un(Zn.pnl - Zn.open, 2),
            cls: On(Zn.pnl - Zn.open),
          },
          {
            k: 'Profit Share and Tips Paid (USDC)',
            v: za(Zn.paid, 2),
            cls: '',
          },
        ],
      },
      Jx = 0
    copyTraders.forEach(function (l) {
      Jx += l.copiers * (180 + (hashString(l.id) % 140))
    })
    var _f = copyTraders.reduce(function (l, o) {
        return l + o.copiers
      }, 0),
      Kf = [
        {
          k: 'Leaders',
          v: String(copyTraders.length),
        },
        {
          k: 'Copiers',
          v: za(_f, 0),
        },
        {
          k: 'Copied AUM (USDC)',
          v: formatCompact(Jx),
        },
        {
          k: 'Copied Volume 24H (USD)',
          v: formatCompact(Jx * 3.1),
        },
      ],
      li = U.cpTab || 'following',
      Xh = (U.cpQ || '').trim().toLowerCase(),
      $1 = U.cpOpen || null,
      eg = Ox.filter(function (l) {
        return kd[l] != null && !Dl[l]
      }),
      tg = Ox.filter(function (l) {
        return !Dl[l]
      }),
      $f = {
        following: 'M9 9h11v11H9zM5 15V5a1 1 0 0 1 1-1h10',
        watching: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
        discover: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
      },
      eM = [
        ['following', 'Following', uF.length],
        ['watching', 'Watching', eg.length],
        ['discover', 'Discover', tg.length],
      ].map(function (l) {
        var o = li === l[0]
        return {
          ic: $f[l[0]],
          label: l[1],
          count: String(l[2]),
          cls: o ? 'is-active' : '',
          hcls: 'hb-pill' + (o ? ' is-on' : ''),
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              cpTab: l[0],
              cpOpen: null,
              cpHov: null,
              cpTip: null,
              cpCat: 'all',
              cpSortOpen: !1,
            })
          },
        }
      }),
      Hx = {
        following: ['Allocated (USDC)', 'Your PnL (USDC)', 'Your Return (%)', 'Open Positions'],
        watching: ['Since Added (%)', '30D Return (%)', '30D PnL (USDC)', 'Max Drawdown (%)'],
        discover: ['30D Return (%)', 'Win Rate (%)', 'Max Drawdown (%)', 'Copiers'],
      },
      jU =
        U.cpSort && U.cpSort.tab === li
          ? U.cpSort
          : {
              k: li === 'following' ? 1 : 0,
              d: -1,
            },
      tM = Hx[li].map(function (l, o) {
        var B = jU.k === o
        return {
          label: l,
          cls: 'sort-btn' + (B ? ' is-active' : ''),
          arrow: B ? (jU.d < 0 ? '↓' : '↑') : '',
          pick: function () {
            s.setState({
              cpSort: {
                tab: li,
                k: o,
                d: B ? -jU.d : -1,
              },
            })
          },
        }
      }),
      ag = function (l) {
        return function () {
          s.setState({
            cpOpen: $1 === l ? null : l,
            cpMonth: 0,
            cpHov: null,
            cpTip: null,
            cpSheet: null,
            cpMV: 'perf',
            cpMS: 'pos',
            cpCD: null,
            cpPD: null,
          })
        }
      },
      aM = function (l, o, B, Q) {
        var p = !!B,
          c = q1(l.id),
          v = Wx(l.id, c),
          j = p ? nQ[l.id] : null,
          b = summarizeTraderHistory(o, 30),
          D = o.eq[En],
          L = p
            ? Lj[l.id]
            : _1(
                l,
                o,
                Object.assign({}, c, {
                  since: Ai,
                }),
                '',
              ),
          T = P1(l.id),
          W = kd[l.id] != null,
          S = function (ge) {
            return function (Ce) {
              var vn = {}
              ;((vn[ge] = Ce.target.value), zx(l.id, vn))
            }
          },
          Y = vU(c.alloc, NaN),
          de = vU(c.mult, NaN),
          ue = vU(c.lev, NaN),
          J = vU(c.dd, NaN),
          Ne = Y >= 10 ? (Y > T + 1e-9 ? 'Above your available balance of ' + za(T, 2) : '') : 'Enter at least 10',
          ce = c.mode === 'mult' && !(de > 0 && de <= 100) ? 'Enter a value from 0.01 to 100' : '',
          Qe = ue >= 1 && ue <= 50 ? '' : 'Enter a value from 1 to 50',
          ne = J >= 1 && J <= 90 ? '' : 'Enter a value from 1 to 90',
          We = !!(Ne || ce || Qe || ne),
          Nt = p && !!B.paused,
          Re = p && j.stopped,
          K = parseInt(U.cpR || '30', 10),
          he = [],
          le
        for (le = 0; le <= K; le++) he.push((o.eq[En - K + le] / o.eq[En - K] - 1) * 100)
        for (
          var et = kj('L:' + l.id, he, function (ge) {
              return (Fl - K + ge) * 864e5
            }),
            ot = Math.min(0, U.cpMonth || 0),
            Be = new Date(Ai),
            Je = Date.UTC(Be.getUTCFullYear(), Be.getUTCMonth() + ot, 1),
            jt = Date.UTC(Be.getUTCFullYear(), Be.getUTCMonth() + ot + 1, 1),
            Zt = Math.round((jt - Je) / 864e5),
            He = Math.floor(Je / 864e5),
            Tt = (He + 3) % 7,
            Yt = Math.ceil((Tt + Zt) / 7),
            Ht = Fl - (En - 1),
            La = 0,
            Ga = 0,
            bt = 0,
            Ja = 0,
            mn = null,
            ze = [],
            Ft = 1,
            Gt = 0;
          Gt < Zt;
          Gt++
        ) {
          var Te = He + Gt - Ht
          Te >= 0 && Te < En && He + Gt <= Fl && o.tr[Te] > 0 && (Ft = Math.max(Ft, Math.abs(o.pnl[Te])))
        }
        for (var Ze = 0; Ze < Yt; Ze++) {
          for (var $t = [], q = 0, Ke = 0, Ta = 0, Ha = !1, Fs = 0; Fs < 7; Fs++) {
            var Us = Ze * 7 + Fs - Tt + 1
            if (Us < 1 || Us > Zt) {
              $t.push({
                cls: 'cp-d off',
                n: '',
                pnl: '',
                tr: '',
              })
              continue
            }
            var Vs = He + Us - 1,
              A = Vs - Ht
            if (Vs > Fl || A < 0) {
              $t.push({
                cls: 'cp-d none',
                n: String(Us),
                pnl: '',
                tr: '',
              })
              continue
            }
            var fe = o.pnl[A],
              At = o.tr[A]
            if (At === 0) {
              $t.push({
                cls: 'cp-d idle' + (Vs === Fl ? ' today' : ''),
                n: String(Us),
                pnl: '',
                tr: '',
              })
              continue
            }
            ;((La += fe),
              (Ga += At),
              (q += fe),
              (Ha = !0),
              fe > 0 ? ((bt += fe), Ke++) : ((Ja -= fe), Ta++),
              (mn === null || fe > mn) && (mn = fe),
              $t.push({
                cls:
                  'cp-d ' +
                  (fe >= 0 ? 'win' : 'loss') +
                  ' i' +
                  Math.min(4, 1 + Math.floor((Math.abs(fe) / Ft) * 3.999)) +
                  (Vs === Fl ? ' today' : ''),
                n: String(Us),
                pnl: un(fe, 2),
                tr: At + (At === 1 ? ' trade' : ' trades'),
              }))
          }
          ze.push({
            days: $t,
            pnl: Ha ? un(q, 2) : '',
            cls: Ha ? On(q) : '',
            wl: Ha ? Ke + 'W ' + Ta + 'L' : '',
          })
        }
        var ba = l.hold * (0.88 + (hashString(l.id + ot) % 25) / 100),
          ae = {
            title: Ax[new Date(Je).getUTCMonth()] + ' ' + new Date(Je).getUTCFullYear(),
            weeks: ze,
            prevDis: Je - 864e5 < Ht * 864e5,
            nextDis: ot >= 0,
            prev: function () {
              s.setState({
                cpMonth: ot - 1,
                cpCD: null,
              })
            },
            next: function () {
              s.setState({
                cpMonth: Math.min(0, ot + 1),
                cpCD: null,
              })
            },
            kpis: [
              {
                k: 'Monthly PnL (USDC)',
                v: Ga ? un(La, 2) : '-',
                cls: Ga ? On(La) : '',
              },
              {
                k: 'Trades',
                v: Ga ? za(Ga, 0) : '-',
                cls: '',
              },
              {
                k: 'Avg Hold Time',
                v: Ga ? Wf(ba) : '-',
                cls: '',
              },
              {
                k: 'Profit Factor',
                v: Ga ? (Ja ? (bt / Ja).toFixed(2) : '99.00') : '-',
                cls: '',
              },
              {
                k: 'Best Day (USDC)',
                v: mn === null ? '-' : un(mn, 2),
                cls: mn === null ? '' : On(mn),
              },
            ],
          }
        ;(function () {
          var ge = U.cpCD == null ? null : String(U.cpCD),
            Ce = null,
            vn = Ax[new Date(Je).getUTCMonth()].slice(0, 3),
            jn = []
          ;(ze.forEach(function (Fi) {
            Fi.days.forEach(function (Tl) {
              var hF = Tl.cls,
                No = / off/.test(hF),
                re = / none/.test(hF),
                st = !No && !re && ge === Tl.n
              ;(st && (Ce = Tl),
                jn.push({
                  n: Tl.n,
                  cls: hF.replace('cp-d', 'cpc-d') + (st ? ' is-sel' : ''),
                  dis: No || re,
                  hid: No ? 'true' : 'false',
                  tab: No ? -1 : 0,
                  pressed: st ? 'true' : 'false',
                  aria: No
                    ? ''
                    : vn + ' ' + Tl.n + (Tl.pnl ? ', ' + Tl.pnl + ' USDC, ' + Tl.tr : re ? '' : ', no trades'),
                  pick: function () {
                    No ||
                      re ||
                      s.setState({
                        cpCD: ge === Tl.n ? null : Tl.n,
                      })
                  },
                }))
            })
          }),
            (ae.mDays = jn),
            Ce
              ? ((ae.selK = vn + ' ' + Ce.n + ' PnL (USDC)'),
                (ae.selV = Ce.pnl || 'No trades'),
                (ae.selCls = / win/.test(Ce.cls) ? 'up' : / loss/.test(Ce.cls) ? 'down' : 'mute'))
              : ((ae.selK = 'Month PnL (USDC)'), (ae.selV = Ga ? un(La, 2) : '-'), (ae.selCls = Ga ? On(La) : 'mute')))
        })()
        var Ie = L.rows.map(function (ge) {
            var Ce = ge.p,
              vn = perpVenues.filter(function (Fi) {
                return Fi.id === Ce.venue
              })[0],
              jn = ge.ym > 0
            return {
              sym: Ce.sym,
              logo: logos[Ce.sym.toLowerCase()],
              side: Ce.dir > 0 ? 'Long' : 'Short',
              sideCls: 'cp-side ' + (Ce.dir > 0 ? 'long' : 'short'),
              lev: Ce.lev + 'x',
              ago: Sj((Ai - Ce.openedAt) / 6e4),
              vLogo: vn.logo,
              vName: vn.name,
              their: za(ge.ln, 2),
              theirPnl: un(ge.their, 2),
              theirCls: On(ge.their),
              your: jn ? za(ge.yn, 2) : '-',
              scale: jn ? wj(ge.yn / ge.ln) : '-',
              entry: formatPrice(Ce.entry),
              mark: formatPrice(ge.mk),
              yourPnl: jn ? un(ge.yp, 2) : '-',
              yourCls: jn ? On(ge.yp) : '',
              st: ge.st,
              stCls: 'cp-chip-s ' + ge.cls,
              slev: Ce.lev + 'x',
              sSideCls: Ce.dir > 0 ? 'long' : 'short',
              sPnl: formatSignedUsd(ge.their),
              sPnlCls: ge.their >= 0 ? 'up' : 'down',
              sRet: (function () {
                var Fi = ge.ln / Ce.lev,
                  Tl = Fi ? (ge.their / Fi) * 100 : 0
                return (Tl >= 0 ? '▲ ' : '▼ ') + Math.abs(Tl).toFixed(2) + '%'
              })(),
              open: function () {
                s.setState({
                  cpPD: {
                    lid: l.id,
                    kind: 'lead',
                    k: Ce.sym + ':' + Ce.openedAt,
                  },
                })
              },
            }
          }),
          ra = L.rows
            .filter(function (ge) {
              return ge.ym > 0
            })
            .map(function (ge) {
              var Ce = ge.p,
                vn = perpVenues.filter(function (Fi) {
                  return Fi.id === Ce.venue
                })[0],
                jn = ge.ym ? (ge.yp / ge.ym) * 100 : 0
              return {
                sym: Ce.sym,
                logo: logos[Ce.sym.toLowerCase()],
                vLogo: vn.logo,
                lev: String(Math.round((ge.yn / ge.ym) * 10) / 10) + 'x',
                side: Ce.dir > 0 ? 'Long' : 'Short',
                sideCls: 'cp-side ' + (Ce.dir > 0 ? 'long' : 'short'),
                ago: Sj((Ai - Ce.openedAt) / 6e4),
                pnl: un(ge.yp, 2),
                pnlCls: On(ge.yp),
                ret: (jn >= 0 ? '▲ ' : '▼ ') + Math.abs(jn).toFixed(2) + '%',
                retCls: jn >= 0 ? 'up' : 'down',
                slev: String(Math.round((ge.yn / ge.ym) * 10) / 10) + 'x',
                sSideCls: Ce.dir > 0 ? 'long' : 'short',
                sPnl: formatSignedUsd(ge.yp),
                sPnlCls: ge.yp >= 0 ? 'up' : 'down',
                sRet: (jn >= 0 ? '▲ ' : '▼ ') + Math.abs(jn).toFixed(2) + '%',
                open: function () {
                  s.setState({
                    cpPD: {
                      lid: l.id,
                      kind: 'mine',
                      k: Ce.sym + ':' + Ce.openedAt,
                    },
                  })
                },
              }
            }),
          Un = U.cpPD && U.cpPD.lid === l.id ? U.cpPD : null,
          pt = Un
            ? L.rows.filter(function (ge) {
                return ge.p.sym + ':' + ge.p.openedAt === Un.k
              })[0]
            : null,
          Wt = {
            open: !1,
            rows: [],
          }
        if (pt) {
          var Xa = pt.p,
            Ri = perpVenues.filter(function (ge) {
              return ge.id === Xa.venue
            })[0],
            tl = Un.kind === 'mine' && pt.ym > 0,
            ri = tl ? pt.yp : pt.their,
            Mo = tl ? pt.ym : pt.ln / Xa.lev,
            zs = Mo ? (ri / Mo) * 100 : 0,
            oa = function () {
              s.setState({
                cpPD: null,
              })
            }
          Wt = {
            open: !0,
            close: oa,
            title: Xa.sym + '-PERP',
            lev: (tl ? Math.round((pt.yn / pt.ym) * 10) / 10 : Xa.lev) + 'x',
            side: Xa.dir > 0 ? 'Long' : 'Short',
            sideCls: Xa.dir > 0 ? 'long' : 'short',
            logo: logos[Xa.sym.toLowerCase()],
            vLogo: Ri.logo,
            venue: Ri.name,
            heroLabel: tl ? 'Your PnL' : 'Leader PnL',
            hero: formatSignedUsd(ri),
            heroSub: (ri >= 0 ? '+' : '') + zs.toFixed(2) + '% on margin',
            heroCls: ri >= 0 ? 'up' : 'down',
            rows: tl
              ? [
                  ['Your Size (USD)', za(pt.yn, 2)],
                  ['Your Margin (USDC)', za(pt.ym, 2)],
                  ['Entry (USD)', formatPrice(Xa.entry)],
                  ['Mark (USD)', formatPrice(pt.mk)],
                  ['Leader Size (USD)', za(pt.ln, 2)],
                  ['Scale (x)', wj(pt.yn / pt.ln)],
                  ['Copy Status', pt.st],
                  ['Opened', Sj((Ai - Xa.openedAt) / 6e4)],
                ].map(function (ge) {
                  return {
                    k: ge[0],
                    v: ge[1],
                  }
                })
              : [
                  ['Leader Size (USD)', za(pt.ln, 2)],
                  ['Entry (USD)', formatPrice(Xa.entry)],
                  ['Mark (USD)', formatPrice(pt.mk)],
                  ['Opened', Sj((Ai - Xa.openedAt) / 6e4)],
                  ['Your Size (USD)', pt.ym > 0 ? za(pt.yn, 2) : '-'],
                  ['Your PnL (USDC)', pt.ym > 0 ? un(pt.yp, 2) : '-'],
                  ['Scale (x)', pt.ym > 0 ? wj(pt.yn / pt.ln) : '-'],
                  ['Copy Status', pt.st],
                ].map(function (ge) {
                  return {
                    k: ge[0],
                    v: ge[1],
                  }
                }),
            goMarket: function () {
              ;(s.setState({
                cpPD: null,
                cpOpen: null,
                cpSheet: null,
              }),
                Me(Xa.sym, Xa.venue)())
            },
            act2Label: tl ? 'Close Position' : p ? 'Edit Copy' : 'Copy ' + l.id,
            act2Cls: 'hm-act' + (tl ? ' danger' : ' primary'),
            act2: tl
              ? function () {
                  var ge = Object.assign({}, U.cpClosed),
                    Ce = Object.assign({}, ge[l.id])
                  ;((Ce[Xa.sym + ':' + Xa.openedAt] = !0),
                    (ge[l.id] = Ce),
                    s.setState({
                      cpClosed: ge,
                      cpPD: null,
                    }),
                    Ee('Closed your ' + Xa.sym + '-PERP copy at ' + formatSignedUsd(pt.yp)))
                }
              : function () {
                  s.setState({
                    cpPD: null,
                    cpSheet: l.id,
                  })
                },
          }
        }
        var ds = function (ge, Ce) {
            return function () {
              var vn = {}
              ;((vn[ge] = Ce), zx(l.id, vn))
            }
          },
          pn = [
            [25, '25%'],
            [50, '50%'],
            [75, '75%'],
            [100, 'Max'],
          ].map(function (ge) {
            return {
              label: ge[1],
              pick: function () {
                zx(l.id, {
                  alloc: String(Math.floor(T * ge[0]) / 100),
                })
              },
            }
          }),
          oi = {
            title: p ? 'Your Copy Settings' : 'Copy Settings',
            mTitle: (p ? 'Edit copy of ' : 'Copy ') + l.id,
            stText: p ? (Re ? 'Auto-stopped' : Nt ? 'Paused' : 'Active') : 'Draft',
            stCls: 'cp-state ' + (p ? (Re ? 'warn' : Nt ? 'mute' : 'ok') : 'mute'),
            sizing: [
              ['prop', 'Proportional', 'M21 12A9 9 0 1 1 12 3M12 3v9h9'],
              ['mult', 'Multiplier', 'M6 6l12 12M18 6 6 18'],
            ].map(function (ge) {
              var Ce = c.mode === ge[0]
              return {
                ic: ge[2],
                label: ge[1],
                cls: Ce ? 'is-active' : '',
                pressed: Ce ? 'true' : 'false',
                pick: ds('mode', ge[0]),
              }
            }),
            openPos: [
              [!1, 'New Only', 'M12 5v14M5 12h14'],
              [!0, 'Include Open', 'm12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5'],
            ].map(function (ge) {
              var Ce = !!c.open === ge[0]
              return {
                ic: ge[2],
                label: ge[1],
                cls: Ce ? 'is-active' : '',
                pressed: Ce ? 'true' : 'false',
                pick: ds('open', ge[0]),
              }
            }),
            isMult: c.mode === 'mult',
            mult: c.mult,
            alloc: c.alloc,
            lev: c.lev,
            dd: c.dd,
            onMult: S('mult'),
            onAlloc: S('alloc'),
            onLev: S('lev'),
            onDd: S('dd'),
            chips: pn,
            errAlloc: Ne,
            hasAllocErr: !!Ne,
            errMult: ce,
            hasMultErr: !!ce,
            errLev: Qe,
            hasLevErr: !!Qe,
            errDd: ne,
            hasDdErr: !!ne,
            rows: [
              {
                k: 'Scale (x)',
                v: wj(L.rho * (c.mode === 'prop', 1)),
              },
              {
                k: 'Margin in Use (USDC)',
                v: za(L.tm, 2),
              },
              {
                k: 'Positions Mirrored',
                v: L.n + ' of ' + L.total,
              },
              {
                k: 'Available (USDC)',
                v: za(Vx, 2),
              },
              {
                k: 'Profit Share (%)',
                v: l.share ? '10' : '0',
              },
            ],
            isNew: !p,
            isFollow: p,
            startDis: We,
            pauseLabel: Nt ? 'Resume Copying' : 'Pause Copying',
            pauseShort: Nt ? 'Resume' : 'Pause',
            pauseDis: Re,
            start: function () {
              if (!We) {
                var ge = Object.assign({}, Dl),
                  Ce = Object.assign({}, kd),
                  vn = Object.assign({}, Rx),
                  jn = Object.assign({}, c, {
                    alloc: String(v.alloc),
                    since: Ai,
                    base: 0,
                    paused: !1,
                  })
                ;(delete jn.pausedAt,
                  (ge[l.id] = jn),
                  delete Ce[l.id],
                  delete vn[l.id],
                  s.setState({
                    cpFollow: ge,
                    cpWatch: Ce,
                    cpDraft: vn,
                    cpTab: 'following',
                    cpOpen: l.id,
                    cpQ: '',
                    cpSheet: null,
                  }),
                  Ee('Now copying ' + l.id + ' with ' + za(v.alloc, 2) + ' USDC'))
              }
            },
            pause: function () {
              var ge = Object.assign({}, Dl),
                Ce = Object.assign({}, B)
              ;(Ce.paused ? ((Ce.paused = !1), delete Ce.pausedAt) : ((Ce.paused = !0), (Ce.pausedAt = Ai)),
                (ge[l.id] = Ce),
                s.setState({
                  cpFollow: ge,
                }),
                Ee(Ce.paused ? 'Paused copying ' + l.id : 'Resumed copying ' + l.id))
            },
            stop: function () {
              var ge = Object.assign({}, Dl),
                Ce = Object.assign({}, kd)
              ;(delete ge[l.id],
                (Ce[l.id] = Ai),
                s.setState({
                  cpFollow: ge,
                  cpWatch: Ce,
                  cpTab: 'watching',
                  cpOpen: l.id,
                  cpQ: '',
                  cpSheet: null,
                }),
                Ee('Stopped copying ' + l.id + '. Moved to Watching'))
            },
          }
        return {
          name: l.id,
          tag: l.tag,
          bio: l.bio,
          venues: l.venues.map(function (ge) {
            var Ce = perpVenues.filter(function (vn) {
              return vn.id === ge
            })[0]
            return {
              logo: Ce.logo,
              name: Ce.name,
            }
          }),
          venueText: l.venues
            .map(function (ge) {
              return perpVenues.filter(function (Ce) {
                return Ce.id === ge
              })[0].name
            })
            .join(', '),
          shareLbl: l.share ? 'Profit share 10%' : 'No profit share',
          copiers: za(l.copiers, 0) + ' copiers',
          age: l.age + ' days on OpenFutures',
          watchLabel: W ? 'Watching' : 'Watch',
          watchOn: W,
          watchPressed: W ? 'true' : 'false',
          showWatch: !p,
          watchToggle: function () {
            var ge = Object.assign({}, kd)
            ;(W ? delete ge[l.id] : (ge[l.id] = Ai),
              s.setState({
                cpWatch: ge,
              }),
              Ee(W ? 'Removed ' + l.id + ' from Watching' : 'Watching ' + l.id))
          },
          tip: {
            heartCls: (Hh[l.id] || 0) > 0 ? 'is-tipped' : '',
            aria: 'Tip ' + l.id + ((Hh[l.id] || 0) > 0 ? ', you have tipped ' + Hh[l.id] + ' USDC' : ''),
            open: U.cpTip === l.id,
            toggle: function () {
              s.setState({
                cpTip: U.cpTip === l.id ? null : l.id,
              })
            },
            close: function () {
              s.setState({
                cpTip: null,
              })
            },
            opts: [5, 10, 25].map(function (ge) {
              return {
                label: String(ge),
                pick: function () {
                  var Ce = Object.assign({}, Hh)
                  ;((Ce[l.id] = (Ce[l.id] || 0) + ge),
                    s.setState({
                      cpTips: Ce,
                      cpTip: null,
                    }),
                    Ee('Tipped ' + ge + ' USDC to ' + l.id))
                },
              }
            }),
          },
          kpis: [
            {
              k: '30D Return (%)',
              v: un(b.ret, 2),
              cls: On(b.ret),
            },
            {
              k: '30D PnL (USDC)',
              v: un(b.pnl, 2),
              cls: On(b.pnl),
            },
            {
              k: 'Win Rate (%)',
              v: b.winRate.toFixed(1),
              cls: '',
            },
            {
              k: 'Max Drawdown (%)',
              v: b.mdd.toFixed(1),
              cls: '',
            },
            {
              k: 'Avg Leverage (x)',
              v: l.lev.toFixed(1),
              cls: '',
            },
            {
              k: 'Equity (USDC)',
              v: za(D, 0),
              cls: '',
            },
          ],
          eqWhole: za(D, 2).split('.')[0],
          eqCents: za(D, 2).split('.')[1],
          chgTxt: (function () {
            var ge = o.eq[En] - o.eq[En - K],
              Ce = (o.eq[En] / o.eq[En - K] - 1) * 100
            return (ge >= 0 ? '▲ $' : '▼ $') + za(Math.abs(ge), 2) + ' (' + Math.abs(Ce).toFixed(2) + '%)'
          })(),
          chgCls: o.eq[En] >= o.eq[En - K] ? 'up' : 'down',
          rangeTxt: K + ' days',
          v0logo: perpVenues.filter(function (ge) {
            return ge.id === l.venues[0]
          })[0].logo,
          v0name: perpVenues.filter(function (ge) {
            return ge.id === l.venues[0]
          })[0].name,
          vMore: l.venues.length > 1,
          vMoreTxt: '+' + (l.venues.length - 1),
          mViews: [
            ['perf', 'Performance'],
            ['cal', 'Calendar'],
          ].map(function (ge) {
            var Ce = (U.cpMV || 'perf') === ge[0]
            return {
              label: ge[1],
              cls: 'cpd-tab' + (Ce ? ' is-on' : ''),
              pressed: Ce ? 'true' : 'false',
              pick: function () {
                s.setState({
                  cpMV: ge[0],
                  cpHov: null,
                  cpCD: null,
                })
              },
            }
          }),
          mPerf: (U.cpMV || 'perf') === 'perf',
          mCal: U.cpMV === 'cal',
          mSegs: [
            ['pos', 'Positions'],
            ['stats', 'Stats'],
            ['about', 'About'],
          ].map(function (ge) {
            var Ce = (U.cpMS || 'pos') === ge[0]
            return {
              label: ge[1],
              cls: 'cpd-sg' + (Ce ? ' is-on' : ''),
              pressed: Ce ? 'true' : 'false',
              pick: function () {
                s.setState({
                  cpMS: ge[0],
                  cpTip: null,
                })
              },
            }
          }),
          segPos: (U.cpMS || 'pos') === 'pos',
          segStats: U.cpMS === 'stats',
          segAbout: U.cpMS === 'about',
          mine: p
            ? (function () {
                var ge = j.alloc ? (j.pnl / j.alloc) * 100 : 0
                return {
                  title: 'Copying ' + l.id,
                  usd: formatSignedUsd(j.pnl),
                  badge: Re ? 'Stopped' : Nt ? 'Paused' : 'Active',
                  sub: za(j.alloc, 0) + ' USDC allocated, ' + L.n + ' of ' + L.total + ' mirrored',
                  pnl: un(j.pnl, 2),
                  pnlCls: On(j.pnl),
                  ret: (ge >= 0 ? '▲ ' : '▼ ') + Math.abs(ge).toFixed(2) + '%',
                  retCls: ge >= 0 ? 'up' : 'down',
                }
              })()
            : {
                title: '',
                badge: '',
                sub: '',
                pnl: '',
                pnlCls: '',
                ret: '',
                retCls: '',
              },
          share: function () {
            try {
              navigator.clipboard &&
                navigator.clipboard.writeText(location.href.split('#')[0] + '#trader=' + encodeURIComponent(l.id))
            } catch {}
            Ee('Link to ' + l.id + ' copied')
          },
          sheetOpen: U.cpSheet === l.id,
          sheetCls: U.cpSheet === l.id ? 'sheet-open' : '',
          openSheet: function () {
            s.setState({
              cpSheet: l.id,
            })
          },
          closeSheet: function () {
            s.setState({
              cpSheet: null,
            })
          },
          pd: Wt,
          myPos: ra,
          noMyPos: ra.length === 0,
          myEmpty: Re
            ? 'Copying stopped, so nothing is mirrored.'
            : Nt
              ? 'Copying is paused, so nothing is mirrored.'
              : 'Nothing mirrored right now.',
          chart: et,
          ranges: Zx('cpR', String(K)),
          cal: ae,
          form: oi,
          pos: Ie,
          posCount: L.total + (L.total === 1 ? ' open position' : ' open positions'),
        }
      },
      nM = function (l) {
        var o = buildTraderHistory(l, Fl),
          B = Dl[l.id],
          Q = summarizeTraderHistory(o, 30),
          p = $1 === l.id,
          c = li,
          v = {
            id: l.id,
            name: l.id,
            tag: l.tag,
          },
          j,
          b,
          D,
          L,
          T = '',
          W = '',
          S = kd[l.id] != null
        if (c === 'following') {
          var Y = nQ[l.id],
            de = Lj[l.id],
            ue = Y.alloc ? (Y.pnl / Y.alloc) * 100 : 0
          ;((j = [Y.alloc, Y.pnl, ue, de.n]),
            (b = [za(Y.alloc, 2), un(Y.pnl, 2), un(ue, 2), de.n + ' of ' + de.total]),
            (D = ['', On(Y.pnl), On(ue), '']),
            (L = Yx([0].concat(Y.net))),
            (T = Y.stopped ? 'Auto-stopped' : B.paused ? 'Paused' : 'Active'),
            (W = Y.stopped ? 'warn' : B.paused ? 'mute' : 'ok'))
        } else if (c === 'watching') {
          var J = Ld(Math.floor((Ai - kd[l.id]) / 864e5), 1, En - 1),
            Ne = (o.eq[En] / o.eq[En - J] - 1) * 100
          ;((j = [Ne, Q.ret, Q.pnl, Q.mdd]),
            (b = [un(Ne, 2), un(Q.ret, 2), un(Q.pnl, 2), Q.mdd.toFixed(1)]),
            (D = [On(Ne), On(Q.ret), On(Q.pnl), '']),
            (L = Yx(o.eq.slice(En - 30))))
        } else
          ((j = [Q.ret, Q.winRate, Q.mdd, l.copiers]),
            (b = [un(Q.ret, 2), Q.winRate.toFixed(1), Q.mdd.toFixed(1), za(l.copiers, 0)]),
            (D = [On(Q.ret), '', '', '']),
            (L = Yx(o.eq.slice(En - 30))),
            S && ((T = 'Watching'), (W = 'mute')))
        ;((v.ring = (c === 'following' ? j[1] : j[0]) >= 0 ? 'up' : 'dn'),
          Object.assign(v, {
            n: j,
            c1: b[0],
            c2: b[1],
            c3: b[2],
            c4: b[3],
            c1Cls: D[0],
            c2Cls: D[1],
            c3Cls: D[2],
            c4Cls: D[3],
            spark: L.path,
            sparkColor: L.color,
            hasSt: !!T,
            status: T,
            stCls: 'cp-st ' + W,
            isOpen: p,
            groupCls: p ? 'is-open' : '',
            toggle: ag(l.id),
          }))
        var ce = c === 'following',
          Qe,
          ne,
          We
        if (ce) {
          var Nt = nQ[l.id],
            Re = Nt.alloc ? (Nt.pnl / Nt.alloc) * 100 : 0
          ;((Qe = Nt.alloc + Nt.pnl),
            (ne = Re),
            (We = (T !== 'Active' ? T + ', ' : '') + '$' + za(Nt.alloc, 0) + ' allocated'))
        } else if (c === 'watching') {
          var K = Ld(Math.floor((Ai - kd[l.id]) / 864e5), 0, 999)
          ;((Qe = o.eq[En]),
            (ne = j[0]),
            (We = K < 1 ? 'Added today' : 'Watching for ' + K + (K === 1 ? ' day' : ' days')))
        } else ((Qe = o.eq[En]), (ne = Q.ret), (We = za(l.copiers, 0) + ' copiers'))
        var he = za(Qe, 2).split('.')
        if (
          ((v.mWhole = '$' + he[0]),
          (v.mCents = '.' + he[1]),
          (v.mChg = (ne >= 0 ? '▲ ' : '▼ ') + Math.abs(ne).toFixed(2) + '%'),
          (v.mDir = ne >= 0 ? 'up' : 'down'),
          (v.mSub = We),
          (v.lev = Math.round(l.lev * 10) / 10 + 'x'),
          (v.vlogos = l.venues.map(function (et) {
            var ot = perpVenues.filter(function (Be) {
              return Be.id === et
            })[0]
            return {
              logo: ot.logo,
              name: ot.name,
            }
          })),
          (v.showEye = !ce),
          (v.eyeOn = S),
          (v.eyePressed = S ? 'true' : 'false'),
          (v.eyeLabel = S ? 'Remove from Watching' : 'Add to Watching'),
          (v.eyeToggle = function () {
            var et = Object.assign({}, kd)
            ;(S ? delete et[l.id] : (et[l.id] = Ai),
              s.setState({
                cpWatch: et,
              }),
              Ee(S ? 'Removed ' + l.id + ' from Watching' : 'Watching ' + l.id))
          }),
          ce)
        ) {
          var le = nQ[l.id]
          ;((v.mainLabel = le.stopped ? 'Review' : B.paused ? 'Resume' : 'Pause'),
            (v.mainAct = le.stopped
              ? ag(l.id)
              : function () {
                  var et = Object.assign({}, Dl),
                    ot = Object.assign({}, B)
                  ;(ot.paused ? ((ot.paused = !1), delete ot.pausedAt) : ((ot.paused = !0), (ot.pausedAt = Ai)),
                    (et[l.id] = ot),
                    s.setState({
                      cpFollow: et,
                    }),
                    Ee(ot.paused ? 'Paused copying ' + l.id : 'Resumed copying ' + l.id))
                }))
        } else
          ((v.mainLabel = 'Copy'),
            (v.mainAct = function () {
              s.setState({
                cpOpen: l.id,
                cpMonth: 0,
                cpHov: null,
                cpTip: null,
              })
            }))
        return (
          Object.defineProperty(v, 'd', {
            enumerable: !0,
            get: function () {
              return p ? aM(l, o, B) : null
            },
          }),
          Hf(v, l.id)
        )
      },
      ng = function (l) {
        var o = {}
        return (
          l.mk.forEach(function (B) {
            var Q = findPerpMarket(B),
              p = !Q || Q.cat === 'Crypto' ? 'Crypto' : Q.cat === 'Stocks' ? 'Stocks' : 'Macro'
            o[p] = (o[p] || 0) + 1
          }),
          Object.keys(o).sort(function (B, Q) {
            return o[Q] - o[B]
          })[0]
        )
      },
      Cj = U.cpCat || 'all',
      Xx = (li === 'following' ? uF : li === 'watching' ? eg : tg).map(function (l) {
        return copyTraderById[l]
      }),
      sM = Xx.filter(function (l) {
        return (
          (Cj === 'all' || ng(l) === Cj) &&
          (!Xh || l.id.toLowerCase().indexOf(Xh) >= 0 || l.tag.toLowerCase().indexOf(Xh) >= 0)
        )
      }),
      sg = sM.map(nM).sort(function (l, o) {
        return (l.n[jU.k] - o.n[jU.k]) * jU.d
      }),
      lM = Xh
        ? 'No traders found'
        : li === 'following'
          ? 'You are not copying anyone yet'
          : li === 'watching'
            ? 'Your watchlist is empty'
            : 'No more traders to show',
      lg = !!U.cpSortOpen,
      ig = function (l) {
        return l.replace(/ \(.*\)$/, '')
      },
      iM = [
        ['all', 'All'],
        ['Crypto', 'Crypto'],
        ['Stocks', 'Stocks'],
        ['Macro', 'Macro'],
      ]
        .map(function (l) {
          return {
            k: l[0],
            label: l[1],
            n:
              l[0] === 'all'
                ? Xx.length
                : Xx.filter(function (o) {
                    return ng(o) === l[0]
                  }).length,
          }
        })
        .filter(function (l) {
          return l.k === 'all' || l.n > 0 || Cj === l.k
        }),
      rM = {
        pnl: un(Zn.pnl, 2),
        pnlCls: On(Zn.pnl),
        nTxt: uF.length + (uF.length === 1 ? ' trader' : ' traders'),
        sortLabel: ig(Hx[li][jU.k]),
        sortIcon: jU.d < 0 ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6',
        sortOpen: lg,
        sortOpenStr: lg ? 'true' : 'false',
        toggleSort: function () {
          s.setState({
            cpSortOpen: !s.state.cpSortOpen,
          })
        },
        sortGroups: Hx[li].map(function (l, o) {
          return {
            title: ig(l),
            opts: [
              [-1, 'Highest first', 'M12 5v14M6 13l6 6 6-6'],
              [1, 'Lowest first', 'M12 19V5M6 11l6-6 6 6'],
            ].map(function (B) {
              var Q = jU.k === o && jU.d === B[0]
              return {
                label: B[1],
                icon: B[2],
                isOn: Q,
                selected: Q ? 'true' : 'false',
                cls: 'hm-opt' + (Q ? ' is-on' : ''),
                pick: function () {
                  s.setState({
                    cpSort: {
                      tab: li,
                      k: o,
                      d: B[0],
                    },
                    cpSortOpen: !1,
                  })
                },
              }
            }),
          }
        }),
        cats: iM.map(function (l) {
          var o = Cj === l.k
          return {
            label: l.label,
            count: String(l.n),
            cls: o ? 'pill is-active' : 'pill',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                cpCat: l.k,
              })
            },
          }
        }),
        emptySub: Xh
          ? 'Try another name or style.'
          : li === 'following'
            ? 'Open Discover and copy a trader.'
            : li === 'watching'
              ? 'Tap the eye on any trader to watch them.'
              : 'Everyone here is already in your lists.',
      },
      oM = {
        show: U.screen === 'copy',
        m: rM,
        stats: Kf,
        hero: qf,
        tabs: eM,
        heads: tM,
        rows: sg,
        empty: sg.length === 0,
        emptyText: lM,
        emptyBtn: !Xh && li !== 'discover',
        emptyLabel: 'Find Traders',
        emptyGo: function () {
          s.setState({
            cpTab: 'discover',
          })
        },
        q: U.cpQ || '',
        onQ: function (l) {
          s.setState({
            cpQ: l.target.value,
          })
        },
      },
      rg = Math.floor(Date.UTC(2026, 8, 21) / 864e5),
      FM = Math.floor(xj / 864e5),
      sQ = [],
      Px = {}
    ;(function () {
      for (
        var l = k1(9917),
          o = fj.map(function (Y) {
            return Y.reduce(function (de, ue) {
              return de + (ue || 0)
            }, 0)
          }),
          B = o.length ? o[o.length - 1] : 5e3,
          Q = 0;
        Q < An;
        Q++
      ) {
        for (
          var p = rg + Q * 7, c = Q === An - 1, v = c ? Math.max(1, Math.min(7, FM - p + 1)) : 7, j = [], b = 0, D = 0;
          D < 7;
          D++
        ) {
          var L = (p + D + 3) % 7,
            T = (0.5 + l() * 1) * (L >= 5 ? 0.72 : 1)
          ;(j.push(T), (b += T))
        }
        for (var W = c ? B * (1.04 + l() * 0.22) : o[Q] || B, S = 0; S < v; S++)
          (sQ.push(Math.round((W * j[S]) / b)), c && (Px[sQ.length - 1] = !0))
      }
    })()
    var og = function (l) {
        return l.length
          ? l.reduce(function (o, B) {
              return o + B
            }, 0) / l.length
          : 0
      },
      UM = og(sQ.slice(-7)),
      Fg = og(sQ.slice(-14, -7)),
      Dj = Fg ? (UM / Fg - 1) * 100 : 0
    ;((Oc.rate = kj(
      'pts-rate',
      sQ,
      function (l) {
        return (rg + l) * 864e5
      },
      {
        noZero: !0,
        fmt: function (l) {
          return za(l, 0)
        },
        note: function (l) {
          return Px[l] ? ' (est.)' : ''
        },
      },
    )),
      (Oc.rateChg = un(Dj, 1) + '% vs prior 7 days'),
      (Oc.rateCls = 'pt-rchg ' + On(Dj)),
      (function () {
        var l = sQ.length,
          o = Math.min.apply(null, sQ),
          B = Math.max.apply(null, sQ),
          Q = (B - o || B || 1) * 0.14
        ;((o -= Q), (B += Q))
        for (
          var p = function (Y) {
              return (((16 + (1 - (Y - o) / (B - o || 1)) * 168) / 200) * 100).toFixed(2)
            },
            c = (B - o) / 3,
            v = Math.pow(10, Math.floor(Math.log(c) / Math.LN10)),
            j =
              [1, 2, 2.5, 5, 10]
                .map(function (Y) {
                  return Y * v
                })
                .filter(function (Y) {
                  return Y >= c
                })[0] || c,
            b = [],
            D = Math.ceil(o / j) * j;
          D <= B;
          D += j
        )
          b.push({
            top: p(D),
            label: za(D, 0),
          })
        for (var L = '', T = 7; T < l; T += 7) {
          var W = ((T / (l - 1)) * 1e3).toFixed(1)
          L += 'M' + W + ' 0 L' + W + ' 200 '
        }
        var S = -1
        ;(Object.keys(Px).forEach(function (Y) {
          ;((Y = +Y), (S < 0 || Y < S) && (S = Y))
        }),
          (Oc.rx = {
            ys: b,
            weeks: L,
            hasEst: S >= 0,
            estL: S >= 0 ? ((Math.max(0, S - 0.5) / (l - 1)) * 100).toFixed(2) : '100',
          }),
          (Oc.chg = un(Dj, 1) + '%'),
          (Oc.chgCls = On(Dj)))
      })())
    var Ba = {
      termDD: {
        label: 'Term',
        count: wd.length ? String(wd.length) : '',
        hasCount: wd.length > 0,
        cls: 'lq-fbtn' + (d0 === 'term' || wd.length ? ' is-on' : ''),
        expanded: d0 === 'term' ? 'true' : 'false',
        open: d0 === 'term',
        toggle: function () {
          s.setState({
            lqDD: d0 === 'term' ? null : 'term',
            lqSearch: '',
          })
        },
        opts: bf,
        clear: function () {
          s.setState({
            lqTermF: [],
          })
        },
      },
      ddOpen: !!d0,
      closeDD: function () {
        s.setState({
          lqDD: null,
        })
      },
      search: U.lqSearch || '',
      onSearch: function (l) {
        s.setState({
          lqSearch: l.target.value,
        })
      },
      rows: U0,
      empty: U0.length === 0,
      pagerText: U0.length ? '1 to ' + U0.length + ' of ' + U0.length : '0 results',
      clearAll: function () {
        s.setState({
          lqTermF: [],
        })
      },
      hasFilters: wd.length > 0,
      heads: [
        ['term', 'Term (days)'],
        ['dep', 'Deposits (USDC)'],
        ['liq', 'Liquidity (USDC)'],
        ['util', 'Utilization (%)'],
        ['apr', 'APR Today (%)'],
      ].map(function (l) {
        var o = $B.k === l[0]
        return {
          key: l[0],
          label: l[1],
          cls: 'lq-h' + (o ? ' is-on' : ''),
          arrow: o ? ($B.d < 0 ? '↓' : '↑') : '',
          pick: function () {
            s.setState({
              lqSort: {
                k: l[0],
                d: o ? -$B.d : -1,
              },
            })
          },
        }
      }),
      views: [
        ['vaults', 'Vaults'],
        ['analytics', 'Analytics'],
      ].map(function (l) {
        var o = (U.lqView || 'vaults') === l[0]
        return {
          ic: Vr[l[0]],
          label: l[1],
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              lqView: l[0],
              lqDD: null,
            })
          },
        }
      }),
      isVaults: (U.lqView || 'vaults') === 'vaults',
      isAnalytics: U.lqView === 'analytics',
      tabs: [
        ['deposits', 'My Deposits'],
        ['activity', 'My Activity'],
      ].map(function (l) {
        var o = jj === l[0]
        return {
          label: l[1],
          count:
            l[0] === 'deposits'
              ? String(
                  cn.lots.filter(function (B) {
                    return B.status !== 'withdrawn'
                  }).length,
                )
              : String(cn.log.length),
          cls: 'tab' + (o ? ' is-active' : ''),
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              lqTab: l[0],
              lqDock: !0,
            })
          },
        }
      }),
      isDeposits: jj === 'deposits',
      isActivity: jj === 'activity',
      isTraders: jj === 'traders',
      posF: [
        ['all', 'All'],
        ['locked', 'Locked'],
        ['unlocked', 'Unlocked'],
      ].map(function (l) {
        var o = yx === l[0]
        return {
          ic: Vr[l[0]],
          label: l[1],
          cls: 'mwc-opt' + (o ? ' is-on' : ''),
          pick: function () {
            s.setState({
              lqPosF: l[0],
            })
          },
        }
      }),
      lots: w1.rows,
      lotsPager: w1.pager,
      hasLots: bx.length > 0,
      noLots: bx.length === 0,
      myValue:
        Ya(
          vj
            .filter(function (l) {
              return l.kind !== 'done'
            })
            .reduce(function (l, o) {
              return l + o.valueNum
            }, 0),
        ) + '',
      log: L1.rows,
      logPager: L1.pager,
      hasLog: cn.log.length > 0,
      noLog: cn.log.length === 0,
      sheetOpen: !!fs,
      selTerms: pU.map(function (l) {
        var o = fs && fs.term === l
        return {
          label: l + 'D',
          cls: o ? 'is-active' : '',
          pressed: o ? 'true' : 'false',
          pick: function () {
            s.setState({
              lqSel: l,
            })
          },
        }
      }),
      dockOpen: U.lqDock !== !1,
      dockCls: 'dock lq-dock snap-card' + (U.lqDock === !1 ? ' is-closed' : ''),
      dockChevron: U.lqDock !== !1 ? 'm6 9 6 6 6-6' : 'm6 15 6-6 6 6',
      dockLabel: U.lqDock !== !1 ? 'Collapse your liquidity panel' : 'Expand your liquidity panel',
      toggleDock: function () {
        s.setState({
          lqDock: s.state.lqDock === !1,
        })
      },
      dockCount: String(
        cn.lots.filter(function (l) {
          return l.status !== 'withdrawn'
        }).length,
      ),
      logCount: String(cn.log.length),
      sheetTitle: fs ? 'Deposit to the ' + fs.term + '-Day Vault' : '',
      sheetRows: fs
        ? [
            ['APR, locked today', fs.apr.toFixed(2) + '%'],
            ['Unlocks on', Ti(fs.unlockAt) + ', in ' + fs.term + ' days'],
            ['Early exit', '10% now, falling evenly to 0% by unlock'],
            ['After unlock', 'Free to withdraw, stops earning'],
          ].map(function (l) {
            return {
              k: l[0],
              v: l[1],
            }
          })
        : [],
      amt: U.lqAmt || '',
      onAmt: function (l) {
        s.setState({
          lqAmt: l.target.value.replace(/[^0-9.]/g, ''),
        })
      },
      quick: [25, 50, 100].map(function (l) {
        return {
          label: l === 100 ? 'Max' : l + '%',
          pick: function () {
            s.setState({
              lqAmt: ((eQ * l) / 100).toFixed(2),
            })
          },
        }
      }),
      avail: 'Available ' + Ya(eQ) + ' USDC',
      estEarn: fs && Nr ? 'About ' + Ya((((Nr * fs.apr) / 100) * fs.term) / 365) + ' USDC earned by unlock' : '',
      hasEst: !!(fs && Nr),
      cta: Nr ? (Nr > eQ ? 'More than your balance' : 'Deposit ' + Ya(Nr) + ' USDC') : 'Enter an amount',
      ctaDis: !Nr || Nr > eQ,
      submit: function () {
        if (!(!fs || !Nr || Nr > eQ)) {
          var l = {
            id: 'lot' + Date.now(),
            term: fs.term,
            unlockAt: fs.unlockAt,
            apr: fs.apr,
            amount: Nr,
            at: fn,
            status: 'active',
          }
          ;(s.setState({
            lqSheet: null,
            lqAmt: '',
            lqTab: 'deposits',
            lqDock: !0,
            lq2: Object.assign({}, cn, {
              lots: [l].concat(cn.lots),
              log: [
                {
                  at: fn,
                  act: 'Deposit',
                  term: fs.term,
                  amt: Nr,
                  apr: fs.apr,
                  pen: 0,
                },
              ].concat(cn.log),
            }),
          }),
            Ee('Deposited ' + Ya(Nr) + ' USDC at ' + fs.apr.toFixed(2) + '% APR. Unlocks ' + Ti(fs.unlockAt) + '.'))
        }
      },
      closeSheet: function () {
        s.setState({
          lqSheet: null,
          lqExit: null,
        })
      },
      exitOpen: !!kl,
      exitTitle: kl ? 'Exit the ' + kl.vault + ' Early' : '',
      exitRows: kl
        ? [
            ['Value now', kl.value + ' USDC'],
            ['Penalty today', kl.penTxt],
            ['You receive', Ya(kl.valueNum * (1 - kl.pen / 100)) + ' USDC'],
            ['Unlocks on', kl.unlock],
          ].map(function (l) {
            return {
              k: l[0],
              v: l[1],
            }
          })
        : [],
      exitConfirm: function () {
        if (kl) {
          var l = kl.valueNum * (1 - kl.pen / 100)
          ;(s.setState({
            lqExit: null,
            lq2: Object.assign({}, cn, {
              lots: cn.lots.map(function (o) {
                return o.id === kl.id
                  ? Object.assign({}, o, {
                      status: 'withdrawn',
                      earned: kl.earnedNum,
                    })
                  : o
              }),
              log: [
                {
                  at: fn,
                  act: 'Early Exit',
                  term: kl.term,
                  amt: l,
                  apr: kl.aprNum,
                  pen: kl.valueNum - l,
                },
              ].concat(cn.log),
            }),
          }),
            Ee('Received ' + Ya(l) + ' USDC after the early exit penalty.'))
        }
      },
      usdc: logos.usdc || '',
    }
    ;((Ba.app = (function () {
      var l = U.lqmTab || 'vaults',
        o = U.lqmPF || 'all',
        B = function (q) {
          var Ke = Ya(q).split('.')
          return {
            whole: Ke[0],
            cents: '.' + Ke[1],
          }
        },
        Q = vj.filter(function (q) {
          return q.kind !== 'done'
        }),
        p = function (q) {
          return cn.lots.filter(function (Ke) {
            return Ke.id === q
          })[0]
        },
        c = Q.reduce(function (q, Ke) {
          return q + Ke.valueNum
        }, 0),
        v = Q.reduce(function (q, Ke) {
          return q + Ke.earnedNum
        }, 0),
        j = Q.filter(function (q) {
          return q.kind === 'free'
        }),
        b = j.reduce(function (q, Ke) {
          return q + Ke.valueNum
        }, 0),
        D = Q.filter(function (q) {
          return q.kind === 'locked'
        })
          .map(function (q) {
            return p(q.id)
          })
          .sort(function (q, Ke) {
            return q.unlockAt - Ke.unlockAt
          })[0],
        L = QF.slice().sort(function (q, Ke) {
          return Ke.apr - q.apr
        }),
        T = B(c),
        W = function (q) {
          return function () {
            var Ke = {}
            ;((Ke[q] = null), s.setState(Ke))
          }
        },
        S = function (q) {
          return function () {
            s.setState({
              lqmPick: null,
              lqmF: {
                t: q,
                st: 'amt',
              },
              lqmAmt: '',
              cpHov: null,
            })
          }
        },
        Y = function (q, Ke) {
          var Ta = Q.filter(function (Fs) {
              return Fs.term === q.term
            }),
            Ha = B(q.apr)
          return {
            tag: q.term + 'd',
            name: q.term + '-Day Vault',
            mine: Ta.length > 0,
            mineTxt: 'Yours',
            sub: 'Unlocks ' + Ti(q.unlockAt) + ', ' + (q.util * 100).toFixed(0) + '% used',
            whole: Ha.whole,
            cents: Ha.cents,
            open: Ke,
          }
        },
        de = function (q) {
          var Ke = p(q.id),
            Ta = Math.max(0, Math.ceil((Ke.unlockAt - fn) / Rs)),
            Ha = B(q.valueNum)
          return {
            id: q.id,
            tag: q.term + 'd',
            name: q.vault,
            st: q.kind === 'free' ? 'Unlocked' : 'Locked',
            stCls: 'lev lqm-st ' + (q.kind === 'free' ? 'free' : 'locked'),
            sub: q.deposited + ' at ' + q.apr + '%, ' + (q.kind === 'free' ? 'ready' : Ta + 'd left'),
            whole: Ha.whole,
            cents: Ha.cents,
            earned: q.earned,
            open: function () {
              s.setState({
                lqmLot: q.id,
                lqmLs: 'view',
              })
            },
          }
        },
        ue = Q.slice().sort(function (q, Ke) {
          return p(q.id).unlockAt - p(Ke.id).unlockAt
        }),
        J = ue.filter(function (q) {
          return o === 'all' || (o === 'locked' ? q.kind === 'locked' : q.kind === 'free')
        }),
        Ne = {
          Deposit: ['M12 5v14M6 13l6 6 6-6', 'dep'],
          Withdraw: ['M12 19V5M6 11l6-6 6 6', 'wd'],
          Unlock: ['M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2', 'unl'],
          'Early Exit': ['M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10', 'exit'],
        },
        ce = cn.log
          .filter(function (q) {
            return q.act
          })
          .map(function (q) {
            var Ke = Ne[q.act] || Ne.Deposit
            return {
              act: q.act,
              ic: Ke[0],
              icCls: 'ac-' + Ke[1],
              sub: q.term + '-Day Vault, ' + N1(q.at),
              amt: (q.act === 'Deposit' ? '+' : q.act === 'Unlock' ? '' : '−') + Ya(q.amt),
              amtCls: q.act === 'Deposit' ? 'up' : '',
              note: q.pen ? 'Penalty ' + Ya(q.pen) : q.apr ? q.apr.toFixed(2) + '% APR' : '',
            }
          }),
        Qe = [
          ['vaults', 'Vaults', Vr.vaults, QF.length],
          ['deposits', 'Deposits', Vr.locked, Q.length],
          ['activity', 'Activity', Vr.history, ce.length],
        ].map(function (q) {
          var Ke = l === q[0]
          return {
            label: q[1],
            ic: q[2],
            count: String(q[3]),
            cls: 'hb-pill' + (Ke ? ' is-on' : ''),
            pressed: Ke ? 'true' : 'false',
            pick: function () {
              s.setState({
                lqmTab: q[0],
              })
            },
          }
        }),
        ne = [
          ['all', 'All', ue.length],
          [
            'locked',
            'Locked',
            ue.filter(function (q) {
              return q.kind === 'locked'
            }).length,
          ],
          ['unlocked', 'Unlocked', j.length],
        ].map(function (q) {
          var Ke = o === q[0]
          return {
            label: q[1],
            count: String(q[2]),
            cls: 'pill' + (Ke ? ' is-active' : ''),
            pressed: Ke ? 'true' : 'false',
            pick: function () {
              s.setState({
                lqmPF: q[0],
              })
            },
          }
        }),
        We = l === 'vaults',
        Nt = l === 'deposits',
        Re = l === 'activity',
        K = Nt ? J.length === 0 : Re ? ce.length === 0 : !1,
        he = {
          whole: T.whole,
          cents: T.cents.slice(1),
          subA: Q.length ? un(v, 2) : '',
          subB: Q.length
            ? ' earned, ' + (b ? Ya(b) + ' USDC ready' : D ? 'next unlock ' + Ti(D.unlockAt) : 'nothing locked')
            : 'Earn up to ' + L[0].apr.toFixed(2) + '% APR on USDC',
          openPick: function () {
            s.setState({
              lqmPick: !0,
            })
          },
          wdDis: j.length === 0,
          openWA: function () {
            j.length &&
              s.setState({
                lqmWA: !0,
              })
          },
          goAnalytics: function () {
            s.setState({
              lqView: 'analytics',
              lqDD: null,
            })
          },
          tabs: Qe,
          pills: ne,
          isVaults: We,
          isDeposits: Nt,
          isActivity: Re,
          listLabel: We ? 'Vaults' : Nt ? 'Your deposits' : 'Your activity',
          vaults: L.map(function (q) {
            return Y(q, function () {
              s.setState({
                lqmV: q.term,
                lqmR: '90',
                cpHov: null,
              })
            })
          }),
          lots: J.map(de),
          log: ce,
          empty: K,
          emptyT: Nt ? (Q.length ? 'Nothing here' : 'No deposits yet') : 'No activity yet',
          emptyS: Nt
            ? Q.length
              ? 'Try another filter.'
              : 'Pick a vault to start earning.'
            : 'Your deposits and withdrawals show here.',
        },
        le = QF.filter(function (q) {
          return q.term === U.lqmV
        })[0]
      if (le) {
        var et = parseInt(U.lqmR || '90', 10),
          ot = le.aprH.slice(-et),
          Be = Q.filter(function (q) {
            return q.term === le.term
          }),
          Je = ot[ot.length - 1] - ot[0],
          jt = B(le.apr),
          Zt = Be.reduce(function (q, Ke) {
            return q + Ke.valueNum
          }, 0),
          He = Be.reduce(function (q, Ke) {
            return q + Ke.earnedNum
          }, 0)
        he.d = {
          open: !0,
          close: W('lqmV'),
          name: le.term + '-Day Vault',
          termTxt: le.term + ' days',
          whole: jt.whole,
          cents: jt.cents + '%',
          chgCls: Je >= 0 ? 'up' : 'down',
          chgTxt: (Je >= 0 ? '▲ ' : '▼ ') + Math.abs(Je).toFixed(2),
          chgSub:
            'in the past ' +
            {
              7: 'week',
              30: 'month',
              90: '3 months',
            }[et],
          ranges: Zx('lqmR', String(et)),
          chart: kj(
            'lqm-apr-' + le.term,
            ot,
            function (q) {
              return fn - (ot.length - 1 - q) * Rs
            },
            {
              noZero: !0,
              fmt: function (q) {
                return q.toFixed(2) + '%'
              },
            },
          ),
          hasMine: Be.length > 0,
          mine: Be.map(de),
          mineSub: Be.length + (Be.length === 1 ? ' deposit' : ' deposits') + ' in this vault',
          mineVal: Ya(Zt),
          mineEarn: un(He, 2),
          kv: [
            ['Term (days)', String(le.term)],
            ['Unlocks On', Ti(le.unlockAt), 'If you deposit today'],
            ['APR 30d Range (%)', le.aprLo.toFixed(2) + ' to ' + le.aprHi.toFixed(2)],
            ['Deposits (USDC)', os(le.deposits)],
            ['Free Liquidity (USDC)', os(le.deposits - le.alloc), 'Deposits not yet funding a trader'],
            ['Utilization (%)', (le.util * 100).toFixed(1)],
            [
              'Early Exit (%)',
              '10 to 0',
              'Leaving before unlock costs a penalty that falls evenly from 10% to 0% by the unlock date',
            ],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              info: q[2] || '',
              hasInfo: !!q[2],
            }
          }),
          deposit: S(le.term),
        }
      } else
        he.d = {
          open: !1,
        }
      he.pick = {
        open: !!U.lqmPick,
        close: W('lqmPick'),
        sub: 'From ' + L[L.length - 1].apr.toFixed(2) + '% to ' + L[0].apr.toFixed(2) + '% APR',
        rows: L.map(function (q) {
          return Y(q, S(q.term))
        }),
      }
      var Tt = U.lqmF,
        Yt = Tt
          ? QF.filter(function (q) {
              return q.term === Tt.t
            })[0]
          : null
      if (Tt && Yt) {
        var Ht = parseFloat(U.lqmAmt) || 0,
          La = (((Ht * Yt.apr) / 100) * Yt.term) / 365,
          Ga = Ht > eQ
        he.f = {
          open: !0,
          isAmt: Tt.st === 'amt',
          isReview: Tt.st === 'review',
          isDone: Tt.st === 'done',
          title: Tt.st === 'review' ? 'Review Deposit' : Tt.st === 'done' ? Yt.term + '-Day Vault' : 'Deposit',
          sub: Tt.st === 'done' ? 'Deposit complete' : Yt.term + '-Day Vault, ' + Yt.apr.toFixed(2) + '% APR',
          close: W('lqmF'),
          amt: U.lqmAmt || '',
          onAmt: function (q) {
            s.setState({
              lqmAmt: q.target.value.replace(/[^0-9.]/g, ''),
            })
          },
          quick: [25, 50, 75, 100].map(function (q) {
            return {
              label: q === 100 ? 'Max' : q + '%',
              pick: function () {
                s.setState({
                  lqmAmt: (Math.floor(eQ * q) / 100).toFixed(2),
                })
              },
            }
          }),
          avail: 'Available ' + Ya(eQ) + ' USDC in your trading balance',
          est: [
            ['APR Locked (%)', Yt.apr.toFixed(2)],
            ['Unlocks On', Ti(Yt.unlockAt)],
            ['Earned by Unlock (USDC)', Ht ? Ya(La) : '0.00', Ht ? 'up' : ''],
            ['Value at Unlock (USDC)', Ya(Ht + La)],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              cls: q[2] || '',
            }
          }),
          nextDis: !Ht || Ga,
          nextLabel: Ht ? (Ga ? 'More than your balance' : 'Review') : 'Enter an amount',
          next: function () {
            Ht &&
              !Ga &&
              s.setState({
                lqmF: {
                  t: Tt.t,
                  st: 'review',
                  ok: !1,
                },
              })
          },
          amtTxt: Ya(Ht),
          rev: [
            ['Vault', Yt.term + '-Day Vault'],
            ['APR Locked (%)', Yt.apr.toFixed(2)],
            ['Unlocks On', Ti(Yt.unlockAt)],
            ['Earned by Unlock (USDC)', Ya(La), 'up'],
            ['Value at Unlock (USDC)', Ya(Ht + La)],
            ['Early Exit (%)', '10 now, 0 at unlock'],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              cls: q[2] || '',
            }
          }),
          ackCls: 'lqm-ack' + (Tt.ok ? ' is-on' : ''),
          ackStr: Tt.ok ? 'true' : 'false',
          ackTxt: 'I understand this USDC is locked until ' + Ti(Yt.unlockAt) + ', and leaving early costs up to 10%.',
          ack: function () {
            s.setState({
              lqmF: Object.assign({}, Tt, {
                ok: !Tt.ok,
              }),
            })
          },
          back: function () {
            s.setState({
              lqmF: {
                t: Tt.t,
                st: 'amt',
              },
            })
          },
          confDis: !Tt.ok || !Ht || Ga,
          confirm: function () {
            if (!(!Tt.ok || !Ht || Ga)) {
              var q = {
                id: 'lot' + Date.now(),
                term: Yt.term,
                unlockAt: Yt.unlockAt,
                apr: Yt.apr,
                amount: Ht,
                at: fn,
                status: 'active',
              }
              s.setState({
                lqmAmt: '',
                lqmF: {
                  t: Tt.t,
                  st: 'done',
                  res: {
                    amt: Ht,
                    apr: Yt.apr,
                    unlockAt: Yt.unlockAt,
                  },
                },
                lq2: Object.assign({}, cn, {
                  lots: [q].concat(cn.lots),
                  log: [
                    {
                      at: fn,
                      act: 'Deposit',
                      term: Yt.term,
                      amt: Ht,
                      apr: Yt.apr,
                      pen: 0,
                    },
                  ].concat(cn.log),
                }),
              })
            }
          },
          doneTxt: Tt.res
            ? Ya(Tt.res.amt) + ' USDC locked at ' + Tt.res.apr.toFixed(2) + '% APR until ' + Ti(Tt.res.unlockAt) + '.'
            : '',
          view: function () {
            s.setState({
              lqmF: null,
              lqmV: null,
              lqmTab: 'deposits',
              lqmPF: 'all',
            })
          },
        }
      } else
        he.f = {
          open: !1,
        }
      var bt = Q.filter(function (q) {
        return q.id === U.lqmLot
      })[0]
      if (bt) {
        var Ja = p(bt.id),
          mn = U.lqmLs || 'view',
          ze = Math.min(Ja.term, Math.max(0, Math.floor((fn - Ja.at) / Rs))),
          Ft = Math.max(0, Math.ceil((Ja.unlockAt - fn) / Rs)),
          Gt = bt.valueNum * (1 - bt.pen / 100),
          Te = bt.valueNum - Gt,
          Ze = bt.kind === 'free',
          $t = function () {
            ;(bt.withdraw(),
              s.setState({
                lqmLot: null,
                lqmLs: null,
              }))
          }
        he.l = {
          open: !0,
          close: W('lqmLot'),
          name: bt.vault,
          st: Ze ? 'Unlocked' : 'Locked',
          stCls: 'lev lqm-st ' + (Ze ? 'free' : 'locked'),
          sub: 'Deposited ' + bt.on,
          isView: mn === 'view',
          isWd: mn === 'wd',
          isExit: mn === 'exit',
          isFree: Ze,
          isLocked: !Ze,
          value: bt.value,
          earned: bt.earned + ' earned',
          progL: 'Day ' + ze + ' of ' + Ja.term,
          progR: Ze ? 'Unlocked' : Ft + (Ft === 1 ? ' day left' : ' days left'),
          progW: ((ze / Ja.term) * 100).toFixed(1),
          rows: [
            ['Deposited (USDC)', bt.deposited],
            ['Entry APR (%)', bt.apr],
            ['Unlocks On', bt.unlock],
            ['Early Exit Today (%)', Ze ? '0' : bt.pen.toFixed(2)],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              cls: '',
            }
          }),
          wdLabel: 'Withdraw ' + bt.value + ' USDC',
          goWd: function () {
            s.setState({
              lqmLs: 'wd',
            })
          },
          lockDis: !0,
          lockLabel: 'Unlocks in ' + Ft + 'd',
          goExit: function () {
            s.setState({
              lqmLs: 'exit',
            })
          },
          back: function () {
            s.setState({
              lqmLs: 'view',
            })
          },
          wdRows: [
            ['Deposited (USDC)', bt.deposited],
            ['Earned (USDC)', bt.earned, 'up'],
            ['Entry APR (%)', bt.apr],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              cls: q[2] || '',
            }
          }),
          withdraw: $t,
          get: Ya(Gt),
          penTxt: '−' + Ya(Te) + ' penalty',
          exitRows: [
            ['Value Now (USDC)', bt.value],
            ['Penalty Today (%)', bt.pen.toFixed(2)],
            ['Penalty (USDC)', Ya(Te), 'down'],
            ['Unlocks On', bt.unlock],
          ].map(function (q) {
            return {
              k: q[0],
              v: q[1],
              cls: q[2] || '',
            }
          }),
          waitTxt: 'Wait ' + Ft + (Ft === 1 ? ' day' : ' days') + ' to receive the full value with no penalty.',
          exit: function () {
            ;(s.setState({
              lqmLot: null,
              lqmLs: null,
              lq2: Object.assign({}, cn, {
                lots: cn.lots.map(function (q) {
                  return q.id === bt.id
                    ? Object.assign({}, q, {
                        status: 'withdrawn',
                        earned: bt.earnedNum,
                      })
                    : q
                }),
                log: [
                  {
                    at: fn,
                    act: 'Early Exit',
                    term: bt.term,
                    amt: Gt,
                    apr: bt.aprNum,
                    pen: Te,
                  },
                ].concat(cn.log),
              }),
            }),
              Ee('Received ' + Ya(Gt) + ' USDC after the early exit penalty.'))
          },
        }
      } else
        he.l = {
          open: !1,
        }
      return (
        (he.wa = {
          open: !!U.lqmWA && j.length > 0,
          close: W('lqmWA'),
          sub: j.length + (j.length === 1 ? ' deposit' : ' deposits') + ' ready',
          total: Ya(b),
          rows: j.map(de),
          confirm: function () {
            ;(s.setState({
              lqmWA: null,
              lq2: Object.assign({}, cn, {
                lots: cn.lots.map(function (q) {
                  var Ke = j.filter(function (Ta) {
                    return Ta.id === q.id
                  })[0]
                  return Ke
                    ? Object.assign({}, q, {
                        status: 'withdrawn',
                        earned: Ke.earnedNum,
                      })
                    : q
                }),
                log: j
                  .map(function (q) {
                    return {
                      at: fn,
                      act: 'Withdraw',
                      term: q.term,
                      amt: q.valueNum,
                      apr: q.aprNum,
                      pen: 0,
                    }
                  })
                  .concat(cn.log),
              }),
            }),
              Ee('Withdrew ' + Ya(b) + ' USDC to your trading balance.'))
          },
        }),
        he
      )
    })()),
      (function () {
        var l = U.lqVF || 0,
          o = l
            ? QF.filter(function (z) {
                return z.term === l
              })
            : QF
        o.length || (o = QF)
        for (
          var B =
              o.reduce(function (z, Ae) {
                return z + Ae.deposits
              }, 0) || 1,
            Q =
              {
                '30D': 30,
                '60D': 60,
                '90D': 90,
              }[U.lqRange || '90D'] || 90,
            p = rs - Q,
            c = o.reduce(function (z, Ae) {
              return z + Ae.alloc
            }, 0),
            v =
              o.reduce(function (z, Ae) {
                return z + Ae.apr * Ae.deposits
              }, 0) / B,
            j = o.reduce(function (z, Ae) {
              return z + (Ae.deposits * Math.min(30, Ae.term)) / Ae.term
            }, 0),
            b = [],
            D = 0;
          D < rs;
          D++
        )
          b.push(
            o.reduce(function (z, Ae) {
              return z + Ae.depH[D]
            }, 0),
          )
        var L = (b[rs - 1] / b[rs - 31] - 1) * 100,
          T = Math.max.apply(null, b.slice(p)) * 1.08,
          W = new Array(rs).fill(0),
          S = function (z) {
            return ((z - p) / (Q - 1)) * 1e3
          },
          Y = function (z) {
            return 262 - (z / T) * 248
          },
          de = o.map(function (z) {
            for (var Ae = '', xt = '', sn = p; sn < rs; sn++)
              Ae += (sn > p ? 'L' : 'M') + S(sn).toFixed(1) + ' ' + Y(W[sn] + z.depH[sn]).toFixed(1)
            for (var ln = rs - 1; ln >= p; ln--) xt += 'L' + S(ln).toFixed(1) + ' ' + Y(W[ln]).toFixed(1)
            for (var yo = Ae, bo = 0; bo < rs; bo++) W[bo] += z.depH[bo]
            return {
              d: Ae + xt + 'Z',
              line: yo,
              color: Mr[z.term],
            }
          }),
          ue = ''
        b.slice(-60).forEach(function (z, Ae, xt) {
          var sn = Math.min.apply(null, xt),
            ln = Math.max.apply(null, xt)
          ue +=
            (Ae ? 'L' : 'M') + ((Ae / 59) * 100).toFixed(1) + ' ' + (22 - ((z - sn) / (ln - sn || 1)) * 18).toFixed(1)
        })
        for (var J = [], Ne = 0; Ne < 24; Ne++) {
          var ce = new Date(fn)
          ;(ce.setUTCDate(1), ce.setUTCMonth(ce.getUTCMonth() + Ne))
          var Qe = new Date(ce.getTime())
          ;(Qe.setUTCMonth(Qe.getUTCMonth() + 1),
            J.push({
              start: ce.getTime(),
              end: Qe.getTime(),
              label:
                KB[ce.getUTCMonth()] +
                (ce.getUTCMonth() === 0 || Ne === 0 ? ' ' + String(ce.getUTCFullYear()).slice(2) : ''),
              stack: {},
            }))
        }
        J.forEach(function (z) {
          o.forEach(function (Ae) {
            var xt = Math.max(fn, z.start),
              sn = Math.min(fn + Ae.term * Rs, z.end)
            sn > xt && (z.stack[Ae.term] = (Ae.deposits * ((sn - xt) / Rs)) / Ae.term)
          })
        })
        var ne =
            Math.max.apply(
              null,
              J.map(function (z) {
                return pU.reduce(function (Ae, xt) {
                  return Ae + (z.stack[xt] || 0)
                }, 0)
              }),
            ) * 1.1,
          We = 1e3 / 24,
          Nt = []
        J.forEach(function (z, Ae) {
          var xt = 262
          pU.forEach(function (sn) {
            var ln = z.stack[sn] || 0
            if (ln) {
              var yo = (ln / ne) * 248
              ;(Nt.push({
                k: Ae,
                x: (Ae * We + We * 0.16).toFixed(1),
                y: (xt - yo).toFixed(1),
                w: (We * 0.68).toFixed(1),
                h: yo.toFixed(1),
                color: Mr[sn],
              }),
                (xt -= yo))
            }
          })
        })
        var Re = J.filter(function (z, Ae) {
            return Ae % 4 === 0
          }).map(function (z, Ae) {
            return {
              x: (Ae * 4 * We + We / 2) / 10,
              label: z.label,
            }
          }),
          K =
            Math.min.apply(
              null,
              o.map(function (z) {
                return Math.min.apply(null, z.aprH.slice(p))
              }),
            ) - 0.5,
          he =
            Math.max.apply(
              null,
              o.map(function (z) {
                return Math.max.apply(null, z.aprH.slice(p))
              }),
            ) + 0.5,
          le = function (z) {
            return 262 - ((z - K) / (he - K)) * 240
          },
          et = o.map(function (z) {
            for (var Ae = '', xt = p; xt < rs; xt++)
              Ae += (xt > p ? 'L' : 'M') + S(xt).toFixed(1) + ' ' + le(z.aprH[xt]).toFixed(1)
            return {
              d: Ae,
              color: Mr[z.term],
            }
          }),
          ot = [0, 0.5, 1].map(function (z) {
            var Ae = K + (he - K) * z
            return {
              y: (le(Ae) / 2.8).toFixed(2),
              label: Ae.toFixed(0) + '%',
            }
          }),
          Be = [0, 0.33, 0.66, 1].map(function (z) {
            var Ae = T * z
            return {
              y: (Y(Ae) / 2.8).toFixed(2),
              label: '$' + os(Ae),
            }
          }),
          Je = [p, p + Math.round((Q - 1) / 3), p + Math.round(((Q - 1) * 2) / 3), rs - 1].map(function (z, Ae) {
            return {
              x: (S(z) / 10).toFixed(2),
              label: N1(fn - (rs - 1 - z) * Rs),
              cls: Ae === 0 ? 'first' : Ae === 3 ? 'last' : '',
            }
          }),
          jt = U.lqHov || {},
          Zt = function (z, Ae) {
            return {
              move: function (xt) {
                var sn = xt.currentTarget.getBoundingClientRect(),
                  ln = Math.max(0, Math.min(0.9999, (xt.clientX - sn.left) / sn.width)),
                  yo = Ae(ln),
                  bo = s.state.lqHov || {}
                ;(bo.c !== z || bo.i !== yo) &&
                  s.setState({
                    lqHov: {
                      c: z,
                      i: yo,
                    },
                  })
              },
              leave: function (xt) {
                ;(xt && xt.pointerType === 'touch') ||
                  s.setState({
                    lqHov: null,
                  })
              },
            }
          },
          He = function (z) {
            return p + Math.round(z * (Q - 1))
          },
          Tt = function (z, Ae, xt) {
            var sn = S(z) / 10
            return {
              show: !0,
              left: sn.toFixed(2),
              side: sn > 45 ? 'side-l' : 'side-r',
              date: Ti(fn - (rs - 1 - z) * Rs),
              total: xt,
              rows: Ae,
            }
          },
          Yt = jt.c === 'dep' ? jt.i : null,
          Ht = jt.c === 'apr' ? jt.i : null,
          La = jt.c === 'unl' ? jt.i : null
        ;((Ba.hist = Object.assign(
          {
            areas: de,
            yTicks: Be,
            xTicks: Je,
            tip:
              Yt == null
                ? {
                    show: !1,
                  }
                : Tt(
                    Yt,
                    o
                      .map(function (z) {
                        return {
                          name: z.term + '-Day Vault',
                          color: Mr[z.term],
                          raw: z.depH[Yt],
                          val: '$' + os(z.depH[Yt]),
                        }
                      })
                      .sort(function (z, Ae) {
                        return Ae.raw - z.raw
                      }),
                    '$' + os(b[Yt]),
                  ),
          },
          Zt('dep', He),
        )),
          (Ba.curve = Object.assign(
            {
              lines: et,
              xTicks: Je,
              yTicks: ot,
              dots: [],
              tip:
                Ht == null
                  ? {
                      show: !1,
                    }
                  : Tt(
                      Ht,
                      o
                        .map(function (z) {
                          return {
                            name: z.term + '-Day Vault',
                            color: Mr[z.term],
                            raw: z.aprH[Ht],
                            val: z.aprH[Ht].toFixed(2) + '%',
                          }
                        })
                        .sort(function (z, Ae) {
                          return Ae.raw - z.raw
                        }),
                      'Entry APR',
                    ),
            },
            Zt('apr', He),
          )))
        var Ga = {
          show: !1,
        }
        if (La != null) {
          var bt = J[La],
            Ja = pU.reduce(function (z, Ae) {
              return z + (bt.stack[Ae] || 0)
            }, 0),
            mn = ((La + 0.5) * We) / 10,
            ze = new Date(bt.start)
          Ga = {
            show: !0,
            left: mn.toFixed(2),
            side: mn > 40 ? 'side-l' : 'side-r',
            date: KB[ze.getUTCMonth()] + ' ' + ze.getUTCFullYear(),
            total: Ja ? '$' + os(Ja) : 'Nothing unlocks',
            rows: pU
              .filter(function (z) {
                return bt.stack[z]
              })
              .map(function (z) {
                return {
                  name: z + '-Day Vault',
                  color: Mr[z],
                  val: '$' + os(bt.stack[z]),
                }
              }),
          }
        }
        ;((Ba.unlocks = Object.assign(
          {
            bars: Nt.map(function (z) {
              return Object.assign({}, z, {
                op: La == null || z.k === La ? '1' : '0.3',
              })
            }),
            xTicks: Re,
            tip: Ga,
            hasBand: La != null,
            bandX: La == null ? '0' : (La * We).toFixed(1),
            bandW: We.toFixed(1),
          },
          Zt('unl', function (z) {
            return Math.floor(z * 24)
          }),
        )),
          (Ba.kpis = [
            {
              info: 'All USDC deposited across the five vaults',
              k: 'Total Deposits',
              v: '$' + os(B),
              sub: (L >= 0 ? '▲ ' : '▼ ') + Math.abs(L).toFixed(2) + '% from 30d ago',
              subCls: L >= 0 ? 'up' : 'down',
              spark: ue,
              hasSpark: !0,
            },
            {
              info: 'Deposits not yet allocated to funded traders',
              k: 'Available Liquidity',
              v: '$' + os(B - c),
              sub: ((1 - c / B) * 100).toFixed(1) + '% of deposits',
              subCls: '',
              hasSpark: !1,
            },
            {
              info: 'Capital currently allocated to funded accounts',
              k: 'Funding Traders',
              v: '$' + os(c),
              sub: ((c / B) * 100).toFixed(1) + '% utilization',
              subCls: '',
              hasSpark: !1,
            },
            {
              info: 'APR across all vaults, weighted by deposits',
              k: 'Average APR',
              v: v.toFixed(2) + '%',
              sub: 'Weighted by deposits',
              subCls: '',
              hasSpark: !1,
            },
            {
              info: 'Deposits that reach their unlock date in the next 30 days',
              k: 'Unlocking in 30 Days',
              v: '$' + os(j),
              sub: ((j / B) * 100).toFixed(1) + '% of deposits',
              subCls: '',
              hasSpark: !1,
            },
            {
              info: 'Evaluation fees and profit share paid to vault depositors in the last 30 days',
              k: 'Paid to LPs, 30d',
              v: '$' + os((65500 * B) / (yf || 1)),
              sub: 'Fees and profit share',
              subCls: '',
              hasSpark: !1,
            },
          ]))
        var Ft = l ? l + '-Day Vault' : 'all vaults',
          Gt = 'last ' + Q + ' days'
        ;((Ba.kpis4 = [
          Ba.kpis[0],
          Object.assign({}, Ba.kpis[1], {
            sub: '$' + os(c) + ' funding traders, ' + ((c / B) * 100).toFixed(1) + '% utilization',
          }),
          Ba.kpis[3],
          Ba.kpis[5],
        ]),
          (Ba.hist.sub = 'Daily, ' + Gt + ', ' + Ft),
          (Ba.hist.hl = '$' + os(b[rs - 1])),
          (Ba.hist.hlSub = 'deposited today'),
          (Ba.curve.sub = 'Daily, ' + Gt + ', ' + Ft),
          (Ba.curve.hl = v.toFixed(2) + '%'),
          (Ba.curve.hlSub = 'weighted entry APR today'),
          (Ba.unlocks.sub = 'Monthly, next 24 months, ' + Ft),
          (Ba.unlocks.hl = '$' + os(j)),
          (Ba.unlocks.hlSub = 'unlocking in the next 30 days'))
        var Te = [
          ['30D', 'Last 30 days', '30D'],
          ['60D', 'Last 60 days', '60D'],
          ['90D', 'Last 90 days', '90D'],
        ]
        ;((Ba.F = Hp(
          'liq',
          [
            {
              id: 'range',
              label: 'Range',
              val: U.lqRange || '90D',
              def: '90D',
              opts: Te.map(function (z) {
                return {
                  v: z[0],
                  label: z[1],
                  tag: z[2],
                  short: z[0],
                }
              }),
              set: function (z) {
                return {
                  lqRange: z,
                  lqHov: null,
                }
              },
            },
            {
              id: 'vault',
              label: 'Vault',
              val: l,
              def: 0,
              opts: [
                {
                  v: 0,
                  label: 'All vaults',
                  short: 'All',
                  m: 'All vaults',
                },
              ].concat(
                pU.map(function (z) {
                  return {
                    v: z,
                    label: z + '-Day Vault',
                    short: z + 'D',
                    m: z + '-Day',
                  }
                }),
              ),
              set: function (z) {
                return {
                  lqVF: z,
                  lqHov: null,
                }
              },
            },
          ],
          {
            csv: function () {
              for (
                var z = [
                    ['Date']
                      .concat(
                        o.map(function (xt) {
                          return xt.term + '-Day Vault (USDC)'
                        }),
                      )
                      .join(','),
                  ],
                  Ae = p;
                Ae < rs;
                Ae++
              )
                z.push(
                  [Ti(fn - (rs - 1 - Ae) * Rs)]
                    .concat(
                      o.map(function (xt) {
                        return Math.round(xt.depH[Ae])
                      }),
                    )
                    .join(','),
                )
              try {
                navigator.clipboard.writeText(
                  z.join(`
`),
                )
              } catch {}
              Ee('Deposits for ' + Q + ' days copied to the clipboard.')
            },
            csvLabel: 'Copy deposit data as CSV',
          },
        )),
          (Ba.legend = pU.map(function (z) {
            return {
              name: z + '-Day',
              color: Mr[z],
            }
          })))
        for (
          var Ze = createSeededRandom(hashString('funded-population')),
            $t = [],
            q = 420,
            Ke = [1e4, 25e3, 5e4, 1e5],
            Ta = [0.42, 0.3, 0.18, 0.1],
            Ha = 0;
          Ha < q;
          Ha++
        ) {
          var Fs = (Ze() + Ze() + Ze() + Ze() - 2) * 1.73,
            Us = Math.max(-0.1, Math.min(0.13, 0.009 + Fs * 0.034)),
            Vs = Ze(),
            A = Vs < Ta[0] ? Ke[0] : Vs < Ta[0] + Ta[1] ? Ke[1] : Vs < 0.9 ? Ke[2] : Ke[3]
          $t.push({
            ret: Us,
            size: A,
            usd: Us * A,
            dd: Us < 0 ? Math.min(1, -Us / 0.1) : Ze() * 0.3,
          })
        }
        for (var fe = -10, At = 2, ba = 11, ae = [], Ie = 0; Ie < ba; Ie++)
          ae.push({
            lo: fe + Ie * At,
            hi: fe + (Ie + 1) * At,
            n: 0,
            cap: 0,
            usd: 0,
          })
        $t.forEach(function (z) {
          var Ae = Math.min(ba - 1, Math.max(0, Math.floor((z.ret * 100 - fe) / At))),
            xt = ae[Ae]
          ;(xt.n++, (xt.cap += z.size), (xt.usd += z.usd))
        })
        var ra =
            Math.max.apply(
              null,
              ae.map(function (z) {
                return z.n
              }),
            ) * 1.12,
          Un = 1e3 / ba,
          pt = jt.c === 'dist' ? jt.i : null,
          Wt = function (z) {
            return (z >= 0 ? '+' : '−') + formatCompact(Math.abs(z))
          },
          Xa = $t.reduce(function (z, Ae) {
            return z + Ae.usd
          }, 0),
          Ri = $t.filter(function (z) {
            return z.ret > 0
          }).length,
          tl = $t
            .map(function (z) {
              return z.ret
            })
            .sort(function (z, Ae) {
              return z - Ae
            }),
          ri = tl[Math.floor(tl.length / 2)],
          Mo = $t.filter(function (z) {
            return z.dd >= 0.75
          }).length,
          zs = {
            show: !1,
          }
        if (pt != null) {
          var oa = ae[pt],
            ds = ((pt + 0.5) * Un) / 10
          zs = {
            show: !0,
            left: ds.toFixed(2),
            side: ds > 50 ? 'side-l' : 'side-r',
            date: (oa.lo > 0 ? '+' : '') + oa.lo + ' to ' + (oa.hi > 0 ? '+' : '') + oa.hi + '% return',
            total: oa.n + ' traders',
            rows: [
              {
                name: 'Share of traders',
                color: oa.lo >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
                val: ((oa.n / q) * 100).toFixed(1) + '%',
              },
              {
                name: 'Capital funded (USD)',
                color: 'var(--text-3)',
                val: formatCompact(oa.cap),
              },
              {
                name: 'PnL (USD)',
                color: oa.lo >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
                val: Wt(oa.usd),
              },
            ],
          }
        }
        Ba.dist = Object.assign(
          {
            bars: ae.map(function (z, Ae) {
              var xt = (z.n / ra) * 248
              return {
                x: (Ae * Un + Un * 0.12).toFixed(1),
                y: (262 - xt).toFixed(1),
                w: (Un * 0.76).toFixed(1),
                h: Math.max(0.5, xt).toFixed(1),
                color: z.lo >= 0 ? 'var(--c-up)' : 'var(--c-dn)',
                op: pt == null || pt === Ae ? '0.9' : '0.3',
              }
            }),
            zeroX: (((0 - fe) / At) * Un).toFixed(1),
            xTicks: [-8, -4, 0, 4, 8, 12].map(function (z) {
              return {
                x: ((((z - fe) / At) * Un) / 10).toFixed(2),
                label: (z > 0 ? '+' : '') + z + '%',
                cls: z === 12 ? 'last' : '',
              }
            }),
            yTicks: [0, 0.5, 1].map(function (z) {
              return {
                y: ((262 - z * 248) / 2.8).toFixed(2),
                label: String(Math.round(ra * z)),
              }
            }),
            stats: [
              ['Net PnL (USD)', Wt(Xa), Xa >= 0 ? 'up' : 'down', 'Profit minus losses across all funded accounts'],
              [
                'In Profit (%)',
                ((Ri / q) * 100).toFixed(1),
                'up',
                'Share of funded accounts above their starting balance',
              ],
              [
                'Median Return (%)',
                (ri >= 0 ? '+' : '−') + Math.abs(ri * 100).toFixed(2),
                ri >= 0 ? 'up' : 'down',
                'The middle return: half of traders are above it, half below',
              ],
              ['Near Max Loss', String(Mo), 'down', 'Accounts that have used 75% or more of their 10% maximum loss'],
            ].map(function (z) {
              return {
                k: z[0],
                v: z[1],
                cls: z[2],
                info: z[3],
              }
            }),
            tip: zs,
            hasBand: pt != null,
            bandX: pt == null ? '0' : (pt * Un).toFixed(1),
            bandW: Un.toFixed(1),
            count: String(q),
          },
          Zt('dist', function (z) {
            return Math.floor(z * ba)
          }),
        )
        var pn = 12,
          oi = {
            1e4: '#7ea0ff',
            25e3: '#4fd1b8',
            5e4: '#e5b75a',
            1e5: '#b49cff',
          },
          ge = createSeededRandom(hashString('funded-months')),
          Ce = [],
          vn = {}
        Ke.forEach(function (z) {
          vn[z] = 0
        })
        for (var jn = pn - 1; jn >= 0; jn--) {
          var Fi = new Date(fn)
          ;(Fi.setUTCDate(1), Fi.setUTCMonth(Fi.getUTCMonth() - jn))
          var Tl = 1 + (pn - jn) * 0.12,
            hF = 0,
            No = 0,
            re = {}
          ;(Ke.forEach(function (z, Ae) {
            var xt = Math.max(0, Math.round([7, 5, 3, 1.4].at(Ae) * Tl * (0.6 + ge() * 0.8)))
            ;((re[z] = xt * z), (vn[z] += xt * z), (hF += xt * z), (No += xt))
          }),
            Ce.push({
              start: Fi.getTime(),
              cum: Object.assign({}, vn),
              newBy: re,
              total: hF,
              count: No,
            }))
        }
        Ce.forEach(function (z) {
          z.cumTot = Ke.reduce(function (Ae, xt) {
            return Ae + z.cum[xt]
          }, 0)
        })
        var st = Ce[pn - 1].cumTot * 1.1,
          Sa = function (z) {
            return (z / (pn - 1)) * 1e3
          },
          Rn = function (z) {
            return 262 - (z / st) * 248
          },
          Sr = new Array(pn).fill(0),
          Jc = Ke.map(function (z) {
            for (var Ae = '', xt = '', sn = 0; sn < pn; sn++)
              Ae += (sn ? 'L' : 'M') + Sa(sn).toFixed(1) + ' ' + Rn(Sr[sn] + Ce[sn].cum[z]).toFixed(1)
            for (var ln = pn - 1; ln >= 0; ln--) xt += 'L' + Sa(ln).toFixed(1) + ' ' + Rn(Sr[ln]).toFixed(1)
            for (var yo = Ae, bo = 0; bo < pn; bo++) Sr[bo] += Ce[bo].cum[z]
            return {
              d: Ae + xt + 'Z',
              line: yo,
              color: oi[z],
            }
          }),
          fU = jt.c === 'fund' ? jt.i : null,
          j0 = {
            show: !1,
          }
        if (fU != null) {
          var Td = Ce[fU],
            x0 = new Date(Td.start),
            oQ = Sa(fU) / 10
          j0 = {
            show: !0,
            left: oQ.toFixed(2),
            side: oQ > 50 ? 'side-l' : 'side-r',
            date: KB[x0.getUTCMonth()] + ' ' + x0.getUTCFullYear(),
            total: formatCompact(Td.cumTot) + ' total',
            rows: Ke.slice()
              .reverse()
              .map(function (z) {
                return {
                  name: formatCompact(z) + ' accounts',
                  color: oi[z],
                  val: formatCompact(Td.cum[z]),
                }
              })
              .concat([
                {
                  name: 'Funded this month',
                  color: 'var(--text-3)',
                  val: '+' + formatCompact(Td.total),
                },
                {
                  name: 'Accounts this month',
                  color: 'var(--text-3)',
                  val: String(Td.count),
                },
              ]),
          }
        }
        ;((Ba.funded = Object.assign(
          {
            areas: Jc,
            tip: j0,
            xTicks: Ce.map(function (z, Ae) {
              var xt = new Date(z.start)
              return Ae % 2 === 0 || Ae === pn - 1
                ? {
                    x: (Sa(Ae) / 10).toFixed(2),
                    label:
                      KB[xt.getUTCMonth()] +
                      (xt.getUTCMonth() === 0 || Ae === 0 ? ' ' + String(xt.getUTCFullYear()).slice(2) : ''),
                    cls: Ae === 0 ? 'first' : Ae === pn - 1 ? 'last' : '',
                  }
                : null
            }).filter(Boolean),
            yTicks: [0, 0.33, 0.66, 1].map(function (z) {
              return {
                y: ((262 - z * 248) / 2.8).toFixed(2),
                label: formatCompact(st * z),
              }
            }),
            legend: Ke.map(function (z) {
              return {
                name: formatCompact(z) + ' accounts',
                color: oi[z],
              }
            }),
            totalYear: formatCompact(Ce[pn - 1].cumTot),
            countYear: String(
              Ce.reduce(function (z, Ae) {
                return z + Ae.count
              }, 0),
            ),
            hasDot: fU != null,
            dotX: fU == null ? '0' : Sa(fU).toFixed(1),
          },
          Zt('fund', function (z) {
            return Math.round(z * (pn - 1))
          }),
        )),
          (Ba.funded.sub = 'Cumulative, last 12 months, by account size'),
          (Ba.funded.hl = '$' + formatCompact(Ce[pn - 1].cumTot)),
          (Ba.funded.hlSub =
            'funded across ' +
            Ce.reduce(function (z, Ae) {
              return z + Ae.count
            }, 0) +
            ' accounts'),
          (Ba.dist.sub = q + ' funded accounts by return since funding'))
        for (var g0 = [], em = 0; em < rs; em++) g0.push(fn - (rs - 1 - em) * Rs)
        var fg = function (z) {
          return '$' + os(z)
        }
        Ba.cards = [
          Cn({
            id: 'lq-dep',
            snap: 'liquidity-deposits',
            title: 'Deposits by Vault (USDC)',
            sub: 'USDC held in each vault over the last 90 days.',
            series: o.map(function (z) {
              return {
                name: z.term + '-Day Vault',
                color: Mr[z.term],
                data: z.depH,
              }
            }),
            dates: g0,
            grans: ['d', 'w'],
            agg: 'last',
            fmt: fg,
          }),
          Cn({
            id: 'lq-apr',
            snap: 'liquidity-apr-curve',
            kind: 'lines',
            title: 'Entry APR by Day (%)',
            sub: 'The APR a new deposit locks in, by the day it entered.',
            series: o.map(function (z) {
              return {
                name: z.term + '-Day Vault',
                color: Mr[z.term],
                data: z.aprH,
              }
            }),
            dates: g0,
            grans: ['d', 'w'],
            agg: 'avg',
            zeroBase: !1,
            fmt: function (z) {
              return z.toFixed(2) + '%'
            },
            fmtAxis: function (z) {
              return z.toFixed(0) + '%'
            },
          }),
          Cn({
            id: 'lq-unl',
            snap: 'liquidity-unlocks',
            title: 'Unlock Schedule (USDC)',
            sub: 'Deposits reaching their unlock date each month, next 24 months.',
            series: pU.map(function (z) {
              return {
                name: z + '-Day Vault',
                color: Mr[z],
                data: J.map(function (Ae) {
                  return Ae.stack[z] || 0
                }),
              }
            }),
            dates: J.map(function (z) {
              return z.start
            }),
            grans: ['m'],
            agg: 'sum',
            fmt: fg,
          }),
          Cn({
            id: 'lq-fund',
            snap: 'liquidity-funded-over-time',
            title: 'Capital Funded (USD)',
            sub: 'Cumulative capital given to funded traders, by account size.',
            series: Ke.map(function (z) {
              return {
                name: formatCompact(z) + ' accounts',
                color: oi[z],
                data: Ce.map(function (Ae) {
                  return Ae.cum[z]
                }),
              }
            }),
            dates: Ce.map(function (z) {
              return z.start
            }),
            grans: ['m'],
            agg: 'last',
            fmt: function (z) {
              return '$' + formatCompact(z)
            },
          }),
        ]
        var tm = U.lqMV || 'dep',
          xM = function (z) {
            return z.reduce(function (Ae, xt) {
              return Ae + xt
            }, 0)
          },
          Vj = function (z, Ae) {
            var xt =
                Math.max.apply(
                  null,
                  z.map(function (ln) {
                    return ln.raw
                  }),
                ) || 1,
              sn =
                xM(
                  z.map(function (ln) {
                    return ln.raw
                  }),
                ) || 1
            return z
              .sort(function (ln, yo) {
                return yo.raw - ln.raw
              })
              .map(function (ln) {
                return {
                  name: ln.name,
                  color: ln.color,
                  v: Ae(ln.raw),
                  share: ln.share != null ? ln.share : ((ln.raw / sn) * 100).toFixed(1) + '%',
                  w: ((ln.raw / xt) * 100).toFixed(1),
                }
              })
          },
          gM = Vj(
            o.map(function (z) {
              return {
                name: z.term + '-Day Vault',
                color: Mr[z.term],
                raw: z.deposits,
              }
            }),
            os,
          ),
          fM = Vj(
            o.map(function (z) {
              return {
                name: z.term + '-Day Vault',
                color: Mr[z.term],
                raw: (z.deposits * Math.min(30, z.term)) / z.term,
              }
            }),
            os,
          ),
          MM = Vj(
            o.map(function (z) {
              return {
                name: z.term + '-Day Vault',
                color: Mr[z.term],
                raw: z.apr,
                share: '',
              }
            }),
            function (z) {
              return z.toFixed(2)
            },
          ),
          NM = Vj(
            Ke.map(function (z) {
              return {
                name: formatCompact(z) + ' accounts',
                color: oi[z],
                raw: Ce[pn - 1].cum[z],
              }
            }),
            formatCompact,
          ),
          yM = {
            dep: {
              cap: 'Deposits by vault, last ' + Q + ' days',
              capV: '$' + os(B),
              h1: 'Vault',
              h2: 'Deposits (USDC)',
              rows: gM,
              x0: Je[0].label,
              x1: Je[Je.length - 1].label,
            },
            unl: {
              cap: 'Unlocking each month, next 24 months',
              capV: '$' + os(j) + ' in 30 days',
              h1: 'Vault',
              h2: 'Unlocking in 30 Days (USDC)',
              rows: fM,
              x0: J[0].label,
              x1: J[J.length - 1].label,
            },
            apr: {
              cap: 'Entry APR by day, last ' + Q + ' days',
              capV: v.toFixed(2) + '% average',
              h1: 'Vault',
              h2: 'APR Today (%)',
              rows: MM,
              x0: Je[0].label,
              x1: Je[Je.length - 1].label,
            },
            fund: {
              cap: 'Capital funded to traders, 12 months',
              capV: '$' + formatCompact(Ce[pn - 1].cumTot),
              h1: 'Account Size',
              h2: 'Capital Funded (USD)',
              rows: NM,
              x0: (function () {
                var z = new Date(Ce[0].start)
                return KB[z.getUTCMonth()] + ' ' + String(z.getUTCFullYear()).slice(2)
              })(),
              x1: (function () {
                var z = new Date(Ce[pn - 1].start)
                return KB[z.getUTCMonth()] + ' ' + String(z.getUTCFullYear()).slice(2)
              })(),
            },
          }[tm]
        Ba.m = Object.assign(
          {
            hero: {
              k: Ba.kpis[0].k,
              v: Ba.kpis[0].v,
              sub: Ba.kpis[0].sub,
              subCls: Ba.kpis[0].subCls,
              spark: Ba.kpis[0].spark,
            },
            tiles: Ba.kpis.slice(1).map(function (z) {
              return {
                k: z.k,
                v: z.v,
                sub: z.sub,
              }
            }),
            views: [
              ['dep', 'Deposits'],
              ['unl', 'Unlocks'],
              ['apr', 'APR'],
              ['fund', 'Funded'],
            ].map(function (z) {
              var Ae = tm === z[0]
              return {
                label: z[1],
                cls: 'lqa-v' + (Ae ? ' is-on' : ''),
                pressed: Ae ? 'true' : 'false',
                pick: function () {
                  s.setState({
                    lqMV: z[0],
                    lqHov: null,
                  })
                },
              }
            }),
            isDep: tm === 'dep',
            isUnl: tm === 'unl',
            isApr: tm === 'apr',
            isFund: tm === 'fund',
          },
          yM,
        )
      })())
    var dM = {
        balLabel: 'Equity',
        eqWhole: sh[0],
        eqCents: sh[1],
        upnl: formatSignedUsd(w ? Se : Ir),
        upnlCls: (w ? Se : Ir) >= 0 ? '' : 'down',
        posCount: String(Pa.length),
        subTail: w
          ? 'unrealized, ' + or.length + (or.length === 1 ? ' holding' : ' holdings')
          : 'unrealized, ' + Pa.length + ' open positions',
        vHoldings: U.hmView === 'holdings',
        noHold: or.length === 0,
        hold: or
          .filter(function (l) {
            return !Vn || (l.sym + ' ' + l.name).toLowerCase().indexOf(Vn) > -1
          })
          .map(function (l) {
            return {
              sym: l.sym,
              logo: l.logo,
              amount: l.qtyN + ' ' + l.sym,
              value: '$' + l.valN,
              pnlA: (l.pl >= 0 ? '▲ ' : '▼ ') + Math.abs(l.pc).toFixed(2) + '%',
              pnlCls: l.pnlCls,
              open: l.open,
            }
          }),
        posLogos: Pa.slice(0, 4).map(function (l) {
          return {
            logo: l.logo,
            sym: l.sym,
          }
        }),
        inPos: vQ.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        free: Math.max(0, Bu).toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        q: U.hmQ || '',
        onQ: function (l) {
          s.setState({
            hmQ: l.target.value,
          })
        },
        sortOpen: !!U.hmSortOpen,
        sortOpenStr: U.hmSortOpen ? 'true' : 'false',
        toggleSort: function () {
          s.setState({
            hmSortOpen: !U.hmSortOpen,
          })
        },
        sortLabel: {
          vol: 'Volume',
          price: 'Price',
          chg: 'Change',
          oi: 'OI',
          name: 'Name',
        }[ql],
        sortIcon: _l === 'desc' ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6',
        sortAria:
          {
            vol: '24h volume',
            price: 'price',
            chg: '24h Change',
            oi: 'open interest',
            name: 'name',
          }[ql] + (_l === 'desc' ? ', descending' : ', ascending'),
        sortGroups: [
          ['vol', '24h volume', 'Highest first', 'Lowest first'],
          ['chg', '24h Change', 'Biggest gainers', 'Biggest losers'],
          ['price', 'Price', 'Highest first', 'Lowest first'],
          ['oi', 'Open interest', 'Highest first', 'Lowest first'],
          ['name', 'Name', 'Z to A', 'A to Z'],
        ].map(function (l) {
          return {
            title: l[1],
            opts: [
              ['desc', l[2]],
              ['asc', l[3]],
            ].map(function (o) {
              var B = ql === l[0] && _l === o[0]
              return {
                label: o[1],
                isOn: B,
                selected: B ? 'true' : 'false',
                cls: 'hm-opt' + (B ? ' is-on' : ''),
                icon: o[0] === 'desc' ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6',
                pick: function () {
                  s.setState({
                    hmSort: l[0],
                    hmDir: o[0],
                    hmSortOpen: !1,
                  })
                },
              }
            }),
          }
        }),
        views: [
          ['markets', 'Markets', activeMarkets.length, 'M4 17l5-5 4 4 7-7M14 9h6v6'],
          w
            ? [
                'holdings',
                'Holdings',
                or.length,
                'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M9.5 9.5h3.75a1.75 1.75 0 0 1 0 3.5h-2.5a1.75 1.75 0 0 0 0 3.5H14.5',
              ]
            : ['positions', 'Positions', Pa.length, 'm12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5'],
          ['orders', 'Orders', hl.length, 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2'],
        ].map(function (l) {
          var o = (U.hmView || 'markets') === l[0]
          return {
            icon: l[3],
            label: l[1],
            count: String(l[2]),
            cls: 'hb-pill' + (o ? ' is-on' : ''),
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                hmView: l[0],
                hmSortOpen: !1,
                hmQ: '',
              })
            },
          }
        }),
        vMarkets: (U.hmView || 'markets') === 'markets',
        vPositions: U.hmView === 'positions',
        vOrders: U.hmView === 'orders',
        det: PF,
        searchPh:
          U.hmView === 'holdings'
            ? 'Search holdings'
            : (U.hmView || 'markets') === 'positions'
              ? 'Search positions by market, venue or side'
              : U.hmView === 'orders'
                ? 'Search orders by market, venue or type'
                : 'Search markets',
        pos: Pa.map(function (l, o) {
          return {
            p: l,
            pi: o,
          }
        })
          .filter(function (l) {
            var o = l.p
            return !Vn || (o.sym + ' ' + o.venueName + ' ' + o.sideLabel).toLowerCase().indexOf(Vn) > -1
          })
          .map(function (l) {
            var o = l.p,
              B = l.pi
            return {
              roeA: (o.pnlCls === 'down' ? '▼ ' : '▲ ') + String(o.roeText).replace(/^[+-]/, ''),
              details: function () {
                s.setState({
                  hmDet: {
                    kind: 'pos',
                    i: B,
                  },
                })
              },
              sym: o.sym,
              logo: o.logo,
              lev: o.levText,
              side: o.sideLabel,
              sideCls: o.sideCls,
              size: o.sizeText,
              venue: o.venueName,
              venueLogo: o.venueLogo,
              pnl: o.pnlText,
              roe: o.roeText,
              pnlCls: o.pnlCls,
              entry: o.entryText,
              mark: o.markText,
              liq: o.liqText,
              close: o.close,
              open: Me(o.sym, o.venueId),
            }
          }),
        noPos:
          Pa.filter(function (l) {
            return !Vn || (l.sym + ' ' + l.venueName + ' ' + l.sideLabel).toLowerCase().indexOf(Vn) > -1
          }).length === 0,
        posEmpty: Pa.length && Vn ? 'No positions match "' + (U.hmQ || '') + '"' : 'No open positions',
        posEmptySub:
          Pa.length && Vn
            ? 'Try a ticker, a venue like Binance, or Long / Short.'
            : 'Pick a market to open your first trade.',
        ords: hl
          .map(function (l, o) {
            return {
              o: l,
              oi: o,
            }
          })
          .filter(function (l) {
            var o = l.o
            return !Vn || (o.sym + ' ' + o.venueName + ' ' + o.sideLabel + ' ' + o.type).toLowerCase().indexOf(Vn) > -1
          })
          .map(function (l) {
            var o = l.o,
              B = l.oi
            return {
              details: function () {
                s.setState({
                  hmDet: {
                    kind: 'ord',
                    i: B,
                  },
                })
              },
              sym: o.sym,
              logo: o.logo,
              side: o.sideLabel,
              sideCls: o.sideCls,
              type: o.type,
              venue: o.venueName,
              venueLogo: o.venueLogo,
              price: o.priceText,
              amount: o.amountText,
              value: o.valueText,
              filled: o.filledText,
              placed: o.placed,
              cancel: o.cancel,
              open: Me(o.sym),
            }
          }),
        noOrd:
          hl.filter(function (l) {
            return !Vn || (l.sym + ' ' + l.venueName + ' ' + l.sideLabel + ' ' + l.type).toLowerCase().indexOf(Vn) > -1
          }).length === 0,
        ordEmpty: hl.length && Vn ? 'No orders match "' + (U.hmQ || '') + '"' : 'No open orders',
        ordEmptySub:
          hl.length && Vn
            ? 'Try a ticker, a venue, or Limit.'
            : 'Limit orders you place will wait here until they fill.',
        filters: nh.map(function (l) {
          var o = XF === l[0]
          return {
            label: l[1],
            count: String(activeMarkets.filter(l[2]).length),
            cls: o ? 'pill is-active' : 'pill',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                hmF: l[0],
              })
            },
          }
        }),
        rows: ac.map(function (l) {
          var o = (l.price * l.chg) / (100 + l.chg),
            B = formatPrice(l.price),
            Q = B.indexOf('.'),
            p =
              (Co(l).avs || []).slice().sort(function (v, j) {
                return j.mul - v.mul
              })[0] || activeVenues[0],
            c = (Co(l).avs || []).slice().sort(function (v, j) {
              return j.mul - v.mul
            })
          return {
            venues: c.slice(0, 3).map(function (v) {
              return {
                logo: v.logo,
                name: v.name,
              }
            }),
            vMore: c.length > 4 ? '+' + (c.length - 4) : '',
            venueLogo: p.logo,
            chgA: (l.chg >= 0 ? '▲ ' : '▼ ') + Math.abs(l.chg).toFixed(2) + '%',
            flash: ha(l.sym),
            pWhole: Q > -1 ? B.slice(0, Q) : B,
            pCents: Q > -1 ? B.slice(Q) : '',
            sym: l.sym,
            lev: w ? '' : l.max + 'x',
            name: l.name,
            logo: logos[l.sym.toLowerCase()],
            vol: '$' + l.vol.replace('$', ''),
            price: B,
            chgAbs:
              l.price < 0.01
                ? ''
                : (o >= 0 ? '+$' : '-$') +
                  (Math.abs(o) >= 1
                    ? Math.abs(o).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : Math.abs(o).toFixed(Math.abs(o) >= 0.01 ? 2 : 4)) +
                  ' ',
            chgPct: (l.chg >= 0 ? '+' : '') + l.chg.toFixed(2) + '%',
            dir: l.chg >= 0 ? 'up' : 'down',
            open: Me(l.sym),
          }
        }),
        empty: qo.length === 0,
        emptyText: XF === 'watch' && !Vn ? 'Your watchlist is empty' : 'No markets match',
        emptySub:
          XF === 'watch' && !Vn ? 'Tap the star on any market to add it here.' : 'Try a ticker like ETH or US500.',
        hasMore: !U.hmAll && !Vn && qo.length > 8,
        moreText: 'View all ' + qo.length + ' markets',
        showAll: function () {
          s.setState({
            hmAll: !0,
          })
        },
      },
      BM = U.vxOpen || null,
      Ug = {}
    ;(wl.exCards.forEach(function (l) {
      Ug[l.name] = l
    }),
      (pB = pB
        .map(function (l) {
          var o = Ug[l.name] || {},
            B = BM === l.name
          return Object.assign({}, l, {
            isOpen: B,
            groupCls: B ? 'is-open' : '',
            toggle: function () {
              s.setState({
                vxOpen: B ? null : l.name,
              })
            },
            oiRaw: o.oiRaw || 0,
            d30: (o.chg || '').replace('%', ''),
            d30Cls: o.chgCls || '',
            chg: o.chg || '',
            chgCls: o.chgCls || '',
            shareN: (o.share || '').replace('%', ''),
            shareW: o.shareW || '0',
            color: o.color || 'var(--text-3)',
            host: String(l.url || '').split('/')[0],
            ls: o.ls || '',
            lsCls: o.lsCls || '',
            funding: o.funding || '',
            fundCls: o.fundCls || '',
            liqN: (o.liq || '').replace('$', ''),
            turnN: (o.turn || '').replace('x', ''),
            spark: o.spark || '',
            area: o.area || '',
            sparkCol: o.sparkCol || 'var(--c-up)',
            volRaw: o.volRaw || 0,
            fMinCls: w ? '' : 'down',
            fTo: w ? '' : ' to ',
            fMinN: w
              ? (
                  ie[
                    (
                      activeVenues.filter(function (Q) {
                        return Q.name === l.name
                      })[0] || {}
                    ).id
                  ] || {
                    fee: 0,
                  }
                ).fee.toFixed(2)
              : l.fMinN,
            fMaxN: w ? '' : l.fMaxN,
          })
        })
        .sort(function (l, o) {
          return w ? o.volRaw - l.volRaw : o.oiRaw - l.oiRaw
        })))
    var dg = ss('markets', $d),
      Bg = ss('venues', pB),
      Qg = ss('funding', Do),
      kt = U.dvEnv === 'live' ? 'live' : 'test',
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
            url: 'https://api.halomarkets.app/hooks/openfutures',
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
      }
    ;(U.dvKeys || Gc).filter(function (l) {
      return l.env === kt
    })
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
      })()
    rQ.forEach(function (l) {
      var o = (U.dvFrozen || {})[l.id],
        B = (U.dvTier || {})[l.id]
      ;(o != null && (l.st = o ? 'frozen' : l.st === 'frozen' ? 'active' : l.st), B != null && (l.tier = B))
    })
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
        exit: function () {
          s.setState({
            screen: I ? 'home' : 'detail',
            dvSheet: null,
            ddOpen: null,
          })
        },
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
      }
    ;((O.flat = [].concat.apply(
      [],
      O.groups.map(function (l) {
        return l.items
      }),
    )),
      (O.cp = (function () {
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
      })()),
      (O.kit = (function () {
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
      })()),
      O.kit.isDetail && ((O.title = O.kit.d.name), (O.help = O.kit.d.tag + ' ' + hg.kits)),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
      })(),
      (function () {
        if (U.screen !== 'developers' || Mn !== 'analytics') {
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
      })(),
      (function () {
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
      })(),
      (function () {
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
              'claude mcp add --transport http openfutures ' +
              Ft +
              ` \\
  --header "Authorization: Bearer $OPENFUTURES_AGENT_KEY"`,
            cursor:
              `{
  "mcpServers": {
    "openfutures": {
      "url": "` +
              Ft +
              `",
      "headers": {
        "Authorization": "Bearer \${env:OPENFUTURES_AGENT_KEY}"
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
      })())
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
      }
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
      ;((typeof activeVenues < 'u' ? activeVenues : [])
        .concat(typeof spotVenues < 'u' ? spotVenues : [])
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
                    'UltraFinance recovery codes for ' +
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
                (ra.download = 'openfutures-recovery-codes.txt'),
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
                  Ee('Welcome to UltraFinance. You are in Test mode.')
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
            'Three products built on UltraFinance, a markets list, a perps ticket and a spot swap, sitting on the platform and the venues it connects.',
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
                  ['Requests', 'Export or delete from Settings, or write to privacy@openfutures.xyz.'],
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
    })(),
      (function () {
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
              txt: 'openfutures-verify=7c1f9a2e4b',
            },
            {
              d: 'halo.markets',
              st: 'pending',
              txt: 'openfutures-verify=d03b6e815a',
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
                'openfutures-verify=' +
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
      })())
    var gU = U.dvSheet === 'confirm' ? U.dvConfirm : null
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
      (O.sheetOpen = !!U.dvSheet),
      (O.shKey = U.dvSheet === 'key'),
      (O.shKeyShow = U.dvSheet === 'keyShow'),
      (O.shHook = U.dvSheet === 'hook'),
      (O.shInvite = U.dvSheet === 'invite'),
      (O.shUser = U.dvSheet === 'user'),
      (O.shWd = U.dvSheet === 'withdraw'),
      (O.shConfirm = U.dvSheet === 'confirm'),
      (O.shAgent = U.dvSheet === 'agent'),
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
      (O.close = cM),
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
        goDev: ml('developers'),
        devAvail: !I,
        appCls: 'app' + (U.dragging === 'dock' ? ' is-dragging-v' : U.dragging ? ' is-dragging' : ''),
        screen: U.screen,
        sheet: U.sheet,
        drawer: U.drawer,
        drawerOpen: U.drawer === 'open' ? 'true' : 'false',
        vpanelOpen: U.vpanel,
        vpanelState: U.vpanel ? 'open' : 'closed',
        toggleVpanel: function () {
          s.setState({
            vpanel: !U.vpanel,
            drawer: 'closed',
          })
        },
        tickers: ct,
        filters: It,
        rows: ka,
        noRows: ka.length === 0,
        query: U.query,
        onQuery: function (l) {
          s.setState({
            query: l.target.value,
          })
        },
        moodTitle: mt >= 0 ? 'Market is up' : 'Market is down',
        moodText: formatChangeArrow(mt),
        moodDir: mt >= 0 ? 'up' : 'down',
        m: Object.assign({}, C, {
          logo: logos[C.sym.toLowerCase()],
        }),
        V: Fe,
        vrows: rm,
        isBest: pe,
        notBest: !pe,
        bestNow: {
          logo: Ii.logo,
          name: Ii.name,
        },
        bestOptCls: 'vp-best' + (pe ? ' is-selected' : ''),
        bestPressed: pe ? 'true' : 'false',
        pickBest: function () {
          var l = Object.assign({}, U.venue)
          ;((l[C.sym] = 'best'),
            s.setState({
              venue: l,
              vpanel: !1,
              hover: null,
              limit: '',
            }))
        },
        bookVia: '',
        bestRadio: 'radio' + (pe ? ' on' : ''),
        vpPriceLabel: wn ? 'Ask' : 'Bid',
        vpTitle:
          C.sym +
          ee +
          ', ' +
          formatUsd(Id).replace('.00', '') +
          ' ' +
          (wn ? (w ? 'buy' : 'long') : w ? 'sell' : 'short') +
          (Os > 0 ? '' : ' (example size)') +
          ', sorted by cost',
        vpContext: formatUsd(Id).replace('.00', '') + ' ' + (wn ? 'long' : 'short') + (Os > 0 ? '' : ' (example size)'),
        marketFillText: 'Fills at the market price on ' + Fe.name,
        favFill: EU ? 'currentColor' : 'none',
        favPressed: EU ? 'true' : 'false',
        toggleFav: function () {
          var l = Object.assign({}, U.fav)
          ;((l[C.sym] = !EU),
            s.setState({
              fav: l,
            }),
            Ee((EU ? 'Removed ' : 'Added ') + C.sym + ee + ' ' + (EU ? 'from' : 'to') + ' your watchlist.'))
        },
        openDrawer: function () {
          if (I) {
            s.setState({
              screen: 'watch',
            })
            return
          }
          s.setState({
            drawer: 'open',
            vpanel: !1,
          })
        },
        heroFlash: ha(C.sym),
        heroPrice: formatPrice(Bm),
        heroDelta: nu,
        heroDir: xF >= 0 ? 'up' : 'down',
        heroLabel: U.hover == null ? te.range : 'at ' + cm.time,
        stats: H0,
        chartLabel: C.sym + ' ' + (Hn ? 'candlestick' : 'line') + ' chart on ' + Fe.name + ', ' + te.aria,
        isCandle: Hn,
        isLine: !Hn,
        o: cm,
        lineCls: Hn ? '' : 'is-active',
        candleCls: Hn ? 'is-active' : '',
        isLineStr: Hn ? 'false' : 'true',
        isCandleStr: Hn ? 'true' : 'false',
        setLine: function () {
          s.setState({
            chart: 'line',
          })
        },
        setCandle: function () {
          s.setState({
            chart: 'candle',
          })
        },
        tfs: chartTimeframes.map(function (l) {
          var o = l.id === U.tf
          return {
            label: l.label,
            aria: l.aria,
            cls: o ? 'is-active' : '',
            pressed: o ? 'true' : 'false',
            pick: function () {
              ;((s._rangeKey = null),
                s.setState({
                  chRange: null,
                  tf: l.id,
                  hover: null,
                }))
            },
          }
        }),
        gridPath: tu || 'M0 0',
        linePath: O0,
        areaPath: Z0,
        wickUp: BQ || 'M0 0',
        wickDown: zd || 'M0 0',
        bodyUp: Fm || 'M0 0',
        bodyDown: W0 || 'M0 0',
        volUp: Um || 'M0 0',
        volDown: eu || 'M0 0',
        yTicks: dm,
        lastY: (dl(Lo.c) / 3).toFixed(2),
        lastText: formatPrice(Lo.c),
        lastDir: Lo.c >= Lo.o ? 'up' : 'down',
        hiX: (bs(Dr) / 10).toFixed(2),
        hiY: (dl(Hn ? as[Dr].h : as[Dr].c) / 3).toFixed(2),
        hiText: formatPrice(Hn ? as[Dr].h : as[Dr].c),
        hiCls: bs(Dr) > 700 ? 'hl left' : 'hl right',
        loX: (bs(Bl) / 10).toFixed(2),
        loY: (dl(Hn ? as[Bl].l : as[Bl].c) / 3).toFixed(2),
        loText: formatPrice(Hn ? as[Bl].l : as[Bl].c),
        loCls: bs(Bl) > 700 ? 'hl left' : 'hl right',
        hovering: U.hover != null,
        showDot: !Hn,
        cursorX: wU.toFixed(2),
        cursorY: LU.toFixed(2),
        crossY: (Gd * 100).toFixed(2),
        crossPrice: formatPrice(Jd),
        onMove: Yj,
        onLeave: function () {
          s.setState({
            hover: null,
          })
        },
        xLabels: Zd,
        ptabs: Qu,
        segTabs: Xj,
        positions: Pa,
        orders: hl,
        history: _m.rows,
        historyMobile: jv,
        pager: tx,
        hasPositions: Pa.length > 0,
        noPositions: Pa.length === 0,
        hasOrders: hl.length > 0,
        noOrders: hl.length === 0,
        tabPos: U.ptab === 'positions',
        tabOrd: U.ptab === 'orders',
        tabHist: U.ptab === 'history',
        tabBal: U.ptab === 'balances',
        tabFund: U.ptab === 'funding',
        tabOhist: U.ptab === 'ohist',
        modeLabel: Ye ? 'Prop' : 'Pro',
        modeDotCls: 'mode-dot',
        balances: Vu,
        fundHist: Yu.rows,
        orderHist: Km.rows,
        hstats: oB,
        recentTrades: Jm,
        btabs: [
          ['book', 'Order book'],
          ['trades', 'Trades'],
        ].map(function (l) {
          var o = (U.btab || 'book') === l[0]
          return {
            label: l[1],
            cls: o ? 'tab is-active' : 'tab',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                btab: l[0],
              })
            },
          }
        }),
        showBookTab: (U.btab || 'book') === 'book',
        showTradesTab: U.btab === 'trades',
        tickText: (function () {
          var l = cQ
          return l >= 1 ? String(Math.round(l * 100) / 100) : l.toFixed(Math.min(10, Math.round(-Math.log10(l))))
        })(),
        spreadAbs: formatPrice(Iu),
        spreadPct: ((Iu / Nn) * 100).toFixed(3) + '%',
        mm: (function () {
          var l = U.marginMode === 'isolated'
          return {
            other: l ? 'Cross' : 'Isolated',
            crossCls: 'ms-opt' + (l ? '' : ' is-on'),
            isoCls: 'ms-opt' + (l ? ' is-on' : ''),
            crossOn: l ? 'false' : 'true',
            isoOn: l ? 'true' : 'false',
            setCross: function () {
              s.setState({
                marginMode: 'cross',
              })
            },
            setIso: function () {
              s.setState({
                marginMode: 'isolated',
              })
            },
          }
        })(),
        marginMode: U.marginMode === 'isolated' ? 'Isolated' : 'Cross',
        toggleMode: function () {
          s.setState({
            marginMode: U.marginMode === 'isolated' ? 'cross' : 'isolated',
          })
        },
        levOpen: !!U.levOpen,
        levOpenStr: U.levOpen ? 'true' : 'false',
        toggleLev: function () {
          s.setState({
            levOpen: !U.levOpen,
          })
        },
        otabs: [
          ['market', 'Market'],
          ['limit', 'Limit'],
        ].map(function (l) {
          var o = U.otype === l[0]
          return {
            label: l[1],
            cls: o ? 'tab is-active' : 'tab',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                otype: l[0],
              })
            },
          }
        }),
        posLine: w
          ? formatQuantity($e) + ' ' + C.sym
          : qd
            ? qd.sizeText + ' ' + qd.sideLabel.toLowerCase()
            : '0 ' + C.sym,
        posLbl: w ? 'Holding' : 'Position',
        recvText: w && DU ? (k ? formatQuantity(Xn.qty) + ' ' + C.sym : formatUsd(Tr - Xn.fees)) : '-',
        dirL: w
          ? {
              buy: 'Buy',
              sell: 'Sell',
            }
          : {
              buy: 'Buy / Long',
              sell: 'Sell / Short',
            },
        mbar: w
          ? {
              l: 'Buy ' + C.sym,
              s: 'Sell ' + C.sym,
            }
          : {
              l: 'Long ' + C.sym,
              s: 'Short ' + C.sym,
            },
        sfx: ee,
        isSpot: w,
        isPerps: R,
        wth: yQ,
        holdings: or,
        hasHold: or.length > 0,
        noHold: or.length === 0,
        tabHold: U.ptab === 'holdings',
        sizePct: Pm,
        onPct: function (l) {
          var o = parseInt(l.target.value, 10) || 0
          s.setState({
            size: ((YQ * o) / 100).toFixed(2),
          })
        },
        reduceOnly: !!U.reduceOnly,
        toggleReduce: function () {
          s.setState({
            reduceOnly: !U.reduceOnly,
          })
        },
        ordTp: {
          on: Xd,
          disabled: !!U.reduceOnly,
          toggle: function () {
            s.setState({
              tpslOn: !U.tpslOn,
              tsDD: null,
            })
          },
          hasErr: !!cl,
          err: cl,
          rows: [
            ['tp', 'TP Price', 'Gain', Rr],
            ['sl', 'SL Price', 'Loss', Ql],
          ].map(function (l) {
            var o = l[0],
              B = l[3],
              Q = U.tsDD === o
            return {
              pxId: o + '-price',
              amtId: o + '-amount',
              pxPh: l[1],
              amtPh: l[2],
              px: B.px,
              amt: B.amt,
              onPx: function (p) {
                var c = {}
                ;((c[o + 'Px'] = p.target.value.replace(/[^0-9.]/g, '')), (c[o + 'Src'] = 'price'), s.setState(c))
              },
              onAmt: function (p) {
                var c = {}
                ;((c[o + 'Amt'] = p.target.value.replace(/[^0-9.]/g, '')), (c[o + 'Src'] = 'amount'), s.setState(c))
              },
              unitLabel: B.unit === 'pct' ? '%' : 'USDC',
              unitAria: l[2] + ' unit',
              unitCls: 'tpf-unit' + (Q ? ' is-open' : ''),
              open: Q,
              openStr: Q ? 'true' : 'false',
              toggle: function () {
                s.setState({
                  tsDD: Q ? null : o,
                })
              },
              opts: [
                ['pct', '%'],
                ['usd', 'USDC'],
              ].map(function (p) {
                var c = B.unit === p[0]
                return {
                  label: p[1],
                  cls: 'dd-opt' + (c ? ' is-on' : ''),
                  sel: c ? 'true' : 'false',
                  pick: function () {
                    var v = {
                      tsDD: null,
                    }
                    ;((v[o + 'Unit'] = p[0]), (v[o + 'Src'] = 'price'), (v[o + 'Px'] = B.px), s.setState(v))
                  },
                }
              }),
            }
          }),
        },
        marginReq: rr > 0 ? formatUsd(rr) : '-',
        slipText: DU ? 'Est. ' + qn.toFixed(1) + ' bps' : '-',
        hasPosHere: !!qd,
        posHere: qd || Pa[0] || {},
        acct: Hj,
        freeText: Bu.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        tbCount: '',
        mbook: ev,
        hv: _j,
        hvCls: 'handle-h' + (U.dragging === 'dock' ? ' is-active' : ''),
        toggleDock: function () {
          s.setState({
            dockOpen: !U.dockOpen,
          })
        },
        dockToggleLabel: U.dockOpen ? 'Collapse activity' : 'Expand activity',
        dockChevron: U.dockOpen ? 'm6 9 6 6 6-6' : 'm6 15 6-6 6 6',
        tb: {
          copy: U.screen === 'copy' ? 'is-active' : '',
          liquidity: U.screen === 'liquidity' ? 'is-active' : '',
          watch: U.screen === 'watch' ? 'is-active' : '',
          trade: U.screen === 'detail' || U.screen === 'home' ? 'is-active' : '',
          prop: U.screen === 'prop' ? 'is-active' : '',
          profile: U.screen === 'profile' ? 'is-active' : '',
        },
        navItems: [
          ['detail', 'Trade'],
          ['copy', 'Copy'],
          ['watch', 'Market Watch'],
          ['points', 'Points'],
        ].map(function (l) {
          var o = U.screen === l[0] || (l[0] === 'detail' && U.screen === 'profile')
          return {
            label: l[1],
            cls: o ? 'is-active' : '',
            current: o ? 'page' : 'false',
            go: ml(l[0]),
          }
        }),
        goWatch: ml('watch'),
        goLiquidity: ml('liquidity'),
        goPoints: ml('points'),
        goCopy: ml('copy'),
        goTrade: ml(I ? 'home' : 'detail'),
        goHome: ml('home'),
        goProp: ml('prop'),
        goProfile: ml('profile'),
        goTradeProp: function () {
          s.setState({
            screen: 'detail',
            account: 'prop',
            profile: !1,
            sheet: 'closed',
            vpanel: !1,
          })
        },
        toggleProfile: function () {
          s.setState({
            profile: !U.profile,
            drawer: 'closed',
            vpanel: !1,
          })
        },
        profileOpen: U.profile ? 'true' : 'false',
        profileState: U.profile ? 'open' : 'closed',
        account: U.account,
        isProp: Ye,
        isLive: !Ye,
        useLive: function () {
          s.setState({
            account: 'live',
          })
        },
        useProp: function () {
          s.setState({
            account: 'prop',
          })
        },
        acctLiveCls: Ye ? '' : 'is-active',
        acctPropCls: Ye ? 'is-active' : '',
        acctLivePressed: Ye ? 'false' : 'true',
        acctPropPressed: Ye ? 'true' : 'false',
        acctLiveRow: 'acct-row is-active',
        acctPropRow: 'acct-row',
        liveEq: formatUsd(zt),
        liveEqShort: '$' + formatCompact(zt),
        acctTitle: 'Equity',
        prop: Kd,
        propPositions: nv,
        propPosCount: String(nv.length),
        plans: $j,
        plan: sv,
        pp: _t,
        allVenues: activeVenues.map(function (l) {
          return {
            logo: l.logo,
            name: l.name,
          }
        }),
        venueCount: activeVenues.length,
        wq: U.wq,
        onWq: function (l) {
          s.setState({
            wq: l.target.value,
          })
        },
        wsum: wF,
        wcats: Zl,
        wrows: $d,
        noW: $d.length === 0,
        ws: eB,
        exList: pB,
        noEx: pB.length === 0,
        xcats: kv,
        prop2: Sd,
        liq: Ba,
        pts: Oc,
        cp: oM,
        wrowsP: dg.rows,
        wrowsPager: dg.pager,
        exListP: Bg.rows,
        exPager: Bg.pager,
        fmRowsP: Qg.rows,
        fmPager: Qg.pager,
        mw: wl,
        mwTableSub: {
          markets: Ol.length + ' markets, ' + (U.wcat && U.wcat !== 'All' ? U.wcat.toLowerCase() : 'all categories'),
          venues: pB.length + ' venues, ranked by open interest',
          funding:
            'Rates shown ' + ((U.funit || 'apr') === 'apr' ? 'annualized' : 'per ' + U.funit) + ', ranked by spread',
        },
        chRanges: Fx,
        chScales: Hv,
        chClock: Jp,
        tfLabel:
          (
            chartTimeframes.filter(function (l) {
              return l.id === U.tf
            })[0] || {}
          ).label || '',
        typeLabel: U.chart === 'candle' ? 'Switch to line chart' : 'Switch to candles',
        toggleType: function () {
          s.setState({
            chart: U.chart === 'candle' ? 'line' : 'candle',
          })
        },
        chLegendCls: 'ch-legend num' + (s.props.tvWidget ? ' is-hidden' : ''),
        ta: AB,
        cel: CB,
        chartFsState: U.chartFs ? 'on' : 'off',
        toggleFs: function () {
          U.chartFs ? jh() : Wp()
        },
        exitFs: jh,
        fsLabel: U.chartFs ? 'Exit full screen' : 'Full screen chart',
        ob: rx,
        st: ox,
        ohlcCls: 'ohlc num' + (s.props.tvWidget ? ' is-hidden' : ''),
        ai: LB,
        aiLaunchState: !U.aiOpen && !U.aiHidden ? 'shown' : 'hidden',
        mlist: er,
        mode: Ip,
        isPropMode: Ye,
        notPropMode: !Ye,
        tabbarCls: 'tabbar tb-5',
        pageTitle:
          U.screen === 'watch'
            ? 'Market Watch'
            : U.screen === 'copy'
              ? 'Copy'
              : U.screen === 'points'
                ? 'Points'
                : U.screen === 'liquidity'
                  ? 'Liquidity'
                  : '',
        asd: Rp,
        soc: Ks,
        socTab: lx,
        tabSoc: U.ptab === 'socials',
        iab: Da,
        cvSocials: Ki === 'socials',
        cvNotSocials: Ki !== 'socials',
        mtSocials: eF === 'socials',
        placeOrder: KF,
        ts: bl,
        toast: Fh,
        notInPreview: ja,
        cycleTick: function () {
          s.setState({
            tickIdx: ((U.tickIdx || 0) + 1) % 4,
          })
        },
        toggleUnit: function () {
          s.setState({
            bookUnit: U.bookUnit === 'base' ? 'usd' : 'base',
          })
        },
        unitLabel: U.bookUnit === 'base' ? C.sym : 'USD',
        mtabs: Ev,
        mtBook: eF === 'book',
        mtStats: eF === 'stats',
        mtInfo: eF === 'info',
        info: tn,
        shareAsset: lc(C.sym),
        accentKey: 'mono',
        pfp: U.avatar || logos.pfp,
        levFill: String(Math.round(((U.lev - 1) / Math.max(1, C.max - 1)) * 100)),
        sh: Ea,
        fund: Mp,
        theme: U.theme || 'dark',
        themeLabel: U.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
        toggleTheme: function () {
          var l = U.theme === 'light' ? 'dark' : 'light'
          try {
            localStorage.setItem('openfutures-theme', l)
          } catch {}
          s.setState({
            theme: l,
          })
        },
        home: dM,
        openMarkets: function () {
          s.setState({
            srch: !0,
            sq: '',
            stab: 'markets',
            sIdx: 0,
            sMore: null,
          })
        },
        srch: Mv,
        dz: ms,
        fz: ah,
        cvTabs: ip,
        cvPrice: Ki === 'price',
        cvDepth: Ki === 'depth',
        cvFunding: Ki === 'funding',
        q: Mi,
        wd: Xe,
        wdtabs: Im,
        wdmetrics: Wm,
        wdsel: Su,
        exRows: aB,
        fmHead: nB,
        fmRows: Do,
        funits: LQ,
        wviews: CF,
        feed: Jr,
        wviewKey: U.wview || 'markets',
        viewMarkets: (U.wview || 'markets') === 'markets',
        viewExchanges: U.wview === 'exchanges',
        viewFunding: U.wview === 'funding',
        wsheetOpen: I && !!U.watchOpen,
        wsheetState: I && VU ? 'open' : 'closed',
        ww: VU || {},
        asks: ru.map(CU).reverse(),
        bids: uQ.map(CU),
        midText: formatPrice(Nn),
        spreadText: (((ma.asks[0].p - ma.bids[0].p) / Nn) * 1e4).toFixed(1) + ' bps',
        bidPct: _0,
        askPct: 100 - _0,
        cols: ou,
        h1Cls: 'handle' + (U.dragging === 'book' ? ' is-active' : ''),
        h2Cls: 'handle' + (U.dragging === 'trade' ? ' is-active' : ''),
        h1: Fu('book'),
        h2: Fu('trade'),
        resetPanes: function () {
          s.setState({
            bookW: panelWidths.book,
            tradeW: panelWidths.trade,
            dockH: panelWidths.dock,
            bookOpen: !0,
            tradeOpen: !0,
            dockOpen: !0,
          })
        },
        bookShow: TU,
        bookRail: !TU,
        tradeShow: AU,
        tradeRail: !AU,
        bookPaneCls: 'pane col-book' + (TU ? '' : ' is-rail'),
        tradePaneCls: 'pane col-trade' + (AU ? '' : ' is-rail'),
        collapseBook: function () {
          s.setState({
            bookOpen: !1,
          })
        },
        expandBook: function () {
          s.setState({
            bookOpen: !0,
            bookPinned: !0,
          })
        },
        collapseTrade: function () {
          s.setState({
            tradeOpen: !1,
          })
        },
        expandTrade: function () {
          s.setState({
            tradeOpen: !0,
          })
        },
        longCls: k ? 'is-long' : '',
        shortCls: k ? '' : 'is-short',
        isLongStr: k ? 'true' : 'false',
        isShortStr: k ? 'false' : 'true',
        pickLong: function () {
          s.setState({
            side: 'long',
          })
        },
        pickShort: function () {
          s.setState({
            side: 'short',
          })
        },
        otypes: [
          ['market', 'Market'],
          ['limit', 'Limit'],
        ].map(function (l) {
          var o = U.otype === l[0]
          return {
            label: l[1],
            cls: o ? 'pill is-active' : 'pill',
            pressed: o ? 'true' : 'false',
            pick: function () {
              s.setState({
                otype: l[0],
              })
            },
          }
        }),
        isLimit: U.otype === 'limit',
        isMarket: U.otype === 'market',
        limit: U.limit === '' ? formatPrice(Nn).replace(/,/g, '') : U.limit,
        onLimit: function (l) {
          s.setState({
            limit: l.target.value,
          })
        },
        size: U.size,
        onSize: function (l) {
          s.setState({
            size: l.target.value,
          })
        },
        chips: [
          [0.25, '25%'],
          [0.5, '50%'],
          [0.75, '75%'],
          [1, 'Max'],
        ].map(function (l) {
          return {
            label: l[1],
            pick: function () {
              s.setState({
                size: (perpAccountStartingBalance * l[0]).toFixed(2),
              })
            },
          }
        }),
        lev: $,
        onLev: function (l) {
          s.setState({
            lev: parseInt(l.target.value, 10) || 1,
          })
        },
        posText: formatUsd(Tr),
        entryText: DU || U.otype === 'limit' ? '$' + formatPrice(vi) : '-',
        liqText: rr > 0 ? '$' + formatPrice(Ba) : '-',
        feeText: DU ? formatUsd(Xn.fees) : '-',
        hasNudge: !!Wi,
        nudge: Wi
          ? {
              logo: Wi.v.logo,
              name: Wi.v.name,
              saveText: formatUsd(Wi.save),
              pick: function () {
                var l = Object.assign({}, U.venue)
                ;((l[C.sym] = Wi.v.id),
                  s.setState({
                    venue: l,
                  }))
              },
            }
          : {
              logo: '',
              name: '',
              saveText: '',
              pick: null,
            },
        side: U.side,
        ctaText: cs,
        ctaDisabled: zl,
        sheetLong: function () {
          s.setState({
            side: 'long',
            sheet: 'open',
          })
        },
        sheetShort: function () {
          s.setState({
            side: 'short',
            sheet: 'open',
          })
        },
        closeAll: Ut,
      }
    )
  }
}
const pathByScreen = {
    home: '/',
    detail: '/',
    watch: '/watch',
    prop: '/prop',
    profile: '/profile',
  },
  screenByPath = {
    '/': 'detail',
    '/watch': 'watch',
    '/prop': 'prop',
    '/profile': 'profile',
  }
export function usePlatformController(N) {
  const [, s] = React.useReducer((R) => R + 1, 0),
    U = React.useRef(null)
  if (!U.current) {
    const R = new PlatformController(N)
    ;((R._force = s), (U.current = R))
  }
  const x = U.current,
    I = React.useRef(N)
  ;((x.props = N),
    React.useEffect(
      () => (
        x.componentDidMount && x.componentDidMount(),
        () => {
          x.componentWillUnmount && x.componentWillUnmount()
        }
      ),
      [x],
    ),
    React.useEffect(() => {
      I.current !== N && (x.componentDidUpdate && x.componentDidUpdate(I.current), (I.current = N))
    }),
    React.useEffect(() => {
      x.kitMount && x.kitMount()
    }),
    React.useEffect(() => {
      if (!N.syncUrl) return
      const R = () => {
        const ee = screenByPath[window.location.pathname] || 'detail'
        x.setState({
          screen: ee,
        })
      }
      return (window.addEventListener('popstate', R), () => window.removeEventListener('popstate', R))
    }, [x, N.syncUrl]))
  const w = x.state.screen
  return (
    React.useEffect(() => {
      if (!N.syncUrl || !w) return
      const R = pathByScreen[w] || '/'
      window.location.pathname !== R && window.history.pushState(null, '', R)
    }, [w, N.syncUrl]),
    x.renderVals()
  )
}
