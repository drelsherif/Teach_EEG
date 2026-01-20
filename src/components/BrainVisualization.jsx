import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Text } from '@react-three/drei';
import * as THREE from 'three';

// 10-20 system electrode positions (approximate 3D coordinates)
const ELECTRODE_POSITIONS = {
  // Frontal
  'Fp1': [-0.3, 0.9, 0.3],
  'Fp2': [0.3, 0.9, 0.3],
  'F7': [-0.7, 0.5, 0.3],
  'F3': [-0.4, 0.6, 0.6],
  'Fz': [0, 0.7, 0.7],
  'F4': [0.4, 0.6, 0.6],
  'F8': [0.7, 0.5, 0.3],
  // Central
  'T3': [-0.9, 0, 0.2],
  'C3': [-0.6, 0.2, 0.8],
  'Cz': [0, 0.3, 0.95],
  'C4': [0.6, 0.2, 0.8],
  'T4': [0.9, 0, 0.2],
  // Parietal
  'T5': [-0.8, -0.5, 0],
  'P3': [-0.5, -0.3, 0.7],
  'Pz': [0, -0.2, 0.9],
  'P4': [0.5, -0.3, 0.7],
  'T6': [0.8, -0.5, 0],
  // Occipital
  'O1': [-0.3, -0.8, 0.4],
  'O2': [0.3, -0.8, 0.4]
};

function Electrode({ position, name, active }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (active && meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.2);
    }
  });

  return (
    <group position={position}>
      <Sphere ref={meshRef} args={[0.05, 16, 16]}>
        <meshStandardMaterial
          color={active ? '#00E5FF' : '#05C3DD'}
          emissive={active ? '#00E5FF' : '#05C3DD'}
          emissiveIntensity={active ? 1.5 : 0.5}
          roughness={0.3}
          metalness={0.8}
        />
      </Sphere>
      <Text
        position={[0, 0.12, 0]}
        fontSize={0.08}
        color="#00E5FF"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  );
}

function BrainMesh() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.95, 64, 64]} />
      <meshStandardMaterial
        color="#0A4D68"
        transparent
        opacity={0.15}
        roughness={0.5}
        metalness={0.5}
        wireframe={false}
      />
    </mesh>
  );
}

function MontageConnections({ montage }) {
  const connections = useMemo(() => {
    const lines = [];
    
    if (montage === 'Longitudinal Bipolar') {
      // Longitudinal chains
      lines.push(['Fp1', 'F3'], ['F3', 'C3'], ['C3', 'P3'], ['P3', 'O1']);
      lines.push(['Fp2', 'F4'], ['F4', 'C4'], ['C4', 'P4'], ['P4', 'O2']);
      lines.push(['Fp1', 'F7'], ['F7', 'T3'], ['T3', 'T5'], ['T5', 'O1']);
      lines.push(['Fp2', 'F8'], ['F8', 'T4'], ['T4', 'T6'], ['T6', 'O2']);
      lines.push(['Fz', 'Cz'], ['Cz', 'Pz']);
    }
    
    return lines;
  }, [montage]);

  return (
    <>
      {connections.map(([start, end], idx) => {
        const startPos = ELECTRODE_POSITIONS[start];
        const endPos = ELECTRODE_POSITIONS[end];
        
        if (!startPos || !endPos) return null;
        
        return (
          <Line
            key={idx}
            points={[startPos, endPos]}
            color="#05C3DD"
            lineWidth={2}
            transparent
            opacity={0.4}
          />
        );
      })}
    </>
  );
}

function BrainVisualization({ montage, currentModule }) {
  // Determine active electrodes based on current module
  const activeElectrodes = useMemo(() => {
    if (currentModule?.artifactType === 'eye-blink') {
      return ['Fp1', 'Fp2'];
    } else if (currentModule?.artifactType === 'lateral-eye') {
      return ['F7', 'F8'];
    } else if (currentModule?.artifactType === 'muscle') {
      return ['T3', 'T4', 'F7', 'F8'];
    }
    return [];
  }, [currentModule]);

  return (
    <div className="brain-visualization">
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <color attach="background" args={['#0A0E1A']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00E5FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#05C3DD" />
        
        {/* Brain mesh */}
        <BrainMesh />
        
        {/* Electrode positions */}
        {Object.entries(ELECTRODE_POSITIONS).map(([name, position]) => (
          <Electrode
            key={name}
            name={name}
            position={position}
            active={activeElectrodes.includes(name)}
          />
        ))}
        
        {/* Montage connections */}
        <MontageConnections montage={montage} />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={2}
          maxDistance={5}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      <div className="brain-info">
        <h4>3D Electrode Map</h4>
        <p>10-20 International System</p>
        {activeElectrodes.length > 0 && (
          <div className="active-electrodes">
            <span>Active: {activeElectrodes.join(', ')}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default BrainVisualization;
