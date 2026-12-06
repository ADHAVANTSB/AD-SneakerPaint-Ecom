import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { useCustomization } from '../context/CustomizationContext'

const MODEL_URL = `${import.meta.env.BASE_URL}models/running-sneaker.glb`
useGLTF.preload(MODEL_URL)

function splitMudguard(mesh) {
  const geometry = mesh.geometry.clone()
  const index = geometry.index
  const position = geometry.attributes.position
  if (!index) return
  const front = []
  const mid = []
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i)
    const b = index.getX(i + 1)
    const c = index.getX(i + 2)
    const x = (position.getX(a) + position.getX(b) + position.getX(c)) / 3
    const target = x > 0.17 ? front : mid
    target.push(a, b, c)
  }
  geometry.setIndex([...front, ...mid])
  geometry.clearGroups()
  geometry.addGroup(0, front.length, 0)
  geometry.addGroup(front.length, mid.length, 1)
  mesh.geometry = geometry
  mesh.userData.parts = ['front', 'mid']
}

function partForMesh(mesh) {
  const name = mesh.name
  const materialName = mesh.material?.name || ''
  if (name.startsWith('Heel counter')) return 'heel'
  if (name.startsWith('Insole')) return 'insole'
  if (name.startsWith('Midsole')) return 'midsole'
  if (name.startsWith('Outsole')) return 'outsole'
  if (name.startsWith('Upper')) return 'body'
  if (name.startsWith('Tongue')) return 'tongue'
  if (name.startsWith('Laces')) {
    return materialName.includes('lace') ? 'laces' : 'eyestay'
  }
  return 'body'
}

export default function ShoeModel({ onLoadingChange }) {
  const { colors, autoRotate } = useCustomization()
  const { scene } = useGLTF(MODEL_URL)
  const spinRef = useRef()
  const materialBin = useRef([])
  const [visibleColors, setVisibleColors] = useState(colors)

  const prepared = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((mesh) => {
      if (!mesh.isMesh) return
      if (mesh.name.toLowerCase().includes('left')) {
        mesh.visible = false
        return
      }
      if (mesh.name.startsWith('Mudguard')) {
        splitMudguard(mesh)
        return
      }
      mesh.userData.part = partForMesh(mesh)
    })
    return clone
  }, [scene])

  const sources = useMemo(() => {
    const result = {}
    prepared.traverse((mesh) => {
      if (!mesh.isMesh || !mesh.visible) return
      const parts = mesh.userData.parts || [mesh.userData.part]
      parts.forEach((part) => {
        if (!result[part]) result[part] = mesh.material
      })
    })
    return result
  }, [prepared])

  useEffect(() => {
    onLoadingChange(true)
    const timer = window.setTimeout(() => {
      setVisibleColors(colors)
      onLoadingChange(false)
    }, 100)
    return () => window.clearTimeout(timer)
  }, [colors, onLoadingChange])

  useLayoutEffect(() => {
    const created = []
    prepared.traverse((mesh) => {
      if (!mesh.isMesh || !mesh.visible) return
      const parts = mesh.userData.parts || [mesh.userData.part]
      const materials = parts.map((part) => {
        const source = sources[part]
        const material = source ? source.clone() : new THREE.MeshStandardMaterial()
        material.map = null
        material.color.set(visibleColors[part] || '#ffffff')
        material.roughness = 0.5
        material.metalness = 0.1
        material.needsUpdate = true
        created.push(material)
        return material
      })
      mesh.material = materials.length === 1 ? materials[0] : materials
    })
    materialBin.current.forEach((material) => material.dispose())
    materialBin.current = created
  }, [prepared, sources, visibleColors])

  useEffect(
    () => () => {
      materialBin.current.forEach((material) => material.dispose())
    },
    [],
  )

  useFrame((_, delta) => {
    if (spinRef.current && autoRotate) spinRef.current.rotation.y += delta * 0.5
  })

  const logo = visibleColors.logo || '#ffffff'
  const tongueTab = visibleColors.tongueTab || '#ffffff'
  const heelTab = visibleColors.heelTab || '#ffffff'
  const heelStrip = visibleColors.heelStrip || '#ffffff'

  return (
    <group ref={spinRef} position={[0, 0.03, 0]} rotation={[0.2, 0, 0]}>
      <group scale={6.5} rotation={[0, -Math.PI / 2, 0]}>
        <group position={[-0.145, -0.0525, -0.0735]}>
          <primitive object={prepared} />

          {/* Original add-on details give the CC0 shoe the same 15 paint zones. */}
          <RoundedBox
            args={[0.042, 0.018, 0.004]}
            radius={0.002}
            smoothness={3}
            position={[0.19, 0.064, 0.111]}
          >
            <meshStandardMaterial color={logo} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          <RoundedBox
            args={[0.014, 0.01, 0.022]}
            radius={0.003}
            smoothness={3}
            position={[0.1, 0.106, 0.075]}
          >
            <meshStandardMaterial color={tongueTab} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          <RoundedBox
            args={[0.016, 0.028, 0.028]}
            radius={0.004}
            smoothness={3}
            position={[-0.005, 0.094, 0.075]}
          >
            <meshStandardMaterial color={heelTab} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          <RoundedBox
            args={[0.008, 0.046, 0.016]}
            radius={0.003}
            smoothness={3}
            position={[-0.006, 0.052, 0.075]}
          >
            <meshStandardMaterial color={heelStrip} roughness={0.5} metalness={0.1} />
          </RoundedBox>
        </group>
      </group>
    </group>
  )
}
