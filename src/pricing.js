import { EXTERIOR_MATERIALS, ROOF_MATERIALS, UPGRADES } from './store'

const BASE_PRICE_PER_M2 = 2200
const BEDROOM_BASE_INCLUDED = 1
const BEDROOM_ADDER = 8500
const BATHROOM_BASE_INCLUDED = 1
const BATHROOM_ADDER = 12500

export function calculateBreakdown(c) {
  const area = c.width * c.depth
  const baseShell = area * BASE_PRICE_PER_M2
  const exteriorMul = EXTERIOR_MATERIALS[c.exteriorMaterial].multiplier
  const roofMul = ROOF_MATERIALS[c.roofMaterial].multiplier
  const shellWithMaterials = baseShell * exteriorMul * roofMul

  const extraBedrooms = Math.max(0, c.bedrooms - BEDROOM_BASE_INCLUDED)
  const extraBathrooms = Math.max(0, c.bathrooms - BATHROOM_BASE_INCLUDED)
  const bedroomCost = extraBedrooms * BEDROOM_ADDER
  const bathroomCost = extraBathrooms * BATHROOM_ADDER

  const upgradeLines = Object.entries(c.upgrades)
    .filter(([, on]) => on)
    .map(([key]) => ({ key, label: UPGRADES[key].label, price: UPGRADES[key].price }))
  const upgradeCost = upgradeLines.reduce((s, l) => s + l.price, 0)

  const total = shellWithMaterials + bedroomCost + bathroomCost + upgradeCost

  return {
    area,
    shellWithMaterials,
    bedroomCost,
    bathroomCost,
    extraBedrooms,
    extraBathrooms,
    upgradeLines,
    upgradeCost,
    total,
  }
}

export function formatEUR(n) {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(n)
}
