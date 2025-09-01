'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Text } from '@react-three/drei'
import * as THREE from 'three'

const CodeSphere = () => {
  const meshRef = useRef()
  const particlesRef = useRef()
  
  // Create particles for the code sphere
  const particles = useMemo(() => {
    const temp = []
    const count = 200
    
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const factor = Math.random() * 20 + 10
      const speed = Math.random() * 0.01 + 0.01
      const size = Math.random() * 2 + 1
      
      temp.push({ time, factor, speed, size, x: 0, y: 0, z: 0 })
    }
    
    return temp
  }, [])

  // Create code symbols
  const codeSymbols = useMemo(() => {
    const symbols = ['<', '>', '/', '{', '}', '[', ']', '(', ')', ';', '=', '+', '-', '*', '&', '|', '!', '?', ':', '.', ',', '_', '#', '@', '$', '%', '^', '~']
    const temp = []
    const count = 50
    
    for (let i = 0; i < count; i++) {
      const symbol = symbols[Math.floor(Math.random() * symbols.length)]
      const x = (Math.random() - 0.5) * 20
      const y = (Math.random() - 0.5) * 20
      const z = (Math.random() - 0.5) * 20
      const size = Math.random() * 0.5 + 0.3
      
      temp.push({ symbol, x, y, z, size })
    }
    
    return temp
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Rotate the main sphere
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.1
      meshRef.current.rotation.y = time * 0.2
    }
    
    // Animate particles
    particles.forEach((particle, i) => {
      particle.time += particle.speed
      particle.x = Math.sin(particle.time * particle.factor) * 8
      particle.y = Math.cos(particle.time * particle.factor) * 8
      particle.z = Math.sin(particle.time * particle.factor) * 8
      
      if (particlesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array
        positions[i * 3] = particle.x
        positions[i * 3 + 1] = particle.y
        positions[i * 3 + 2] = particle.z
        particlesRef.current.geometry.attributes.position.needsUpdate = true
      }
    })
  })

  return (
    <group>
      {/* Main sphere with wireframe effect */}
      <Sphere ref={meshRef} args={[5, 32, 32]}>
        <meshBasicMaterial
          color="#00BFFF"
          wireframe
          transparent
          opacity={0.1}
        />
      </Sphere>
      
      {/* Inner sphere */}
      <Sphere args={[3, 16, 16]}>
        <meshBasicMaterial
          color="#00AEEF"
          wireframe
          transparent
          opacity={0.2}
        />
      </Sphere>
      
      {/* Floating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.length}
            array={new Float32Array(particles.length * 3)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#00BFFF"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
      
      {/* Floating code symbols */}
      {codeSymbols.map((item, index) => (
        <Text
          key={index}
          position={[item.x, item.y, item.z]}
          fontSize={item.size}
          color="#00BFFF"
          anchorX="center"
          anchorY="middle"
          font="/fonts/JetBrainsMono-Regular.ttf"
        >
          {item.symbol}
        </Text>
      ))}
      
      {/* Ambient light for better visibility */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00BFFF" />
    </group>
  )
}

export default CodeSphere
