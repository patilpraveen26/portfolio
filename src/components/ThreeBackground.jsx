import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Creates a crisp canvas texture with a glowing developer symbol / token badge
 * such as "</>", "{ }", "TSX", "()=>", "API", "JWT", "React".
 */
function createCodeTokenTexture(symbol, colorHex, isDark) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Rounded pill background like an IDE token / keycap
  const radius = 26;
  const x = 18;
  const y = 18;
  const w = canvas.width - 36;
  const h = canvas.height - 36;

  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  ctx.fillStyle = isDark ? "rgba(15, 23, 42, 0.82)" : "rgba(255, 255, 255, 0.88)";
  ctx.fill();

  ctx.lineWidth = 4;
  ctx.strokeStyle = colorHex;
  ctx.shadowColor = colorHex;
  ctx.shadowBlur = isDark ? 16 : 6;
  ctx.stroke();

  // Monospace syntax text
  ctx.font = "bold 46px 'JetBrains Mono', 'Fira Code', Consolas, monospace";
  ctx.fillStyle = colorHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(symbol, canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a 3D holographic IDE / Code Editor window texture
 */
function createIDEWindowTexture(isDark) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");

  // Window frame
  const r = 24;
  ctx.beginPath();
  ctx.roundRect(8, 8, 624, 404, r);
  ctx.fillStyle = isDark ? "rgba(13, 19, 33, 0.88)" : "rgba(248, 250, 252, 0.92)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.55)" : "rgba(37, 99, 235, 0.45)";
  ctx.stroke();

  // Title bar
  ctx.beginPath();
  ctx.roundRect(8, 8, 624, 48, [r, r, 0, 0]);
  ctx.fillStyle = isDark ? "rgba(30, 41, 59, 0.9)" : "rgba(226, 232, 240, 0.95)";
  ctx.fill();

  // Window dots (red, yellow, green)
  const dots = [
    { x: 34, color: "#ef4444" },
    { x: 56, color: "#f59e0b" },
    { x: 78, color: "#22c55e" },
  ];
  dots.forEach((d) => {
    ctx.beginPath();
    ctx.arc(d.x, 32, 7, 0, Math.PI * 2);
    ctx.fillStyle = d.color;
    ctx.fill();
  });

  // File tab name
  ctx.font = "600 17px Consolas, monospace";
  ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
  ctx.fillText("Portfolio.tsx — React & React Native", 115, 37);

  // Code lines with syntax highlighting
  const lines = [
    [
      { text: "01 ", color: "#64748b" },
      { text: "import ", color: "#c084fc" },
      { text: "{ React, Native } ", color: "#38bdf8" },
      { text: "from ", color: "#c084fc" },
      { text: "'@enterprise/ui'", color: "#4ade80" },
    ],
    [
      { text: "02 ", color: "#64748b" },
      { text: "import ", color: "#c084fc" },
      { text: "{ useMSAL, OAuth2 } ", color: "#38bdf8" },
      { text: "from ", color: "#c084fc" },
      { text: "'@auth/sso'", color: "#4ade80" },
    ],
    [{ text: "03 ", color: "#64748b" }],
    [
      { text: "04 ", color: "#64748b" },
      { text: "export const ", color: "#c084fc" },
      { text: "Developer ", color: "#fbbf24" },
      { text: "= () => {", color: "#e2e8f0" },
    ],
    [
      { text: "05   ", color: "#64748b" },
      { text: "const ", color: "#c084fc" },
      { text: "stack ", color: "#38bdf8" },
      { text: "= [", color: "#94a3b8" },
      { text: "'React.js'", color: "#4ade80" },
      { text: ", ", color: "#94a3b8" },
      { text: "'React Native'", color: "#4ade80" },
      { text: ", ", color: "#94a3b8" },
      { text: "'TS'", color: "#4ade80" },
      { text: "];", color: "#94a3b8" },
    ],
    [
      { text: "06   ", color: "#64748b" },
      { text: "const ", color: "#c084fc" },
      { text: "apis ", color: "#38bdf8" },
      { text: "= ", color: "#94a3b8" },
      { text: "await ", color: "#c084fc" },
      { text: "connectRestAPIs(", color: "#60a5fa" },
      { text: "40", color: "#fb923c" },
      { text: ");", color: "#60a5fa" },
    ],
    [
      { text: "07   ", color: "#64748b" },
      { text: "return ", color: "#c084fc" },
      { text: "<EnterpriseApp ", color: "#38bdf8" },
      { text: "secure=", color: "#fbbf24" },
      { text: "{true} ", color: "#c084fc" },
      { text: "fast />", color: "#38bdf8" },
    ],
    [
      { text: "08 ", color: "#64748b" },
      { text: "};", color: "#e2e8f0" },
    ],
  ];

  ctx.font = "600 19px Consolas, 'Courier New', monospace";
  lines.forEach((segments, idx) => {
    let cursorX = 28;
    const cursorY = 98 + idx * 36;
    segments.forEach((seg) => {
      ctx.fillStyle = isDark ? seg.color : seg.color === "#e2e8f0" ? "#0f172a" : seg.color;
      ctx.fillText(seg.text, cursorX, cursorY);
      cursorX += ctx.measureText(seg.text).width;
    });
  });

  // Status bar at bottom of IDE window
  ctx.beginPath();
  ctx.roundRect(8, 376, 624, 36, [0, 0, r, r]);
  ctx.fillStyle = isDark ? "rgba(2, 132, 199, 0.35)" : "rgba(37, 99, 235, 0.18)";
  ctx.fill();

  ctx.font = "bold 15px Consolas, monospace";
  ctx.fillStyle = isDark ? "#38bdf8" : "#1d4ed8";
  ctx.fillText("main*   TypeScript JSX   UTF-8   ✓ Build Passing", 28, 399);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ThreeBackground({ mode = "dark" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isDark = mode === "dark";
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.1);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x38bdf8, isDark ? 4.5 : 2.5, 45);
    pointLight1.position.set(8, 8, 8);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, isDark ? 4 : 2, 45);
    pointLight2.position.set(-8, -6, 6);
    scene.add(pointLight2);

    // Main world group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. 3D Holographic Code Editor Panel + React Atom Core
    const devHeroGroup = new THREE.Group();
    devHeroGroup.position.set(4.3, 1.0, -1.5);
    worldGroup.add(devHeroGroup);

    const ideTexture = createIDEWindowTexture(isDark);
    const ideGeo = new THREE.PlaneGeometry(5.6, 3.65);
    const ideMat = new THREE.MeshBasicMaterial({
      map: ideTexture,
      transparent: true,
      opacity: isDark ? 0.88 : 0.78,
      side: THREE.DoubleSide,
    });
    const ideMesh = new THREE.Mesh(ideGeo, ideMat);
    ideMesh.rotation.y = -0.28;
    ideMesh.rotation.x = 0.08;
    devHeroGroup.add(ideMesh);

    // Subtle glowing wireframe backplate behind the IDE window
    const backplateGeo = new THREE.PlaneGeometry(5.85, 3.9, 6, 4);
    const backplateMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.18 : 0.12,
    });
    const backplateMesh = new THREE.Mesh(backplateGeo, backplateMat);
    backplateMesh.position.z = -0.25;
    backplateMesh.rotation.copy(ideMesh.rotation);
    devHeroGroup.add(backplateMesh);

    // React Atom 3D Orbital Rings around the left side / background
    const reactAtomGroup = new THREE.Group();
    reactAtomGroup.position.set(-5.2, 2.0, -3.2);
    worldGroup.add(reactAtomGroup);

    const nucleusGeo = new THREE.OctahedronGeometry(0.55, 1);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      wireframe: true,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    reactAtomGroup.add(nucleus);

    const atomRingGeo = new THREE.TorusGeometry(2.1, 0.035, 16, 90);
    const atomRingMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.52 : 0.35,
    });
    const atomRings = [];
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(atomRingGeo, atomRingMat);
      r.rotation.x = Math.PI / 3;
      r.rotation.y = (i * Math.PI) / 3;
      reactAtomGroup.add(r);
      atomRings.push(r);
    }

    // 2. Floating 3D Developer Code Tokens ("</>", "{ }", "TSX", "()=>", "API", "JWT", etc.)
    const tokenConfigs = [
      { label: "</>", color: "#38bdf8", pos: [-6.8, 4.2, -2.2] },
      { label: "{ }", color: "#c084fc", pos: [-5.8, -2.8, -1.8] },
      { label: "TSX", color: "#60a5fa", pos: [6.8, -3.4, -2.5] },
      { label: "()=>", color: "#4ade80", pos: [-1.8, 4.6, -4.2] },
      { label: "REST API", color: "#fbbf24", pos: [2.2, -4.4, -3.0] },
      { label: "MSAL·SSO", color: "#f472b6", pos: [-7.5, -0.2, -4.5] },
      { label: "React", color: "#38bdf8", pos: [7.4, 4.3, -4.0] },
      { label: "Native", color: "#818cf8", pos: [0.4, -1.8, -5.2] },
      { label: "git", color: "#fb923c", pos: [-3.4, -4.6, -3.8] },
      { label: "Redux", color: "#c084fc", pos: [4.8, -1.2, -4.8] },
    ];

    const floatingTokens = [];
    const tokenPlaneGeo = new THREE.PlaneGeometry(1.9, 0.95);

    tokenConfigs.forEach((cfg, idx) => {
      const tex = createCodeTokenTexture(cfg.label, cfg.color, isDark);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: isDark ? 0.88 : 0.8,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(tokenPlaneGeo, mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.rotation.z = (idx % 2 === 0 ? 1 : -1) * 0.08;
      worldGroup.add(mesh);

      floatingTokens.push({
        mesh,
        texture: tex,
        material: mat,
        baseX: cfg.pos[0],
        baseY: cfg.pos[1],
        baseZ: cfg.pos[2],
        offset: idx * 0.9,
        rotSpeed: (idx % 2 === 0 ? 1 : -1) * 0.25,
      });
    });

    // 3. Connected 3D API / Network Nodes & Constellation Lines
    const nodeCount = 28;
    const nodePositions = [];
    const nodeGroup = new THREE.Group();
    worldGroup.add(nodeGroup);

    const nodeGeo = new THREE.SphereGeometry(0.08, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      transparent: true,
      opacity: isDark ? 0.7 : 0.45,
    });

    for (let i = 0; i < nodeCount; i++) {
      const p = new THREE.Vector3(
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 10 - 4
      );
      nodePositions.push(p);
      const dot = new THREE.Mesh(nodeGeo, nodeMat);
      dot.position.copy(p);
      nodeGroup.add(dot);
    }

    // Connect nearby nodes with circuit/network lines
    const linePoints = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 6.8) {
          linePoints.push(nodePositions[i]);
          linePoints.push(nodePositions[j]);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x3b82f6,
      transparent: true,
      opacity: isDark ? 0.14 : 0.1,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    nodeGroup.add(networkLines);

    // 4. Binary / Data Particle Stream
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      size: 0.08,
      transparent: true,
      opacity: isDark ? 0.6 : 0.38,
      depthWrite: false,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 5. Cyber-Developer Terminal Grid Floor & Ceiling
    const floorGrid = new THREE.GridHelper(
      50,
      40,
      isDark ? 0x38bdf8 : 0x2563eb,
      isDark ? 0x1e293b : 0xcbd5e1
    );
    floorGrid.position.y = -7.2;
    floorGrid.material.transparent = true;
    floorGrid.material.opacity = isDark ? 0.22 : 0.15;
    scene.add(floorGrid);

    // Interaction state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY || 0;

    const handleMouseMove = (event) => {
      mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollProgress = scrollY / maxScroll;

      // Animate 3D IDE Code Window
      devHeroGroup.position.x =
        Math.cos(scrollProgress * Math.PI * 1.4) * 4.2 + mouse.x * 0.8;
      devHeroGroup.position.y =
        1.0 + Math.sin(elapsedTime * 1.1) * 0.28 - scrollProgress * 1.2 + mouse.y * 0.6;
      devHeroGroup.position.z = -1.5 - Math.sin(scrollProgress * Math.PI) * 2.2;

      ideMesh.rotation.y = -0.26 + mouse.x * 0.22 + Math.sin(elapsedTime * 0.6) * 0.06;
      ideMesh.rotation.x = 0.06 - mouse.y * 0.16 + Math.cos(elapsedTime * 0.5) * 0.04;
      backplateMesh.rotation.copy(ideMesh.rotation);

      // Animate React Atom Rings
      nucleus.rotation.x = elapsedTime * 0.6;
      nucleus.rotation.y = elapsedTime * 0.8;
      atomRings.forEach((ring, i) => {
        ring.rotation.z = elapsedTime * (0.45 + i * 0.14) * (i % 2 === 0 ? 1 : -1);
      });
      reactAtomGroup.position.y = 2.0 + Math.sin(elapsedTime * 0.9) * 0.4 + scrollProgress * 1.8;

      // Animate Floating Code Tokens
      floatingTokens.forEach((item) => {
        item.mesh.position.y =
          item.baseY +
          Math.sin(elapsedTime * 1.2 + item.offset) * 0.48 +
          scrollProgress * 2.6;
        item.mesh.rotation.y =
          Math.sin(elapsedTime * 0.7 + item.offset) * 0.28 + mouse.x * 0.25;
        item.mesh.rotation.x =
          Math.cos(elapsedTime * 0.6 + item.offset) * 0.15 - mouse.y * 0.15;
      });

      // Slowly rotate API network constellation
      nodeGroup.rotation.y = elapsedTime * 0.035 + scrollProgress * 0.5;
      nodeGroup.rotation.x = scrollProgress * 0.25;

      // World & Particle Parallax
      worldGroup.rotation.y = mouse.x * 0.2 + scrollProgress * 0.35;
      worldGroup.rotation.x = -mouse.y * 0.14;

      particleSystem.rotation.y = elapsedTime * 0.025 + mouse.x * 0.1;
      particleSystem.position.y = (scrollProgress * 3.5) % 4;

      camera.position.x = mouse.x * 0.65;
      camera.position.y = mouse.y * 0.45;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      ideTexture.dispose();
      floatingTokens.forEach((t) => {
        t.texture.dispose();
        t.material.dispose();
      });
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    />
  );
}
