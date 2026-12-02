'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  mechanicalState,
  subscribeMechanicalState,
} from '@/lib/utils/mechanical-state';
import { MechanicalBlueprintFallback } from './blueprint-fallback';

/**
 * Builds a single extruded spur gear geometry (1 draw call per gear)
 * with trapezoidal involute-style teeth and circular lightening holes.
 */
function createExtrudedGearGeometry(
  pitchRadius: number,
  teeth: number,
  thickness: number,
  holeRadius: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const outerRadius = pitchRadius + pitchRadius * 0.11;
  const rootRadius = pitchRadius - pitchRadius * 0.08;
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.72;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    if (i === 0) {
      shape.moveTo(p0x, p0y);
    } else {
      shape.lineTo(p0x, p0y);
    }

    shape.lineTo(Math.cos(a1) * rootRadius, Math.sin(a1) * rootRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * rootRadius, Math.sin(a4) * rootRadius);
  }
  shape.closePath();

  // Center arbor hole
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  // Lightening holes to evoke machined horological wheels
  const ringMidRadius = (holeRadius + rootRadius) * 0.52;
  const cutoutRadius = (rootRadius - holeRadius) * 0.24;
  if (cutoutRadius > 0.08) {
    const holeCount = teeth >= 20 ? 6 : 4;
    for (let i = 0; i < holeCount; i++) {
      const angle = (i / holeCount) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(
        Math.cos(angle) * ringMidRadius,
        Math.sin(angle) * ringMidRadius,
        cutoutRadius,
        0,
        Math.PI * 2,
        true
      );
      shape.holes.push(hole);
    }
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.08,
    bevelSize: pitchRadius * 0.014,
    bevelSegments: 1,
    curveSegments: 12,
  });

  geometry.center();
  return geometry;
}

function PlanetaryAssembly({ reducedMotion }: { reducedMotion: boolean }) {
  const { invalidate } = useThree();

  const rootGroupRef = useRef<THREE.Group>(null);
  const mainGearRef = useRef<THREE.Mesh>(null);
  const escapementRingRef = useRef<THREE.Mesh>(null);
  const frontBridgeRef = useRef<THREE.Group>(null);
  const rearChassisRef = useRef<THREE.Mesh>(null);
  const subsystemRefs = useRef<Array<THREE.Group | null>>([]);
  const pinionRefs = useRef<Array<THREE.Mesh | null>>([]);
  const pistonRefs = useRef<Array<THREE.Mesh | null>>([]);

  // Shared geometries and materials cut draw calls from ~175+ to ~17 total
  const assets = useMemo(() => {
    const mainGearGeo = createExtrudedGearGeometry(1.32, 24, 0.24, 0.34);
    const planetGearGeo = createExtrudedGearGeometry(0.68, 14, 0.18, 0.18);
    const bezelGeo = new THREE.TorusGeometry(2.95, 0.055, 10, 56);
    const bridgeRingGeo = new THREE.RingGeometry(0.36, 0.8, 6);
    const centerPinGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.56, 14);
    const rearRingGeo = new THREE.RingGeometry(1.6, 2.6, 28);
    const pistonGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.62, 10);

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#B08A48',
      metalness: 0.82,
      roughness: 0.28,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: '#77766F',
      metalness: 0.8,
      roughness: 0.32,
    });
    const copperMat = new THREE.MeshStandardMaterial({
      color: '#75452E',
      metalness: 0.76,
      roughness: 0.36,
      side: THREE.DoubleSide,
    });
    const chassisMat = new THREE.MeshStandardMaterial({
      color: '#262522',
      metalness: 0.7,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    const ivoryMat = new THREE.MeshStandardMaterial({
      color: '#E8E0D0',
      metalness: 0.85,
      roughness: 0.24,
    });

    return {
      geometries: [
        mainGearGeo,
        planetGearGeo,
        bezelGeo,
        bridgeRingGeo,
        centerPinGeo,
        rearRingGeo,
        pistonGeo,
      ],
      materials: [brassMat, steelMat, copperMat, chassisMat, ivoryMat],
      mainGearGeo,
      planetGearGeo,
      bezelGeo,
      bridgeRingGeo,
      centerPinGeo,
      rearRingGeo,
      pistonGeo,
      brassMat,
      steelMat,
      copperMat,
      chassisMat,
      ivoryMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.geometries.forEach((g) => g.dispose());
      assets.materials.forEach((m) => m.dispose());
    };
  }, [assets]);

  // Trigger render on demand when paused/reducedMotion and scroll updates state
  useEffect(() => {
    return subscribeMechanicalState(() => {
      invalidate();
    });
  }, [invalidate]);

  const subsystems = useMemo(() => {
    const mats = [
      assets.brassMat,
      assets.steelMat,
      assets.copperMat,
      assets.brassMat,
      assets.steelMat,
      assets.copperMat,
    ];
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      const baseDistance = 2.08;
      return {
        index: i,
        angle,
        baseX: Math.cos(angle) * baseDistance,
        baseY: Math.sin(angle) * baseDistance,
        baseZ: (i % 2 === 0 ? 1 : -1) * 0.22,
        material: mats[i],
        ratio: i % 2 === 0 ? -1.85 : -1.65,
      };
    });
  }, [assets]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const {
      explosionFactor,
      inventionFocusFactor,
      activeSubsystemIndex,
      cameraX,
      cameraY,
      cameraZ,
      isDrivePaused,
      stage,
    } = mechanicalState;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, cameraX, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, cameraY, 0.08);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, cameraZ, 0.08);
    state.camera.lookAt(0, 0, 0);

    if (!reducedMotion && !isDrivePaused) {
      mechanicalState.gearAngle += clampedDelta * (stage >= 2 ? 0.26 : 0.18);
    }

    const theta = mechanicalState.gearAngle;

    if (mainGearRef.current) {
      mainGearRef.current.rotation.z = theta;
    }

    if (escapementRingRef.current) {
      escapementRingRef.current.rotation.z = -theta * 0.4;
      const ringScale = 1 + explosionFactor * 0.26;
      escapementRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(escapementRingRef.current.scale.x, ringScale, 0.1)
      );
    }

    if (frontBridgeRef.current) {
      const targetZ = 0.5 + explosionFactor * 1.25;
      frontBridgeRef.current.position.z = THREE.MathUtils.lerp(
        frontBridgeRef.current.position.z,
        targetZ,
        0.1
      );
    }

    if (rearChassisRef.current) {
      const targetZ = -0.5 - explosionFactor * 1.15;
      rearChassisRef.current.position.z = THREE.MathUtils.lerp(
        rearChassisRef.current.position.z,
        targetZ,
        0.1
      );
    }

    if (rootGroupRef.current) {
      const targetRotY =
        explosionFactor * 0.38 - inventionFocusFactor * 0.32 + Math.sin(theta * 0.18) * 0.04;
      const targetRotX = explosionFactor * 0.2 + inventionFocusFactor * 0.14;
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        0.08
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        0.08
      );
    }

    subsystems.forEach((sub, idx) => {
      const group = subsystemRefs.current[idx];
      const pinion = pinionRefs.current[idx];
      const piston = pistonRefs.current[idx];

      if (group) {
        const isHighlighted = activeSubsystemIndex === idx;
        const radialSpread = 1 + explosionFactor * 0.68 + (isHighlighted ? 0.18 : 0);
        const axialSpread =
          sub.baseZ +
          explosionFactor * (idx % 2 === 0 ? 0.9 : -0.9) +
          (isHighlighted ? 0.42 : 0);

        group.position.x = THREE.MathUtils.lerp(group.position.x, sub.baseX * radialSpread, 0.1);
        group.position.y = THREE.MathUtils.lerp(group.position.y, sub.baseY * radialSpread, 0.1);
        group.position.z = THREE.MathUtils.lerp(group.position.z, axialSpread, 0.1);
      }

      if (pinion) {
        pinion.rotation.z = theta * sub.ratio;
      }

      if (piston) {
        const stroke = Math.sin(theta * 2 + sub.angle) * 0.2;
        piston.position.x = 0.74 + stroke;
      }
    });
  });

  return (
    <group ref={rootGroupRef}>
      <mesh ref={mainGearRef} geometry={assets.mainGearGeo} material={assets.brassMat} />

      <mesh ref={escapementRingRef} geometry={assets.bezelGeo} material={assets.steelMat} />

      <group ref={frontBridgeRef} position={[0, 0, 0.5]}>
        <mesh geometry={assets.bridgeRingGeo} material={assets.copperMat} />
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          geometry={assets.centerPinGeo}
          material={assets.ivoryMat}
        />
      </group>

      <mesh
        ref={rearChassisRef}
        position={[0, 0, -0.5]}
        geometry={assets.rearRingGeo}
        material={assets.chassisMat}
      />

      {subsystems.map((sub, idx) => (
        <group
          key={sub.index}
          ref={(el) => {
            subsystemRefs.current[idx] = el;
          }}
          position={[sub.baseX, sub.baseY, sub.baseZ]}
        >
          <mesh
            ref={(el) => {
              pinionRefs.current[idx] = el;
            }}
            geometry={assets.planetGearGeo}
            material={sub.material}
          />
          <group rotation={[0, 0, sub.angle]}>
            <mesh
              ref={(el) => {
                pistonRefs.current[idx] = el;
              }}
              position={[0.74, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              geometry={assets.pistonGeo}
              material={assets.ivoryMat}
            />
          </group>
        </group>
      ))}
    </group>
  );
}

export function MechanicalAssemblyCanvas({
  reducedMotion,
  webglSupported,
}: {
  reducedMotion: boolean;
  webglSupported: boolean;
}) {
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.hidden);
    };
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (!webglSupported) {
    return <MechanicalBlueprintFallback />;
  }

  const frameloop = reducedMotion || tabHidden ? 'demand' : 'always';

  return (
    <div
      aria-hidden="true"
      className="mechanical-3d-layer pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-45 transition-opacity duration-300 md:opacity-55"
    >
      <Canvas
        shadows={false}
        frameloop={frameloop}
        dpr={[1, 1.25]}
        camera={{ position: [0, 0.2, 7.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          stencil: false,
          powerPreference: 'default',
        }}
      >
        {/* Two lightweight lights replace shadow-casting lights for lower GPU load */}
        <hemisphereLight args={['#F4EFE4', '#4A3323', 1.35]} />
        <directionalLight position={[5, 6, 6]} intensity={2.1} color="#F4EFE4" />
        <PlanetaryAssembly reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
