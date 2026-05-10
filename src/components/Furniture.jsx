import * as THREE from 'three'

function Sofa({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[2.0, 0.4, 0.9]} />
        <meshStandardMaterial color="#5a6b6e" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.7, -0.35]} castShadow>
        <boxGeometry args={[2.0, 0.5, 0.2]} />
        <meshStandardMaterial color="#5a6b6e" roughness={0.95} />
      </mesh>
      <mesh position={[-1.0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.18, 0.55, 0.9]} />
        <meshStandardMaterial color="#5a6b6e" roughness={0.95} />
      </mesh>
      <mesh position={[1.0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.18, 0.55, 0.9]} />
        <meshStandardMaterial color="#5a6b6e" roughness={0.95} />
      </mesh>
      {[-0.55, 0.55].map((dx, i) => (
        <mesh key={i} position={[dx, 0.55, 0.05]} castShadow>
          <boxGeometry args={[0.85, 0.18, 0.75]} />
          <meshStandardMaterial color="#7a8b8e" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function CoffeeTable({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.2, 0.05, 0.6]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.55} />
      </mesh>
      {[[-0.55, 0.25], [0.55, 0.25], [-0.55, -0.25], [0.55, -0.25]].map((p, i) => (
        <mesh key={i} position={[p[0], 0.2, p[1]]} castShadow>
          <boxGeometry args={[0.05, 0.4, 0.05]} />
          <meshStandardMaterial color="#2a1c10" />
        </mesh>
      ))}
    </group>
  )
}

function Rug({ position, w = 2.5, d = 1.8, color = '#a8967c' }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[w, 0.02, d]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  )
}

function TVUnit({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[2.2, 0.5, 0.45]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.1, -0.1]} castShadow>
        <boxGeometry args={[1.6, 0.95, 0.08]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.2} metalness={0.4} />
      </mesh>
    </group>
  )
}

function Kitchen({ position, length, depth = 0.6 }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[length, 0.9, depth]} />
        <meshStandardMaterial color="#e8e3d8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[length + 0.05, 0.04, depth + 0.05]} />
        <meshStandardMaterial color="#2c2c30" roughness={0.25} metalness={0.15} />
      </mesh>
      <mesh position={[length * 0.25, 0.945, 0.05]}>
        <boxGeometry args={[0.5, 0.04, 0.4]} />
        <meshStandardMaterial color="#8a8d92" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-length * 0.25, 0.945, 0]}>
        <boxGeometry args={[0.55, 0.02, 0.45]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} />
      </mesh>
      {[-length * 0.25 - 0.18, -length * 0.25 - 0.06, -length * 0.25 + 0.06, -length * 0.25 + 0.18].map((x, i) => (
        <mesh key={i} position={[x, 0.96, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.01, 12]} />
          <meshStandardMaterial color="#444" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 2.05, -depth / 2 + 0.18]} castShadow>
        <boxGeometry args={[length, 0.7, 0.36]} />
        <meshStandardMaterial color="#e8e3d8" roughness={0.7} />
      </mesh>
    </group>
  )
}

function DiningSet({ position }) {
  const chairAt = (cx, cz, rot) => (
    <group position={[cx, 0, cz]} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.4, 0.05, 0.4]} />
        <meshStandardMaterial color="#5a4a3a" />
      </mesh>
      <mesh position={[0, 0.7, -0.18]} castShadow>
        <boxGeometry args={[0.4, 0.5, 0.04]} />
        <meshStandardMaterial color="#5a4a3a" />
      </mesh>
      {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map((leg, j) => (
        <mesh key={j} position={[leg[0], 0.22, leg[1]]} castShadow>
          <boxGeometry args={[0.04, 0.45, 0.04]} />
          <meshStandardMaterial color="#5a4a3a" />
        </mesh>
      ))}
    </group>
  )
  return (
    <group position={position}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[1.6, 0.05, 0.9]} />
        <meshStandardMaterial color="#a08060" roughness={0.6} />
      </mesh>
      {[[-0.7, 0.4], [0.7, 0.4], [-0.7, -0.4], [0.7, -0.4]].map((p, i) => (
        <mesh key={i} position={[p[0], 0.35, p[1]]} castShadow>
          <boxGeometry args={[0.06, 0.7, 0.06]} />
          <meshStandardMaterial color="#a08060" />
        </mesh>
      ))}
      {chairAt(-0.5, 0.7, 0)}
      {chairAt(0.5, 0.7, 0)}
      {chairAt(-0.5, -0.7, Math.PI)}
      {chairAt(0.5, -0.7, Math.PI)}
    </group>
  )
}

function Bed({ position, rotation = 0, size = 'double' }) {
  const w = size === 'double' ? 1.6 : 1.0
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[w, 0.3, 2.0]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[w - 0.1, 0.18, 1.95]} />
        <meshStandardMaterial color="#f0ede5" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.55, -0.7]} castShadow>
        <boxGeometry args={[w - 0.3, 0.1, 0.4]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.55, 0.2]} castShadow>
        <boxGeometry args={[w - 0.15, 0.06, 1.4]} />
        <meshStandardMaterial color="#7a8b8e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.7, -1.0]} castShadow>
        <boxGeometry args={[w, 0.7, 0.05]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.7} />
      </mesh>
    </group>
  )
}

function Wardrobe({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[0.8, 2.1, 0.55]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      <mesh position={[-0.18, 1.05, 0.28]}>
        <boxGeometry args={[0.02, 1.95, 0.02]} />
        <meshStandardMaterial color="#a8a8aa" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0.18, 1.05, 0.28]}>
        <boxGeometry args={[0.02, 1.95, 0.02]} />
        <meshStandardMaterial color="#a8a8aa" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  )
}

function NightStand({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.5, 0.6, 0.4]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.13, 0.18, 0.28, 12]} />
        <meshStandardMaterial color="#f0ede5" emissive="#ffd49a" emissiveIntensity={0.0} />
      </mesh>
    </group>
  )
}

function Toilet({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.7, -0.2]} castShadow>
        <boxGeometry args={[0.4, 0.55, 0.18]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.5]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.41, 0.05]}>
        <cylinderGeometry args={[0.18, 0.18, 0.05, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

function Sink({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[0.7, 0.8, 0.45]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <boxGeometry args={[0.75, 0.05, 0.5]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <cylinderGeometry args={[0.18, 0.16, 0.06, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.98, -0.15]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
        <meshStandardMaterial color="#a8a8aa" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.4, -0.22]}>
        <boxGeometry args={[0.6, 0.7, 0.02]} />
        <meshStandardMaterial color="#dde7ee" roughness={0.05} metalness={0.7} />
      </mesh>
    </group>
  )
}

function Shower({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.95, 0.1, 0.95]} />
        <meshStandardMaterial color="#dadcde" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.05, 0.47]}>
        <boxGeometry args={[0.95, 2.0, 0.02]} />
        <meshPhysicalMaterial transparent opacity={0.25} transmission={0.85} color="#a8c3d4" roughness={0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.47, 1.05, 0]}>
        <boxGeometry args={[0.02, 2.0, 0.95]} />
        <meshPhysicalMaterial transparent opacity={0.25} transmission={0.85} color="#a8c3d4" roughness={0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.4, 2.0, -0.4]}>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
        <meshStandardMaterial color="#a8a8aa" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  )
}

export default function Furniture({ width, depth, bedrooms, bathrooms, hallY, backHalfDepth }) {
  const totalRooms = bedrooms + bathrooms
  const stripWidth = width / totalRooms
  const livingCenterZ = (hallY + depth / 2) / 2

  const sofaZ = hallY + 1.6
  const tableZ = sofaZ + 1.5
  const tvZ = depth / 2 - 0.3

  return (
    <group>
      <Rug
        position={[-width * 0.18, 0.001, livingCenterZ + 0.2]}
        w={Math.min(2.6, width * 0.4)}
        d={Math.min(2.0, (depth / 2 - hallY) * 0.4)}
      />
      <Sofa position={[-width * 0.18, 0, sofaZ]} rotation={Math.PI} />
      <CoffeeTable position={[-width * 0.18, 0, tableZ]} />
      <TVUnit position={[-width * 0.18, 0, tvZ]} />
      <Kitchen
        position={[width * 0.22, 0, hallY + 0.45]}
        length={Math.min(3.6, width * 0.5)}
      />
      <DiningSet position={[width * 0.22, 0, depth / 2 - 1.9]} />

      {Array.from({ length: bedrooms }).map((_, i) => {
        const cx = -width / 2 + i * stripWidth + stripWidth / 2
        const cz = hallY - backHalfDepth / 2
        const isFirst = i === 0
        const isLast = i === totalRooms - 1
        return (
          <group key={`bed-${i}`}>
            <Bed
              position={[cx, 0, -depth / 2 + 1.1]}
              rotation={Math.PI}
              size={i === 0 ? 'double' : 'double'}
            />
            <NightStand position={[cx + 0.95, 0, -depth / 2 + 0.6]} />
            <Wardrobe
              position={[
                cx + (isLast ? -stripWidth / 2 + 0.45 : stripWidth / 2 - 0.45),
                0,
                hallY - 0.7,
              ]}
            />
            <Rug
              position={[cx, 0.001, cz + 0.5]}
              w={Math.min(1.6, stripWidth * 0.55)}
              d={1.2}
              color="#8a7a6a"
            />
          </group>
        )
      })}

      {Array.from({ length: bathrooms }).map((_, i) => {
        const idx = bedrooms + i
        const cx = -width / 2 + idx * stripWidth + stripWidth / 2
        return (
          <group key={`bath-${i}`}>
            <Toilet position={[cx - stripWidth * 0.25, 0, -depth / 2 + 0.5]} />
            <Sink position={[cx + stripWidth * 0.25, 0, -depth / 2 + 0.5]} />
            <Shower position={[cx, 0, hallY - 0.7]} />
          </group>
        )
      })}
    </group>
  )
}
