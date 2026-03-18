import { useEffect } from 'react';
import * as THREE from 'three';
import ThreeConfig from '../config/three';

interface AtomProps {
    atom: {
        electron: number;
        proton: number;
        neutron: number;
    };
    position?: THREE.Vector3;
    scale?: number;
    parent?: THREE.Object3D;
}

export const Atom = ({
    atom,
    position = new THREE.Vector3(0, 0, 0),
    scale = 1,
    parent
}: AtomProps) => {
    useEffect(() => {
        const three = ThreeConfig.getInstance();
        const targetScene = parent || three.scene;

        // Create a container for the atom
        const atomContainer = new THREE.Group();
        atomContainer.position.copy(position);
        atomContainer.scale.setScalar(scale);

        // Create nucleus group
        const nucleusGroup = new THREE.Group();

        // Calculate nucleus size based on number of particles
        const totalParticles = atom.proton + atom.neutron;
        const particleRadius = 0.5;
        const minSpacing = particleRadius * 0.2;
        const nucleusRadius = Math.cbrt(totalParticles) * (particleRadius * 2 + minSpacing);
        
        // Particle geometries and materials
        const particleGeometry = new THREE.SphereGeometry(particleRadius, 24, 24);
        const protonMaterial = new THREE.MeshStandardMaterial({
            color: '#ff4444',
            roughness: 0.4,
            metalness: 0.3,
            emissive: '#ff0000',
            emissiveIntensity: 0.2
        });
        const neutronMaterial = new THREE.MeshStandardMaterial({
            color: '#ffffff',
            roughness: 0.4,
            metalness: 0.3
        });

        // Create nucleus (protons + neutrons)
        const particles: THREE.Mesh[] = [];
        for (let i = 0; i < totalParticles; i++) {
            const isProton = i < atom.proton;
            const particle = new THREE.Mesh(
                particleGeometry,
                isProton ? protonMaterial : neutronMaterial
            );

            // Use Fibonacci sphere distribution
            const golden = (1 + Math.sqrt(5)) / 2;
            const theta = 2 * Math.PI * i / golden;
            const phi = Math.acos(1 - 2 * (i + 0.5) / totalParticles);

            particle.position.set(
                nucleusRadius * Math.cos(theta) * Math.sin(phi),
                nucleusRadius * Math.sin(theta) * Math.sin(phi),
                nucleusRadius * Math.cos(phi)
            );

            particle.position.x += (Math.random() - 0.5) * minSpacing;
            particle.position.y += (Math.random() - 0.5) * minSpacing;
            particle.position.z += (Math.random() - 0.5) * minSpacing;

            particles.push(particle);
            nucleusGroup.add(particle);
        }

        atomContainer.add(nucleusGroup);

        // Define electron shell configuration
        const shellConfig = [
            { maxElectrons: 2, radius: nucleusRadius + 3, speed: 0.03, color: '#44ffff' },
            { maxElectrons: 8, radius: nucleusRadius + 5, speed: 0.025, color: '#44aaff' },
            { maxElectrons: 18, radius: nucleusRadius + 7, speed: 0.02, color: '#4477ff' },
            { maxElectrons: 32, radius: nucleusRadius + 9, speed: 0.015, color: '#4444ff' }
        ];

        const electronOrbits: Array<{ group: THREE.Group, speed: number }> = [];
        let remainingElectrons = atom.electron;
        let currentShell = 0;

        // Create electron shells
        while (remainingElectrons > 0 && currentShell < shellConfig.length) {
            const shell = shellConfig[currentShell];
            const electronsInShell = Math.min(remainingElectrons, shell.maxElectrons);
            const angleStep = (Math.PI * 2) / electronsInShell;

            // Create shell group
            const shellGroup = new THREE.Group();

            // Create individual electrons and their orbit rings
            for (let i = 0; i < electronsInShell; i++) {
                const electronGroup = new THREE.Group();

                // Create individual orbit ring for this electron
                const orbitGeometry = new THREE.TorusGeometry(shell.radius, 0.03, 16, 100);
                const orbitMaterial = new THREE.MeshBasicMaterial({
                    color: shell.color,
                    transparent: true,
                    opacity: 0.3,
                    depthWrite: false
                });
                const orbitRing = new THREE.Mesh(orbitGeometry, orbitMaterial);

                // Set unique orientation for each electron's orbit
                electronGroup.rotation.x = Math.random() * Math.PI;
                electronGroup.rotation.y = i * angleStep;
                electronGroup.rotation.z = Math.random() * Math.PI * 0.25;

                electronGroup.add(orbitRing);

                // Create electron
                const electron = new THREE.Mesh(
                    new THREE.SphereGeometry(0.3, 16, 16),
                    new THREE.MeshStandardMaterial({
                        color: shell.color,
                        roughness: 0.3,
                        metalness: 0.8,
                        emissive: shell.color,
                        emissiveIntensity: 0.5
                    })
                );

                electron.position.x = shell.radius;
                electronGroup.add(electron);

                shellGroup.add(electronGroup);
                electronOrbits.push({ group: electronGroup, speed: shell.speed });
            }

            // Add slight tilt to each shell level
            shellGroup.rotation.x = currentShell * Math.PI / 6;
            shellGroup.rotation.z = currentShell * Math.PI / 4;

            atomContainer.add(shellGroup);
            remainingElectrons -= electronsInShell;
            currentShell++;
        }

        targetScene.add(atomContainer);

        // Animation
        const updateAtom = () => {
            // Rotate each electron in its orbit
            electronOrbits.forEach(({ group, speed }) => {
                group.rotation.z += speed;
            });

            // Gentle nucleus rotation
            nucleusGroup.rotation.x += 0.001;
            nucleusGroup.rotation.y += 0.001;
        };

        const animationId = three.addToAnimationLoop(updateAtom);

        // Cleanup
        return () => {
            three.removeFromAnimationLoop(animationId);
            targetScene.remove(atomContainer);
            
            // Dispose geometries and materials
            particleGeometry.dispose();
            protonMaterial.dispose();
            neutronMaterial.dispose();

            // Clean up electron orbits
            electronOrbits.forEach(({ group }) => {
                group.children.forEach(child => {
                    if (child instanceof THREE.Mesh) {
                        if (child.geometry) child.geometry.dispose();
                        if (child.material instanceof THREE.Material) {
                            child.material.dispose();
                        }
                    }
                });
            });
        };
    }, [atom, position, scale, parent]);

    return null;
};
