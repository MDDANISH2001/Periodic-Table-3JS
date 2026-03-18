import { useEffect } from 'react';
import * as THREE from 'three';
import ThreeConfig from '../config/three';

interface CloseButton3DProps {
    position: THREE.Vector3;
    onClose: () => void;
}

export const CloseButton3D = ({ position, onClose }: CloseButton3DProps) => {
    useEffect(() => {
        const three = ThreeConfig.getInstance();
        const scene = three.scene;

        // Create button group
        const buttonGroup = new THREE.Group();
        buttonGroup.position.copy(position);

        // Create button background
        const bgGeometry = new THREE.BoxGeometry(1, 1, 0.2);
        const bgMaterial = new THREE.MeshStandardMaterial({
            color: '#ff4444',
            metalness: 0.5,
            roughness: 0.5,
        });
        const background = new THREE.Mesh(bgGeometry, bgMaterial);
        buttonGroup.add(background);

        // Create X symbol
        const lineGeometry = new THREE.BoxGeometry(0.6, 0.1, 0.3);
        const lineMaterial = new THREE.MeshStandardMaterial({
            color: '#ffffff',
            metalness: 0.7,
            roughness: 0.2,
        });

        const line1 = new THREE.Mesh(lineGeometry, lineMaterial);
        line1.rotation.z = Math.PI / 4;
        line1.position.z = 0.1;
        buttonGroup.add(line1);

        const line2 = new THREE.Mesh(lineGeometry, lineMaterial);
        line2.rotation.z = -Math.PI / 4;
        line2.position.z = 0.1;
        buttonGroup.add(line2);

        // Add hover effect
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        let isHovered = false;

        const onMouseMove = (event: MouseEvent) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            raycaster.setFromCamera(mouse, three.camera);
            const intersects = raycaster.intersectObject(background);

            if (intersects.length > 0 && !isHovered) {
                isHovered = true;
                buttonGroup.scale.set(1.1, 1.1, 1.1);
                bgMaterial.color.set('#ff6666');
                document.body.style.cursor = 'pointer';
            } else if (intersects.length === 0 && isHovered) {
                isHovered = false;
                buttonGroup.scale.set(1, 1, 1);
                bgMaterial.color.set('#ff4444');
                document.body.style.cursor = 'default';
            }
        };

        const onClick = (event: MouseEvent) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            raycaster.setFromCamera(mouse, three.camera);
            const intersects = raycaster.intersectObject(background);

            if (intersects.length > 0) {
                onClose();
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('click', onClick);

        // Add to scene
        scene.add(buttonGroup);

        // Cleanup
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('click', onClick);
            scene.remove(buttonGroup);
            bgGeometry.dispose();
            bgMaterial.dispose();
            lineGeometry.dispose();
            lineMaterial.dispose();
        };
    }, [position, onClose]);

    return null;
};