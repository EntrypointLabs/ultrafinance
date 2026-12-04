import type { ReturnChartModel } from './returnChartModel'
import type { CopyActions } from './useCopyActions'

export function ReturnChart({ chart, actions }: { chart: ReturnChartModel; actions: CopyActions }) {
  const hover = chart.hover
  return (
    <div className={chart.className}>
      <div className="cp-plot">
        <svg className="cp-asv" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="cp-area" d={chart.areaPath} />
        </svg>
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path className="cp-zero" d={chart.zeroPath} vectorEffect="non-scaling-stroke" />
          <path className="cp-line" d={chart.linePath} vectorEffect="non-scaling-stroke" />
        </svg>
        <i className="cp-end" style={{ top: chart.endY + '%' }} />
        {hover ? (
          <>
            <i className="cp-vl" style={{ left: hover.x + '%' }} />
            <i className="cp-dot" style={{ left: hover.x + '%', top: hover.y + '%' }} />
            <div className={`cp-tip ${hover.tipSide}`} style={{ left: hover.x + '%' }}>
              <span>{hover.date}</span>
              <b className={hover.valueClass}>{hover.value}</b>
            </div>
          </>
        ) : null}
        <div
          className="cp-hit"
          onPointerMove={(event) => actions.hoverChart(chart.id, chart.pointCount, event)}
          onPointerDown={(event) => actions.hoverChart(chart.id, chart.pointCount, event)}
          onPointerLeave={actions.leaveChart}
        />
      </div>
      <div className="cp-x num">
        <span>{chart.firstDate}</span>
        <span>{chart.lastDate}</span>
      </div>
    </div>
  )
}
