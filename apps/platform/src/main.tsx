import { createRoot } from 'react-dom/client'
import './styles/document.css'
import './styles/platform.css'
import { PlatformApp } from './app/PlatformApp'
import type { PlatformAppProps } from './app/platformController'

function readInitialPropsFromHash(): PlatformAppProps {
  try {
    return location.hash.length > 1 ? JSON.parse(decodeURIComponent(location.hash.slice(1))) : {}
  } catch {
    return {}
  }
}

createRoot(document.getElementById('root')!).render(<PlatformApp {...readInitialPropsFromHash()} />)
