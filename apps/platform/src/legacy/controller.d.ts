import type { PlatformAppProps, PlatformControllerInstance } from '../app/platformController'

export interface PlatformViewModel {
  theme: string
  accentKey: string
  [key: string]: unknown
}

export interface MountedPlatformController extends PlatformControllerInstance {
  renderVals(): PlatformViewModel
}

export function useMountedPlatformController(props: PlatformAppProps): MountedPlatformController
