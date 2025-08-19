/**
 * EXPERIENCIA 3D PREMIUM - MAPA TURÍSTICO DEL ESPINAL
 * Integración avanzada con Three.js y Google Maps
 * Efectos 3D, partículas y ambiente inmersivo
 */

class ThreeTouristMap {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.roadMesh = null;
    this.markers = [];
    this.particles = null;
    this.currentSpot = null;
    this.googleMap = null;
    this.isLoaded = false;
    
    // Configuración de lugares turísticos con coordenadas reales
    this.touristSpots = {
      1: {
        name: "Parque Principal",
        coords: { lat: 4.1486, lng: -74.8825 },
        position: { x: 0, y: 0.5, z: 0 },
        color: 0x27ae60
      },
      2: {
        name: "Iglesia San José",
        coords: { lat: 4.1492, lng: -74.8830 },
        position: { x: -15, y: 0.5, z: 8 },
        color: 0x3498db
      },
      3: {
        name: "Malecón del Río Magdalena",
        coords: { lat: 4.1520, lng: -74.8900 },
        position: { x: -25, y: 0.5, z: 15 },
        color: 0x2980b9
      },
      4: {
        name: "Festival Nacional del Folclor",
        coords: { lat: 4.1470, lng: -74.8815 },
        position: { x: -10, y: 0.5, z: 25 },
        color: 0xe74c3c
      },
      5: {
        name: "Puente sobre el Río Magdalena",
        coords: { lat: 4.1550, lng: -74.8950 },
        position: { x: 10, y: 0.5, z: 35 },
        color: 0x9b59b6
      },
      6: {
        name: "Casa de la Cultura",
        coords: { lat: 4.1460, lng: -74.8810 },
        position: { x: 5, y: 0.5, z: 45 },
        color: 0xf39c12
      },
      7: {
        name: "Estadio Polideportivo",
        coords: { lat: 4.1440, lng: -74.8790 },
        position: { x: -20, y: 0.5, z: 55 },
        color: 0x1abc9c
      },
      8: {
        name: "Mercado Campesino",
        coords: { lat: 4.1500, lng: -74.8840 },
        position: { x: 0, y: 0.5, z: 65 },
        color: 0xc0392b
      }
    };
    
    this.init();
  }

  /**
   * Inicialización de la escena 3D
   */
  async init() {
    try {
      this.createScene();
      this.createCamera();
      this.createRenderer();
      this.createLights();
      this.createEnvironment();
      await this.createRoad();
      this.createMarkers();
      this.createParticles();
      this.createControls();
      this.bindEvents();
      this.startAnimation();
      this.hideLoadingScreen();
      this.isLoaded = true;
      
      console.log('🎯 Experiencia 3D cargada exitosamente');
    } catch (error) {
      console.error('❌ Error inicializando Three.js:', error);
    }
  }

  /**
   * Crear escena principal
   */
  createScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87CEEB); // Cielo azul claro
    this.scene.fog = new THREE.Fog(0x87CEEB, 10, 200);
  }

  /**
   * Configurar cámara
   */
  createCamera() {
    const canvas = document.getElementById('three-canvas');
    this.camera = new THREE.PerspectiveCamera(
      75,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 25, 30);
    this.camera.lookAt(0, 0, 0);
  }

  /**
   * Crear renderer
   */
  createRenderer() {
    const canvas = document.getElementById('three-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
  }

  /**
   * Configurar iluminación
   */
  createLights() {
    // Luz ambiental
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    // Luz direccional (sol)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(50, 100, 50);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 200;
    directionalLight.shadow.camera.left = -50;
    directionalLight.shadow.camera.right = 50;
    directionalLight.shadow.camera.top = 50;
    directionalLight.shadow.camera.bottom = -50;
    this.scene.add(directionalLight);

    // Luz de relleno
    const fillLight = new THREE.DirectionalLight(0x87CEEB, 0.3);
    fillLight.position.set(-50, 20, -50);
    this.scene.add(fillLight);
  }

  /**
   * Crear ambiente 3D
   */
  createEnvironment() {
    // Suelo base
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshLambertMaterial({
      color: 0x4a7c59,
      transparent: true,
      opacity: 0.8
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Montañas de fondo
    this.createMountains();
    
    // Árboles decorativos
    this.createTrees();
    
    // Río Magdalena
    this.createRiver();
  }

  /**
   * Crear montañas de fondo
   */
  createMountains() {
    for (let i = 0; i < 8; i++) {
      const mountainGeometry = new THREE.ConeGeometry(
        Math.random() * 10 + 5,
        Math.random() * 15 + 10,
        8
      );
      const mountainMaterial = new THREE.MeshLambertMaterial({
        color: new THREE.Color().setHSL(0.25, 0.3, 0.4 + Math.random() * 0.2)
      });
      const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);
      
      mountain.position.set(
        (Math.random() - 0.5) * 150,
        mountainGeometry.parameters.height / 2,
        -80 - Math.random() * 30
      );
      mountain.rotation.y = Math.random() * Math.PI * 2;
      mountain.receiveShadow = true;
      this.scene.add(mountain);
    }
  }

  /**
   * Crear árboles
   */
  createTrees() {
    for (let i = 0; i < 30; i++) {
      const tree = this.createSingleTree();
      tree.position.set(
        (Math.random() - 0.5) * 100,
        0,
        (Math.random() - 0.5) * 100
      );
      this.scene.add(tree);
    }
  }

  /**
   * Crear un árbol individual
   */
  createSingleTree() {
    const treeGroup = new THREE.Group();

    // Tronco
    const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.5, 3);
    const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 1.5;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    // Copa
    const foliageGeometry = new THREE.SphereGeometry(2.5);
    const foliageMaterial = new THREE.MeshLambertMaterial({
      color: new THREE.Color().setHSL(0.25, 0.8, 0.3 + Math.random() * 0.2)
    });
    const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
    foliage.position.y = 4;
    foliage.castShadow = true;
    treeGroup.add(foliage);

    return treeGroup;
  }

  /**
   * Crear río Magdalena
   */
  createRiver() {
    const riverGeometry = new THREE.PlaneGeometry(8, 150);
    const riverMaterial = new THREE.MeshPhongMaterial({
      color: 0x1e6091,
      transparent: true,
      opacity: 0.7,
      shininess: 100
    });
    const river = new THREE.Mesh(riverGeometry, riverMaterial);
    river.rotation.x = -Math.PI / 2;
    river.position.set(-35, 0.1, 30);
    this.scene.add(river);

    // Animación del agua
    this.animateWater(river);
  }

  /**
   * Animar agua del río
   */
  animateWater(river) {
    const animate = () => {
      river.material.opacity = 0.6 + Math.sin(Date.now() * 0.001) * 0.1;
      requestAnimationFrame(animate);
    };
    animate();
  }

  /**
   * Crear carretera 3D serpenteante
   */
  async createRoad() {
    const roadPoints = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-5, 0, 8),
      new THREE.Vector3(-15, 0, 15),
      new THREE.Vector3(-25, 0, 25),
      new THREE.Vector3(-10, 0, 35),
      new THREE.Vector3(10, 0, 45),
      new THREE.Vector3(5, 0, 55),
      new THREE.Vector3(-20, 0, 65),
      new THREE.Vector3(0, 0, 75)
    ];

    const roadCurve = new THREE.CatmullRomCurve3(roadPoints);
    const roadGeometry = new THREE.TubeGeometry(roadCurve, 100, 2, 8, false);
    
    // Material de carretera con textura
    const roadMaterial = new THREE.MeshLambertMaterial({
      color: 0x2c2c2c,
      map: this.createRoadTexture()
    });

    this.roadMesh = new THREE.Mesh(roadGeometry, roadMaterial);
    this.roadMesh.receiveShadow = true;
    this.roadMesh.castShadow = true;
    this.scene.add(this.roadMesh);

    // Líneas centrales
    this.addRoadLines(roadCurve);
  }

  /**
   * Crear textura de carretera
   */
  createRoadTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');

    // Asfalto base
    context.fillStyle = '#2c2c2c';
    context.fillRect(0, 0, 256, 256);

    // Textura de grano
    for (let i = 0; i < 1000; i++) {
      context.fillStyle = `rgba(${Math.random() * 50 + 20}, ${Math.random() * 50 + 20}, ${Math.random() * 50 + 20}, 0.3)`;
      context.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 4);
    return texture;
  }

  /**
   * Agregar líneas centrales a la carretera
   */
  addRoadLines(roadCurve) {
    const lineGeometry = new THREE.TubeGeometry(roadCurve, 100, 0.1, 4, false);
    const lineMaterial = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      transparent: true,
      opacity: 0.8
    });
    const roadLine = new THREE.Mesh(lineGeometry, lineMaterial);
    roadLine.position.y = 0.1;
    this.scene.add(roadLine);

    // Animación de líneas
    this.animateRoadLines(roadLine);
  }

  /**
   * Animar líneas de carretera
   */
  animateRoadLines(roadLine) {
    const animate = () => {
      roadLine.material.opacity = 0.6 + Math.sin(Date.now() * 0.003) * 0.2;
      requestAnimationFrame(animate);
    };
    animate();
  }

  /**
   * Crear marcadores 3D interactivos
   */
  createMarkers() {
    Object.entries(this.touristSpots).forEach(([id, spot]) => {
      const marker = this.createSingleMarker(spot, id);
      marker.position.set(spot.position.x, spot.position.y, spot.position.z);
      marker.userData = { spotId: id, spot: spot };
      this.markers.push(marker);
      this.scene.add(marker);
    });
  }

  /**
   * Crear marcador individual
   */
  createSingleMarker(spot, id) {
    const markerGroup = new THREE.Group();

    // Base del marcador
    const baseGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.3);
    const baseMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      shininess: 50
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.15;
    base.castShadow = true;
    markerGroup.add(base);

    // Esfera principal
    const sphereGeometry = new THREE.SphereGeometry(1);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: spot.color,
      shininess: 100,
      transparent: true,
      opacity: 0.9
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.y = 1.3;
    sphere.castShadow = true;
    markerGroup.add(sphere);

    // Número del marcador
    const numberTexture = this.createNumberTexture(id);
    const numberGeometry = new THREE.PlaneGeometry(1, 1);
    const numberMaterial = new THREE.MeshBasicMaterial({
      map: numberTexture,
      transparent: true
    });
    const numberPlane = new THREE.Mesh(numberGeometry, numberMaterial);
    numberPlane.position.set(0, 1.3, 1.01);
    markerGroup.add(numberPlane);

    // Anillo de pulsación
    const ringGeometry = new THREE.RingGeometry(1.2, 1.8, 32);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: spot.color,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.y = 0.05;
    ring.rotation.x = -Math.PI / 2;
    markerGroup.add(ring);

    // Animación de pulsación
    this.animateMarker(markerGroup, sphere, ring);

    return markerGroup;
  }

  /**
   * Crear textura numérica
   */
  createNumberTexture(number) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');

    context.fillStyle = 'white';
    context.font = 'bold 80px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(number, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  /**
   * Animar marcador
   */
  animateMarker(markerGroup, sphere, ring) {
    const animate = () => {
      const time = Date.now() * 0.001;
      
      // Rotación de la esfera
      sphere.rotation.y += 0.01;
      
      // Pulsación del anillo
      const scale = 1 + Math.sin(time * 2) * 0.1;
      ring.scale.set(scale, scale, scale);
      ring.material.opacity = 0.2 + Math.sin(time * 2) * 0.1;
      
      // Flotación suave
      markerGroup.position.y = 0.5 + Math.sin(time + markerGroup.userData?.spotId || 0) * 0.1;
      
      requestAnimationFrame(animate);
    };
    animate();
  }

  /**
   * Crear sistema de partículas
   */
  createParticles() {
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Posiciones aleatorias
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 50 + 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

      // Colores variados
      const color = new THREE.Color();
      color.setHSL(Math.random(), 0.7, 0.8);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Tamaños variables
      sizes[i] = Math.random() * 3 + 1;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        varying vec3 vColor;
        uniform float time;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float distance = length(gl_PointCoord - vec2(0.5));
          if (distance > 0.5) discard;
          
          float alpha = 1.0 - distance * 2.0;
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      vertexColors: true
    });

    this.particles = new THREE.Points(particleGeometry, particleMaterial);
    this.scene.add(this.particles);

    // Animación de partículas
    this.animateParticles();
  }

  /**
   * Animar partículas
   */
  animateParticles() {
    const animate = () => {
      if (this.particles) {
        this.particles.rotation.y += 0.001;
        this.particles.material.uniforms.time.value = Date.now() * 0.001;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }

  /**
   * Crear controles de cámara
   */
  createControls() {
    // Simulamos controles básicos sin librería externa
    let isMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;

    const canvas = this.renderer.domElement;

    canvas.addEventListener('mousedown', (event) => {
      isMouseDown = true;
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    canvas.addEventListener('mousemove', (event) => {
      if (!isMouseDown) return;

      const deltaX = event.clientX - mouseX;
      const deltaY = event.clientY - mouseY;

      this.camera.position.x += deltaX * 0.01;
      this.camera.position.y -= deltaY * 0.01;

      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    canvas.addEventListener('mouseup', () => {
      isMouseDown = false;
    });

    // Zoom con rueda del mouse
    canvas.addEventListener('wheel', (event) => {
      const zoomSpeed = 0.1;
      const delta = event.deltaY > 0 ? 1 : -1;
      
      this.camera.position.z += delta * zoomSpeed;
      this.camera.position.z = Math.max(5, Math.min(50, this.camera.position.z));
    });
  }

  /**
   * Vincular eventos
   */
  bindEvents() {
    // Redimensionamiento
    window.addEventListener('resize', () => this.onWindowResize());
    
    // Clicks en marcadores (implementación simplificada)
    const canvas = this.renderer.domElement;
    canvas.addEventListener('click', (event) => this.onMarkerClick(event));
    
    // Hacer el canvas interactivo
    canvas.style.pointerEvents = 'auto';
  }

  /**
   * Manejar click en marcadores
   */
  onMarkerClick(event) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, this.camera);

    const intersects = raycaster.intersectObjects(this.markers, true);
    if (intersects.length > 0) {
      const marker = intersects[0].object.parent;
      const spotId = marker.userData.spotId;
      
      if (spotId) {
        this.selectSpot(spotId);
        // Trigger de la modal de Maps
        if (window.touristMap && window.touristMap.showMapsModal) {
          window.touristMap.showMapsModal(spotId);
        } else {
          // Fallback al panel original
          const spotElement = document.querySelector(`[data-spot="${spotId}"]`);
          if (spotElement) {
            spotElement.click();
          }
        }
      }
    }
  }

  /**
   * Seleccionar lugar turístico
   */
  selectSpot(spotId) {
    this.currentSpot = spotId;
    const spot = this.touristSpots[spotId];
    
    if (spot) {
      // Animar cámara hacia el marcador
      this.animateCameraTo(spot.position);
      
      // Cargar Google Maps
      this.loadGoogleMap(spot.coords, spot.name);
    }
  }

  /**
   * Animar cámara hacia posición
   */
  animateCameraTo(targetPosition) {
    const startPos = this.camera.position.clone();
    const endPos = new THREE.Vector3(
      targetPosition.x + 10,
      targetPosition.y + 15,
      targetPosition.z + 10
    );
    
    let progress = 0;
    const duration = 2000; // 2 segundos
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min(elapsed / duration, 1);
      
      // Interpolación suave
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      this.camera.position.lerpVectors(startPos, endPos, easeProgress);
      this.camera.lookAt(targetPosition.x, targetPosition.y, targetPosition.z);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }

  /**
   * Cargar Google Maps
   */
  loadGoogleMap(coords, name) {
    const mapContainer = document.getElementById('googleMap');
    
    if (window.google && window.google.maps) {
      this.googleMap = new google.maps.Map(mapContainer, {
        center: coords,
        zoom: 17,
        mapTypeId: google.maps.MapTypeId.HYBRID,
        styles: [
          {
            featureType: 'all',
            elementType: 'geometry',
            stylers: [{ saturation: -20 }]
          }
        ]
      });

      // Marcador en el mapa
      new google.maps.Marker({
        position: coords,
        map: this.googleMap,
        title: name,
        animation: google.maps.Animation.BOUNCE
      });

      // Info window
      const infoWindow = new google.maps.InfoWindow({
        content: `<div style="font-weight: bold; color: #1e293b;">${name}</div>`
      });
      
      const marker = new google.maps.Marker({
        position: coords,
        map: this.googleMap,
        title: name
      });
      
      marker.addListener('click', () => {
        infoWindow.open(this.googleMap, marker);
      });
    } else {
      mapContainer.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #64748b;">
          <p>🗺️ Google Maps no disponible</p>
        </div>
      `;
    }
  }

  /**
   * Redimensionar ventana
   */
  onWindowResize() {
    const canvas = this.renderer.domElement;
    this.camera.aspect = canvas.clientWidth / canvas.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  }

  /**
   * Ocultar pantalla de carga
   */
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 500);
      }, 1000);
    }
  }

  /**
   * Bucle de animación principal
   */
  startAnimation() {
    const animate = () => {
      requestAnimationFrame(animate);
      
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
    };
    
    animate();
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  // Esperar un poco para que se cargue Three.js
  setTimeout(() => {
    if (window.THREE) {
      window.threeTouristMap = new ThreeTouristMap();
      console.log('🚀 Experiencia 3D iniciada');
    } else {
      console.error('❌ Three.js no se pudo cargar');
    }
  }, 500);
});
