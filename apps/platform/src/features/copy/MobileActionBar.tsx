import { usePlatformState } from '../../app/platformStore'
import { heartIconPath, PathIcon } from './CopyIcons'
import { TipMenu } from './TipMenu'
import type { TraderDetailModel } from './traderDetailModel'
import type { TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'

export function MobileActionBar({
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
    <div className="cp-mbar">
      {!detail.isFollowing ? (
        <>
          <button type="button" className="cta long cp-mcta" onClick={() => actions.openSettingsSheet(traderId)}>
            {'Copy '}
            {traderId}
          </button>
          <button
            type="button"
            className={`ob-btn cp-mcta2 ${detail.isWatched}`}
            aria-pressed={detail.isWatched ? 'true' : 'false'}
            onClick={() => actions.toggleWatch(traderId, detail.isWatched)}
          >
            {detail.isWatched ? 'Watching' : 'Watch'}
          </button>
        </>
      ) : (
        <>
          <button type="button" className="cta long cp-mcta" onClick={() => actions.openSettingsSheet(traderId)}>
            Edit Copy
          </button>
          <button
            type="button"
            className="ob-btn cp-mcta2"
            disabled={detail.status === 'stopped'}
            onClick={() => actions.togglePause(traderId, detail.follow!)}
          >
            {detail.isPaused ? 'Resume' : 'Pause'}
          </button>
        </>
      )}
      <div className="cp-mtipw">
        <button
          type="button"
          className={`ob-btn cp-mheart ${detail.tipped > 0 ? 'is-tipped' : ''}`}
          aria-label={'Tip ' + traderId + (detail.tipped > 0 ? ', you have tipped ' + detail.tipped + ' USDC' : '')}
          aria-haspopup="menu"
          aria-expanded={isTipMenuOpen}
          onClick={() => actions.toggleTipMenu(traderId)}
        >
          <PathIcon size={20} path={heartIconPath} />
        </button>
        {isTipMenuOpen ? (
          <TipMenu
            traderId={traderId}
            className="dd-menu cp-tipm cp-mtipm"
            ariaLabel="Tip Amount (USDC)"
            actions={actions}
          />
        ) : null}
      </div>
    </div>
  )
}
