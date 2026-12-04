import type { PlatformAppProps, PlatformControllerInstance } from '../app/platformController'

export interface PlatformViewModel {
  appCls: string
  chartFsState: string
  aiLaunchState: string
  theme: string
  accentKey: string
  screen: string
  sheet: string
  drawer: string
  vpanelState: string
  profileState: string
  account: string
  wsheetState: string
  [key: string]: unknown
}

export interface MountedPlatformController extends PlatformControllerInstance {
  renderVals(): PlatformViewModel
}

export function useMountedPlatformController(props: PlatformAppProps): MountedPlatformController
