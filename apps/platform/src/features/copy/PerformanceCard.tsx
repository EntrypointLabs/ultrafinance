import { InfoTip, SnapshotButton } from './CopyIcons'
import { RangeTabs } from './RangeTabs'
import { ReturnChart } from './ReturnChart'
import type { TraderDetailModel } from './traderDetailModel'
import type { CopyActions } from './useCopyActions'

export function PerformanceCard({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  return (
    <section className="mw-card snap-card" data-snap="copy-performance">
      <div className="mw-card-h">
        <div>
          <h2 className="h-i">
            Performance
            <InfoTip text="How the leader account has grown over the range, measured from the start of the range." />
          </h2>
        </div>
        <div className="cp-hr">
          <div className="ttg cp-rng" role="tablist" aria-label="Range">
            <RangeTabs rangeDays={detail.rangeDays} actions={actions} withIcons />
          </div>
          <SnapshotButton onSave={actions.saveSnapshot} />
        </div>
      </div>
      <div className="cp-cb">
        <div className="cp-cap">Return (%)</div>
        {detail.chart ? <ReturnChart chart={detail.chart} actions={actions} /> : null}
      </div>
    </section>
  )
}
