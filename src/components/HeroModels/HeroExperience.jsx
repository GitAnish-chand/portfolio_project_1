import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Room } from './Room';
import HeroLight from './HeroLight';


const HeroExperience = () => {

  const [isMobile, setIsMobile] = useState(false);

  // Detect screen width
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const isTablet = false;
  
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <HeroLight />
      <group
        scale={isMobile? 0.7:1}
        position={[0,-3.5,0]}
        rotation={[0,-Math.PI/4,0]}

      >
        <Room />
      </group>
    </Canvas>
  );
};

export default HeroExperience;
