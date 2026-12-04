import { usePlatformState } from '../../app/platformStore'
import { CopyListToolbar } from './CopyListToolbar'
import { InfoTip } from './CopyIcons'
import { MobileCopyHome } from './MobileCopyHome'
import { TraderTable } from './TraderTable'
import { buildTraderList } from './traderList'
import { useCopyActions } from './useCopyActions'
import { useCopyBook } from './useCopyBook'

const pageIntro =
  'Mirror the trades of top traders on the same venue they trade. Watch anyone first, copy when you are ready, and stop whenever you like.'

export function CopyTradingPage() {
  const state = usePlatformState()
  const book = useCopyBook()
  const actions = useCopyActions(book)
  const list = buildTraderList(state, book)
  return (
    <section className="page page-copy" aria-label="Copy">
      <div className="page-inner cp">
        {state.screen === 'copy' ? <MobileCopyHome book={book} list={list} actions={actions} /> : null}
        <header className="page-head wh cp-head2">
          <div>
            <h1 className="h-i">
              Copy
              <InfoTip text={pageIntro} />
            </h1>
          </div>
        </header>
        <CopyListToolbar list={list} actions={actions} />
        <TraderTable book={book} list={list} actions={actions} />
      </div>
    </section>
  )
}
