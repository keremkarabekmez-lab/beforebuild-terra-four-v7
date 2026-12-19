import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export class TerraThreeEngine {
  constructor(canvas) {
    this.sourceCanvas = canvas;
    this.viewport = canvas.closest('.viewport');
    this.loading = document.createElement('div');
    this.loading.id = 'archviz-loading';
    this.loading.className = 'archviz-loading';
    this.loading.setAttribute('role', 'status');
    this.loading.setAttribute('aria-live', 'polite');
    this.loading.innerHTML = '<span></span><b>Terra Four hazırlanıyor</b><small>Modeller ve ışıklandırma yükleniyor</small>';
    this.viewport.appendChild(this.loading);
    this.engineCanvas = document.createElement('canvas');
    this.engineCanvas.id = 'terra-three-view';
    this.engineCanvas.setAttribute('aria-label', 'Terra Four 3D görünümü');
    this.engineCanvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
    this.viewport.insertBefore(this.engineCanvas, canvas.nextSibling);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.engineCanvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true
    });
    canvas.style.display = 'none';
    this.bindLegacyInput(canvas);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      window.__terraThreeAvailable = false;
      this.loading?.remove();
      this.showFallback(canvas);
    });

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xcbdbe1);
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = this.pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.04, 220);
    this.world = new THREE.Group();
    this.scene.add(this.world);

    this.sun = new THREE.DirectionalLight(0xffe7c2, 3.2);
    this.sun.position.set(18, 24, 12);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -28;
    this.sun.shadow.camera.right = 28;
    this.sun.shadow.camera.top = 28;
    this.sun.shadow.camera.bottom = -28;
    this.sun.shadow.camera.near = 0.5;
    this.sun.shadow.camera.far = 90;
    this.sun.shadow.bias = -0.00018;
    this.scene.add(this.sun);
    this.scene.add(new THREE.HemisphereLight(0xe6f0ff, 0x5d5143, 1.15));

    this.addArchitecturalFloor();
    this.lastSignature = '';
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.viewport);
    this.resize();
    this.animate();
  }

  showFallback(canvas) {
    this.renderer?.domElement?.remove();
    canvas.style.display = 'block';
    const status = document.querySelector('#status');
    if (status) status.textContent += ' · Render bağlamı kesildi: V6.8 uyumluluk motoru devrede';
  }

  bindLegacyInput(sourceCanvas) {
    const forward = (event) => {
      const type = event.type === 'pointerleave' ? 'pointercancel' : event.type;
      sourceCanvas.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        pointerId: event.pointerId,
        clientX: event.clientX,
        clientY: event.clientY,
        pointerType: event.pointerType
      }));
    };
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture']) {
      this.engineCanvas.addEventListener(type, forward);
    }
    this.engineCanvas.addEventListener('wheel', (event) => {
      event.preventDefault();
      sourceCanvas.dispatchEvent(new WheelEvent('wheel', {
        bubbles: true,
        clientX: event.clientX,
        clientY: event.clientY,
        deltaY: event.deltaY,
        deltaMode: event.deltaMode
      }));
    }, { passive: false });
    this.engineCanvas.addEventListener('click', (event) => {
      sourceCanvas.dispatchEvent(new MouseEvent('click', {
        bubbles: true,
        clientX: event.clientX,
        clientY: event.clientY
      }));
    });
  }

  addArchitecturalFloor() {
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(44, 64),
      new THREE.MeshStandardMaterial({ color: 0x9aa58a, roughness: 0.92, metalness: 0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.28;
    floor.receiveShadow = true;
    this.world.add(floor);

    this.reflector = new Reflector(new THREE.PlaneGeometry(7.2, 5.4), {
      textureWidth: 1024,
      textureHeight: 1024,
      color: 0x7e9493,
      clipBias: 0.003
    });
    this.reflector.rotation.x = -Math.PI / 2;
    this.reflector.position.set(-0.15, 0.035, 3.8);
    this.reflector.visible = false;
    this.world.add(this.reflector);
  }

  resize() {
    const rect = this.viewport.getBoundingClientRect();
    const quality = document.querySelector('#renderQuality')?.value;
    const cap = quality === 'studio' ? 2 : quality === 'high' ? 1.55 : 1;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false);
    this.camera.aspect = rect.width / Math.max(1, rect.height);
    this.camera.updateProjectionMatrix();
  }

  geometryFromLegacy(verts) {
    const stride = 9;
    const count = verts.length / stride;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const source = i * stride;
      positions[i * 3] = verts[source];
      positions[i * 3 + 1] = verts[source + 1];
      positions[i * 3 + 2] = verts[source + 2];
      normals[i * 3] = verts[source + 3];
      normals[i * 3 + 1] = verts[source + 4];
      normals[i * 3 + 2] = verts[source + 5];
      colors[i * 3] = verts[source + 6];
      colors[i * 3 + 1] = verts[source + 7];
      colors[i * 3 + 2] = verts[source + 8];
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeBoundingSphere();
    return geometry;
  }

  sync() {
    const state = window.__terraV7;
    if (!state?.verts?.length) return;
    const signature = `${state.mode}|${state.tier}|${state.evening}|${state.verts.length}|${state.glassVerts?.length || 0}|${state.floorNo}|${state.unit}`;
    if (signature === this.lastSignature) return;
    this.lastSignature = signature;

    const old = this.world.getObjectByName('legacyArchitecture');
    if (old) {
      this.world.remove(old);
      old.geometry.dispose();
      old.material.dispose();
    }
    const geometry = this.geometryFromLegacy(state.verts);
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.68,
      metalness: 0.06,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'legacyArchitecture';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.world.add(mesh);

    const oldGlass = this.world.getObjectByName('legacyGlass');
    if (oldGlass) {
      this.world.remove(oldGlass);
      oldGlass.geometry.dispose();
      oldGlass.material.dispose();
    }
    if (state.glassVerts?.length) {
      const glassGeometry = this.geometryFromLegacy(state.glassVerts);
      const glassMaterial = new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.42,
        transmission: 0.64,
        roughness: 0.12,
        metalness: 0,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const glass = new THREE.Mesh(glassGeometry, glassMaterial);
      glass.name = 'legacyGlass';
      glass.renderOrder = 2;
      this.world.add(glass);
    }
  }

  syncCamera() {
    const state = window.__terraV7;
    if (!state) return;
    if (state.walking) {
      this.camera.position.set(state.pos[0], state.pos[1], state.pos[2]);
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = state.yaw;
      this.camera.rotation.x = state.pitch || 0;
    } else {
      const target = new THREE.Vector3(0, state.mode === 'ext' ? 5.6 : 0, 0);
      this.camera.position.set(
        Math.sin(state.theta) * Math.cos(state.phi) * state.dist,
        target.y + Math.sin(state.phi) * state.dist,
        Math.cos(state.theta) * Math.cos(state.phi) * state.dist
      );
      this.camera.lookAt(target);
    }
  }

  syncLighting() {
    const state = window.__terraV7;
    if (!state) return;
    this.sun.intensity = state.evening ? 0.18 : 3.2 * Math.max(0.15, state.sunPower);
    const tint = state.sunTint || [1, 1, 1];
    this.sun.color.setRGB(tint[0], tint[1], tint[2]);
    this.reflector.visible = state.mode === 'int' || state.mode === 'hall';
  }

  animate = () => {
    requestAnimationFrame(this.animate);
    this.sync();
    this.syncCamera();
    this.syncLighting();
    this.renderer.render(this.scene, this.camera);
    if (this.loading && this.world.getObjectByName('legacyArchitecture')) {
      const loading = this.loading;
      loading.classList.add('is-ready');
      setTimeout(() => loading.remove(), 420);
      this.loading = null;
      this.publishRenderInfo();
    }
  };

  publishRenderInfo() {
    const webgpu = typeof navigator !== 'undefined' && navigator.gpu;
    const status = document.querySelector('#engineInfo');
    if (status) {
      status.textContent = `Three.js · WebGL2${webgpu ? ' / WebGPU algılandı' : ''} · PBR/ACES`;
    }
  }
}
