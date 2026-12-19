import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import gsap from "gsap";

// Studio softboxes and strip lighting for the polished edges, in linear HDR.
function studio() {
  const w = 512,
    h = 256,
    data = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x / w,
        v = y / h;
      const strip = (center: number, width: number) =>
        Math.exp(-(((v - center) / width) ** 2));
      const box =
        strip(0.28 + 0.22 * Math.sin(u * 12), 0.085) * 3 +
        strip(0.68, 0.018) * 6 +
        strip(0.84, 0.06);
      const blue = strip(0.56 + 0.22 * Math.cos(u * 16), 0.055) * 4;
      const i = 4 * (x + y * w);
      data.set(
        [
          box * 0.76 + 0.01,
          box * 0.9 + blue * 0.17 + 0.02,
          box + blue + 0.06,
          1,
        ],
        i,
      );
    }
  const env = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType);
  env.mapping = T.EquirectangularReflectionMapping;
  env.needsUpdate = true;
  return env;
}
export function createScene(
  host: HTMLButtonElement,
  playhead: { progress: number },
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 90);
  const env = studio();
  scene.environment = env;
  const model = new T.Group();
  scene.add(model);
  const chrome = new T.MeshStandardMaterial({
    color: 0x91aeef,
    metalness: 0.97,
    roughness: 0.175,
  });
  const blue = new T.MeshStandardMaterial({
    color: 0x0841ff,
    metalness: 0.55,
    roughness: 0.23,
    emissive: 0x001698,
  });
  const seam = new T.MeshBasicMaterial({ color: 0x58dbff, toneMapped: false });
  const key = new T.PointLight(0x78bbff, 115),
    rim = new T.PointLight(0x193bff, 180);
  scene.add(key, rim);
  const state = { spin: 0, entry: 1 };
  let alive = true,
    frame = 0,
    last = 0,
    time = 0,
    turn = 0,
    sample = 0,
    drag = false,
    travel = 0,
    previous = 0,
    x = 0,
    y = 0;
  const release = (object: T.Object3D) =>
    object.traverse((m) => {
      if (m instanceof T.Mesh || m instanceof T.Points) {
        m.geometry.dispose();
        m.material.dispose();
      }
    });
  new GLTFLoader().load(
    "/sadirov.glb",
    ({ scene: asset }) => {
      if (!alive) {
        release(asset);
        return;
      }
      asset.traverse((o) => {
        if (o instanceof T.Mesh) {
          const i = Number(o.name.slice(-1));
          o.material.dispose();
          o.material = i % 2 ? seam : i === 2 ? blue : chrome;
          o.userData.layer = i - 2;
        }
      });
      model.add(asset);
      gsap.to(state, { entry: 0, duration: 1.75, ease: "power3.out" });
      host.classList.add("loaded");
    },
    undefined,
    (error) => {
      console.error("GLB load failed", error);
      host.closest(".hero")?.classList.add("fallback");
    },
  );
  const xyz = [];
  for (let i = 0; i < 2100; i++)
    xyz.push(
      Math.random() * 38 - 19,
      Math.random() * 22 - 11,
      -Math.random() * 18 - 3,
    );
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(xyz, 3),
    ),
    new T.PointsMaterial({
      size: 0.026,
      color: 0x699cff,
      transparent: true,
      opacity: 0.8,
    }),
  );
  scene.add(dust);
  // Elliptical field of shards, each with an independent orbit and spin.
  const pieces = new T.InstancedMesh(
    new T.OctahedronGeometry(0.18),
    chrome,
    54,
  );
  const dummy = new T.Object3D();
  scene.add(pieces);
  const ctrl = new AbortController(),
    opts = { signal: ctrl.signal };
  host.closest("section")!.addEventListener(
    "pointermove",
    (e) => {
      const rect = host.getBoundingClientRect();
      x = (e.clientX - rect.left) / rect.width - 0.5;
      y = (e.clientY - rect.top) / rect.height - 0.5;
      if (drag) {
        const dx = e.clientX - previous;
        state.spin += dx * 0.012;
        previous = e.clientX;
        travel += Math.abs(dx);
      }
    },
    opts,
  );
  host.addEventListener(
    "pointerdown",
    (e) => {
      gsap.killTweensOf(state, "spin");
      drag = true;
      travel = 0;
      previous = e.clientX;
      host.setPointerCapture(e.pointerId);
    },
    opts,
  );
  host.addEventListener("lostpointercapture", () => (drag = false), opts);
  host.addEventListener(
    "click",
    (e) => {
      if (travel < 6 || !e.detail)
        gsap.to(state, {
          spin: "+=" + Math.PI * 2,
          duration: 1.5,
          ease: "power3.inOut",
          overwrite: "auto",
        });
    },
    opts,
  );
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.15, (now - last) / 1000);
    if (dt < 0.015) return;
    last = now;
    time += dt;
    if (!drag) turn += dt * 0.55;
    const p = playhead.progress,
      narrow = camera.aspect < 1;
    const cut = Math.sin(p * Math.PI);
    const ease = 1 - Math.exp(-dt * 6);
    camera.position.x +=
      (x * 3 + Math.sin(time * 0.65) * 0.62 + cut * 3.4 - camera.position.x) *
      ease;
    camera.position.y +=
      (-y * 2 + 0.5 * Math.cos(time * 0.57) - camera.position.y) * ease;
    camera.position.z = 13.8 - 5.1 * cut + 3 * p + state.entry * 5;
    camera.lookAt(0, 0, 0);
    const width = camera.position.z * 0.5735 * camera.aspect;
    model.scale.setScalar(
      Math.min(narrow ? 0.72 : 0.86, width / 7.25) *
        (1 - 0.23 * cut) *
        (1 - 0.92 * T.MathUtils.smoothstep(p, 0.58, 1)),
    );
    model.position.set(
      width * p * p * 0.29,
      (narrow ? 0.14 : -0.19) + 0.12 * Math.sin(time * 1.4) - p * p * 0.7,
      0,
    );
    model.rotation.set(
      -0.26 + 0.16 * Math.cos(time * 0.86) + p * 0.85,
      0.52 + turn + state.spin + state.entry * 3 + p * 5.2,
      0.14 + 0.09 * Math.sin(time) - p * 0.77,
    );
    model.traverse((o) => {
      if (o instanceof T.Mesh) {
        const n = o.userData.layer;
        o.position.z = n * (-0.03 - cut * 1.38 - state.entry * 1.4);
        o.rotation.z = n * (cut * 0.19 + state.entry * 0.46);
      }
    });
    scene.environmentRotation.y = time * 0.37 + p * 2;
    key.position.set(Math.sin(time) * 4, 4, 4);
    rim.position.set(-4, Math.cos(time) * 3, 1);
    dust.rotation.z = 0.05 * time + p * 0.72;
    dust.position.z = p * 7;
    for (let i = 0; i < pieces.count; i++) {
      const a = i * 2.39996 + time * 0.09 * (1 + (i % 3)) + p * 1.75;
      dummy.position.set(
        Math.cos(a) * (4 + (i % 7)),
        Math.sin(a) * 3 + (i % 4) - 2,
        -4 + (i % 8) + 3 * cut,
      );
      dummy.rotation.set(time + i, a, time * 0.4);
      dummy.scale.setScalar(
        (i % 9 === 0 ? 0.84 : 0.2 + (i % 3) * 0.07) * (narrow ? 0.6 : 1),
      );
      dummy.updateMatrix();
      pieces.setMatrixAt(i, dummy.matrix);
    }
    pieces.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    if (
      process.env.NODE_ENV === "development" &&
      now - sample > 200 &&
      model.children.length
    ) {
      sample = now;
      const layer = model.children[0].children[0];
      host.dataset.frame = JSON.stringify(
        [
          renderer.info.render.frame,
          p,
          model.rotation.y,
          camera.position.z,
          model.scale.x,
          layer.position.z,
        ].map((v) => +v.toFixed(3)),
      );
    }
  }
  host.append(renderer.domElement);
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.4, 1700 / w));
    renderer.setSize(w, h, false);
  });
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  });
  observer.observe(host);
  return () => {
    alive = false;
    ctrl.abort();
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    gsap.killTweensOf(state);
    release(scene);
    pieces.dispose();
    env.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
