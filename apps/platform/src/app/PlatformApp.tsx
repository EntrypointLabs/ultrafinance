import { useMountedPlatformController } from '../legacy/controller'
import type { PlatformAppProps } from './platformController'
import { PlatformStoreProvider } from './platformStore'
import { TopBar } from '../features/shell/TopBar'
import { MarketTicker } from '../features/shell/MarketTicker'
import { TradeTerminal } from '../features/trade/TradeTerminal'
import { ProfilePanel } from '../features/profile/ProfilePanel'
import { HomePage } from '../features/home/HomePage'
import { MarketWatchPage } from '../features/watch/MarketWatchPage'
import { WatchSheet } from '../features/watch/WatchSheet'
import { DevelopersPage } from '../features/developers/DevelopersPage'
import { PointsPage } from '../features/points/PointsPage'
import { CopyTradingPage } from '../features/copy/CopyTradingPage'
import { FundsSheet } from '../features/funds/FundsSheet'
import { ShareDialog } from '../features/share/ShareDialog'
import { TakeProfitStopLossSheet } from '../features/trade/TakeProfitStopLossSheet'
import { Toast } from '../features/shell/Toast'
import { AssetDetailsSheet } from '../features/assets/AssetDetailsSheet'
import { Celebration } from '../features/shell/Celebration'
import { SettingsSheet } from '../features/settings/SettingsSheet'
import { Onboarding } from '../features/onboarding/Onboarding'
import { InAppBrowser } from '../features/browser/InAppBrowser'
import { MarketDetailsSheet } from '../features/home/MarketDetailsSheet'
import { AssistantLauncher } from '../features/assistant/AssistantLauncher'
import { AssistantPanel } from '../features/assistant/AssistantPanel'
import { MobileTabBar } from '../features/shell/MobileTabBar'
import { SearchPalette } from '../features/search/SearchPalette'
import { MobileTradeBar } from '../features/shell/MobileTradeBar'
import { Scrim } from '../features/shell/Scrim'

export function PlatformApp(props: PlatformAppProps) {
  const controller = useMountedPlatformController(props)
  const s = controller.renderVals()
  return (
    <PlatformStoreProvider controller={controller}>
      <div
        className={s.appCls}
        data-chartfs={s.chartFsState}
        data-ai={s.aiLaunchState}
        data-theme={s.theme}
        data-accent={s.accentKey}
        data-screen={s.screen}
        data-sheet={s.sheet}
        data-drawer={s.drawer}
        data-vpanel={s.vpanelState}
        data-profile={s.profileState}
        data-account={s.account}
        data-wsheet={s.wsheetState}
      >
        <TopBar view={s} />
        <MarketTicker view={s} />
        <TradeTerminal view={s} />
        <ProfilePanel view={s} />
        <HomePage view={s} />
        <MarketWatchPage view={s} />
        <WatchSheet view={s} />
        <DevelopersPage view={s} />
        <PointsPage view={s} />
        <CopyTradingPage view={s} />
        <FundsSheet view={s} />
        <ShareDialog view={s} />
        <TakeProfitStopLossSheet view={s} />
        <Toast view={s} />
        <AssetDetailsSheet view={s} />
        <Celebration view={s} />
        <SettingsSheet view={s} />
        <Onboarding view={s} />
        <InAppBrowser view={s} />
        <MarketDetailsSheet view={s} />
        <AssistantLauncher view={s} />
        <AssistantPanel view={s} />
        <MobileTabBar view={s} />
        <SearchPalette view={s} />
        <MobileTradeBar view={s} />
        <Scrim view={s} />
      </div>
    </PlatformStoreProvider>
  )
}
