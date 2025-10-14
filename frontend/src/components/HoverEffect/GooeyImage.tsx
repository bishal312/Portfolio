import * as THREE from "three";
import { onMount, onCleanup } from "solid-js";
import gsap from "gsap";

interface GooeyImageProps {
  image1: string;
  image2: string;
}

export default function GooeyImage(props: GooeyImageProps) {
  let mountRef!: HTMLDivElement;

  onMount(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.clientWidth, mountRef.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const texture1 = loader.load(props.image1);
    const texture2 = loader.load(props.image2);

    const uniforms = {
      uTexture1: { value: texture1 },
      uTexture2: { value: texture2 },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(mountRef.clientWidth, mountRef.clientHeight),
      },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;

        uniform sampler2D uTexture1;
        uniform sampler2D uTexture2;
        uniform float uProgress;
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          // smooth distortion that peaks mid-transition
          float distortion = sin(uProgress * 3.14159265);
          vec2 distortedUV = vUv + 0.03 * distortion * sin(vUv.yx * 8.0 + uTime * 2.0);

          vec4 tex1 = texture2D(uTexture1, distortedUV);
          vec4 tex2 = texture2D(uTexture2, distortedUV);

          // crossfade
          vec4 color = mix(tex1, tex2, smoothstep(0.0, 1.0, uProgress));

          gl_FragColor = color;
        }
      `,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      uniforms.uTime.value += clock.getDelta();
      renderer.render(scene, camera);
    };
    animate();

    // hover handlers
    const handleEnter = () => {
      gsap.to(uniforms.uProgress, {
        value: 1,
        duration: 1,
        ease: "power2.inOut",
      });
    };
    const handleLeave = () => {
      gsap.to(uniforms.uProgress, {
        value: 0,
        duration: 1,
        ease: "power2.inOut",
      });
    };

    mountRef.addEventListener("mouseenter", handleEnter);
    mountRef.addEventListener("mouseleave", handleLeave);

    onCleanup(() => {
      mountRef.removeEventListener("mouseenter", handleEnter);
      mountRef.removeEventListener("mouseleave", handleLeave);
      renderer.dispose();
      mountRef.removeChild(renderer.domElement);
    });
  });

  return (
    <div
      ref={mountRef}
      class="w-full max-w-[250px] sm:max-w-[200px] md:max-w-[250px] h-[250px] overflow-hidden object-cover rounded-2xl mx-auto border-2 border-white"
      style={{ position: "relative" }}
    />

  );
}
