import { useConfigStore } from '../store'

function Person({ position }) {
  return (
    <group position={position}>
      <mesh position={[-0.12, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
        <meshStandardMaterial color="#2c3e50" roughness={0.9} />
      </mesh>
      <mesh position={[0.12, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
        <meshStandardMaterial color="#2c3e50" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.25, 0]} castShadow>
        <capsuleGeometry args={[0.18, 0.5, 8, 16]} />
        <meshStandardMaterial color="#a14f3a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.7, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#d4a584" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.78, -0.02]} castShadow>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Car({ position, rotation = 0 }) {
  const length = 4.4
  const cabinLength = 2.3
  const width = 1.82

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[length, 0.65, width]} />
        <meshStandardMaterial color="#2c3e50" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[-0.2, 1.2, 0]} castShadow>
        <boxGeometry args={[cabinLength, 0.55, width * 0.9]} />
        <meshStandardMaterial color="#2c3e50" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[-0.2, 1.2, width / 2 - 0.01]}>
        <boxGeometry args={[cabinLength - 0.2, 0.45, 0.02]} />
        <meshPhysicalMaterial color="#1a2030" transparent opacity={0.55} transmission={0.4} roughness={0.05} />
      </mesh>
      <mesh position={[-0.2, 1.2, -width / 2 + 0.01]}>
        <boxGeometry args={[cabinLength - 0.2, 0.45, 0.02]} />
        <meshPhysicalMaterial color="#1a2030" transparent opacity={0.55} transmission={0.4} roughness={0.05} />
      </mesh>
      <mesh position={[length / 2 - 0.05, 0.55, width / 2 - 0.3]}>
        <boxGeometry args={[0.05, 0.15, 0.3]} />
        <meshStandardMaterial color="#f0f0e0" emissive="#fff8a8" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[length / 2 - 0.05, 0.55, -width / 2 + 0.3]}>
        <boxGeometry args={[0.05, 0.15, 0.3]} />
        <meshStandardMaterial color="#f0f0e0" emissive="#fff8a8" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-length / 2 + 0.04, 0.55, width / 2 - 0.3]}>
        <boxGeometry args={[0.05, 0.12, 0.25]} />
        <meshStandardMaterial color="#a02020" emissive="#a02020" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-length / 2 + 0.04, 0.55, -width / 2 + 0.3]}>
        <boxGeometry args={[0.05, 0.12, 0.25]} />
        <meshStandardMaterial color="#a02020" emissive="#a02020" emissiveIntensity={0.3} />
      </mesh>
      {[
        [length * 0.32, width / 2],
        [length * 0.32, -width / 2],
        [-length * 0.32, width / 2],
        [-length * 0.32, -width / 2],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.35, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.22, 20]} />
            <meshStandardMaterial color="#161616" roughness={0.95} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.23, 12]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function ReferenceObjects() {
  const w = useConfigStore((s) => s.width)
  const d = useConfigStore((s) => s.depth)

  return (
    <>
      <Car position={[w / 2 + 4.0, 0, 1.5]} rotation={Math.PI / 2} />
      <Person position={[w * 0.22 + 1.6, 0, d / 2 + 1.4]} />
    </>
  )
}
