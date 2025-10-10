// src/components/Hero3D.tsx
import { onMount } from "solid-js";
import * as THREE from "three";
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default function Hero3D2() {
  let mount!: HTMLDivElement;

  onMount(() => {
    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      65,
      mount.clientWidth / mount.clientHeight, //aspect ratio
      0.1, //near
      1000 //far
    );
    camera.position.set(0, -2, 20);


    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // const controls = new OrbitControls(camera, renderer.domElement); //This allow to access orbitcoltrols
    // controls.enableDamping = true; // This allows us to control component
    // controls.dampingFactor = 0.03; //it delays and gives sense of wight to the controls

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Load GLB Model
    const loader = new GLTFLoader();
    loader.load(
      "/models/model3.glb",
      (gltf) => {
        const model = gltf.scene;
        scene.add(model);

        // Optional: slow rotation
        const animate = () => {
          requestAnimationFrame(animate);
          model.rotation.y += 0.001;
          renderer.render(scene, camera);
        };
        animate();
      },
      undefined,
      (error) => {
        console.error("Error loading model:", error);
      }
    );

    // Resize handling
    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  });

  return <div ref={mount} class="w-full h-screen"></div>;
}
