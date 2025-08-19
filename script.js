// Configuración de datos turísticos - USANDO EL MISMO IFRAME PARA PRUEBA
const IFRAME_ESPINAL = 'https://www.google.com/maps/embed?pb=!4v1755575618235!6m8!1m7!1sRO3dkCiAU2qDWxVhP7RLhg!2m2!1d4.14856620261619!2d-74.89580233016856!3f66.26797349766622!4f-8.674287212495472!5f0.7820865974627469';

const TOURIST_DATA = {
  1: {
    title: "Parque Principal",
    description: "El corazón del municipio del Espinal, donde convergen las principales actividades sociales y culturales. Es el punto de encuentro tradicional de los espinalunos y visitantes.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1486, lng: -74.8825 }
  },
  2: {
    title: "Iglesia San José",
    description: "Patrimonio religioso e histórico del Espinal, esta iglesia representa la fe y tradición de nuestro pueblo. Su arquitectura colonial es un testimonio de nuestra herencia cultural.",
    image: "https://images.unsplash.com/photo-1520637836862-4d197d17c35a?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1492, lng: -74.8830 }
  },
  3: {
    title: "Malecón del Río Magdalena",
    description: "Un hermoso paseo junto al río más importante de Colombia. Ideal para caminar, hacer ejercicio y disfrutar de espectaculares atardeceres sobre el Magdalena.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1520, lng: -74.8900 }
  },
  4: {
    title: "Festival Nacional del Folclor",
    description: "El evento cultural más importante del municipio, donde se celebra la riqueza musical y dancística de Colombia. Una experiencia única de tradición y alegría.",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1470, lng: -74.8815 }
  },
  5: {
    title: "Puente sobre el Río Magdalena",
    description: "Importante conexión vial que une al Espinal con otros municipios. Ofrece una vista panorámica espectacular del río y la geografía tolimense.",
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1550, lng: -74.8950 }
  },
  6: {
    title: "Casa de la Cultura",
    description: "Centro neurálgico de las actividades artísticas y culturales del municipio. Aquí se desarrollan talleres, exposiciones y eventos que enriquecen el patrimonio cultural.",
    image: "https://images.unsplash.com/photo-1481026469463-66327c86e544?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1460, lng: -74.8810 }
  },
  7: {
    title: "Estadio Polideportivo",
    description: "Moderno escenario deportivo donde se realizan competencias locales, regionales y eventos masivos. Centro de la actividad deportiva del municipio.",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1440, lng: -74.8790 }
  },
  8: {
    title: "Mercado Campesino",
    description: "Auténtico mercado donde se encuentran los sabores más frescos de la región. Productos agrícolas, gastronomía típica y la calidez de nuestros campesinos.",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop",
    mapIframe: IFRAME_ESPINAL,
    coords: { lat: 4.1500, lng: -74.8840 }
  }
};

/**
 * Clase principal para manejar el mapa turístico
 * Implementa buenas prácticas: separación de responsabilidades, 
 * manejo de errores, y código limpio y mantenible
 */
class TouristMap {
  constructor() {
    // Estado de la aplicación
    this.currentSpot = null;
    this.currentData = null;
    this.isInitialized = false;
    
    // Referencias DOM
    this.infoPanel = null;
    this.touristSpots = null;
    this.mapsModal = null;
    
    // Inicialización con manejo de errores
    this.init();
  }

  /**
   * Inicializa la aplicación siguiendo buenas prácticas
   * @returns {void}
   */
  init() {
    try {
      this.bindElements();
      this.validateElements();
      this.bindEvents();
      this.animateSpots();
      this.isInitialized = true;
      console.log('🎯 Mapa turístico del Espinal iniciado correctamente');
    } catch (error) {
      this.handleError('Error al inicializar el mapa turístico', error);
    }
  }

  /**
   * Vincula elementos del DOM
   */
  bindElements() {
    this.infoPanel = document.getElementById('infoPanel');
    this.touristSpots = document.querySelectorAll('.tourist-spot');
    this.closeButton = document.getElementById('closePanel');
    
    // Elementos del panel de información
    this.panelTitle = document.getElementById('panelTitle');
    this.panelImage = document.getElementById('panelImage');
    this.panelDescription = document.getElementById('panelDescription');
    this.panelDetails = document.getElementById('panelDetails');
    
    // Elementos de Google Maps y botones
    this.googleMapContainer = document.getElementById('googleMap');
    this.mapToggle = document.getElementById('mapToggle');
    this.getDirectionsBtn = document.getElementById('getDirections');
    this.shareLocationBtn = document.getElementById('shareLocation');
    this.addFavoriteBtn = document.getElementById('addFavorite');
    
    // Elementos de las modales (8 instancias)
    this.allModals = document.querySelectorAll('.maps-modal');

    // La validación se hace en un método separado
  }

  /**
   * Valida que los elementos esenciales estén presentes
   * @throws {Error} Si faltan elementos críticos
   */
  validateElements() {
    if (!this.infoPanel) {
      console.warn('⚠️ Panel de información no encontrado');
    }
    
    // Ya no validamos una única modal; existen 8 instancias en el DOM
    
    if (!this.touristSpots || this.touristSpots.length === 0) {
      throw new Error('❌ No se encontraron lugares turísticos en el DOM');
    }
    
    console.log('✅ Elementos validados correctamente');
  }

  /**
   * Vincula eventos de la aplicación
   */
  bindEvents() {
    // Delegación de eventos para clicks (más robusto)
    const container = document.querySelector('.tourist-path__container');
    if (container) {
      container.addEventListener('click', (e) => {
        const targetSpot = e.target.closest('.tourist-spot');
        if (targetSpot) this.handleSpotClick(e);
      });
      container.addEventListener('mouseenter', (e) => {
        const targetSpot = e.target.closest('.tourist-spot');
        if (targetSpot) this.handleSpotHover(e);
      }, true);
      container.addEventListener('mouseleave', (e) => {
        const targetSpot = e.target.closest('.tourist-spot');
        if (targetSpot) this.handleSpotLeave(e);
      }, true);
    }

    // Eventos directos (por compatibilidad)
    this.touristSpots.forEach(spot => {
      spot.addEventListener('click', (e) => this.handleSpotClick(e));
    });

    // Evento del botón de cerrar panel
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => this.closeInfoPanel());
    }

    // Cerrar panel con tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.isPanelOpen()) {
          this.closeInfoPanel();
        }
        if (this.mapsModal && this.mapsModal.classList.contains('maps-modal--active')) {
          this.closeMapsModal();
        }
      }
    });

    // Cerrar panel al hacer clic fuera
    if (this.infoPanel) {
      document.addEventListener('click', (e) => {
        if (this.isPanelOpen() && !this.infoPanel.contains(e.target) && !e.target.closest('.tourist-spot')) {
          this.closeInfoPanel();
        }
      });
      
      // También cerrar al hacer clic en el fondo del panel
      this.infoPanel.addEventListener('click', (e) => {
        if (e.target === this.infoPanel) {
          this.closeInfoPanel();
        }
      });
    }
    
    // Eventos de los botones de acción
    this.bindActionButtons();
    
    // Eventos de todas las modales
    this.bindAllModals();
    
    console.log('✅ Eventos vinculados correctamente');
  }

  /**
   * Maneja el clic en un lugar turístico
   * @param {Event} event - Evento de clic
   */
  handleSpotClick(event) {
    event.preventDefault();
    event.stopPropagation();
    // Soportar click directo o delegación (e.target)
    const spot = event.currentTarget && event.currentTarget.classList && event.currentTarget.classList.contains('tourist-spot')
      ? event.currentTarget
      : (event.target && event.target.closest ? event.target.closest('.tourist-spot') : null);
    if (!spot) return;
    const spotNumber = parseInt(spot.getAttribute('data-spot'), 10);

    console.log('🎯🎯🎯 CLIC DETECTADO EN LUGAR TURÍSTICO:', spotNumber);
    console.log('📍 Elemento clickeado:', spot);
    console.log('🔢 Número extraído:', spotNumber);

    if (this.isValidSpot(spotNumber)) {
      console.log('✅ Lugar válido, procesando...');
      this.currentSpot = spotNumber;
      this.highlightSpot(spot);

      // FORZAR MODAL
      console.log('🚀 FORZANDO APERTURA DE MODAL...');
      this.showMapsModal(spotNumber);

    } else {
      console.error('❌ Lugar turístico no válido:', spotNumber);
      alert(`Error: Lugar turístico ${spotNumber} no es válido`);
    }
  }

  /**
   * Maneja el hover sobre un lugar turístico
   * @param {Event} event - Evento de hover
   */
  handleSpotHover(event) {
    const spot = event.currentTarget;
    this.addSpotAnimation(spot, 'pulse');
  }

  /**
   * Maneja cuando el mouse sale de un lugar turístico
   * @param {Event} event - Evento de mouse leave
   */
  handleSpotLeave(event) {
    const spot = event.currentTarget;
    this.removeSpotAnimation(spot, 'pulse');
  }

  /**
   * Muestra el panel de información
   * @param {number} spotNumber - Número del lugar turístico
   */
  showInfoPanel(spotNumber) {
    const data = TOURIST_DATA[spotNumber];
    
    if (!data) {
      console.warn(`⚠️ Datos no encontrados para el lugar ${spotNumber}`);
      return;
    }

    try {
      this.updatePanelContent(data);
      this.openPanel();
    } catch (error) {
      console.error('❌ Error al mostrar panel de información:', error);
    }
  }

  /**
   * Actualiza el contenido del panel
   * @param {Object} data - Datos del lugar turístico
   */
  updatePanelContent(data) {
    this.currentData = data;
    this.panelTitle.textContent = data.title;
    this.panelDescription.textContent = data.description;
    this.panelDetails.innerHTML = data.details;
    
    // Configurar imagen con manejo de errores
    this.panelImage.src = data.image;
    this.panelImage.alt = `Imagen de ${data.title}`;
    this.panelImage.onerror = () => {
      this.panelImage.src = 'https://images.unsplash.com/photo-1517638851339-a711cfcb3279?w=400&h=300&fit=crop';
    };
    
    // Cargar Google Maps si hay coordenadas (para el panel lateral)
    if (data.coords && this.googleMapContainer) {
      this.loadGoogleMapForPanel(data.coords, data.title);
    }
    
    // Actualizar botón de favoritos
    if (this.addFavoriteBtn) {
      this.updateFavoriteButton(this.currentSpot);
    }
  }

  /**
   * Abre el panel de información
   */
  openPanel() {
    this.infoPanel.classList.add('info-panel--active');
    // Permitir scroll - no bloquear el body
  }

  /**
   * Cierra el panel de información
   */
  closeInfoPanel() {
    this.infoPanel.classList.remove('info-panel--active');
    this.removeAllHighlights();
    this.currentSpot = null;
  }

  /**
   * Verifica si el panel está abierto
   * @returns {boolean} - True si el panel está abierto
   */
  isPanelOpen() {
    return this.infoPanel && this.infoPanel.classList.contains('info-panel--active');
  }

  /**
   * Resalta un lugar turístico
   * @param {HTMLElement} spotElement - Elemento del lugar turístico
   */
  highlightSpot(spotElement) {
    this.removeAllHighlights();
    spotElement.classList.add('tourist-spot--highlighted');
  }

  /**
   * Remueve todos los resaltados
   */
  removeAllHighlights() {
    this.touristSpots.forEach(spot => {
      spot.classList.remove('tourist-spot--highlighted');
    });
  }

  /**
   * Añade animación a un lugar turístico
   * @param {HTMLElement} spotElement - Elemento del lugar turístico
   * @param {string} animationClass - Clase de animación
   */
  addSpotAnimation(spotElement, animationClass) {
    spotElement.classList.add(`tourist-spot--${animationClass}`);
  }

  /**
   * Remueve animación de un lugar turístico
   * @param {HTMLElement} spotElement - Elemento del lugar turístico
   * @param {string} animationClass - Clase de animación
   */
  removeSpotAnimation(spotElement, animationClass) {
    spotElement.classList.remove(`tourist-spot--${animationClass}`);
  }

  /**
   * Anima la aparición de los lugares turísticos
   */
  animateSpots() {
    this.touristSpots.forEach((spot, index) => {
      setTimeout(() => {
        spot.style.opacity = '0';
        spot.style.transform = 'translateY(20px)';
        spot.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        requestAnimationFrame(() => {
          spot.style.opacity = '1';
          spot.style.transform = 'translateY(0)';
        });
      }, index * 200);
    });
  }

  /**
   * Valida si un número de lugar turístico es válido
   * @param {number} spotNumber - Número del lugar turístico
   * @returns {boolean} - True si es válido
   */
  isValidSpot(spotNumber) {
    return spotNumber && TOURIST_DATA.hasOwnProperty(spotNumber);
  }
}

/**
 * Utilidades adicionales
 */
const Utils = {
  /**
   * Debounce para optimizar eventos
   * @param {Function} func - Función a ejecutar
   * @param {number} wait - Tiempo de espera
   * @returns {Function} - Función con debounce
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Detecta si el dispositivo es móvil
   * @returns {boolean} - True si es móvil
   */
  isMobile() {
    return window.innerWidth <= 768;
  }
};

// Añadir estilos adicionales para animaciones
const additionalStyles = `
  .tourist-spot--highlighted {
    transform: scale(1.05) !important;
    z-index: 10;
  }
  
  .tourist-spot--highlighted .tourist-spot__marker {
    box-shadow: 0 0 30px rgba(52, 152, 219, 0.8) !important;
  }
  
  .tourist-spot--pulse .tourist-spot__marker {
    animation: pulse 1.5s infinite;
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`;

// Insertar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  const touristMap = new TouristMap();
  
  // Hacer la instancia global para debugging (solo en desarrollo)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.touristMap = touristMap;
    console.log('🔧 Modo desarrollo: touristMap disponible en window.touristMap');
  }
});

// Manejar cambios de orientación en móviles
window.addEventListener('orientationchange', Utils.debounce(() => {
  location.reload();
}, 500));

// Extender TouristMap con método de manejo de errores
TouristMap.prototype.handleError = function(message, error) {
  console.error(`❌ ${message}:`, error);
  this.showNotification(`Error: ${message}`, 'error');
};

TouristMap.prototype.showNotification = function(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  
  const bgColor = {
    success: '#10b981',
    error: '#ef4444', 
    info: '#3b82f6'
  }[type] || '#3b82f6';
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
};

// Extender la clase TouristMap con métodos adicionales
TouristMap.prototype.bindActionButtons = function() {
  // Botón de alternar mapa
  if (this.mapToggle) {
    this.mapToggle.addEventListener('click', () => {
      const mapContainer = this.googleMapContainer;
      if (mapContainer.style.display === 'none') {
        mapContainer.style.display = 'block';
        this.mapToggle.textContent = 'Ocultar mapa';
      } else {
        mapContainer.style.display = 'none';
        this.mapToggle.textContent = 'Ver en mapa';
      }
    });
  }

  // Botón de direcciones
  if (this.getDirectionsBtn) {
    this.getDirectionsBtn.addEventListener('click', () => {
      if (this.currentData && this.currentData.coords) {
        const { lat, lng } = this.currentData.coords;
        const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
        window.open(url, '_blank');
      }
    });
  }

  // Botón de compartir
  if (this.shareLocationBtn) {
    this.shareLocationBtn.addEventListener('click', () => {
      if (this.currentData) {
        const shareData = {
          title: `${this.currentData.title} - Espinal, Tolima`,
          text: this.currentData.description,
          url: window.location.href
        };

        if (navigator.share) {
          navigator.share(shareData);
        } else {
          // Fallback para navegadores sin Web Share API
          const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
          window.open(url, '_blank');
        }
      }
    });
  }

  // Botón de favoritos
  if (this.addFavoriteBtn) {
    this.addFavoriteBtn.addEventListener('click', () => {
      if (this.currentData) {
        this.toggleFavorite(this.currentSpot);
      }
    });
  }
};

TouristMap.prototype.loadGoogleMapForPanel = function(coords, title) {
  // Para el panel lateral, usamos un iframe simple también
  if (this.googleMapContainer && this.currentData.mapIframe) {
    this.googleMapContainer.innerHTML = `
      <iframe 
        src="${this.currentData.mapIframe}" 
        width="100%" 
        height="200" 
        style="border:0;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    `;
  } else {
    this.googleMapContainer.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; height: 200px; color: #64748b; text-align: center; background: #f8fafc; border-radius: 8px;">
        <div>
          <p style="margin: 0; font-size: 14px;">🗺️ Cargando mapa...</p>
        </div>
      </div>
    `;
  }
};

TouristMap.prototype.toggleFavorite = function(spotId) {
  const favorites = JSON.parse(localStorage.getItem('espinal-favorites') || '[]');
  const index = favorites.indexOf(spotId);
  
  if (index > -1) {
    favorites.splice(index, 1);
    this.addFavoriteBtn.innerHTML = '🤍 Agregar a favoritos';
    this.showNotification('Eliminado de favoritos', 'info');
  } else {
    favorites.push(spotId);
    this.addFavoriteBtn.innerHTML = '❤️ En favoritos';
    this.showNotification('Agregado a favoritos', 'success');
  }
  
  localStorage.setItem('espinal-favorites', JSON.stringify(favorites));
};

TouristMap.prototype.updateFavoriteButton = function(spotId) {
  const favorites = JSON.parse(localStorage.getItem('espinal-favorites') || '[]');
  if (favorites.includes(spotId)) {
    this.addFavoriteBtn.innerHTML = '❤️ En favoritos';
  } else {
    this.addFavoriteBtn.innerHTML = '🤍 Agregar a favoritos';
  }
};

// Función removida, ya se definió arriba con mejor implementación

// Estilos para las animaciones de notificación
const notificationStyles = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent += notificationStyles;
document.head.appendChild(styleSheet);

// Extender TouristMap con funcionalidades de modal
TouristMap.prototype.bindModalEvents = function() {
  console.log('🔗 Vinculando eventos de modal...');
  
  if (!this.mapsModal) {
    console.warn('⚠️ Modal no encontrada para vincular eventos');
    return;
  }

  // Cerrar modal con botón X
  if (this.modalClose) {
    this.modalClose.addEventListener('click', (e) => {
      console.log('❌ Clic en botón cerrar');
      e.preventDefault();
      this.closeMapsModal();
    });
    console.log('✅ Evento de cerrar vinculado');
  } else {
    console.warn('⚠️ Botón cerrar no encontrado');
  }

  // Cerrar al hacer clic en overlay
  const overlay = this.mapsModal.querySelector('.maps-modal__overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      console.log('🎭 Clic en overlay');
      this.closeMapsModal();
    });
    console.log('✅ Evento overlay vinculado');
  } else {
    console.warn('⚠️ Overlay no encontrado');
  }

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && this.mapsModal.style.display === 'block') {
      console.log('⌨️ Tecla Escape presionada');
      this.closeMapsModal();
    }
  });

  console.log('🎉 Eventos de modal vinculados correctamente');
};

TouristMap.prototype.showMapsModal = function(spotNumber) {
  const modal = document.getElementById(`mapsModal-${spotNumber}`);
  if (!modal) return;
  modal.classList.add('maps-modal--active');
  document.body.style.overflow = 'hidden';
};

TouristMap.prototype.closeMapsModal = function() {
  document.querySelectorAll('.maps-modal').forEach(m => m.classList.remove('maps-modal--active'));
  document.body.style.overflow = '';
  this.removeAllHighlights();
};

TouristMap.prototype.shareLocation = function() {
  if (!this.currentData) return;

  const shareData = {
    title: `${this.currentData.title} - Espinal, Tolima`,
    text: `Descubre ${this.currentData.title}: ${this.currentData.description}`,
    url: window.location.href
  };

  if (navigator.share) {
    navigator.share(shareData).then(() => {
      this.showNotification('Ubicación compartida exitosamente', 'success');
    }).catch((error) => {
      console.log('Error compartiendo:', error);
      this.fallbackShare();
    });
  } else {
    this.fallbackShare();
  }
};

TouristMap.prototype.fallbackShare = function() {
  if (!this.currentData) return;
  
  const text = `Descubre ${this.currentData.title} en el Espinal, Tolima: ${this.currentData.description}`;
  const urls = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.href)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`
  };
  
  // Crear un menú de opciones de compartir
  const shareMenu = document.createElement('div');
  shareMenu.className = 'share-menu';
  shareMenu.innerHTML = `
    <div class="share-menu__overlay"></div>
    <div class="share-menu__content">
      <h3>Compartir ubicación</h3>
      <div class="share-menu__buttons">
        <button onclick="window.open('${urls.whatsapp}', '_blank')" class="share-btn share-btn--whatsapp">📱 WhatsApp</button>
        <button onclick="window.open('${urls.facebook}', '_blank')" class="share-btn share-btn--facebook">📘 Facebook</button>
        <button onclick="window.open('${urls.twitter}', '_blank')" class="share-btn share-btn--twitter">🐦 Twitter</button>
        <button onclick="navigator.clipboard.writeText('${window.location.href}').then(() => { this.closest('.share-menu').remove(); window.touristMap.showNotification('Enlace copiado', 'success'); })" class="share-btn share-btn--copy">📋 Copiar enlace</button>
      </div>
      <button onclick="this.closest('.share-menu').remove()" class="share-menu__close">Cerrar</button>
    </div>
  `;
  
  shareMenu.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  
  shareMenu.querySelector('.share-menu__overlay').style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    cursor: pointer;
  `;
  
  shareMenu.querySelector('.share-menu__content').style.cssText = `
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    text-align: center;
    max-width: 300px;
    width: 90%;
  `;
  
  shareMenu.querySelector('.share-menu__overlay').onclick = () => shareMenu.remove();
  
  document.body.appendChild(shareMenu);
};
