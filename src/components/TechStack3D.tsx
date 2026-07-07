import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const TechStack3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // Dimensions
    const width = container.clientWidth;
    const height = container.clientHeight || 400;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 12;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x06B6D4, 8, 30); // Neon cyan
    pointLight1.position.set(-6, 3, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7C3AED, 8, 30); // Neon purple
    pointLight2.position.set(6, -3, 5);
    scene.add(pointLight2);

    // Create 3D Shapes representing different layers
    const shapes: { mesh: THREE.Mesh; speedX: number; speedY: number; baseX: number; baseY: number; floatOffset: number }[] = [];

    const materials = [
      new THREE.MeshPhysicalMaterial({
        color: 0x06B6D4, // Cyan
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.15
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x7C3AED, // Purple
        metalness: 0.9,
        roughness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.15
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x9333EA, // Dark purple
        metalness: 0.8,
        roughness: 0.2,
        clearcoat: 0.8,
        emissive: 0x9333ea,
        emissiveIntensity: 0.1
      })
    ];

    const geometries = [
      new THREE.BoxGeometry(1.6, 1.6, 1.6), // Cube (OOP/Java)
      new THREE.TorusGeometry(1.0, 0.35, 16, 100), // Torus (Web/React)
      new THREE.IcosahedronGeometry(1.2), // Icosahedron (Data/Python)
      new THREE.ConeGeometry(1.0, 1.8, 4), // Cone (Frameworks)
      new THREE.OctahedronGeometry(1.1), // Octahedron (Tools/Git)
      new THREE.TorusKnotGeometry(0.7, 0.22, 100, 16) // Knot (System logic)
    ];

    const coordinates = [
      { x: -5, y: 2.2 },
      { x: -1.8, y: -1.8 },
      { x: 1.8, y: 2.2 },
      { x: 5, y: -2.2 },
      { x: -4.8, y: -2.0 },
      { x: 4.8, y: 2.0 }
    ];

    geometries.forEach((geo, index) => {
      const mat = materials[index % materials.length];
      const mesh = new THREE.Mesh(geo, mat);
      
      const coord = coordinates[index];
      mesh.position.set(coord.x, coord.y, 0);

      scene.add(mesh);

      shapes.push({
        mesh,
        speedX: 0.3 + Math.random() * 0.4,
        speedY: 0.4 + Math.random() * 0.4,
        baseX: coord.x,
        baseY: coord.y,
        floatOffset: Math.random() * 100
      });
    });

    // Mouse interactive coordinates
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      targetMouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Camera parallax response
      camera.position.x += (mouse.x * 3.5 - camera.position.x) * 0.05;
      camera.position.y += (mouse.y * 3.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Rotate and float meshes
      shapes.forEach((shape) => {
        // Rotations
        shape.mesh.rotation.x += 0.005 * shape.speedX;
        shape.mesh.rotation.y += 0.007 * shape.speedY;

        // Float animations
        const floatY = Math.sin(elapsedTime * 0.8 + shape.floatOffset) * 0.45;
        const floatX = Math.cos(elapsedTime * 0.5 + shape.floatOffset) * 0.25;
        shape.mesh.position.y = shape.baseY + floatY;
        shape.mesh.position.x = shape.baseX + floatX;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 400;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[380px] md:h-[450px] flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block touch-none" />
      {/* 2D Overlay texts that match shapes */}
      <div className="absolute inset-0 pointer-events-none select-none flex flex-wrap justify-around items-center opacity-40 font-mono text-[9px] md:text-xs text-accent uppercase tracking-widest font-semibold p-8">
        <span className="absolute top-[12%] left-[18%]">React Native / Web</span>
        <span className="absolute bottom-[20%] left-[28%]">Java Enterprise</span>
        <span className="absolute top-[15%] right-[25%]">Python scripting</span>
        <span className="absolute bottom-[16%] right-[15%]">MySQL Database</span>
        <span className="absolute bottom-[10%] left-[10%]">Version Control</span>
        <span className="absolute top-[8%] right-[10%]">C / C++ logic</span>
      </div>
    </div>
  );
};
