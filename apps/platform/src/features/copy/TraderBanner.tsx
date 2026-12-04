import { usePlatformState } from '../../app/platformStore'
import { eyeIconPath, heartIconPath, InfoTip, PathIcon } from './CopyIcons'
import { TipMenu } from './TipMenu'
import type { TraderDetailModel } from './traderDetailModel'
import type { TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'

export function TraderBanner({
  row,
  detail,
  actions,
}: {
  row: TraderRowModel
  detail: TraderDetailModel
  actions: CopyActions
}) {
  const traderId = row.trader.id
  const isTipMenuOpen = usePlatformState().cpTip === traderId
  return (
    <div className="cp-ban">
      <div className="cp-ban-l">
        <img className={`cp-av lg ${row.ring}`} src={row.avatar} alt="" width="56" height="56" />
        <div className="cp-ban-t">
          <b>{traderId}</b>
          <span>{row.trader.bio}</span>
          <div className="cp-chips">
            <span className="cp-chip">
              {detail.venues.map((venue) => (
                <img key={venue.name} className="logo xxs" src={venue.logo} alt={venue.name} title={venue.name} />
              ))}
              {detail.venueText}
            </span>
            <span className="cp-chip">
              {detail.profitShareLabel}
              <InfoTip text="Leaders can switch a flat 10% profit share on or off. It is taken only from profit you make while copying, never from losses." />
            </span>
            <span className="cp-chip num">{detail.copiersText}</span>
            <span className="cp-chip num">{detail.ageText}</span>
          </div>
        </div>
      </div>
      <div className="cp-ban-r">
        {!detail.isFollowing ? (
          <button
            type="button"
            className={`mini cp-watch ${detail.isWatched}`}
            aria-pressed={detail.isWatched ? 'true' : 'false'}
            onClick={() => actions.toggleWatch(traderId, detail.isWatched)}
          >
            <PathIcon size={14} path={eyeIconPath} />
            <span>{detail.isWatched ? 'Watching' : 'Watch'}</span>
          </button>
        ) : null}
        <div className="cp-tipw">
          <button
            type="button"
            className="mini"
            aria-expanded={isTipMenuOpen}
            onClick={() => actions.toggleTipMenu(traderId)}
          >
            <PathIcon size={14} path={heartIconPath} />
            <span>Tip</span>
          </button>
          {isTipMenuOpen ? <TipMenu traderId={traderId} className="dd-menu cp-tipm" actions={actions} /> : null}
        </div>
      </div>
    </div>
  )
}
