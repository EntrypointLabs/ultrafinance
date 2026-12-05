import { DASHBOARD_ICON_PATHS, type DashboardIconName } from '../../content/dashboard'

// DashboardIcon draws one of the console's outline icons by name.
export function DashboardIcon({ name }: { name: DashboardIconName }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      <path d={DASHBOARD_ICON_PATHS[name]} />
    </svg>
  )
}
