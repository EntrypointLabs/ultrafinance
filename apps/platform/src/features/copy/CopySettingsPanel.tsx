import type { ReactNode } from 'react'
import { formatFixed } from '../../domain/formatting'
import { closeIconPath, InfoTip, PathIcon, SegmentIcon } from './CopyIcons'
import { formatSizeScale } from './copyFormat'
import type { CopySettings, CopySizingMode } from './copyState'
import type { TraderDetailModel } from './traderDetailModel'
import type { TraderRowModel } from './traderList'
import type { CopyActions } from './useCopyActions'

type NumericSetting = 'mult' | 'alloc' | 'lev' | 'dd'

const sizingModes: { mode: CopySizingMode; label: string; icon: string }[] = [
  { mode: 'prop', label: 'Proportional', icon: 'M21 12A9 9 0 1 1 12 3M12 3v9h9' },
  { mode: 'mult', label: 'Multiplier', icon: 'M6 6l12 12M18 6 6 18' },
]

const existingPositionModes: { includeOpen: boolean; label: string; icon: string }[] = [
  { includeOpen: false, label: 'New Only', icon: 'M12 5v14M5 12h14' },
  { includeOpen: true, label: 'Include Open', icon: 'm12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5' },
]

const allocationShares: { percent: number; label: string }[] = [
  { percent: 25, label: '25%' },
  { percent: 50, label: '50%' },
  { percent: 75, label: '75%' },
  { percent: 100, label: 'Max' },
]

interface SegmentOption {
  key: string
  label: string
  icon: string
  isActive: boolean
  onPick: () => void
}

interface SegmentedFieldProps {
  label: string
  groupLabel: string
  hint: string
  options: SegmentOption[]
}

function SegmentedField({ label, groupLabel, hint, options }: SegmentedFieldProps) {
  return (
    <div className="cp-f">
      <span className="cp-fl">
        {label}
        <InfoTip text={hint} />
      </span>
      <div className="ttg cp-seg" role="tablist" aria-label={groupLabel}>
        {options.map((option) => (
          <button
            key={option.key}
            type="button"
            role="tab"
            className={option.isActive ? 'is-active' : ''}
            aria-selected={option.isActive ? 'true' : 'false'}
            onClick={option.onPick}
          >
            <SegmentIcon path={option.icon} />
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

interface NumberFieldProps {
  setting: NumericSetting
  label: string
  ariaLabel: string
  hint: string
  settings: CopySettings
  error: string
  onChange: (setting: NumericSetting, value: string) => void
  children?: ReactNode
}

function NumberField({ setting, label, ariaLabel, hint, settings, error, onChange, children }: NumberFieldProps) {
  return (
    <div className="cp-f">
      <span className="cp-fl">
        {label}
        <InfoTip text={hint} />
      </span>
      <input
        className="fd-input num"
        type="text"
        inputMode="decimal"
        enterKeyHint="done"
        aria-label={ariaLabel}
        value={settings[setting] ?? ''}
        onChange={(event) => onChange(setting, event.target.value)}
      />
      {children}
      {error ? <p className="cp-err">{error}</p> : null}
    </div>
  )
}

function SettingsActions({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  const traderId = detail.trader.id
  if (!detail.isFollowing)
    return (
      <button
        type="button"
        className="cta fd-cta"
        disabled={detail.hasErrors}
        onClick={() => {
          if (!detail.hasErrors) actions.startCopying(traderId, detail.settings, detail.resolvedSettings.alloc)
        }}
      >
        Start Copying
      </button>
    )
  return (
    <div className="cp-cta2">
      <button
        type="button"
        className="ob-btn"
        disabled={detail.status === 'stopped'}
        onClick={() => actions.togglePause(traderId, detail.follow!)}
      >
        {detail.isPaused ? 'Resume Copying' : 'Pause Copying'}
      </button>
      <button type="button" className="ob-btn ghost cp-stop" onClick={() => actions.stopCopying(traderId)}>
        Stop Copying
      </button>
    </div>
  )
}

const statusText = { draft: 'Draft', active: 'Active', paused: 'Paused', stopped: 'Auto-stopped' }
const statusTone = { draft: 'mute', active: 'ok', paused: 'mute', stopped: 'warn' }

export function CopySettingsPanel({
  row,
  detail,
  actions,
}: {
  row: TraderRowModel
  detail: TraderDetailModel
  actions: CopyActions
}) {
  const traderId = row.trader.id
  const settings = detail.settings
  const updateSetting = (setting: NumericSetting, value: string) =>
    actions.updateSettings(traderId, { [setting]: value })
  const previewRows = [
    { k: 'Scale (x)', v: formatSizeScale(detail.mirror.sizeRatio) },
    { k: 'Margin in Use (USDC)', v: formatFixed(detail.mirror.totalMargin, 2) },
    { k: 'Positions Mirrored', v: detail.mirror.mirroredCount + ' of ' + detail.mirror.totalCount },
    { k: 'Available (USDC)', v: formatFixed(detail.available, 2) },
    { k: 'Profit Share (%)', v: row.trader.share ? '10' : '0' },
  ]
  return (
    <aside className="mw-card cp-set" aria-label="Copy settings">
      <span className="grab cp-grab" aria-hidden="true" />
      <div className="mw-card-h">
        <div>
          <h2 className="h-i">
            <img className="cp-av cpd-sav" src={row.avatar} alt="" width="22" height="22" />
            <span className="cpd-st">{(detail.isFollowing ? 'Edit copy of ' : 'Copy ') + traderId}</span>
            <span className="cpd-dt">{detail.isFollowing ? 'Your Copy Settings' : 'Copy Settings'}</span>
            <InfoTip text="Changes apply to trades opened from now on. Trades already mirrored keep the size they were opened with. Every trade runs on the same venue as the leader." />
          </h2>
        </div>
        <em className={'cp-state ' + statusTone[detail.status]}>{statusText[detail.status]}</em>
        <button type="button" className="cp-sclose" aria-label="Close" onClick={actions.closeSettingsSheet}>
          <PathIcon size={18} path={closeIconPath} />
        </button>
      </div>
      <div className="cp-sb">
        <SegmentedField
          label="Sizing"
          groupLabel="Sizing"
          hint="Proportional scales every trade by your allocation relative to the leader equity, so a small account takes small positions. Multiplier sizes every trade as a fixed multiple of the leader margin."
          options={sizingModes.map((entry) => ({
            key: entry.mode,
            label: entry.label,
            icon: entry.icon,
            isActive: settings.mode === entry.mode,
            onPick: () => actions.updateSettings(traderId, { mode: entry.mode }),
          }))}
        />
        {settings.mode === 'mult' ? (
          <NumberField
            setting="mult"
            label="Multiplier (x)"
            ariaLabel="Multiplier"
            hint="Your margin on each trade is the leader margin times this number. Your allocation still caps the total."
            settings={settings}
            error={detail.errors.mult}
            onChange={updateSetting}
          />
        ) : null}
        <NumberField
          setting="alloc"
          label="Allocation (USDC)"
          ariaLabel="Allocation"
          hint="The most margin this leader can use from your balance. Trades that would go over are trimmed or skipped."
          settings={settings}
          error={detail.errors.alloc}
          onChange={updateSetting}
        >
          <div className="chips cp-chips4">
            {allocationShares.map((share) => (
              <button
                key={share.percent}
                type="button"
                className="chip"
                onClick={() =>
                  actions.updateSettings(traderId, { alloc: String(Math.floor(detail.budget * share.percent) / 100) })
                }
              >
                {share.label}
              </button>
            ))}
          </div>
        </NumberField>
        <div className="cp-2">
          <NumberField
            setting="lev"
            label="Max Leverage (x)"
            ariaLabel="Max leverage"
            hint="Trades above this leverage are copied at this cap instead, so your size is smaller than the leader."
            settings={settings}
            error={detail.errors.lev}
            onChange={updateSetting}
          />
          <NumberField
            setting="dd"
            label="Stop at Drawdown (%)"
            ariaLabel="Stop at drawdown"
            hint="Copying stops on its own when your equity falls this far from its peak since you started."
            settings={settings}
            error={detail.errors.dd}
            onChange={updateSetting}
          />
        </div>
        <SegmentedField
          label="Existing Positions"
          groupLabel="Existing positions"
          hint="New Only copies trades the leader opens after you start. Include Open also mirrors positions the leader already holds, at the current price."
          options={existingPositionModes.map((entry) => ({
            key: entry.label,
            label: entry.label,
            icon: entry.icon,
            isActive: !!settings.open === entry.includeOpen,
            onPick: () => actions.updateSettings(traderId, { open: entry.includeOpen }),
          }))}
        />
        <div className="pp-rows cp-prev">
          {previewRows.map((previewRow) => (
            <div key={previewRow.k} className="obs-row">
              <span>{previewRow.k}</span>
              <b className="num">{previewRow.v}</b>
            </div>
          ))}
        </div>
        <SettingsActions detail={detail} actions={actions} />
      </div>
    </aside>
  )
}
