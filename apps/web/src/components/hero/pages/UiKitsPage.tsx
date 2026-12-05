import { UI_KITS } from '../../../content/dashboard'
import { InfoMark, PageHeader, Segments } from './DashboardBuildingBlocks'

// UiKitsPage mirrors the console's UI Kits: the kit picker and a card per kit with its screens.
export function UiKitsPage() {
  return (
    <>
      <PageHeader title="UI Kits" />
      <div className="ovbar">
        <span className="ph-a">
          <Segments options={['Pro', 'Lite']} selected="Pro" />
          <InfoMark />
        </span>
        <Segments options={['Kits 5', 'Blocks 8']} selected="Kits 5" />
      </div>
      <div className="kits">
        {UI_KITS.map((kit) => (
          <div className="card kit" key={kit.name}>
            <div className="kit-shot" style={{ background: kit.ground }}>
              <span className="kit-desk">
                <i style={{ background: kit.accent }} />
                <i />
                <i />
              </span>
              <span className="kit-phone">
                <i style={{ background: kit.accent }} />
              </span>
            </div>
            <div className="kit-t">
              <b>{kit.name}</b>
              <small>{kit.description}</small>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
