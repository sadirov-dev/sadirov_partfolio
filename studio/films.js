import * as T from "./three.module.js";
export function film(name) {
  const ai = name === "neural",
    ticket = name === "iku",
    color = ticket ? 0x187aff : 0x865aff;
  const render = new T.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
  render.setSize(1080, 720);
  document.body.append(render.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(34, 1.5, 0.1, 90);
  cam.position.z = 10;
  const stage = new T.Group();
  scene.add(stage);
  const key = new T.PointLight(0xffffff, 110),
    rim = new T.PointLight(color, 180);
  scene.add(key, rim, new T.HemisphereLight(0x91aaff, 0x120929, 1.6));
  const surface = document.createElement("canvas");
  surface.width = surface.height = 1024;
  const c = surface.getContext("2d"),
    bg = c.createRadialGradient(520, 500, 20, 500, 500, 540);
  bg.addColorStop(0, ai ? "#093e9b" : ticket ? "#1748bf" : "#633cca");
  bg.addColorStop(0.72, ai ? "#020920" : ticket ? "#04112c" : "#100929");
  bg.addColorStop(1, "#030510");
  c.fillStyle = bg;
  c.fillRect(0, 0, 1024, 1024);
  const tex = new T.CanvasTexture(surface);
  tex.colorSpace = T.SRGBColorSpace;
  scene.background = tex;
  const points = [];
  for (let i = 0; i < 1400; i++)
    points.push(
      (Math.random() - 0.5) * 22,
      (Math.random() - 0.5) * 18,
      -Math.random() * 9 - 2,
    );
  const stars = new T.Points(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(points, 3),
    ),
    new T.PointsMaterial({ color: 0x779cff, size: 0.018 }),
  );
  scene.add(stars);
  const animated = [];
  function add(geo, mat, parent = stage) {
    const obj = new T.Mesh(geo, mat);
    parent.add(obj);
    return obj;
  }
  function outline(o, col) {
    o.add(
      new T.LineSegments(
        new T.EdgesGeometry(o.geometry),
        new T.LineBasicMaterial({ color: col }),
      ),
    );
  }
  if (ticket) {
    const label = document.createElement("canvas");
    label.width = 1500;
    label.height = 660;
    const g = label.getContext("2d");
    g.fillStyle = "#061756";
    g.fillRect(0, 0, 1500, 660);
    g.fillStyle = "#2263ff";
    g.fillRect(0, 0, 1150, 660);
    g.fillStyle = "#eaf4ff";
    g.font = "bold 155px Arial";
    g.fillText("IKU Events", 60, 380);
    g.font = "36px monospace";
    g.fillText("ADMIT ONE   /   DIGITAL PASS", 65, 100);
    g.fillText("DISCOVER  →  REGISTER  →  CHECK IN", 65, 593);
    for (let i = 0; i < 92; i++)
      g.fillRect(1230, 60 + i * 6, 195, 1 + ((i * 7) % 5));
    for (let i = 0; i < 30; i++) g.fillRect(1145, i * 23, 6, 11);
    const map = new T.CanvasTexture(label);
    map.colorSpace = T.SRGBColorSpace;
    const shape = new T.Shape();
    shape.moveTo(-3, 1.32);
    shape.lineTo(3, 1.32);
    shape.lineTo(3, 0.24);
    shape.absarc(3, 0, 0.24, Math.PI / 2, Math.PI * 1.5, false);
    shape.lineTo(3, -1.32);
    shape.lineTo(-3, -1.32);
    shape.lineTo(-3, -0.24);
    shape.absarc(-3, 0, 0.24, -Math.PI / 2, Math.PI / 2, false);
    shape.closePath();
    const flat = new T.ShapeGeometry(shape),
      uv = flat.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, uv.getX(i) / 6 + 0.5, uv.getY(i) / 2.64 + 0.5);
    for (let i = 0; i < 4; i++) {
      const layer = new T.Group();
      stage.add(layer);
      const body = add(
        new T.ExtrudeGeometry(shape, {
          depth: 0.075,
          bevelSize: 0.045,
          bevelThickness: 0.04,
          bevelSegments: 5,
        }),
        new T.MeshStandardMaterial({
          color: 0x204cbe,
          roughness: 0.24,
          metalness: 0.5,
        }),
        layer,
      );
      outline(body, 0x79caff);
      if (i === 0)
        add(
          flat,
          new T.MeshStandardMaterial({ map, roughness: 0.35 }),
          layer,
        ).position.z = 0.12;
      animated.push((t) => {
        layer.position.z = -i * (0.42 + 0.24 * Math.sin(t));
        layer.rotation.z = i * 0.055 * Math.cos(t);
      });
    }
  } else if (!ai) {
    for (let i = 0; i < 6; i++) {
      const plate = add(
        new T.BoxGeometry(3.45, 0.09, 3.45),
        new T.MeshStandardMaterial({
          color: i % 2 ? 0x5420dd : 0x998bff,
          metalness: 0.48,
          roughness: 0.24,
          opacity: 0.76,
          transparent: true,
        }),
      );
      outline(plate, 0xdedbff);
      animated.push((t) => {
        plate.position.y = -1.74 + i * (0.29 + 0.1 * Math.cos(t));
        plate.rotation.y = 0.76 + i * 0.105 * Math.sin(t);
      });
    }
    const shape = add(
      new T.OctahedronGeometry(1.08),
      new T.MeshStandardMaterial({
        color: 0xc4abff,
        emissive: 0x481bc2,
        metalness: 0.38,
        roughness: 0.18,
      }),
    );
    outline(shape, 0xffffff);
    animated.push((t) => {
      shape.position.y = 1.2 + 0.24 * Math.cos(t);
      shape.rotation.y = t;
      shape.rotation.z = 0.2 * Math.sin(t);
    });
  } else {
    const n = 36000,
      xyz = new T.BufferAttribute(new Float32Array(n * 3), 3),
      colors = new T.BufferAttribute(new Float32Array(n * 3), 3);
    for (let i = 0; i < n; i++) {
      const k = Math.random();
      colors.setXYZ(i, k * k * 0.38, k * 0.75 + 0.09, 1);
    }
    const cloud = new T.Points(
      new T.BufferGeometry()
        .setAttribute("position", xyz)
        .setAttribute("color", colors),
      new T.PointsMaterial({
        size: 0.019,
        vertexColors: true,
        transparent: true,
        opacity: 0.84,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    cloud.frustumCulled = false;
    stage.add(cloud);
    animated.push((t) => {
      for (let i = 0; i < n; i++) {
        const x = ((i % 400) / 400) * 14 - 7,
          u = (Math.floor(i / 400) / 90) * 6.283,
          a = u + x * 0.85 + t,
          b = 1.25 + 0.8 * Math.cos(x * 1.25 + t + u * 0.02);
        xyz.setXYZ(
          i,
          x,
          b * Math.sin(a) + 0.48 * Math.cos(1.5 * x + 2 * t),
          b * Math.cos(a) + Math.cos(u * 7 + x + t) * 0.38,
        );
      }
      xyz.needsUpdate = true;
    });
  }
  return (t) => {
    for (const fn of animated) fn(t);
    stage.rotation.set(
      ticket ? -0.38 + 0.2 * Math.cos(t) : ai ? 0.35 : 0.42,
      ticket
        ? -0.44 + 0.38 * Math.sin(t)
        : ai
          ? 0.3 * Math.sin(t)
          : 0.4 * Math.cos(t),
      ticket ? 0.17 + 0.09 * Math.cos(t) : 0.1 * Math.sin(t),
    );
    stars.rotation.z = t;
    key.position.set(4 * Math.cos(t), 4, 5 + Math.sin(t));
    rim.position.set(-3, -2, 2);
    cam.position.z = 10 + 0.72 * Math.sin(t);
    render.render(scene, cam);
    return render.domElement.toDataURL("image/jpeg", 0.95).split(",")[1];
  };
}
