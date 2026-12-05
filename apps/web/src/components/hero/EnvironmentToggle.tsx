import type { Environment } from '../../content/dashboard'
import { classNames } from '../../lib/classNames'

// EnvironmentToggleProps are the current mode and the handler that changes it.
interface EnvironmentToggleProps {
  environment: Environment
  onChange: (environment: Environment) => void
}

// EnvironmentToggle switches the console between Test and Live mode.
export function EnvironmentToggle({ environment, onChange }: EnvironmentToggleProps) {
  return (
    <div className="env">
      <button type="button" className={classNames(environment === 'test' && 'on')} aria-pressed={environment === 'test'} onClick={() => onChange('test')}>
        <i className="dot t" />
        Test
      </button>
      <button type="button" className={classNames(environment === 'live' && 'on')} aria-pressed={environment === 'live'} onClick={() => onChange('live')}>
        <i className="dot l" />
        Live
      </button>
    </div>
  )
}
