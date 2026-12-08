'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export interface KeySkill3D {
  name: string;
  category: string;
  key: string;
  color: string;
}

interface KeycapProps {
  skill: KeySkill3D;
  position: [number, number, number];
  isSelected: boolean;
  isPressed: boolean;
  isDimmed: boolean;
  onSelect: (s: KeySkill3D) => void;
}

const Keycap: React.FC<KeycapProps> = ({
  skill,
  position,
  isSelected,
  isPressed,
  isDimmed,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetY = isPressed ? -0.14 : isSelected ? 0.08 : 0;

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        position[1] + targetY,
        0.2
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(skill);
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <RoundedBox args={[0.82, 0.45, 0.82]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color={skill.color}
          roughness={0.32}
          metalness={0.15}
          transparent={isDimmed}
          opacity={isDimmed ? 0.25 : 1}
        />
      </RoundedBox>
      <Text
        position={[-0.25, 0.235, -0.25]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.11}
        color="#ffffff"
        anchorX="left"
        anchorY="top"
      >
        {skill.key}
      </Text>
      <Text
        position={[0, 0.235, 0.08]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.11}
        maxWidth={0.72}
        textAlign="center"
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  );
};

export const SkillsKeyboard3D: React.FC<{
  skills: KeySkill3D[];
  activeName: string;
  pressedKey: string | null;
  selectedCat: string;
  onSelect: (s: KeySkill3D) => void;
}> = ({ skills, activeName, pressedKey, selectedCat, onSelect }) => {
  const positions = useMemo<[number, number, number][]>(() => {
    return skills.map((_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      return [(col - 2) * 0.96, 0.15, (row - 2) * 0.96];
    });
  }, [skills]);

  return (
    <div className="w-full h-[380px] sm:h-[440px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 5.2, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, 3, -3]} intensity={1.2} color="#00E5FF" />

        <group rotation={[0.08, -0.18, 0]}>
          {/* Dark Matte Chassis */}
          <RoundedBox args={[5.3, 0.42, 5.3]} radius={0.28} smoothness={4} position={[0, -0.1, 0]}>
            <meshStandardMaterial color="#1A1817" roughness={0.65} metalness={0.25} />
          </RoundedBox>

          {skills.map((skill, i) => (
            <Keycap
              key={skill.name}
              skill={skill}
              position={positions[i]}
              isSelected={activeName === skill.name}
              isPressed={pressedKey === skill.key}
              isDimmed={selectedCat !== 'All' && skill.category !== selectedCat}
              onSelect={onSelect}
            />
          ))}
        </group>

        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.2} />
      </Canvas>
    </div>
  );
};
