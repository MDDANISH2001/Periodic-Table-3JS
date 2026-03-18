import { useEffect, useRef } from 'react';
import './App.css';
import { Atom } from './components/Atom';
import ThreeConfig from './config/three';
import * as THREE from 'three';
import { PeriodicTable } from './components/PeriodicTable';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const three = ThreeConfig.getInstance();
      three.initScene(containerRef.current);
      
      // Add basic lighting
      three.addAmbientLight(0xffffff, 0.5);
      three.addDirectionalLight(0xffffff, 0.8, new THREE.Vector3(1, 1, 1));
    }
  }, []);

  return (
    <>
      <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%'}} />
      <div style={{ position: 'relative', zIndex: 1}}>
        {/* <Atom atom={{
          electron: 6,
          proton: 7,
          neutron: 4
        }} /> */}
        <PeriodicTable /> 
      </div>
    </>
  );
}

export default App;
