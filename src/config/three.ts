import * as THREE from 'three';
import { OrbitControls } from "three/addons/controls/orbitControls.js";


class ThreeConfig {
  private static instance: ThreeConfig;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  private animations: Map<number, () => void>;
  private nextAnimationId: number;

  private constructor() {
    // Scene setup
    this.scene = new THREE.Scene();
    
    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75, // FOV
      window.innerWidth / window.innerHeight, // Aspect ratio
      0.1, // Near plane
      1000 // Far plane
    );
    this.camera.position.z = 5;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    
    // Controls setup
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    
    // Animation setup
    this.animations = new Map();
    this.nextAnimationId = 1;
    
    // Handle window resize
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  // Singleton pattern to ensure only one instance exists
  public static getInstance(): ThreeConfig {
    if (!ThreeConfig.instance) {
      ThreeConfig.instance = new ThreeConfig();
    }
    return ThreeConfig.instance;
  }

  // Animation loop
  public animate = () => {
    requestAnimationFrame(this.animate);
    
    // Run all registered animations
    this.animations.forEach(animation => animation());
    
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  // Add an animation to the loop
  public addToAnimationLoop(animation: () => void): number {
    const id = this.nextAnimationId++;
    this.animations.set(id, animation);
    return id;
  }

  // Remove an animation from the loop
  public removeFromAnimationLoop(id: number): void {
    this.animations.delete(id);
  }

  // Initialize Three.js scene
  public initScene(container: HTMLElement) {
    container.appendChild(this.renderer.domElement);
    this.animate();
  }

  // Add grid helper to the scene
  public addGridHelper(size: number = 10, divisions: number = 10) {
    const gridHelper = new THREE.GridHelper(size, divisions);
    this.scene.add(gridHelper);
  }

  // Add ambient light to the scene
  public addAmbientLight(color: number = 0xffffff, intensity: number = 1) {
    const ambientLight = new THREE.AmbientLight(color, intensity);
    this.scene.add(ambientLight);
  }

  // Add directional light to the scene
  public addDirectionalLight(color: number = 0xffffff, intensity: number = 1, position: THREE.Vector3 = new THREE.Vector3(1, 1, 1)) {
    const directionalLight = new THREE.DirectionalLight(color, intensity);
    directionalLight.position.copy(position);
    this.scene.add(directionalLight);
  }
}

export default ThreeConfig;