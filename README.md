# Modular Home Configurator

A real-time 3D configurator for modular homes — built with React, Three.js (via `@react-three/fiber`), and Zustand.

## Features

- **Two architectural styles**: modern flat-roof vs traditional pitched-roof, swapped live
- **Real procedural geometry**: walls with cut-out window/door openings (`THREE.Shape` + `ExtrudeGeometry`), pitched-roof prism, parametric interior partitions with door cutouts
- **Live floor plan**: bedroom & bathroom counts redraw partitions, back-wall windows, and furniture placement in real time
- **Materials & pricing**: cedar / render / brick / metal exterior; standing seam / slate / green / terracotta roof; each carries a cost multiplier feeding into a transparent line-itemised price breakdown
- **Premium upgrades**: floor-to-ceiling glazing, solar PV, underfloor heating, premium kitchen, smart home, triple-pane glazing
- **Walk-around mode**: first-person camera with WASD + mouse-look (`PointerLockControls`); ceiling and door openings appear so you can stroll between rooms
- **Day / Night**: full lighting flip — sun → moon, sky → stars, glass → emissive warm windows, plus interior point-lights for night walks
- **Scale references**: a 4.4 m car and 1.78 m human figure parked beside the house so the footprint reads at a glance

## Run locally

```bash
npm install
npm run dev
```

Vite dev server defaults to <http://localhost:5173>.

## Build

```bash
npm run build
```

Output lands in `dist/`.

## Stack

- React 18 + Vite
- `three`, `@react-three/fiber`, `@react-three/drei`
- `zustand` for state
