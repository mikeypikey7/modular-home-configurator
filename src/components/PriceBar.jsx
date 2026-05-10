import { useConfigStore } from '../store'
import { calculateBreakdown, formatEUR } from '../pricing'
import { useState } from 'react'

export default function PriceBar() {
  const c = useConfigStore()
  const b = calculateBreakdown(c)
  const [open, setOpen] = useState(false)

  return (
    <div className={'pricebar ' + (open ? 'open' : '')}>
      <button className="pricebar-toggle" onClick={() => setOpen(!open)}>
        {open ? 'Hide breakdown ▾' : 'Show breakdown ▴'}
      </button>

      {open && (
        <div className="breakdown">
          <div className="bd-row">
            <span>Shell · {b.area} m² with selected materials</span>
            <strong>{formatEUR(b.shellWithMaterials)}</strong>
          </div>
          {b.extraBedrooms > 0 && (
            <div className="bd-row">
              <span>{b.extraBedrooms} extra bedroom{b.extraBedrooms > 1 ? 's' : ''}</span>
              <strong>{formatEUR(b.bedroomCost)}</strong>
            </div>
          )}
          {b.extraBathrooms > 0 && (
            <div className="bd-row">
              <span>{b.extraBathrooms} extra bathroom{b.extraBathrooms > 1 ? 's' : ''}</span>
              <strong>{formatEUR(b.bathroomCost)}</strong>
            </div>
          )}
          {b.upgradeLines.map((u) => (
            <div className="bd-row" key={u.key}>
              <span>{u.label}</span>
              <strong>{formatEUR(u.price)}</strong>
            </div>
          ))}
        </div>
      )}

      <div className="pricebar-main">
        <div>
          <div className="pricebar-label">Estimated total</div>
          <div className="pricebar-total">{formatEUR(b.total)}</div>
        </div>
        <button className="cta">Request a Quote →</button>
      </div>
    </div>
  )
}
