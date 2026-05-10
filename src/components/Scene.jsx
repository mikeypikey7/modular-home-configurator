import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Sky, Stars } from '@react-three/drei'
import { Suspense, useEffect } from 'react'
import House from './House.jsx'
import Ground from './Ground.jsx'
import ReferenceObjects from './ReferenceObjects.jsx'
import WalkControls from './WalkControls.jsx'
import { useConfigStore } from '../store'

function CameraManager() {
  const { camera } = useThree()
  const viewMode = useConfigStore((s) => s.viewMode)
  const w = useConfigStore((s) => s.width)
  const d = useConfigStore((s) => s.depth)

  useEffect(() => {
    if (viewMode === 'orbit') {
      camera.position.set(22, 14, 22)
      camera.lookAt(0, 2, 0)
    } else {
      camera.position.set(w * 0.22, 1.65, d / 2 - 1.0)
      camera.lookAt(0, 1.65, -d / 4)
    }
  }, [viewMode, w, d, camera])

  return null
}

function DayLighting() {
  return (
    <>
      <color attach="background" args={['#dfe4ea']} />
      <fog attach="fog" args={['#dfe4ea', 45, 95]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[15, 20, 8]}
        intensity={1.4}
        color="#fff5e6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-10, 8, -5]} intensity={0.25} />
      <Sky distance={450000} sunPosition={[15, 20, 8]} inclination={0.5} azimuth={0.25} />
      <Environment preset="city" />
    </>
  )
}

function NightLighting() {
  return (
    <>
      <color attach="background" args={['#070b14']} />
      <fog attach="fog" args={['#070b14', 28, 75]} />
      <ambientLight intensity={0.08} color="#3a4a6a" />
      <directionalLight
        position={[-12, 18, -8]}
        intensity={0.35}
        color="#90a8d0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0001}
      />
      <hemisphereLight args={['#1a2a4a', '#0a0a14', 0.25]} />
      <Stars radius={120} depth={50} count={4500} factor={4} saturation={0} fade speed={0.6} />
      <Environment preset="night" />
    </>
  )
}

export default function Scene() {
  const viewMode = useConfigStore((s) => s.viewMode)
  const timeOfDay = useConfigStore((s) => s.timeOfDay)

  return (
    <Canvas
      shadows
      camera={{ position: [22, 14, 22], fov: 35 }}
      gl={{ antialias: true, toneMappingExposure: timeOfDay === 'night' ? 0.85 : 1.05 }}
    >
      <Suspense fallback={null}>
        {timeOfDay === 'day' ? <DayLighting /> : <NightLighting />}

        <House />
        <Ground />
        <ReferenceObjects />

        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={timeOfDay === 'night' ? 0.25 : 0.45}
          scale={50}
          blur={2.2}
          far={20}
        />
      </Suspense>

      <CameraManager />
      {viewMode === 'orbit' ? (
        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          minDistance={10}
          maxDistance={55}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 2, 0]}
        />
      ) : (
        <WalkControls />
      )}
    </Canvas>
  )
}
