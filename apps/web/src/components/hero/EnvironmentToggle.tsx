import type { Environment } from '../../content/dashboard'
import { classNames } from '../../lib/classNames'

interface EnvironmentToggleProps {
  environment: Environment
  onChange: (environment: Environment) => void
}

export function EnvironmentToggle({ environment, onChange }: EnvironmentToggleProps) {
  return (
    <div className="env">
      <button type="button" className={classNames(environment === 'test' && 'on')} onClick={() => onChange('test')}>
        Test
      </button>
      <button type="button" className={classNames(environment === 'live' && 'on')} onClick={() => onChange('live')}>
        Live
      </button>
    </div>
  )
}
