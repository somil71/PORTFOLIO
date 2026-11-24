'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../lib/audio';

interface Node3DData {
  id: number;
  name: string;
  role: 'Leader' | 'Follower' | 'Faulted';
  mesh: THREE.Mesh;
  glowMesh: THREE.Mesh;
  angle: number;
  radius: number;
  speed: number;
  term: number;
}

interface ThreeSystemsCoreProps {
  onNodeSelect?: (nodeId: number) => void;
  clusterState?: {
    nodes: Array<{ id: number; role: string; isCrashed: boolean; term: number }>;
  };
}

export default function ThreeSystemsCore({ onNodeSelect, clusterState }: ThreeSystemsCoreProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<{ id: number; role: string; term: number } | null>(null);
  const [fps, setFps] = useState(60);

  const clusterNodesRef = useRef<Node3DData[]>([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070a, 0.035);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 8, 18);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f0ff, 3, 50);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);

    const leaderLight = new THREE.PointLight(0xff3e00, 4, 30);
    leaderLight.position.set(0, 0, 0);
    scene.add(leaderLight);

    // Center Core (Holographic Wireframe Sphere)
    const coreGeo = new THREE.IcosahedronGeometry(2.2, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const centerCore = new THREE.Mesh(coreGeo, coreMat);
    scene.add(centerCore);

    // Inner Glowing Core
    const innerGeo = new THREE.SphereGeometry(1.2, 16, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xff3e00,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerCore);

    // Orbital Ring
    const ringGeo = new THREE.RingGeometry(6.4, 6.45, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3cc8e6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2;
    scene.add(orbitRing);

    // 5 Cluster Nodes
    const nodeGeometry = new THREE.DodecahedronGeometry(0.85);
    const nodes: Node3DData[] = [];
    const radius = 6.5;

    for (let i = 1; i <= 5; i++) {
      const angle = ((i - 1) / 5) * Math.PI * 2;
      const isLeader = i === 1;

      const nodeMat = new THREE.MeshStandardMaterial({
        color: isLeader ? 0xff3e00 : 0x00f0ff,
        emissive: isLeader ? 0xff3e00 : 0x00f0ff,
        emissiveIntensity: isLeader ? 0.8 : 0.4,
        roughness: 0.2,
        metalness: 0.8,
      });

      const mesh = new THREE.Mesh(nodeGeometry, nodeMat);
      mesh.userData = { id: i };

      // Outer glow halo
      const glowGeo = new THREE.SphereGeometry(1.15, 16, 16);
      const glowMat = new THREE.MeshBasicMaterial({
        color: isLeader ? 0xff3e00 : 0x00ff88,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      mesh.add(glowMesh);

      mesh.position.x = Math.cos(angle) * radius;
      mesh.position.z = Math.sin(angle) * radius;
      scene.add(mesh);

      nodes.push({
        id: i,
        name: `NODE_0${i}`,
        role: isLeader ? 'Leader' : 'Follower',
        mesh,
        glowMesh,
        angle,
        radius,
        speed: 0.003,
        term: 1,
      });
    }

    clusterNodesRef.current = nodes;

    // Laser Bus Lines Connecting Nodes
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.35,
    });

    const lines: THREE.Line[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const nextIdx = (i + 1) % nodes.length;
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        nodes[i].mesh.position,
        nodes[nextIdx].mesh.position,
      ]);
      const line = new THREE.Line(lineGeo, lineMaterial);
      scene.add(line);
      lines.push(line);
    }

    // Interactive Raycaster for mouse picking
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const meshes = nodes.map(n => n.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const hitId = intersects[0].object.userData.id;
        sound.playTick();
        if (onNodeSelect) onNodeSelect(hitId);
      }
    };

    container.addEventListener('mousemove', onPointerMove);
    container.addEventListener('click', onPointerClick);

    // Particle Cloud
    const particleCount = 400;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 36;
      particlePositions[i + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i + 2] = (Math.random() - 0.5) * 36;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x3cc8e6,
      size: 0.08,
      transparent: true,
      opacity: 0.45,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // Animation Loop
    let animId: number;
    let frames = 0;
    let lastFpsTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // FPS calculation
      frames++;
      const now = performance.now();
      if (now - lastFpsTime >= 1000) {
        setFps(Math.round((frames * 1000) / (now - lastFpsTime)));
        frames = 0;
        lastFpsTime = now;
      }

      // Rotate Cores
      centerCore.rotation.y += 0.005;
      centerCore.rotation.x += 0.002;
      innerCore.rotation.y -= 0.01;
      innerCore.rotation.z += 0.004;
      particleField.rotation.y += 0.0006;

      // Orbit Nodes & update lasers
      nodes.forEach((node, idx) => {
        node.angle += node.speed;
        node.mesh.position.x = Math.cos(node.angle) * node.radius;
        node.mesh.position.z = Math.sin(node.angle) * node.radius;

        node.mesh.rotation.y += 0.02;
        node.mesh.rotation.x += 0.01;

        // Hover scale
        const targetScale = node.mesh.userData.hovered ? 1.35 : 1.0;
        node.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });

      // Update connecting line vertices
      for (let i = 0; i < nodes.length; i++) {
        const nextIdx = (i + 1) % nodes.length;
        const positions = lines[i].geometry.attributes.position.array as Float32Array;
        positions[0] = nodes[i].mesh.position.x;
        positions[1] = nodes[i].mesh.position.y;
        positions[2] = nodes[i].mesh.position.z;
        positions[3] = nodes[nextIdx].mesh.position.x;
        positions[4] = nodes[nextIdx].mesh.position.y;
        positions[5] = nodes[nextIdx].mesh.position.z;
        lines[i].geometry.attributes.position.needsUpdate = true;
      }

      // Raycast hover check
      raycaster.setFromCamera(mouse, camera);
      const meshes = nodes.map(n => n.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      nodes.forEach(n => (n.mesh.userData.hovered = false));

      if (intersects.length > 0) {
        const hitNode = nodes.find(n => n.mesh === intersects[0].object);
        if (hitNode) {
          hitNode.mesh.userData.hovered = true;
          setHoveredNode({ id: hitNode.id, role: hitNode.role, term: hitNode.term });
        }
      } else {
        setHoveredNode(null);
      }

      // Camera gentle sway with mouse
      camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 1.5 + 8 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('click', onPointerClick);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onNodeSelect]);

  // Synchronize with external cluster state
  useEffect(() => {
    if (!clusterState) return;
    clusterNodesRef.current.forEach((n3d, i) => {
      const ext = clusterState.nodes.find(n => n.id === n3d.id);
      if (ext) {
        n3d.role = ext.isCrashed ? 'Faulted' : ext.role === 'Leader' ? 'Leader' : 'Follower';
        n3d.term = ext.term;

        const mat = n3d.mesh.material as THREE.MeshStandardMaterial;
        const glowMat = n3d.glowMesh.material as THREE.MeshBasicMaterial;

        if (ext.isCrashed) {
          mat.color.setHex(0xb3263a);
          mat.emissive.setHex(0xb3263a);
          glowMat.color.setHex(0xb3263a);
          n3d.speed = 0.0005; // stalled
        } else if (ext.role === 'Leader') {
          mat.color.setHex(0xff3e00);
          mat.emissive.setHex(0xff3e00);
          glowMat.color.setHex(0xff3e00);
          n3d.speed = 0.005;
        } else {
          mat.color.setHex(0x00f0ff);
          mat.emissive.setHex(0x00f0ff);
          glowMat.color.setHex(0x00ff88);
          n3d.speed = 0.003;
        }
      }
    });
  }, [clusterState]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />

      {/* Floating 3D Node Inspection Badge */}
      {hoveredNode && (
        <div
          style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(6, 7, 9, 0.85)',
            border: '1px solid var(--acid)',
            padding: '8px 20px',
            fontSize: '11px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backdropFilter: 'blur(12px)',
            pointerEvents: 'none',
          }}
        >
          <span style={{ color: 'var(--acid)', fontWeight: 700 }}>[NODE 0{hoveredNode.id}]</span>
          <span style={{ color: hoveredNode.role === 'Leader' ? 'var(--ember)' : 'var(--mint)' }}>
            ROLE: {hoveredNode.role}
          </span>
          <span style={{ color: 'var(--grey-muted)' }}>TERM: T{hoveredNode.term}</span>
          <span style={{ color: 'var(--white)' }}>CLICK TO INJECT FAULT</span>
        </div>
      )}

      {/* Real-time WebGL Engine Telemetry */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          fontSize: '10px',
          letterSpacing: '0.12em',
          color: 'var(--grey-muted)',
          display: 'flex',
          gap: '12px',
          background: 'rgba(6, 7, 9, 0.6)',
          padding: '4px 12px',
          border: '1px solid var(--hairline)',
        }}
      >
        <span>WEBGL 3D CORE</span>
        <span>•</span>
        <span style={{ color: 'var(--mint)' }}>{fps} FPS</span>
      </div>
    </div>
  );
}
