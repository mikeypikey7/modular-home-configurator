import { useConfigStore, EXTERIOR_MATERIALS, ROOF_MATERIALS, COLOR_SWATCHES, UPGRADES } from '../store'
import { formatEUR } from '../pricing'

function Section({ title, children }) {
  return (
    <div className="section">
      <div className="section-title">{title}</div>
      <div className="section-body">{children}</div>
    </div>
  )
}

function Stepper({ value, min, max, onChange }) {
  return (
    <div className="stepper">
      <button onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>−</button>
      <span>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>+</button>
    </div>
  )
}

export default function Sidebar() {
  const c = useConfigStore()

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <div className="kicker">CONFIGURE</div>
        <h1>Your Modular Home</h1>
        <p className="sub">
          {c.viewMode === 'orbit'
            ? 'Drag to orbit · scroll to zoom'
            : 'Click to look · WASD to move · Shift to run · Esc to exit'}
        </p>
      </div>

      <div className="view-controls">
        <div className="view-row">
          <span className="view-label">View</span>
          <div className="seg seg-sm">
            <button
              className={c.viewMode === 'orbit' ? 'on' : ''}
              onClick={() => c.setViewMode('orbit')}
            >Tour outside</button>
            <button
              className={c.viewMode === 'walk' ? 'on' : ''}
              onClick={() => c.setViewMode('walk')}
            >Walk inside</button>
          </div>
        </div>
        <div className="view-row">
          <span className="view-label">Time</span>
          <div className="seg seg-sm">
            <button
              className={c.timeOfDay === 'day' ? 'on' : ''}
              onClick={() => c.setTimeOfDay('day')}
            >☀ Day</button>
            <button
              className={c.timeOfDay === 'night' ? 'on' : ''}
              onClick={() => c.setTimeOfDay('night')}
            >☾ Night</button>
          </div>
        </div>
      </div>

      <Section title="Style">
        <div className="seg">
          <button
            className={c.style === 'modern' ? 'on' : ''}
            onClick={() => c.setStyle('modern')}
          >Modern (flat roof)</button>
          <button
            className={c.style === 'traditional' ? 'on' : ''}
            onClick={() => c.setStyle('traditional')}
          >Traditional (pitched)</button>
        </div>
      </Section>

      <Section title={`Footprint · ${c.width}m × ${c.depth}m  (${c.width * c.depth} m²)`}>
        <label className="slider-row">
          <span>Width</span>
          <input
            type="range" min={6} max={14} step={1}
            value={c.width}
            onChange={(e) => c.setWidth(+e.target.value)}
          />
          <span className="val">{c.width}m</span>
        </label>
        <label className="slider-row">
          <span>Depth</span>
          <input
            type="range" min={8} max={16} step={1}
            value={c.depth}
            onChange={(e) => c.setDepth(+e.target.value)}
          />
          <span className="val">{c.depth}m</span>
        </label>
      </Section>

      <Section title="Rooms">
        <div className="row">
          <span>Bedrooms</span>
          <Stepper value={c.bedrooms} min={1} max={4} onChange={c.setBedrooms} />
        </div>
        <div className="row">
          <span>Bathrooms <em className="hint">+ {formatEUR(12500)} each</em></span>
          <Stepper value={c.bathrooms} min={1} max={3} onChange={c.setBathrooms} />
        </div>
      </Section>

      <Section title="Exterior Material">
        <div className="material-grid">
          {Object.entries(EXTERIOR_MATERIALS).map(([key, m]) => (
            <button
              key={key}
              className={'material-card ' + (c.exteriorMaterial === key ? 'on' : '')}
              onClick={() => c.setExteriorMaterial(key)}
            >
              <span className="swatch" style={{ background: m.color }} />
              <span className="material-label">{m.label}</span>
              <span className="material-mul">
                {m.multiplier === 1 ? 'standard' : `${Math.round((m.multiplier - 1) * 100)}%`}
              </span>
            </button>
          ))}
        </div>
        <div className="swatches">
          {COLOR_SWATCHES.map((s) => (
            <button
              key={s}
              className={'swatch-pick ' + (c.exteriorColor.toLowerCase() === s.toLowerCase() ? 'on' : '')}
              style={{ background: s }}
              onClick={() => c.setExteriorColor(s)}
              aria-label={`Color ${s}`}
            />
          ))}
        </div>
      </Section>

      <Section title="Roof Material">
        <div className="material-grid">
          {Object.entries(ROOF_MATERIALS).map(([key, m]) => (
            <button
              key={key}
              className={'material-card ' + (c.roofMaterial === key ? 'on' : '')}
              onClick={() => c.setRoofMaterial(key)}
            >
              <span className="swatch" style={{ background: m.color }} />
              <span className="material-label">{m.label}</span>
              <span className="material-mul">
                {m.multiplier === 1 ? 'standard' : `+${Math.round((m.multiplier - 1) * 100)}%`}
              </span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Premium Upgrades">
        <div className="upgrades">
          {Object.entries(UPGRADES).map(([key, u]) => (
            <label key={key} className={'upgrade ' + (c.upgrades[key] ? 'on' : '')}>
              <input
                type="checkbox"
                checked={!!c.upgrades[key]}
                onChange={() => c.toggleUpgrade(key)}
              />
              <span className="upgrade-label">{u.label}</span>
              <span className="upgrade-price">+ {formatEUR(u.price)}</span>
            </label>
          ))}
        </div>
      </Section>

      <div className="footer-note">
        Indicative pricing. Final quote subject to site survey, planning, groundworks &amp; transport.
      </div>
    </aside>
  )
}
