import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line, Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { useLanguage } from "@/shared/i18n/LanguageContext";

// ---------------------------------------------------------------------------
// DATA — astronomical palette harmonized with Graphite + Warm Amber theme
// ---------------------------------------------------------------------------

type PlanetArchetype = "rocky" | "ocean" | "banded" | "gas";

const techData = {
  Languages: {
    color: "#e5a93c",
    archetype: "rocky" as PlanetArchetype,
    items: [
      { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
      { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "R", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg" },
      { name: "C#", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
    ],
    radius: 4.4,
    eccentricity: 0.04,
    orbitTilt: 0.07,
  },
  Databases: {
    color: "#6ea8d6",
    archetype: "ocean" as PlanetArchetype,
    items: [
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "SQLite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" },
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks" },
    ],
    radius: 7.2,
    eccentricity: 0.03,
    orbitTilt: 0.14,
  },
  Frameworks: {
    color: "#9f92d9",
    archetype: "banded" as PlanetArchetype,
    items: [
      { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "fastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Spring", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
      { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-original.svg" },
      { name: "NPM", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/npm/npm-original-wordmark.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "Streamlit", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" },
      { name: "Laravel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg" },
    ],
    radius: 10.6,
    eccentricity: 0.05,
    orbitTilt: 0.05,
  },
  Platforms: {
    color: "#d9825b",
    archetype: "gas" as PlanetArchetype,
    items: [
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "Google Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
      { name: "Heroku", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/heroku/heroku-original.svg" },
      { name: "GitHub Pages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "Arduino", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg" },
      { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Dokploy", logo: "https://raw.githubusercontent.com/Dokploy/dokploy/refs/heads/main/apps/dokploy/public/logo.svg" },
    ],
    radius: 13.9,
    eccentricity: 0.04,
    orbitTilt: 0.11,
  },
} as const;

// ---------------------------------------------------------------------------
// DETERMINISTIC PRNG & COLOR HELPERS
// ---------------------------------------------------------------------------

const createRng = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const hashString = (str: string) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

// Reusable module-scope objects to avoid GC pressure inside useFrame
const _tempObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

// ---------------------------------------------------------------------------
// PROCEDURAL SHARED TEXTURES
// ---------------------------------------------------------------------------

const useGlowTexture = () => {
  const tex = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0.0, "rgba(255, 244, 214, 1.0)");
    g.addColorStop(0.14, "rgba(255, 198, 120, 0.72)");
    g.addColorStop(0.36, "rgba(229, 132, 48, 0.22)");
    g.addColorStop(0.7, "rgba(180, 78, 22, 0.05)");
    g.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const canvasTex = new THREE.CanvasTexture(canvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.needsUpdate = true;
    return canvasTex;
  }, []);

  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
};

const useStarSpriteTexture = () => {
  const tex = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0.0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.65)");
    g.addColorStop(0.6, "rgba(255,255,255,0.12)");
    g.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const canvasTex = new THREE.CanvasTexture(canvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.needsUpdate = true;
    return canvasTex;
  }, []);

  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
};

const useRingTexture = (baseColor: string, seed: number) => {
  const tex = useMemo(() => {
    const w = 256;
    const h = 16;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    const rng = createRng(seed);
    const col = new THREE.Color(baseColor);

    for (let x = 0; x < w; x++) {
      const t = x / w;
      // Cassini-like gaps & dust density profile
      const edgeFade = Math.sin(Math.min(1, t / 0.12) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) / 0.15) * Math.PI * 0.5);
      const cassiniGap = t > 0.56 && t < 0.63 ? 0.08 : 1;
      const microBand = 0.5 + 0.5 * Math.sin(t * 95 + rng() * 0.6);
      const alpha = edgeFade * cassiniGap * (0.28 + microBand * 0.52);

      const shade = 0.72 + microBand * 0.42;
      const r = Math.min(255, Math.round(col.r * 255 * shade));
      const g = Math.min(255, Math.round(col.g * 255 * shade));
      const b = Math.min(255, Math.round(col.b * 255 * shade));

      ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      ctx.fillRect(x, 0, 1, h);
    }

    const canvasTex = new THREE.CanvasTexture(canvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.needsUpdate = true;
    return canvasTex;
  }, [baseColor, seed]);

  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
};

// Procedural planetary albedo + bump maps for realistic surfaces
const usePlanetMaps = (baseColor: string, archetype: PlanetArchetype, seed: number) => {
  const maps = useMemo(() => {
    const w = 256;
    const h = 128;
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = w;
    colorCanvas.height = h;
    const cCtx = colorCanvas.getContext("2d")!;

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = w;
    bumpCanvas.height = h;
    const bCtx = bumpCanvas.getContext("2d")!;

    const rng = createRng(seed);
    const base = new THREE.Color(baseColor);
    const hsl = { h: 0, s: 0, l: 0 };
    base.getHSL(hsl);

    const tone = (dh: number, ds: number, dl: number, alpha = 1) => {
      const c = new THREE.Color().setHSL(
        (hsl.h + dh + 1) % 1,
        THREE.MathUtils.clamp(hsl.s + ds, 0, 1),
        THREE.MathUtils.clamp(hsl.l + dl, 0.05, 0.92)
      );
      return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${alpha})`;
    };

    // Base fill
    cCtx.fillStyle = tone(0, -0.08, -0.18);
    cCtx.fillRect(0, 0, w, h);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    if (archetype === "rocky") {
      // Continental patches and mineral ridges
      for (let i = 0; i < 42; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const rx = 10 + rng() * 32;
        const ry = 6 + rng() * 18;
        const dl = (rng() - 0.45) * 0.28;
        cCtx.fillStyle = tone((rng() - 0.5) * 0.05, -0.05, dl, 0.45);
        cCtx.beginPath();
        cCtx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        cCtx.fill();

        const bVal = Math.round(115 + dl * 180);
        bCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.4)`;
        bCtx.beginPath();
        bCtx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        bCtx.fill();
      }
      // Subtle impact craters
      for (let i = 0; i < 36; i++) {
        const x = rng() * w;
        const y = 8 + rng() * (h - 16);
        const r = 1.8 + rng() * 5.2;
        cCtx.fillStyle = tone(0, -0.1, -0.26, 0.45);
        cCtx.beginPath();
        cCtx.arc(x, y, r, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.strokeStyle = tone(0, -0.04, 0.1, 0.35);
        cCtx.lineWidth = 0.8;
        cCtx.stroke();

        bCtx.fillStyle = "rgba(45,45,45,0.6)";
        bCtx.beginPath();
        bCtx.arc(x, y, r, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.strokeStyle = "rgba(215,215,215,0.45)";
        bCtx.lineWidth = 1;
        bCtx.stroke();
      }
    } else if (archetype === "ocean") {
      // Deep ocean base
      cCtx.fillStyle = tone(0.02, 0.08, -0.26);
      cCtx.fillRect(0, 0, w, h);
      // Continents
      for (let i = 0; i < 24; i++) {
        const x = rng() * w;
        const y = 16 + rng() * (h - 32);
        const rx = 12 + rng() * 28;
        const ry = 8 + rng() * 18;
        cCtx.fillStyle = tone(-0.06, -0.18, 0.02, 0.6);
        cCtx.beginPath();
        cCtx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        cCtx.fill();
        bCtx.fillStyle = "rgba(205,205,205,0.55)";
        bCtx.beginPath();
        bCtx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        bCtx.fill();
      }
      // Swirling cloud wisps
      for (let i = 0; i < 28; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const rx = 16 + rng() * 44;
        const ry = 2.5 + rng() * 5.5;
        cCtx.fillStyle = "rgba(235, 244, 252, 0.24)";
        cCtx.beginPath();
        cCtx.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.2, 0, Math.PI * 2);
        cCtx.fill();
      }
      // Polar ice caps
      const capGradTop = cCtx.createLinearGradient(0, 0, 0, 18);
      capGradTop.addColorStop(0, "rgba(235, 242, 250, 0.72)");
      capGradTop.addColorStop(1, "rgba(235, 242, 250, 0)");
      cCtx.fillStyle = capGradTop;
      cCtx.fillRect(0, 0, w, 18);
      const capGradBot = cCtx.createLinearGradient(0, h, 0, h - 18);
      capGradBot.addColorStop(0, "rgba(235, 242, 250, 0.68)");
      capGradBot.addColorStop(1, "rgba(235, 242, 250, 0)");
      cCtx.fillStyle = capGradBot;
      cCtx.fillRect(0, h - 18, w, 18);
    } else {
      // Banded / gas giant zonal atmospheric belts
      const bandCount = archetype === "gas" ? 18 : 12;
      for (let y = 0; y < h; y++) {
        const v = y / h;
        const wave = Math.sin(v * Math.PI * bandCount + rng() * 0.4) * 0.5 + 0.5;
        const shift = (wave - 0.5) * (archetype === "gas" ? 0.34 : 0.22);
        const hueShift = Math.sin(v * Math.PI * 6) * 0.03;
        cCtx.fillStyle = tone(hueShift, archetype === "gas" ? 0.02 : -0.05, shift - 0.08, 0.85);
        cCtx.fillRect(0, y, w, 1);

        const b = Math.round(115 + wave * 50);
        bCtx.fillStyle = `rgb(${b},${b},${b})`;
        bCtx.fillRect(0, y, w, 1);
      }
      // Subtle atmospheric eddies & storm oval
      for (let i = 0; i < (archetype === "gas" ? 14 : 8); i++) {
        const x = rng() * w;
        const y = 18 + rng() * (h - 36);
        const rx = 14 + rng() * 26;
        const ry = 2 + rng() * 4.5;
        cCtx.fillStyle = tone(0.03, 0.05, (rng() - 0.4) * 0.26, 0.32);
        cCtx.beginPath();
        cCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        cCtx.fill();
      }
      if (archetype === "gas") {
        // Great storm spot
        const sx = rng() * w;
        const sy = h * (0.35 + rng() * 0.35);
        cCtx.fillStyle = tone(-0.04, 0.14, -0.08, 0.55);
        cCtx.beginPath();
        cCtx.ellipse(sx, sy, 14, 7, 0, 0, Math.PI * 2);
        cCtx.fill();
      }
    }

    const albedo = new THREE.CanvasTexture(colorCanvas);
    albedo.colorSpace = THREE.SRGBColorSpace;
    albedo.wrapS = THREE.RepeatWrapping;
    albedo.anisotropy = 4;
    albedo.needsUpdate = true;

    const bump = new THREE.CanvasTexture(bumpCanvas);
    bump.wrapS = THREE.RepeatWrapping;
    bump.needsUpdate = true;

    return { albedo, bump };
  }, [baseColor, archetype, seed]);

  useEffect(() => {
    return () => {
      maps.albedo.dispose();
      maps.bump.dispose();
    };
  }, [maps]);

  return maps;
};

// ---------------------------------------------------------------------------
// SVG LOGO TEXTURE — rasterized to CanvasTexture for crisp WebGL sprites
// ---------------------------------------------------------------------------

const useSVGTexture = (url: string): THREE.Texture | null => {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useEffect(() => {
    let active = true;
    setTexture(null);

    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      ctx.clearRect(0, 0, size, size);
      // Soft dark backing disc so dark SVG logos stay legible against lit planets
      ctx.fillStyle = "rgba(17, 17, 16, 0.72)";
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(236, 234, 228, 0.18)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const pad = size * 0.22;
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      setTexture(tex);
    };
    img.onerror = () => {
      if (!active) return;
      setTexture(null);
    };
    img.src = url;

    return () => {
      active = false;
      img.onload = null;
      img.onerror = null;
    };
  }, [url]);

  return texture;
};

// ---------------------------------------------------------------------------
// REALISTIC STARFIELD — multi-temperature stars with circular sprite
// ---------------------------------------------------------------------------

const RealisticStarfield = () => {
  const starTex = useStarSpriteTexture();
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const rng = createRng(42019);

    // Realistic stellar temperature palette (M/K warm -> G white -> B/A cool blue-white)
    const palette = [
      new THREE.Color("#ffd2a1"),
      new THREE.Color("#ffe9c9"),
      new THREE.Color("#f8f7ff"),
      new THREE.Color("#cad8ff"),
      new THREE.Color("#ffbe78"),
    ];

    for (let i = 0; i < count; i++) {
      const r = 45 + rng() * 95;
      const theta = rng() * Math.PI * 2;
      // Slight concentration along a tilted galactic plane
      const isBand = rng() < 0.35;
      const phi = isBand
        ? Math.PI * 0.5 + (rng() - 0.5) * 0.38
        : Math.acos(2 * rng() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[Math.floor(rng() * palette.length)];
      const brightness = 0.45 + rng() * 0.55;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.004;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} rotation={[0.35, 0.2, 0.12]}>
      <pointsMaterial
        size={0.55}
        map={starTex}
        vertexColors
        transparent
        opacity={0.92}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

// ---------------------------------------------------------------------------
// ASTEROID BELT — 260 instanced silicate rocks between Databases & Frameworks
// ---------------------------------------------------------------------------

const AsteroidBelt = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 260;

  const { geometry, material, orbits } = useMemo(() => {
    const geo = new THREE.DodecahedronGeometry(0.06, 0);
    const mat = new THREE.MeshStandardMaterial({
      roughness: 0.92,
      metalness: 0.08,
    });
    const rng = createRng(9931);
    const orbitData = Array.from({ length: count }, () => ({
      radius: 8.35 + rng() * 1.15,
      angle: rng() * Math.PI * 2,
      speed: 0.032 + rng() * 0.02,
      yOffset: (rng() - 0.5) * 0.42,
      scaleX: 0.55 + rng() * 1.15,
      scaleY: 0.45 + rng() * 0.9,
      scaleZ: 0.55 + rng() * 1.15,
      rotX: rng() * Math.PI * 2,
      rotY: rng() * Math.PI * 2,
      spin: (rng() - 0.5) * 0.6,
      tint: 0.34 + rng() * 0.26,
    }));
    return { geometry: geo, material: mat, orbits: orbitData };
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    orbits.forEach((a, i) => {
      _tempColor.setRGB(a.tint * 1.08, a.tint * 0.98, a.tint * 0.86);
      mesh.setColorAt(i, _tempColor);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material, orbits]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const a = orbits[i];
      const ang = a.angle + t * a.speed;
      _tempObj.position.set(Math.cos(ang) * a.radius, a.yOffset, Math.sin(ang) * a.radius);
      _tempObj.rotation.set(a.rotX + t * a.spin, a.rotY + t * a.spin * 0.7, 0);
      _tempObj.scale.set(a.scaleX, a.scaleY, a.scaleZ);
      _tempObj.updateMatrix();
      mesh.setMatrixAt(i, _tempObj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group rotation={[0.09, 0.2, 0.03]}>
      <instancedMesh ref={meshRef} args={[geometry, material, count]} />
    </group>
  );
};

// ---------------------------------------------------------------------------
// ELLIPTICAL ORBIT RING
// ---------------------------------------------------------------------------

const OrbitRing = ({
  radius,
  eccentricity,
  color,
}: {
  radius: number;
  eccentricity: number;
  color: string;
}) => {
  const points = useMemo<[number, number, number][]>(() => {
    const b = radius * (1 - eccentricity);
    return Array.from({ length: 161 }, (_, i) => {
      const a = (i / 160) * Math.PI * 2;
      return [Math.cos(a) * radius, 0, Math.sin(a) * b];
    });
  }, [radius, eccentricity]);

  return <Line points={points} color={color} transparent opacity={0.16} lineWidth={1} />;
};

// ---------------------------------------------------------------------------
// ATMOSPHERIC FRESNEL SHELL
// ---------------------------------------------------------------------------

const AtmosphereShell = ({ size, color }: { size: number; color: string }) => {
  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float rim = 1.0 - max(dot(normalize(vNormal), normalize(vViewPos)), 0.0);
          float intensity = pow(rim, 2.8) * 0.65;
          gl_FragColor = vec4(uColor, intensity);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    });
  }, [color]);

  useEffect(() => () => mat.dispose(), [mat]);

  return (
    <mesh>
      <sphereGeometry args={[size * 1.12, 24, 24]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
};

// ---------------------------------------------------------------------------
// PLANETARY RING (Saturn-like translucent ring system)
// ---------------------------------------------------------------------------

const PlanetRings = ({ size, color, seed }: { size: number; color: string; seed: number }) => {
  const ringTex = useRingTexture(color, seed);

  const geometry = useMemo(() => {
    const geo = new THREE.RingGeometry(size * 1.4, size * 2.35, 64);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const u = (dist - size * 1.4) / (size * 0.95);
      uv.setXY(i, THREE.MathUtils.clamp(u, 0, 1), 0.5);
    }
    return geo;
  }, [size]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} rotation={[Math.PI * 0.42, 0.25, 0.15]}>
      <meshStandardMaterial
        map={ringTex}
        transparent
        opacity={0.78}
        roughness={0.85}
        metalness={0.05}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};

// ---------------------------------------------------------------------------
// TECH PLANET — procedural PBR sphere + day/night terminator + rings/moon
// ---------------------------------------------------------------------------

interface TechPlanetProps {
  name: string;
  logo: string;
  radius: number;
  eccentricity: number;
  angle: number;
  color: string;
  archetype: PlanetArchetype;
  size: number;
  hasRings: boolean;
  hasMoon: boolean;
}

const TechPlanet = ({
  name,
  logo,
  radius,
  eccentricity,
  angle,
  color,
  archetype,
  size,
  hasRings,
  hasMoon,
}: TechPlanetProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const planetMeshRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Mesh>(null);
  const seed = useMemo(() => hashString(name), [name]);
  const initialAngle = useRef(angle);
  const speed = 0.22 / Math.sqrt(radius); // Kepler's 3rd law
  const axialTilt = useMemo(() => ((seed % 32) - 16) * 0.02, [seed]);

  const logoTex = useSVGTexture(logo);
  const maps = usePlanetMaps(color, archetype, seed);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const t = initialAngle.current + elapsed * speed;
    const b = radius * (1 - eccentricity);
    if (groupRef.current) {
      groupRef.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * b);
    }
    if (planetMeshRef.current) {
      planetMeshRef.current.rotation.y = elapsed * (0.28 + (seed % 5) * 0.04);
    }
    if (moonRef.current) {
      const mt = elapsed * 1.15 + seed;
      const mr = size * (hasRings ? 2.85 : 2.1);
      moonRef.current.position.set(Math.cos(mt) * mr, Math.sin(mt * 0.5) * 0.08, Math.sin(mt) * mr);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Tilted planetary body */}
      <group rotation={[0, 0, axialTilt]}>
        <mesh ref={planetMeshRef}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial
            map={maps.albedo}
            bumpMap={maps.bump}
            bumpScale={archetype === "rocky" ? 0.028 : 0.008}
            roughness={archetype === "ocean" ? 0.52 : archetype === "rocky" ? 0.88 : 0.72}
            metalness={archetype === "ocean" ? 0.12 : 0.04}
            emissive={color}
            emissiveIntensity={0.06}
          />
        </mesh>

        {/* Subtle atmospheric limb scattering */}
        {(archetype === "ocean" || archetype === "gas" || archetype === "banded") && (
          <AtmosphereShell size={size} color={color} />
        )}

        {/* Rings on select gas/banded worlds */}
        {hasRings && <PlanetRings size={size} color={color} seed={seed} />}

        {/* Tiny natural satellite */}
        {hasMoon && (
          <mesh ref={moonRef}>
            <sphereGeometry args={[size * 0.22, 16, 16]} />
            <meshStandardMaterial color="#b5afa5" roughness={0.95} metalness={0.02} />
          </mesh>
        )}
      </group>

      {/* Crisp tech logo badge floating cleanly above the planet */}
      {logoTex && (
        <Billboard position={[0, size + 0.42, 0]}>
          <mesh>
            <planeGeometry args={[0.56, 0.56]} />
            <meshBasicMaterial map={logoTex} transparent depthWrite={false} />
          </mesh>
        </Billboard>
      )}

      {/* Clean planet label below */}
      <Billboard position={[0, -size - 0.34, 0]}>
        <Text
          fontSize={0.22}
          color="#eceae4"
          anchorX="center"
          anchorY="top"
          outlineWidth={0.015}
          outlineColor="#09090b"
        >
          {name}
        </Text>
      </Billboard>
    </group>
  );
};

// ---------------------------------------------------------------------------
// REALISTIC SUN — FBM photosphere granulation + limb darkening + chromosphere
// ---------------------------------------------------------------------------

const Sun = ({ glowTex }: { glowTex: THREE.Texture }) => {
  const coreRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const coronaColor = useMemo(() => new THREE.Color("#f5a65b"), []);

  const photosphereMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec3 vPos;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vPos = position;
          vNormalView = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vPos;
        varying vec3 vNormalView;
        varying vec3 vViewPos;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = p * 2.05 + vec3(0.18, -0.14, 0.21);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 p = normalize(vPos) * 2.6;
          float q = fbm(p + vec3(uTime * 0.055, -uTime * 0.03, uTime * 0.04));
          float r = fbm(p * 1.9 + vec3(q * 2.2 - uTime * 0.07));
          float plasma = clamp(mix(q, r, 0.58), 0.0, 1.0);

          // Dark sunspots
          float spots = smoothstep(0.24, 0.36, plasma);

          // Physical limb darkening: blinding white-gold center -> deep orange edge
          float mu = max(dot(normalize(vNormalView), normalize(vViewPos)), 0.0);
          float limb = pow(mu, 0.58);

          vec3 darkSpot = vec3(0.32, 0.09, 0.02);
          vec3 deepOrange = vec3(0.88, 0.28, 0.04);
          vec3 warmAmber = vec3(1.0, 0.68, 0.2);
          vec3 brightCore = vec3(1.0, 0.96, 0.82);

          vec3 col = mix(deepOrange, warmAmber, smoothstep(0.22, 0.68, plasma));
          col = mix(col, brightCore, smoothstep(0.62, 0.92, plasma) * limb);
          col = mix(darkSpot, col, spots);
          col *= (0.42 + 0.88 * limb);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  const chromosphereMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vNormalView = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          float rim = 1.0 - max(dot(-normalize(vNormalView), normalize(vViewPos)), 0.0);
          float glow = pow(clamp(rim, 0.0, 1.0), 3.4);
          gl_FragColor = vec4(1.0, 0.54, 0.16, glow * 0.85);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
  }, []);

  useEffect(() => {
    return () => {
      photosphereMat.dispose();
      chromosphereMat.dispose();
    };
  }, [photosphereMat, chromosphereMat]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    photosphereMat.uniforms.uTime.value = t;
    if (coreRef.current) coreRef.current.rotation.y = t * 0.06;
    if (coronaRef.current) {
      coronaRef.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.03);
    }
  });

  return (
    <group>
      {/* Turbulent solar photosphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.65, 64, 64]} />
        <primitive object={photosphereMat} attach="material" />
      </mesh>

      {/* Outer Fresnel chromosphere flare */}
      <mesh>
        <sphereGeometry args={[2.05, 48, 48]} />
        <primitive object={chromosphereMat} attach="material" />
      </mesh>

      {/* Soft additive corona halo */}
      <Billboard>
        <mesh ref={coronaRef}>
          <planeGeometry args={[14, 14]} />
          <meshBasicMaterial
            map={glowTex}
            color={coronaColor}
            transparent
            opacity={0.75}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </Billboard>

      {/* Main solar illumination creating realistic day/night terminators */}
      <pointLight color="#ffd7a3" intensity={18} distance={85} decay={0.9} />
    </group>
  );
};

// ---------------------------------------------------------------------------
// SCENE
// ---------------------------------------------------------------------------

const SolarSystemScene = () => {
  const glowTex = useGlowTexture();

  return (
    <>
      <color attach="background" args={["#09090b"]} />
      <fog attach="fog" args={["#09090b", 38, 125]} />

      {/* Subtle cool cosmic fill so the night side retains delicate form */}
      <hemisphereLight args={["#9aa9c4", "#1a1815", 0.28]} />

      <RealisticStarfield />
      <Sun glowTex={glowTex} />
      <AsteroidBelt />

      {Object.entries(techData).map(([category, data], catIdx) => (
        <group key={category} rotation={[data.orbitTilt, catIdx * 0.42, 0]}>
          <OrbitRing radius={data.radius} eccentricity={data.eccentricity} color={data.color} />
          {data.items.map((tech, i) => {
            const size =
              data.archetype === "gas"
                ? 0.42 + ((i * 7) % 5) * 0.045
                : data.archetype === "banded"
                ? 0.34 + ((i * 5) % 4) * 0.04
                : 0.26 + ((i * 11) % 5) * 0.035;
            const hasRings =
              (data.archetype === "gas" && (i === 0 || i === 4 || i === 7)) ||
              (data.archetype === "banded" && i === 4);
            const hasMoon =
              (data.archetype === "ocean" && i === 2) ||
              (data.archetype === "gas" && i === 1);

            return (
              <TechPlanet
                key={tech.name}
                name={tech.name}
                logo={tech.logo}
                radius={data.radius}
                eccentricity={data.eccentricity}
                angle={(i / data.items.length) * Math.PI * 2 + catIdx * 0.5}
                color={data.color}
                archetype={data.archetype}
                size={size}
                hasRings={hasRings}
                hasMoon={hasMoon}
              />
            );
          })}
        </group>
      ))}

      <OrbitControls
        enableZoom
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minDistance={6.5}
        maxDistance={30}
        maxPolarAngle={Math.PI / 1.65}
        minPolarAngle={Math.PI / 8}
        autoRotate
        autoRotateSpeed={0.08}
        makeDefault
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// EXPORT
// ---------------------------------------------------------------------------

const TechSolarSystem = () => {
  const [isReady, setIsReady] = useState(false);
  const { t } = useLanguage();

  return (
    <section id="techstack" className="section-padding border-b border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">
            02 / {t.nav.techStack}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t.tech.titleStart} {t.tech.titleHighlight}
          </h2>
          <p className="text-muted-foreground mb-8 text-sm">
            {t.tech.subtitle}
          </p>
        </motion.div>

        <div
          className="relative w-full rounded-lg overflow-hidden bg-[#09090b] border border-border"
          style={{ height: "600px" }}
        >
          <Canvas
            camera={{ position: [0, 13.5, 22], fov: 44 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: false,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            dpr={[1, 1.5]}
            onCreated={({ gl }) => {
              gl.outputColorSpace = THREE.SRGBColorSpace;
              setIsReady(true);
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <SolarSystemScene />
          </Canvas>

          {!isReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {(
            Object.entries(techData) as Array<
              [keyof typeof techData, (typeof techData)[keyof typeof techData]]
            >
          ).map(([category, data]) => (
            <div key={category} className="flex items-center gap-2 font-mono text-xs">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: data.color }}
              />
              <span className="text-muted-foreground">{t.tech.categories[category]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSolarSystem;
