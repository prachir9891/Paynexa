import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground({ variant = 'hero' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;
    let scene;
    let camera;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 600;

      camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
      camera.position.z = 16;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Orbital security rings in PayNexa Purple & Coral
      const torus1Geo = new THREE.TorusGeometry(4.8, 0.045, 16, 100);
      const torus1Mat = new THREE.MeshBasicMaterial({
        color: 0x4d06a6,
        transparent: true,
        opacity: 0.22,
      });
      const torus1 = new THREE.Mesh(torus1Geo, torus1Mat);
      torus1.rotation.x = Math.PI / 3;
      torus1.rotation.y = Math.PI / 6;
      group.add(torus1);

      const torus2Geo = new THREE.TorusGeometry(6.4, 0.035, 16, 100);
      const torus2Mat = new THREE.MeshBasicMaterial({
        color: 0xf15a29,
        transparent: true,
        opacity: 0.2,
      });
      const torus2 = new THREE.Mesh(torus2Geo, torus2Mat);
      torus2.rotation.x = -Math.PI / 3.5;
      torus2.rotation.z = Math.PI / 4;
      group.add(torus2);

      // Floating 3D Geometric Polyhedrons (Security Shields)
      const shapes = [];
      const icoGeo = new THREE.IcosahedronGeometry(0.95, 0);
      const octGeo = new THREE.OctahedronGeometry(0.75, 0);

      const purpleWire = new THREE.MeshBasicMaterial({
        color: 0x4d06a6,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const coralWire = new THREE.MeshBasicMaterial({
        color: 0xf15a29,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      });

      const positions =
        variant === 'hero'
          ? [
              [-7.2, 3.6, -2],
              [7.5, -3.1, -1.5],
              [-6.0, -3.8, -3],
              [5.8, 4.2, -2.5],
              [0.5, 4.8, -4],
            ]
          : [
              [-6.5, 2.4, -2],
              [6.8, -2.2, -2],
              [0, 3.2, -4],
            ];

      positions.forEach(([x, y, z], idx) => {
        const mesh = new THREE.Mesh(idx % 2 === 0 ? icoGeo : octGeo, idx % 2 === 0 ? purpleWire : coralWire);
        mesh.position.set(x, y, z);
        mesh.userData = {
          baseY: y,
          speed: 0.5 + idx * 0.14,
          phase: idx * 1.4,
        };
        group.add(mesh);
        shapes.push(mesh);
      });

      // Soft light-mode particle constellation
      const particleCount = variant === 'hero' ? 110 : 65;
      const pPositions = new Float32Array(particleCount * 3);
      const pColors = new Float32Array(particleCount * 3);
      const cPurple = new THREE.Color(0x4d06a6);
      const cCoral = new THREE.Color(0xf15a29);

      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 24;
        pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;

        const c = i % 3 === 0 ? cCoral : cPurple;
        pColors[i * 3] = c.r;
        pColors[i * 3 + 1] = c.g;
        pColors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.45,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      group.add(particles);

      const mouse = { x: 0, y: 0 };
      const onPointerMove = (e) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 1.6;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 1.2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        torus1.rotation.z = t * 0.12;
        torus1.rotation.x = Math.PI / 3 + Math.sin(t * 0.25) * 0.12;
        torus2.rotation.z = -t * 0.09;
        torus2.rotation.y = Math.cos(t * 0.22) * 0.15;

        shapes.forEach((s) => {
          s.rotation.x += 0.004 * s.userData.speed;
          s.rotation.y += 0.006 * s.userData.speed;
          s.position.y = s.userData.baseY + Math.sin(t * s.userData.speed + s.userData.phase) * 0.42;
        });

        particles.rotation.y = t * 0.03;

        group.rotation.y += (mouse.x * 0.18 - group.rotation.y) * 0.04;
        group.rotation.x += (-mouse.y * 0.14 - group.rotation.x) * 0.04;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        torus1Geo.dispose();
        torus1Mat.dispose();
        torus2Geo.dispose();
        torus2Mat.dispose();
        icoGeo.dispose();
        octGeo.dispose();
        purpleWire.dispose();
        coralWire.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      // Graceful fallback if WebGL is unavailable
      return undefined;
    }
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    />
  );
}
