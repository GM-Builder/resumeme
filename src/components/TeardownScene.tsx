import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive exploded-teardown scene (Three.js).
 * Four product layers — glass interface, circuit board, data core, AI chip —
 * separate and merge with scroll progress; drag to rotate, pointer parallax.
 * Falls back to the flagship render image when WebGL is unavailable.
 */

function circuitTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0d2b33';
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(94, 200, 235, 0.85)';
  g.lineWidth = 3;
  const trace = (x: number, y: number, pts: [number, number][]) => {
    g.beginPath();
    g.moveTo(x, y);
    pts.forEach(([px, py]) => g.lineTo(px, py));
    g.stroke();
    g.fillStyle = '#bfe9ff';
    g.beginPath();
    g.arc(x, y, 5, 0, Math.PI * 2);
    g.fill();
  };
  trace(40, 80, [[200, 80], [260, 140], [470, 140]]);
  trace(60, 430, [[220, 430], [300, 350], [470, 350]]);
  trace(120, 40, [[120, 200], [200, 280], [200, 470]]);
  trace(400, 60, [[400, 220], [320, 300], [320, 470]]);
  trace(40, 250, [[180, 250], [260, 250]]);
  trace(470, 250, [[340, 250], [260, 250]]);
  g.strokeStyle = 'rgba(216, 164, 94, 0.9)';
  trace(90, 160, [[240, 160], [300, 220]]);
  trace(430, 420, [[280, 420], [220, 360]]);
  g.fillStyle = '#123f4a';
  g.fillRect(216, 216, 80, 80);
  g.strokeStyle = '#5ec8eb';
  g.strokeRect(216, 216, 80, 80);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function chipTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#e8c284');
  grad.addColorStop(0.5, '#c9974f');
  grad.addColorStop(1, '#a87c3a');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(90, 60, 20, 0.55)';
  g.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const p = 32 + i * 28;
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 150); g.stroke();
    g.beginPath(); g.moveTo(p, 512); g.lineTo(p, 362); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(150, p); g.stroke();
    g.beginPath(); g.moveTo(512, p); g.lineTo(362, p); g.stroke();
  }
  g.fillStyle = '#8a652e';
  g.fillRect(176, 176, 160, 160);
  g.fillStyle = '#e9d3a3';
  g.fillRect(196, 196, 120, 120);
  g.strokeStyle = '#6d4f22';
  g.strokeRect(196, 196, 120, 120);
  return new THREE.CanvasTexture(c);
}

export default function TeardownScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      if (!renderer.getContext()) throw new Error('no webgl');
    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(4.1, 2.5, 6.0);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    scene.add(new THREE.AmbientLight(0xbcd2f5, 0.38));
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(5, 8, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7cc4ff, 1.25);
    rim.position.set(-6, 3, -5);
    scene.add(rim);
    const rimWarm = new THREE.DirectionalLight(0xff7a5c, 0.55);
    rimWarm.position.set(-4, -2, 5);
    scene.add(rimWarm);
    const glow = new THREE.PointLight(0x35b6e8, 12, 9);
    glow.position.set(0, 0, 0);
    scene.add(glow);

    const group = new THREE.Group();
    scene.add(group);

    const layers: THREE.Group[] = [];
    const mk = (build: (g: THREE.Group) => void) => {
      const g = new THREE.Group();
      build(g);
      group.add(g);
      layers.push(g);
      return g;
    };

    // 01 · Interface — frosted glass panel with UI shapes
    mk((g) => {
      const glass = new THREE.MeshPhysicalMaterial({
        color: 0x8fb8dd, transparent: true, opacity: 0.3, roughness: 0.12,
        metalness: 0, clearcoat: 1, clearcoatRoughness: 0.15,
      });
      g.add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 2.4), glass));
      const uiMat = new THREE.MeshStandardMaterial({ color: 0x3d4a5e, roughness: 0.35, emissive: 0x101c2c });
      const accMat = new THREE.MeshStandardMaterial({ color: 0x3f8fe0, roughness: 0.35, emissive: 0x1a4a78 });
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.06, 0.28), uiMat);
      bar.position.set(-0.1, 0.09, -0.85); g.add(bar);
      [[-0.85, 0.15], [0.85, 0.15]].forEach(([x, z], i) => {
        const card = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.06, 0.95), i ? accMat : uiMat);
        card.position.set(x, 0.09, z); g.add(card);
      });
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 24), accMat);
      dot.position.set(-1.35, 0.09, -0.85); g.add(dot);
    });

    // 02 · API — circuit board
    mk((g) => {
      const tex = circuitTexture();
      const mats = [
        new THREE.MeshStandardMaterial({ color: 0x0d2b33 }),
        new THREE.MeshStandardMaterial({ color: 0x0d2b33 }),
        new THREE.MeshStandardMaterial({ map: tex, emissive: 0x1a4a5e, emissiveMap: tex, emissiveIntensity: 0.55 }),
        new THREE.MeshStandardMaterial({ color: 0x0d2b33 }),
        new THREE.MeshStandardMaterial({ color: 0x0d2b33 }),
        new THREE.MeshStandardMaterial({ color: 0x0d2b33 }),
      ];
      g.add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.09, 2.2), mats));
      const nodeMat = new THREE.MeshStandardMaterial({ color: 0xff5a4e, emissive: 0x7a1408, roughness: 0.35 });
      [[-1.1, -0.6], [0, 0], [1.1, 0.6], [1.1, -0.6], [-1.1, 0.6]].forEach(([x, z]) => {
        const n = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 20), nodeMat);
        n.position.set(x, 0.1, z); g.add(n);
      });
    });

    // 03 · Data — glass cylinder with swirling points
    let points: THREE.Points | null = null;
    mk((g) => {
      const glass = new THREE.MeshPhysicalMaterial({
        color: 0x7fb4d8, transparent: true, opacity: 0.2, roughness: 0.08,
        metalness: 0, clearcoat: 1, side: THREE.DoubleSide,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 1.05, 40, 1, true), glass);
      g.add(cyl);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x9fd8f2, metalness: 0.8, roughness: 0.25 });
      [0.52, -0.52].forEach((y) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.035, 10, 48), ringMat);
        ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring);
      });
      const N = 420;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const t = i / N;
        const a = t * Math.PI * 7;
        const r = 0.35 + 0.75 * ((i * 37) % 100) / 100;
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = -0.45 + t * 0.9;
        pos[i * 3 + 2] = Math.sin(a) * r;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      points = new THREE.Points(geo, new THREE.PointsMaterial({
        color: 0x7fd8ff, size: 0.05, transparent: true, opacity: 0.95,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      g.add(points);
    });

    // 04 · AI core — gold chip
    mk((g) => {
      const tex = chipTexture();
      const side = new THREE.MeshStandardMaterial({ color: 0xc79a52, metalness: 0.45, roughness: 0.42 });
      const top = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.35, roughness: 0.45 });
      g.add(new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 2.9), [side, side, top, side, side, side]));
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xd8d8dc, metalness: 0.6, roughness: 0.35 });
      for (let i = 0; i < 9; i++) {
        const p = -1.2 + i * 0.3;
        [[p, 1.52], [p, -1.52]].forEach(([x, z]) => {
          const pin = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.22), pinMat);
          pin.position.set(x, -0.02, z); g.add(pin);
        });
        [[1.52, p], [-1.52, p]].forEach(([x, z]) => {
          const pin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.09), pinMat);
          pin.position.set(x, -0.02, z); g.add(pin);
        });
      }
    });

    // dashed axis through the stack
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -1.75, 0), new THREE.Vector3(0, 1.75, 0),
    ]);
    const axis = new THREE.Line(axisGeo, new THREE.LineDashedMaterial({ color: 0x7d8aa0, dashSize: 0.14, gapSize: 0.1, transparent: true, opacity: 0.55 }));
    axis.computeLineDistances();
    group.add(axis);

    group.scale.setScalar(0.92);
    const baseY = [1.02, 0.4, -0.34, -1.02];
    const spread = [1, 0.34, -0.34, -1];

    let targetRotY = -0.5;
    let rotY = -0.5;
    let dragRot = 0;
    let dragging = false;
    let lastX = 0;
    let pointerTilt = 0;
    let explode = 0.55;
    let targetExplode = 0.55;
    let running = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const onPointerDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
    const onPointerMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointerTilt = ((e.clientX - r.left) / r.width - 0.5) * 0.35;
      if (dragging) {
        dragRot += (e.clientX - lastX) * 0.008;
        lastX = e.clientX;
      }
    };
    const onPointerUp = () => { dragging = false; };
    mount.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onScroll = () => {
      const r = mount.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = THREE.MathUtils.clamp((vh - r.top) / (vh * 0.9), 0, 1);
      targetExplode = 0.2 + p * 0.8;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    const io = new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting && !document.hidden;
      if (running) { clock.getDelta(); raf = requestAnimationFrame(tick); }
    }, { threshold: 0.05 });
    io.observe(mount);
    const onVis = () => {
      running = !document.hidden;
      if (running) { clock.getDelta(); raf = requestAnimationFrame(tick); }
    };
    document.addEventListener('visibilitychange', onVis);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick() {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      explode += (targetExplode - explode) * 0.06;
      rotY += (targetRotY + dragRot + pointerTilt - rotY) * 0.05;
      group.rotation.y = rotY;
      group.rotation.x = 0.06;
      layers.forEach((g, i) => {
        const breathe = reduced ? 0 : Math.sin(t * 0.9 + i * 1.3) * 0.035;
        g.position.y = baseY[i] + spread[i] * explode * 0.5 + breathe;
      });
      if (points && !reduced) points.rotation.y = t * 0.7;
      glow.intensity = 10;
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      mount.removeEventListener('pointerdown', onPointerDown);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) {
          o.geometry.dispose();
          const m = o.material as THREE.Material | THREE.Material[];
          (Array.isArray(m) ? m : [m]).forEach((mm) => mm.dispose());
        }
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  if (failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/art/flagship-hero.webp"
        alt="Flagship product render of an exploded product stack: frosted-glass interface panel, glowing circuit layer, translucent data core, and a polished AI chip, floating on a white studio background."
        className="teardown-img"
        loading="eager"
      />
    );
  }
  return <div ref={mountRef} className="teardown-canvas" role="img" aria-label="Interactive 3D exploded teardown of a product stack: interface layer, circuit layer, data core, and AI chip. Drag to rotate." />;
}
