import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

/* ── Floating Geometric Shapes ── */
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null)
  const shapes = useMemo(() => {
    const arr: { pos: [number, number, number]; type: string; scale: number; speed: number; offset: number }[] = []
    for (let i = 0; i < 20; i++) {
      arr.push({
        pos: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20 - 5],
        type: ['icosahedron', 'torus', 'octahedron'][Math.floor(Math.random() * 3)],
        scale: 0.15 + Math.random() * 0.4,
        speed: 0.1 + Math.random() * 0.3,
        offset: Math.random() * Math.PI * 2,
      })
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((child, i) => {
      const shape = shapes[i]
      if (!shape) return
      child.position.y = shape.pos[1] + Math.sin(t * shape.speed + shape.offset) * 2
      child.rotation.x = t * shape.speed * 0.5
      child.rotation.z = t * shape.speed * 0.3
    })
  })

  return (
    <group ref={groupRef}>
      {shapes.map((s, i) => (
        <mesh key={i} position={s.pos} scale={s.scale}>
          {s.type === 'icosahedron' && <icosahedronGeometry args={[1, 1]} />}
          {s.type === 'torus' && <torusGeometry args={[1, 0.3, 8, 16]} />}
          {s.type === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
          <meshStandardMaterial
            color={['#00f5ff', '#ff0090', '#9d00ff'][i % 3]}
            emissive={['#00f5ff', '#ff0090', '#9d00ff'][i % 3]}
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Particle Field ── */
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const geoRef = useRef<THREE.BufferGeometry>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()
  const count = 5000

  const [positions, originalPositions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const orig = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c1 = new THREE.Color('#00f5ff')
    const c2 = new THREE.Color('#ff0090')
    const c3 = new THREE.Color('#9d00ff')
    const palette = [c1, c2, c3]

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40
      const y = (Math.random() - 0.5) * 30
      const z = (Math.random() - 0.5) * 20 - 5
      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z
      orig[i * 3] = x
      orig[i * 3 + 1] = y
      orig[i * 3 + 2] = z
      const c = palette[Math.floor(Math.random() * 3)]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return [pos, orig, col]
  }, [])

  useEffect(() => {
    if (!geoRef.current) return
    geoRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geoRef.current.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  }, [positions, colors])

  useFrame(({ pointer }) => {
    if (!pointsRef.current || !geoRef.current) return
    mouseRef.current.x = (pointer.x * viewport.width) / 2
    mouseRef.current.y = (pointer.y * viewport.height) / 2

    const posAttr = geoRef.current.attributes.position
    if (!posAttr) return
    const posArr = posAttr.array as Float32Array
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const dx = posArr[ix] - mouseRef.current.x
      const dy = posArr[ix + 1] - mouseRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const repulseRadius = 3
      if (dist < repulseRadius) {
        const force = (repulseRadius - dist) / repulseRadius
        posArr[ix] += dx * force * 0.05
        posArr[ix + 1] += dy * force * 0.05
      } else {
        posArr[ix] += (originalPositions[ix] - posArr[ix]) * 0.02
        posArr[ix + 1] += (originalPositions[ix + 1] - posArr[ix + 1]) * 0.02
        posArr[ix + 2] += (originalPositions[ix + 2] - posArr[ix + 2]) * 0.02
      }
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geoRef} />
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ── Holographic Grid ── */
function HoloGrid() {
  const gridRef = useRef<THREE.Mesh>(null)
  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#00f5ff') },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float lineX = step(0.96, fract(vUv.x * 40.0));
          float lineY = step(0.96, fract(vUv.y * 40.0 + uTime * 0.5));
          float line = max(lineX, lineY);
          float fade = smoothstep(0.0, 0.5, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y));
          float distFade = 1.0 - smoothstep(0.3, 0.7, length(vUv - 0.5));
          gl_FragColor = vec4(uColor, line * fade * distFade * 0.3);
        }
      `,
    })
  }, [])

  useFrame(({ clock }) => {
    shaderMat.uniforms.uTime.value = clock.getElapsedTime()
  })

  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <planeGeometry args={[80, 80, 1, 1]} />
      <primitive object={shaderMat} attach="material" />
    </mesh>
  )
}

/* ── Main Scene ── */
export default function Scene() {
  return (
    <div className="fixed inset-0" style={{ zIndex: -1, pointerEvents: 'none', isolation: 'isolate' }}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        style={{ background: '#050508' }}
      >
        <fog attach="fog" args={['#050508', 10, 40]} />
        <ambientLight intensity={0.15} />
        <pointLight position={[10, 10, 10]} color="#00f5ff" intensity={0.5} />
        <pointLight position={[-10, -5, 5]} color="#ff0090" intensity={0.3} />
        <pointLight position={[0, 5, -10]} color="#9d00ff" intensity={0.3} />

        <FloatingShapes />
        <ParticleField />
        <HoloGrid />

        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
