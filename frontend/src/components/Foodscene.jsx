
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'

function FloatingObjects() {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return

    group.current.rotation.y += delta * 0.08
    group.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.2) * 0.08

    // Subtle mouse interaction
    group.current.position.x +=
      (state.pointer.x * 0.2 - group.current.position.x) * 0.02

    group.current.position.y +=
      (state.pointer.y * 0.2 - group.current.position.y) * 0.02
  })

  return (
    <group ref={group}>

      {/* Large floating glass sphere */}
      <Float speed={1.5} floatIntensity={0.8}>
        <mesh position={[2, 0.5, -1]} scale={1.15}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#ff6b4a"
            roughness={0.2}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </Float>

      {/* Orange floating object */}
      <Float speed={2} rotationIntensity={0.5}>
        <mesh position={[-2.5, 1.2, -2]} scale={0.65}>
          <torusGeometry args={[0.8, 0.25, 24, 64]} />
          <meshStandardMaterial
            color="#ffad42"
            roughness={0.3}
            metalness={0.3}
          />
        </mesh>
      </Float>

      {/* Red floating sphere */}
      <Float speed={1.8}>
        <mesh position={[3, -1.5, -2]} scale={0.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#e23744"
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>
      </Float>

      {/* Small decorative sphere */}
      <Float speed={2.5}>
        <mesh position={[-2, -1.5, -1]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#f7bd75" />
        </mesh>
      </Float>

      {/* Floating torus */}
      <Float speed={1.4} rotationIntensity={0.7}>
        <mesh position={[0, 2.3, -3]} scale={0.5}>
          <torusGeometry args={[1, 0.2, 20, 48]} />
          <meshStandardMaterial
            color="#f05a43"
            metalness={0.35}
            roughness={0.3}
          />
        </mesh>
      </Float>

    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={2}
      />

      <pointLight
        position={[-4, 2, 3]}
        intensity={2}
        color="#ffb36b"
      />

      <FloatingObjects />

      <Sparkles
        count={70}
        scale={10}
        size={2}
        speed={0.3}
        opacity={0.5}
        color="#e23744"
      />
    </>
  )
}

export default function FoodScene() {
  return (
    <div className="food-scene">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
