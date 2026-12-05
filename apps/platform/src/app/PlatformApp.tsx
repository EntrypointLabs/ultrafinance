import { useMountedPlatformController } from '../legacy/controller'
import type { PlatformAppProps } from './platformController'
import { DevelopersPage } from '../features/developers/DevelopersPage'
import { DesktopOnlyNotice } from '../features/desktop/DesktopOnlyNotice'
import { Toast } from '../features/shell/Toast'

const desktopMinWidth = 1024

// PlatformApp renders the console on desktop and a desktop-only notice on narrower screens.
export function PlatformApp(props: PlatformAppProps) {
  const controller = useMountedPlatformController(props)
  const s = controller.renderVals()
  const width = controller.state.vw || window.innerWidth
  return (
    <div className="app" data-theme={s.theme} data-accent={s.accentKey} data-screen="developers">
      {width < desktopMinWidth ? (
        <DesktopOnlyNotice />
      ) : (
        <>
          <DevelopersPage view={s} />
          <Toast view={s} />
        </>
      )}
    </div>
  )
}
