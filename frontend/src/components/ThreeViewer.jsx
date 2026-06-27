'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Sparkles, RotateCw, ZoomIn, ZoomOut, Info, ShieldCheck } from 'lucide-react';

const METALS = [
  { name: '22K Yellow Gold', color: 0xd4af37, metalness: 0.9, roughness: 0.15, textColor: 'text-[#D8A63F]', bgClass: 'bg-[#D4AF37]' },
  { name: '18K Rose Gold', color: 0xe5a290, metalness: 0.85, roughness: 0.18, textColor: 'text-[#E5A290]', bgClass: 'bg-[#E5A290]' },
  { name: 'Platinum / White Gold', color: 0xe5e5e5, metalness: 0.95, roughness: 0.12, textColor: 'text-[#8A8A8A]', bgClass: 'bg-[#E5E5E5]' }
];

export default function ThreeViewer() {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [selectedMetal, setSelectedMetal] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showInfo, setShowInfo] = useState(true);

  // Initialize Three.js Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 550;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null; // Transparent background to blend with our page

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 5, 12);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    
    // Clear previous canvas
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 25;
    controls.maxPolarAngle = Math.PI / 2 + 0.1; // Limit panning below ground
    controlsRef.current = controls;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Key directional light (sunny warm)
    const dirLight1 = new THREE.DirectionalLight(0xfff8ee, 1.2);
    dirLight1.position.set(5, 10, 7);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 2048;
    dirLight1.shadow.mapSize.height = 2048;
    dirLight1.shadow.camera.near = 0.5;
    dirLight1.shadow.camera.far = 25;
    dirLight1.shadow.bias = -0.001;
    scene.add(dirLight1);

    // Rim light (cool blue)
    const dirLight2 = new THREE.DirectionalLight(0xe0f0ff, 0.8);
    dirLight2.position.set(-5, 5, -5);
    scene.add(dirLight2);

    // Fill light (neutral gold bounce)
    const dirLight3 = new THREE.DirectionalLight(0xecdcb5, 0.6);
    dirLight3.position.set(0, -5, 5);
    scene.add(dirLight3);

    // Ground shadow plane to anchor the ring
    const shadowGeo = new THREE.PlaneGeometry(10, 10);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.1 });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.2;
    shadowMesh.receiveShadow = true;
    scene.add(shadowMesh);

    // Load MTL and OBJ
    const mtlLoader = new MTLLoader();
    mtlLoader.setPath('/3d/');
    mtlLoader.load(
      'the_crowned_ring.mtl',
      (materials) => {
        materials.preload();
        const objLoader = new OBJLoader();
        objLoader.setMaterials(materials);
        objLoader.setPath('/3d/');
        objLoader.load(
          'the_crowned_ring.obj',
          (object) => {
            setupModel(object);
          },
          (xhr) => {
            if (xhr.total > 0) {
              setProgress(Math.round((xhr.loaded / xhr.total) * 100));
            }
          },
          (error) => {
            console.error('Error loading OBJ:', error);
            loadFallbackObj();
          }
        );
      },
      (xhr) => {},
      (error) => {
        console.warn('MTL load failed, falling back to pure OBJ loader:', error);
        loadFallbackObj();
      }
    );

    // Fallback load OBJ without materials
    const loadFallbackObj = () => {
      const objLoader = new OBJLoader();
      objLoader.setPath('/3d/');
      objLoader.load(
        'the_crowned_ring.obj',
        (object) => {
          setupModel(object);
        },
        (xhr) => {
          if (xhr.total > 0) {
            setProgress(Math.round((xhr.loaded / xhr.total) * 100));
          }
        },
        (error) => {
          console.error('Fallback OBJ load failed:', error);
          setHasError(true);
          setIsLoading(false);
        }
      );
    };

    // Configure model position, scale, and material
    const setupModel = (object) => {
      // Compute bounding box
      const box = new THREE.Box3().setFromObject(object);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      // Center model
      object.position.x += object.position.x - center.x;
      object.position.y += object.position.y - center.y - 0.5; // Offset slightly downward
      object.position.z += object.position.z - center.z;

      // Scale model
      const maxDim = Math.max(size.x, size.y, size.z);
      const targetSize = 4.8;
      const scale = targetSize / maxDim;
      object.scale.set(scale, scale, scale);

      // Apply initial material properties
      applyMetalMaterial(object, METALS[selectedMetal]);

      scene.add(object);
      modelRef.current = object;
      setIsLoading(false);
    };

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Auto-rotation logic
      if (autoRotate && modelRef.current) {
        modelRef.current.rotation.y += 0.004;
      }

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight || 550;

      cameraRef.current.aspect = newWidth / newHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  // Update materials when selected metal changes
  useEffect(() => {
    if (modelRef.current) {
      applyMetalMaterial(modelRef.current, METALS[selectedMetal]);
    }
  }, [selectedMetal]);

  // Helper to traverse model and apply premium gold material properties
  const applyMetalMaterial = (object, metalConfig) => {
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: metalConfig.color,
      metalness: metalConfig.metalness,
      roughness: metalConfig.roughness,
      roughnessMap: null, // Clear maps if loaded from MTL to enforce our standard
      metalnessMap: null,
      bumpScale: 0.05,
    });

    object.traverse((child) => {
      if (child.isMesh) {
        child.material = metalMaterial;
        child.castShadow = true;
        child.receiveShadow = true;
        
        // Enhance WebGL material rendering
        if (child.material.map) child.material.map = null; // Remove flat texture mappings
        child.material.needsUpdate = true;
      }
    });
  };

  // Zoom In / Out functions
  const handleZoom = (factor) => {
    if (cameraRef.current) {
      cameraRef.current.position.multiplyScalar(factor);
    }
  };

  return (
    <div className="w-full flex flex-col space-y-4">
      {/* 3D WebGL Canvas Viewport Container */}
      <div className="relative w-full h-[320px] sm:h-[550px] bg-white border border-[#D8D2C5] rounded-xl overflow-hidden shadow-xs flex flex-col justify-center items-center">
        {/* 3D WebGL Canvas Container */}
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing z-10" />

        {/* Premium Loader Overlaid */}
        {isLoading && (
          <div className="absolute inset-0 bg-[#F7F5F0] z-20 flex flex-col items-center justify-center space-y-4">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-[#8A6F3F]/10" />
              <div className="absolute inset-0 rounded-full border-2 border-t-[#8A6F3F] animate-spin" />
              <Sparkles size={20} className="text-[#8A6F3F] animate-pulse" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-serif italic text-lg text-[#161412]">Assembling Atelier Model</h3>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#8A8270] font-bold">
                Loading 3D Assets: {progress}%
              </p>
            </div>
          </div>
        )}

        {/* Error state */}
        {hasError && (
          <div className="absolute inset-0 bg-[#F7F5F0] z-20 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
              ⚠
            </div>
            <div>
              <h3 className="font-serif italic text-lg text-[#161412]">ATELIER 3D LOADING ERROR</h3>
              <p className="font-sans text-xs text-[#8A8270] mt-1 max-w-xs mx-auto">
                We couldn't render the 3D model. Please verify that the assets are correctly placed in the `/3d/` public folder.
              </p>
            </div>
          </div>
        )}

        {/* Control Widgets (Overlayed on canvas) */}
        {!isLoading && !hasError && (
          <>
            {/* Top Left: Details Pill */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none select-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#D8D2C5]/60 text-[#161412] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-xs">
                <Sparkles size={10} className="text-[#8A6F3F]" /> Interactive 3D
              </span>
            </div>

            {/* Top Right: Auto-rotate control */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`p-2 rounded-lg border transition-all shadow-xs ${
                  autoRotate
                    ? 'bg-[#161412] text-white border-transparent'
                    : 'bg-white/80 backdrop-blur-md text-[#4A4640] border-[#D8D2C5]/60 hover:text-[#161412]'
                }`}
                title="Toggle Rotation"
              >
                <RotateCw size={16} className={autoRotate ? 'animate-spin-slow' : ''} />
              </button>
            </div>

            {/* Bottom Right: Zoom / Helper Controls */}
            <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
              <button
                onClick={() => handleZoom(0.85)}
                className="p-2 rounded-lg bg-white/80 backdrop-blur-md text-[#4A4640] border border-[#D8D2C5]/60 hover:text-[#161412] transition-colors shadow-xs"
                title="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={() => handleZoom(1.15)}
                className="p-2 rounded-lg bg-white/80 backdrop-blur-md text-[#4A4640] border border-[#D8D2C5]/60 hover:text-[#161412] transition-colors shadow-xs"
                title="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
              <button
                onClick={() => setShowInfo(!showInfo)}
                className={`p-2 rounded-lg border transition-all shadow-xs ${
                  showInfo
                    ? 'bg-[#161412] text-white border-transparent'
                    : 'bg-white/80 backdrop-blur-md text-[#4A4640] border-[#D8D2C5]/60 hover:text-[#161412]'
                }`}
                title="Toggle Specifications Info"
              >
                <Info size={16} />
              </button>
            </div>

            {/* Desktop Only: Absolute bottom overlays */}
            {/* Customizer (Desktop) */}
            <div className="hidden sm:flex absolute bottom-4 left-4 z-20 bg-white/80 backdrop-blur-md border border-[#D8D2C5]/60 rounded-xl p-3 flex flex-col gap-2.5 max-w-[240px] shadow-sm text-left animate-fadeIn">
              <span className="font-sans text-[9px] uppercase tracking-wider text-[#8A6F3F] font-bold">
                Customizer
              </span>
              <div className="space-y-1">
                <label className="text-[10px] text-[#4A4640] font-semibold">Select Metal Type:</label>
                <div className="flex gap-2.5 pt-1">
                  {METALS.map((metal, idx) => (
                    <button
                      key={metal.name}
                      onClick={() => setSelectedMetal(idx)}
                      className={`w-7 h-7 rounded-full ${metal.bgClass} relative border flex items-center justify-center transition-transform hover:scale-110 shadow-xs ${
                        selectedMetal === idx ? 'ring-2 ring-[#8A6F3F] border-white scale-105' : 'border-black/5'
                      }`}
                      title={metal.name}
                      aria-label={metal.name}
                    />
                  ))}
                </div>
              </div>
              <div className="border-t border-[#D8D2C5]/40 pt-2 flex flex-col">
                <span className="text-[8px] uppercase tracking-wider text-[#8A8270] font-bold">Selected Alloy</span>
                <span className="text-xs font-serif italic text-[#161412] mt-0.5">{METALS[selectedMetal].name}</span>
              </div>
            </div>

            {/* Specifications Card (Desktop) */}
            {showInfo && (
              <div className="hidden sm:block absolute bottom-4 right-16 z-20 bg-white/90 backdrop-blur-md border border-[#D8D2C5]/80 rounded-xl p-4 w-[280px] shadow-md text-left transition-all animate-fadeIn">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] uppercase tracking-widest text-[#8A6F3F] font-bold">
                      SKU: YASH-3D-001
                    </span>
                    <h4 className="font-serif italic text-lg leading-snug mt-0.5 text-[#161412]">
                      The Crowned Heirloom Ring
                    </h4>
                  </div>
                </div>
                <p className="text-[10px] text-[#4A4640] leading-relaxed mt-2">
                  A majestic, multi-point crown ring with intricate filigree details, modeled specifically for high-spec wholesale catalog vetting.
                </p>
                <div className="border-t border-[#D8D2C5]/50 mt-3 pt-3 grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="block text-[#8A8270] text-[8px] uppercase tracking-wider font-bold">Est. Weight</span>
                    <span className="font-serif italic font-semibold text-[#161412]">11.45 grams</span>
                  </div>
                  <div>
                    <span className="block text-[#8A8270] text-[8px] uppercase tracking-wider font-bold">Certification</span>
                    <span className="font-sans font-semibold text-[#161412] flex items-center gap-0.5">
                      BIS Hallmarked <ShieldCheck size={10} className="text-[#8A6F3F]" />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile Only: Inline customizers/details stacked neatly below canvas */}
      {!isLoading && !hasError && (
        <div className="flex flex-col space-y-4 sm:hidden">
          {/* Customizer Card (Mobile) */}
          <div className="bg-white border border-[#D8D2C5] rounded-xl p-4 flex flex-col gap-3 text-left shadow-xs">
            <span className="font-sans text-[10px] uppercase tracking-wider text-[#8A6F3F] font-bold">
              Alloy Customizer
            </span>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-[11px] text-[#4A4640] font-semibold">Select Metal Type:</label>
                <div className="flex gap-3 pt-1">
                  {METALS.map((metal, idx) => (
                    <button
                      key={metal.name}
                      onClick={() => setSelectedMetal(idx)}
                      className={`w-8 h-8 rounded-full ${metal.bgClass} relative border flex items-center justify-center transition-transform shadow-xs ${
                        selectedMetal === idx ? 'ring-2 ring-[#8A6F3F] border-white scale-105' : 'border-black/5'
                      }`}
                      title={metal.name}
                      aria-label={metal.name}
                    />
                  ))}
                </div>
              </div>
              <div className="text-right border-l border-[#D8D2C5]/40 pl-4">
                <span className="block text-[8px] uppercase tracking-wider text-[#8A8270] font-bold">Selected Alloy</span>
                <span className="text-xs font-serif italic text-[#161412] font-semibold mt-0.5">{METALS[selectedMetal].name}</span>
              </div>
            </div>
          </div>

          {/* Specifications Info Card (Mobile) */}
          {showInfo && (
            <div className="bg-white border border-[#D8D2C5] rounded-xl p-4 text-left shadow-xs animate-fadeIn">
              <div>
                <span className="text-[8px] uppercase tracking-widest text-[#8A6F3F] font-bold">
                  SKU: YASH-3D-001
                </span>
                <h4 className="font-serif italic text-lg leading-snug mt-0.5 text-[#161412]">
                  The Crowned Heirloom Ring
                </h4>
              </div>
              <p className="text-[11px] text-[#4A4640] leading-relaxed mt-2">
                A majestic, multi-point crown ring with intricate filigree details, modeled specifically for high-spec wholesale catalog vetting.
              </p>
              <div className="border-t border-[#D8D2C5]/50 mt-3 pt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-[#8A8270] text-[8px] uppercase tracking-wider font-bold">Est. Weight</span>
                  <span className="font-serif italic font-semibold text-[#161412]">11.45 grams</span>
                </div>
                <div>
                  <span className="block text-[#8A8270] text-[8px] uppercase tracking-wider font-bold">Certification</span>
                  <span className="font-sans font-semibold text-[#161412] flex items-center gap-1">
                    BIS Hallmarked <ShieldCheck size={11} className="text-[#8A6F3F]" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
