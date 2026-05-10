import { useMemo } from 'react'
import * as THREE from 'three'
import { useConfigStore, EXTERIOR_MATERIALS, ROOF_MATERIALS } from '../store'
import Furniture from './Furniture.jsx'

const WALL_HEIGHT = 3.0
const WALL_THICKNESS = 0.18
const FLOOR_THICKNESS = 0.35
const ROOF_OVERHANG = 0.5
const ROOF_PITCH_HEIGHT = 2.6
const BACK_RATIO = 0.45

function makeWallGeometry(length, height, thickness, holes) {
  const shape = new THREE.Shape()
  shape.moveTo(-length / 2, 0)
  shape.lineTo(length / 2, 0)
  shape.lineTo(length / 2, height)
  shape.lineTo(-length / 2, height)
  shape.lineTo(-length / 2, 0)
  for (const h of holes) {
    const path = new THREE.Path()
    path.moveTo(h.x - h.w / 2, h.y - h.h / 2)
    path.lineTo(h.x + h.w / 2, h.y - h.h / 2)
    path.lineTo(h.x + h.w / 2, h.y + h.h / 2)
    path.lineTo(h.x - h.w / 2, h.y + h.h / 2)
    path.lineTo(h.x - h.w / 2, h.y - h.h / 2)
    shape.holes.push(path)
  }
  const geom = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false })
  geom.translate(0, 0, -thickness / 2)
  return geom
}

function Glass({ position, w, h }) {
  const timeOfDay = useConfigStore((s) => s.timeOfDay)
  if (timeOfDay === 'night') {
    return (
      <mesh position={position}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          color="#ffd49a"
          emissive="#ffc878"
          emissiveIntensity={1.4}
          roughness={0.6}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    )
  }
  return (
    <mesh position={position}>
      <planeGeometry args={[w, h]} />
      <meshPhysicalMaterial
        color="#a8c3d4"
        transparent
        opacity={0.55}
        roughness={0.05}
        metalness={0}
        transmission={0.85}
        thickness={0.05}
        ior={1.45}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function Wall({ length, height, thickness, holes, color, roughness, metalness, position, rotation }) {
  const geom = useMemo(
    () => makeWallGeometry(length, height, thickness, holes),
    [length, height, thickness, JSON.stringify(holes)],
  )
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geom} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      {holes.map((h, i) => (
        <Glass key={i} position={[h.x, h.y, 0]} w={h.w * 0.96} h={h.h * 0.96} />
      ))}
    </group>
  )
}

function FlatRoof({ width, depth, color, roughness, metalness, hasSolar }) {
  const w = width + ROOF_OVERHANG * 2
  const d = depth + ROOF_OVERHANG * 2
  return (
    <group position={[0, WALL_HEIGHT, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[w, 0.3, d]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[0, 0.55, d / 2 - 0.05]} castShadow>
        <boxGeometry args={[w, 0.5, 0.1]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[0, 0.55, -d / 2 + 0.05]} castShadow>
        <boxGeometry args={[w, 0.5, 0.1]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[w / 2 - 0.05, 0.55, 0]} castShadow>
        <boxGeometry args={[0.1, 0.5, d]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[-w / 2 + 0.05, 0.55, 0]} castShadow>
        <boxGeometry args={[0.1, 0.5, d]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      {hasSolar && (
        <group position={[0, 0.32, 0]}>
          {Array.from({ length: 3 }).map((_, row) =>
            Array.from({ length: 4 }).map((__, col) => (
              <mesh
                key={`${row}-${col}`}
                castShadow
                position={[(col - 1.5) * (w * 0.18), 0, (row - 1) * (d * 0.18)]}
                rotation={[-0.12, 0, 0]}
              >
                <boxGeometry args={[w * 0.16, 0.04, d * 0.16]} />
                <meshStandardMaterial color="#1a2238" roughness={0.25} metalness={0.6} />
              </mesh>
            )),
          )}
        </group>
      )}
    </group>
  )
}

function PitchedRoof({ width, depth, color, roughness, metalness, hasSolar }) {
  const w = width + ROOF_OVERHANG * 2
  const d = depth + ROOF_OVERHANG * 2
  const h = ROOF_PITCH_HEIGHT

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const verts = new Float32Array([
       w / 2, 0,  d / 2,
      -w / 2, 0,  d / 2,
      -w / 2, 0, -d / 2,
       w / 2, 0, -d / 2,
       0,     h,  d / 2,
       0,     h, -d / 2,
    ])
    const idx = [
      0, 4, 1,
      3, 2, 5,
      0, 3, 5, 0, 5, 4,
      1, 4, 5, 1, 5, 2,
    ]
    g.setAttribute('position', new THREE.BufferAttribute(verts, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    return g
  }, [w, d, h])

  return (
    <group position={[0, WALL_HEIGHT, 0]}>
      <mesh geometry={geom} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} side={THREE.DoubleSide} />
      </mesh>
      {hasSolar && (
        <group>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh
              key={i}
              castShadow
              position={[(i - 2.5) * (w * 0.13), h / 2 + 0.05, d / 4]}
              rotation={[-Math.atan2(h, d / 2), 0, 0]}
            >
              <boxGeometry args={[w * 0.11, 0.05, d * 0.32]} />
              <meshStandardMaterial color="#1a2238" roughness={0.25} metalness={0.6} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  )
}

function InteriorPartitions({ width, depth, bedrooms, bathrooms, hallY, backHalfDepth }) {
  const totalRooms = bedrooms + bathrooms
  const stripWidth = width / totalRooms

  const doorHoles = useMemo(() => {
    const holes = []
    for (let i = 0; i < totalRooms; i++) {
      const cx = -width / 2 + i * stripWidth + stripWidth / 2
      holes.push({ x: cx, y: 1.05, w: 0.85, h: 2.1 })
    }
    return holes
  }, [width, totalRooms, stripWidth])

  const hallGeom = useMemo(
    () => makeWallGeometry(width - 0.4, WALL_HEIGHT, 0.1, doorHoles),
    [width, doorHoles],
  )

  const dividers = []
  for (let i = 1; i < totalRooms; i++) {
    const x = -width / 2 + i * stripWidth
    dividers.push(
      <mesh
        key={`div-${i}`}
        position={[x, WALL_HEIGHT / 2, hallY - backHalfDepth / 2]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.1, WALL_HEIGHT, backHalfDepth - 0.2]} />
        <meshStandardMaterial color="#e8e3d8" roughness={0.95} />
      </mesh>,
    )
  }

  const tileFloors = []
  for (let i = 0; i < bathrooms; i++) {
    const idx = bedrooms + i
    const x = -width / 2 + idx * stripWidth + stripWidth / 2
    tileFloors.push(
      <mesh key={`bath-${i}`} position={[x, 0.025, hallY - backHalfDepth / 2]}>
        <boxGeometry args={[stripWidth - 0.2, 0.02, backHalfDepth - 0.4]} />
        <meshStandardMaterial color="#cfd6d8" roughness={0.3} metalness={0.05} />
      </mesh>,
    )
  }

  return (
    <group>
      <group position={[0, 0, hallY]}>
        <mesh geometry={hallGeom} castShadow receiveShadow>
          <meshStandardMaterial color="#e8e3d8" roughness={0.95} />
        </mesh>
      </group>
      {dividers}
      {tileFloors}
    </group>
  )
}

function InteriorLights({ width, depth, bedrooms, bathrooms, hallY, backHalfDepth }) {
  const totalRooms = bedrooms + bathrooms
  const stripWidth = width / totalRooms
  const livingCenterZ = (hallY + depth / 2) / 2
  const cz = hallY - backHalfDepth / 2

  return (
    <group>
      <pointLight
        position={[0, FLOOR_THICKNESS + 2.7, livingCenterZ]}
        intensity={1.4}
        color="#ffd49a"
        distance={9}
        decay={2}
      />
      <pointLight
        position={[width * 0.22, FLOOR_THICKNESS + 2.6, hallY + 0.5]}
        intensity={0.7}
        color="#ffd49a"
        distance={5}
        decay={2}
      />
      {Array.from({ length: totalRooms }).map((_, i) => {
        const cx = -width / 2 + i * stripWidth + stripWidth / 2
        return (
          <pointLight
            key={i}
            position={[cx, FLOOR_THICKNESS + 2.6, cz]}
            intensity={0.7}
            color="#ffd49a"
            distance={4.5}
            decay={2}
          />
        )
      })}
    </group>
  )
}

export default function House() {
  const c = useConfigStore()
  const ext = EXTERIOR_MATERIALS[c.exteriorMaterial]
  const roofMat = ROOF_MATERIALS[c.roofMaterial]
  const wallColor = c.exteriorColor

  const w = c.width
  const d = c.depth
  const big = c.upgrades.floorToCeilingGlazing
  const backHalfDepth = d * BACK_RATIO
  const hallY = d / 2 - (d - backHalfDepth)

  const frontHoles = useMemo(() => {
    if (big) {
      return [
        { x: -w * 0.15, y: WALL_HEIGHT / 2, w: w * 0.55, h: WALL_HEIGHT - 0.3 },
        { x:  w * 0.30, y: 1.05,            w: 0.95,     h: 2.1 },
      ]
    }
    return [
      { x: -w * 0.20, y: 1.4,  w: 2.4,  h: 1.4 },
      { x:  w * 0.22, y: 1.05, w: 0.95, h: 2.1 },
    ]
  }, [w, big])

  const backHoles = useMemo(() => {
    const holes = []
    const totalRooms = c.bedrooms + c.bathrooms
    const stripW = w / totalRooms
    for (let i = 0; i < totalRooms; i++) {
      const cx = -w / 2 + i * stripW + stripW / 2
      const isBath = i >= c.bedrooms
      holes.push({
        x: cx,
        y: 1.7,
        w: isBath ? 0.7 : Math.min(1.6, stripW * 0.6),
        h: isBath ? 0.6 : 1.2,
      })
    }
    return holes
  }, [w, c.bedrooms, c.bathrooms])

  const sideHoles = useMemo(() => [{ x: 0, y: 1.5, w: 1.2, h: 1.0 }], [])

  const showCeiling = c.viewMode === 'walk'
  const showInteriorLights = c.timeOfDay === 'night' || c.viewMode === 'walk'

  return (
    <group>
      <mesh position={[0, FLOOR_THICKNESS / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[w + 0.3, FLOOR_THICKNESS, d + 0.3]} />
        <meshStandardMaterial color="#bdb6a8" roughness={1} />
      </mesh>

      <mesh position={[0, FLOOR_THICKNESS + 0.005, 0]} receiveShadow>
        <boxGeometry args={[w - 0.1, 0.02, d - 0.1]} />
        <meshStandardMaterial color="#a07a55" roughness={0.85} />
      </mesh>

      <Wall
        length={w} height={WALL_HEIGHT} thickness={WALL_THICKNESS}
        holes={frontHoles}
        color={wallColor} roughness={ext.roughness} metalness={ext.metalness}
        position={[0, FLOOR_THICKNESS, d / 2]} rotation={[0, 0, 0]}
      />
      <Wall
        length={w} height={WALL_HEIGHT} thickness={WALL_THICKNESS}
        holes={backHoles}
        color={wallColor} roughness={ext.roughness} metalness={ext.metalness}
        position={[0, FLOOR_THICKNESS, -d / 2]} rotation={[0, Math.PI, 0]}
      />
      <Wall
        length={d} height={WALL_HEIGHT} thickness={WALL_THICKNESS}
        holes={sideHoles}
        color={wallColor} roughness={ext.roughness} metalness={ext.metalness}
        position={[w / 2, FLOOR_THICKNESS, 0]} rotation={[0, Math.PI / 2, 0]}
      />
      <Wall
        length={d} height={WALL_HEIGHT} thickness={WALL_THICKNESS}
        holes={sideHoles}
        color={wallColor} roughness={ext.roughness} metalness={ext.metalness}
        position={[-w / 2, FLOOR_THICKNESS, 0]} rotation={[0, -Math.PI / 2, 0]}
      />

      <mesh position={[w * 0.22, FLOOR_THICKNESS + 1.05, d / 2 + 0.06]} castShadow>
        <boxGeometry args={[0.9, 2.1, 0.06]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.6} />
      </mesh>
      <mesh position={[w * 0.22 + 0.3, FLOOR_THICKNESS + 1.05, d / 2 + 0.1]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#c5a572" roughness={0.3} metalness={0.8} />
      </mesh>

      <group position={[0, FLOOR_THICKNESS, 0]}>
        <InteriorPartitions
          width={w} depth={d}
          bedrooms={c.bedrooms} bathrooms={c.bathrooms}
          hallY={hallY} backHalfDepth={backHalfDepth}
        />
        <Furniture
          width={w} depth={d}
          bedrooms={c.bedrooms} bathrooms={c.bathrooms}
          hallY={hallY} backHalfDepth={backHalfDepth}
        />
        {showInteriorLights && (
          <InteriorLights
            width={w} depth={d}
            bedrooms={c.bedrooms} bathrooms={c.bathrooms}
            hallY={hallY} backHalfDepth={backHalfDepth}
          />
        )}
      </group>

      {showCeiling && (
        <mesh position={[0, FLOOR_THICKNESS + WALL_HEIGHT - 0.05, 0]} receiveShadow>
          <boxGeometry args={[w - 0.05, 0.1, d - 0.05]} />
          <meshStandardMaterial color="#f0ede5" roughness={0.95} />
        </mesh>
      )}

      {c.style === 'modern' ? (
        <FlatRoof
          width={w} depth={d}
          color={roofMat.color} roughness={roofMat.roughness} metalness={roofMat.metalness}
          hasSolar={c.upgrades.solar}
        />
      ) : (
        <PitchedRoof
          width={w} depth={d}
          color={roofMat.color} roughness={roofMat.roughness} metalness={roofMat.metalness}
          hasSolar={c.upgrades.solar}
        />
      )}

      <mesh position={[-w / 2 - 1.2, 0.6, d / 2 - 0.5]} castShadow>
        <coneGeometry args={[0.7, 1.4, 8]} />
        <meshStandardMaterial color="#3d5a3d" roughness={1} />
      </mesh>
      <mesh position={[-w / 2 - 1.2, 0, d / 2 - 0.5]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#5a3a22" roughness={1} />
      </mesh>
      <mesh position={[w / 2 + 1.5, 0.4, -d / 2 + 1]} castShadow>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color="#4a6b4a" roughness={1} />
      </mesh>
    </group>
  )
}
