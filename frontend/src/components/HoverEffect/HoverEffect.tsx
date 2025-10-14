// In your component or script
import * as THREE from "three";
import { onMount, createSignal } from "solid-js";

export default function GooeyHoverImage(props: { src: string; hoverSrc: string; width: number; height: number }) {
  let mount!: HTMLDivElement;
  const [hovered, setHovered] = createSignal(false);

  onMount(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const baseTex = loader.load(props.src);
    const hoverTex = loader.load(props.hoverSrc);

    // Uniforms for the shader
    const uniforms = {
      u_base: { value: baseTex },
      u_hover: { value: hoverTex },
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2(0, 0) },
      u_res: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) },
      u_reveal: { value: 0.0 }, // 0 = no reveal, 1 = full reveal
    };

    // Vertex shader (passes UV)
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    // Fragment shader (goo mask / mix textures)
    const fragmentShader = `
      varying vec2 vUv;
      uniform sampler2D u_base;
      uniform sampler2D u_hover;
      uniform vec2 u_mouse;
      uniform float u_reveal;
      uniform vec2 u_res;
      uniform float u_time;

      float circleMask(vec2 st, vec2 center, float radius, float blur) {
        float d = distance(st, center);
        return 1.0 - smoothstep(radius - blur, radius + blur, d);
      }

      void main() {
        // normalize mouse to 0..1 in uv space
        vec2 uv = vUv;
        vec2 mousePos = u_mouse / u_res;

        // compute a dynamic mask
        float mask = circleMask(uv, mousePos, 0.2 * u_reveal, 0.05 * u_reveal);
        // maybe add noise / distortion to mask for gooey edges

        vec4 baseCol = texture2D(u_base, uv);
        vec4 hoverCol = texture2D(u_hover, uv);

        // mix based on mask
        vec4 final = mix(baseCol, hoverCol, mask);

        gl_FragColor = final;
      }
    `;

    const geometry = new THREE.PlaneGeometry(1, props.height / props.width);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Track mouse
    window.addEventListener("mousemove", (ev) => {
      const x = ev.clientX;
      const y = mount.clientHeight - ev.clientY; // invert Y depending on coord
      uniforms.u_mouse.value.set(x, y);
    });

    // Animation loop
    const animate = (time: number) => {
      uniforms.u_time.value = time * 0.001;
      // gradually animate u_reveal when hovered
      uniforms.u_reveal.value = hovered() ? 1 : 0;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate(0);

    // Resize
    window.addEventListener("resize", () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      uniforms.u_res.value.set(mount.clientWidth, mount.clientHeight);
    });
  });

  return (
    <div
      ref={mount}
      style={{ width: `${props.width}px`, height: `${props.height}px`, overflow: "hidden" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    />
  );
}
