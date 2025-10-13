import * as THREE from "three";
import { onMount, onCleanup } from "solid-js";
import gsap from "gsap";

interface GooeyImageProps {
  image1: string;
  image2: string;
}

export default function GooeyImage(props: GooeyImageProps) {
  let mountRef!: HTMLElement;

  onMount(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.clientWidth, mountRef.clientHeight);
    mountRef.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const texture1 = loader.load(props.image1);
    const texture2 = loader.load(props.image2);

    const uniforms = {
      uTexture1: { value: texture1 },
      uTexture2: { value: texture2 },
      uProgress: { value: 0 },
      uTime: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uV;
          gl_Positions = vec4(position, 1.0);
        } 
      `,
      fragmentShader: `
        uniform sampler2D uTexture1;
        uniform sampler2D uTexture2;
        uniform float uProgress;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          vec4 tex1 = texture2D(uTexture1, uv + uProgress * 0.05 * sin(uv.yx * 10.0));
          vec4 tex2 = texture2D(uTexture2, uv - (1.0 - uProgress) * 0.05 * sin(uv.yx * 10.0));
          gl_FragColor = mix(tex1, tex2, uProgress);
        }
      `,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      uniforms.uTime.value += clock.getDelta();
      renderer.render(scene, camera);
    }
    animate();

    //Hover animations using gsap
  })
}