import type { CopyTrader } from '../../domain/copyTrading'
import { closeIconPath, StrokeIcon } from './CopyIcons'
import type { PositionDetailModel, TraderDetailModel } from './traderDetailModel'
import type { CopyActions } from './useCopyActions'

function SecondaryAction({
  trader,
  detail,
  sheet,
  actions,
}: {
  trader: CopyTrader
  detail: TraderDetailModel
  sheet: PositionDetailModel
  actions: CopyActions
}) {
  if (sheet.isMine)
    return (
      <button
        type="button"
        className="hm-act danger"
        onClick={() => actions.closeCopiedPosition(trader.id, sheet.positionKey, sheet.symbol, sheet.closedPnl)}
      >
        Close Position
      </button>
    )
  return (
    <button type="button" className="hm-act primary" onClick={() => actions.editCopyFromPosition(trader.id)}>
      {detail.isFollowing ? 'Edit Copy' : 'Copy ' + trader.id}
    </button>
  )
}

export function PositionDetailSheet({
  trader,
  detail,
  sheet,
  actions,
}: {
  trader: CopyTrader
  detail: TraderDetailModel
  sheet: PositionDetailModel
  actions: CopyActions
}) {
  return (
    <>
      <button
        type="button"
        className="hd-scrim cpd-scrim"
        aria-label="Close details"
        onClick={actions.closePositionDetail}
      />
      <div className="hd-sheet cpd-sheet" role="dialog" aria-label={`${sheet.title} details`}>
        <span className="hm-grab" aria-hidden="true" />
        <div className="hd-head">
          <img className="logo" src={sheet.logo} alt="" />
          <div className="hd-id">
            <b>
              {sheet.title}
              <span className="lev">{sheet.leverage}</span>
            </b>
            <small>
              <span className={`dir ${sheet.sideClass}`}>{sheet.side}</span>
              <img className="logo xxs" src={sheet.venueLogo} data-venue="1" alt="" />
              {sheet.venueName}
            </small>
          </div>
          <button type="button" className="hm-ibtn" aria-label="Close" onClick={actions.closePositionDetail}>
            <StrokeIcon size={18} strokeWidth="1.8" roundJoins={false}>
              <path d={closeIconPath} />
            </StrokeIcon>
          </button>
        </div>
        <div className="hd-hero num">
          <span>{sheet.heroLabel}</span>
          <b className={sheet.heroClass}>{sheet.hero}</b>
          <small className={sheet.heroClass}>{sheet.heroSub}</small>
        </div>
        <dl className="hd-grid num">
          {sheet.rows.map((row) => (
            <div key={row.k}>
              <dt>{row.k}</dt>
              <dd>{row.v}</dd>
            </div>
          ))}
        </dl>
        <div className="hd-actions hd-2">
          <button
            type="button"
            className="hm-act"
            onClick={() => actions.openPositionMarket(sheet.symbol, sheet.venueId)}
          >
            {'Open '}
            {sheet.title}
          </button>
          <SecondaryAction trader={trader} detail={detail} sheet={sheet} actions={actions} />
        </div>
      </div>
    </>
  )
}
