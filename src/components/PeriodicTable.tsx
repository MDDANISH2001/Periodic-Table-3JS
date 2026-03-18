import React, { useEffect, useRef, useState, useCallback } from "react";
import ThreeConfig from "../config/three";
import * as THREE from "three";
import { Atom, atoms } from "../data/atoms";
import { Atom as AtomComponent } from "./Atom";
import { CloseButton3D } from "./CloseButton3D";
import TWEEN from '@tweenjs/tween.js';

interface ElementBoxProps {
  atom: Atom;
  position?: THREE.Vector3;
  frontContainer: THREE.Group;
  onElementClick?: (atom: Atom) => void;
}

// Camera positions for different views
const GRID_VIEW = {
  position: new THREE.Vector3(5, 5, 15),
  target: new THREE.Vector3(0, 0, 0)
};

const ATOM_VIEW = {
  position: new THREE.Vector3(0, 0, 80),
  target: new THREE.Vector3(0, 0, 0)
};

const createElementFaceTexture = (
  symbol: string,
  atomicNumber: number,
  name: string,
  mass: string,
  backgroundColor: string
): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  canvas.width = 256;
  canvas.height = 256;

  if (!context) {
    throw new Error('Could not get canvas context');
  }

  // Background
  context.fillStyle = backgroundColor;
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Atomic number (top-left)
  context.fillStyle = "#000000";
  context.font = 'Bold 32px Arial';
  context.textAlign = 'left';
  context.textBaseline = 'top';
  context.fillText(atomicNumber.toString(), 20, 20);

  // Element symbol (center)
  context.font = 'Bold 96px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(symbol, canvas.width / 2, canvas.height / 2);

  // Element name (bottom)
  context.font = '32px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'bottom';
  context.fillText(name, canvas.width / 2, canvas.height - 20);

  // Element mass (top)
  context.font = '32px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'top';
  context.fillText(mass, canvas.width / 2, 20);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const ElementBox: React.FC<ElementBoxProps> = ({ 
  atom, 
  position = new THREE.Vector3(0, 0, 0),
  frontContainer,
  onElementClick
}) => {
  useEffect(() => {
    const three = ThreeConfig.getInstance();
    const scene = three.scene;
    const camera = three.camera;

    const elementBoxGeometry = new THREE.BoxGeometry(5, 5, 0.3);
    const materials = [
      new THREE.MeshStandardMaterial({ // right
        color: atom.groupColor,
        roughness: 0.4,
        metalness: 0.3
      }),
      new THREE.MeshStandardMaterial({ // left
        color: atom.groupColor,
        roughness: 0.4,
        metalness: 0.3
      }),
      new THREE.MeshStandardMaterial({ // top
        color: atom.groupColor,
        roughness: 0.4,
        metalness: 0.3
      }),
      new THREE.MeshStandardMaterial({ // bottom
        color: atom.groupColor,
        roughness: 0.4,
        metalness: 0.3
      }),
      new THREE.MeshStandardMaterial({ // front
        map: createElementFaceTexture(
          atom.symbol,
          atom.protons,
          atom.name,
          atom.mass.toString(),
          atom.groupColor
        ),
        roughness: 0.4,
        metalness: 0.3
      }),
      new THREE.MeshStandardMaterial({ // back
        map: createElementFaceTexture(
          atom.symbol,
          atom.protons,
          atom.name,
          atom.mass.toString(),
          atom.groupColor
        ),
        roughness: 0.4,
        metalness: 0.3
      })
    ];

    const elementBox = new THREE.Mesh(elementBoxGeometry, materials);
    elementBox.position.copy(position);
    scene.add(elementBox);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isHovered = false;

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(elementBox);

      if (intersects.length > 0 && !isHovered) {
        isHovered = true;
        elementBox.scale.set(1.1, 1.1, 1.1);
        document.body.style.cursor = 'pointer';
      } else if (intersects.length === 0 && isHovered) {
        isHovered = false;
        elementBox.scale.set(1, 1, 1);
        document.body.style.cursor = 'default';
      }
    };

    const onClick = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(elementBox);

      if (intersects.length > 0 && onElementClick) {
        onElementClick(atom);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      scene.remove(elementBox);
      materials.forEach(material => {
        if (material.map) {
          material.map.dispose();
        }
        material.dispose();
      });
      elementBoxGeometry.dispose();
    };
  }, [atom, position, frontContainer, onElementClick]);

  return null;
};

const GRID_GAP = 6.5;
const ELEMENTS_PER_ROW = 15;

export const PeriodicTable: React.FC = () => {
  const [selectedAtom, setSelectedAtom] = useState<Atom | null>(null);
  const frontContainerRef = useRef<THREE.Group>(new THREE.Group());
  const three = ThreeConfig.getInstance();

  const animateCamera = useCallback((from: THREE.Vector3, to: THREE.Vector3, target: THREE.Vector3) => {
    // Camera position transition
    new TWEEN.Tween(three.camera.position)
      .to({ x: to.x, y: to.y, z: to.z }, 1500)
      .easing(TWEEN.Easing.Cubic.InOut)
      .start();

    // Camera target transition
    new TWEEN.Tween(three.controls.target)
      .to({ x: target.x, y: target.y, z: target.z }, 1500)
      .easing(TWEEN.Easing.Cubic.InOut)
      .start();

    // Disable controls during transition
    three.controls.enabled = false;
    setTimeout(() => {
      three.controls.enabled = true;
    }, 1500);
  }, []);

  const handleElementClick = useCallback((atom: Atom) => {
    setSelectedAtom(atom);
    animateCamera(three.camera.position, ATOM_VIEW.position, ATOM_VIEW.target);
  }, [animateCamera]);

  const handleClose = useCallback(() => {
    setSelectedAtom(null);
    animateCamera(three.camera.position, GRID_VIEW.position, GRID_VIEW.target);
  }, [animateCamera]);

  useEffect(() => {
    const scene = three.scene;

    scene.background = new THREE.Color("#1a1a1a");
    three.camera.position.copy(GRID_VIEW.position);
    three.camera.lookAt(GRID_VIEW.target);

    three.controls.maxDistance = 100;
    three.controls.minDistance = 5;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    scene.add(frontContainerRef.current);

    const animate = () => {
      TWEEN.update();
    };

    const animationId = three.addToAnimationLoop(animate);

    return () => {
      three.removeFromAnimationLoop(animationId);
      scene.remove(frontContainerRef.current);
      scene.clear();
    };
  }, []);

  return (
    <>
      {atoms.map((atom, index) => {
        const row = Math.floor(index / ELEMENTS_PER_ROW);
        const col = index % ELEMENTS_PER_ROW;
        const boxPosition = new THREE.Vector3(
          col * GRID_GAP - (ELEMENTS_PER_ROW * GRID_GAP) / 2,
          -row * GRID_GAP + 2,
          0
        );
        
        return (
          <React.Fragment key={atom.symbol}>
            <ElementBox
              atom={atom}
              position={boxPosition}
              frontContainer={frontContainerRef.current}
              onElementClick={handleElementClick}
            />
            {(!selectedAtom || selectedAtom.symbol === atom.symbol) && (
              <AtomComponent
                atom={{
                  electron: atom.electrons,
                  proton: atom.protons,
                  neutron: atom.neutrons
                }}
                position={selectedAtom ?
                  new THREE.Vector3(0, 0, 20) : // Centered and forward when selected
                  new THREE.Vector3(
                    boxPosition.x + 2.5,
                    boxPosition.y - 2.5,
                    boxPosition.z + 2.5
                  )
                }
                scale={selectedAtom ? 3.0 : 0.15} // Much larger when selected
                parent={frontContainerRef.current}
              />
            )}
          </React.Fragment>
        );
      })}
      {selectedAtom && (
        <CloseButton3D
          position={new THREE.Vector3(30, 30, 25)} // Moved further out and forward
          onClose={handleClose}
        />
      )}
    </>
  );
};
