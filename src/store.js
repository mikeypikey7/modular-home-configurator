import { create } from 'zustand'

export const EXTERIOR_MATERIALS = {
  woodCladding: { label: 'Vertical Cedar Cladding', color: '#8B6F47', roughness: 0.85, metalness: 0.0, multiplier: 1.00 },
  render:       { label: 'White Render',             color: '#EFEDE6', roughness: 0.95, metalness: 0.0, multiplier: 0.95 },
  brick:        { label: 'Hand-laid Brick',          color: '#9C5A4A', roughness: 0.9,  metalness: 0.0, multiplier: 1.18 },
  metalPanel:   { label: 'Black Standing Seam',      color: '#2A2A2D', roughness: 0.45, metalness: 0.7, multiplier: 1.12 },
}

export const ROOF_MATERIALS = {
  standingSeam: { label: 'Standing Seam (charcoal)', color: '#33363B', roughness: 0.4,  metalness: 0.75, multiplier: 1.00 },
  slate:        { label: 'Natural Slate',            color: '#3F4448', roughness: 0.8,  metalness: 0.05, multiplier: 1.14 },
  greenRoof:    { label: 'Living Green Roof',        color: '#5C7A4A', roughness: 1.0,  metalness: 0.0,  multiplier: 1.22 },
  terracotta:   { label: 'Terracotta Tile',          color: '#A24F2C', roughness: 0.85, metalness: 0.0,  multiplier: 1.06 },
}

export const COLOR_SWATCHES = [
  '#8B6F47', '#3A3A3A', '#EFEDE6', '#5C6B5A',
  '#9C5A4A', '#2C3E50', '#C9B79C', '#1A1A1A',
]

export const UPGRADES = {
  floorToCeilingGlazing: { label: 'Floor-to-ceiling Glazing',     price: 8500 },
  solar:                 { label: 'Solar PV Array (5kW)',         price: 12500 },
  underfloorHeating:     { label: 'Underfloor Heating',           price: 6800 },
  premiumKitchen:        { label: 'Premium Kitchen Package',      price: 15500 },
  smartHome:             { label: 'Smart Home System',            price: 5200 },
  triplePane:            { label: 'Triple-Pane Insulated Glass',  price: 4400 },
}

export const useConfigStore = create((set) => ({
  style: 'modern',
  width: 10,
  depth: 12,
  bedrooms: 2,
  bathrooms: 1,
  exteriorMaterial: 'woodCladding',
  exteriorColor: '#8B6F47',
  roofMaterial: 'standingSeam',
  upgrades: {
    floorToCeilingGlazing: false,
    solar: false,
    underfloorHeating: false,
    premiumKitchen: false,
    smartHome: false,
    triplePane: false,
  },

  viewMode: 'orbit',     // 'orbit' | 'walk'
  timeOfDay: 'day',      // 'day'   | 'night'
  setViewMode: (m) => set({ viewMode: m }),
  setTimeOfDay: (t) => set({ timeOfDay: t }),

  setStyle: (style) => set({ style }),
  setWidth: (width) => set({ width }),
  setDepth: (depth) => set({ depth }),
  setBedrooms: (bedrooms) => set({ bedrooms }),
  setBathrooms: (bathrooms) => set({ bathrooms }),
  setExteriorMaterial: (m) => set((s) => ({
    exteriorMaterial: m,
    exteriorColor: EXTERIOR_MATERIALS[m].color,
  })),
  setExteriorColor: (c) => set({ exteriorColor: c }),
  setRoofMaterial: (m) => set({ roofMaterial: m }),
  toggleUpgrade: (key) => set((s) => ({
    upgrades: { ...s.upgrades, [key]: !s.upgrades[key] }
  })),
}))
