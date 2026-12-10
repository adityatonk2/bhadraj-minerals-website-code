/* ============================================
   PREMIUM WORLD MAP IMPLEMENTATION
   Interactive Location Markers System
   ============================================ */

// Initialize World Map on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    const mapImage = document.getElementById('worldMapImage');

    if (!mapImage) return;

    const startMap = function() {
        requestAnimationFrame(function() {
            positionMapMarkers();
            animateMarkersOnLoad();
            initMapInteractions();
            initMapZoom();
            observeMapSize();
        });
    };

    if (mapImage.complete && mapImage.naturalWidth > 0) {
        if (typeof mapImage.decode === 'function') {
            mapImage.decode().then(startMap).catch(startMap);
        } else {
            startMap();
        }
    } else {
        mapImage.addEventListener('load', startMap, { once: true });
        mapImage.addEventListener('error', function() {
            console.warn('World map image failed to load; marker placement was skipped.');
        }, { once: true });
    }
});

function initializeMap() {
    positionMapMarkers();
    animateMarkersOnLoad();
    initMapInteractions();
    initMapZoom();
    observeMapSize();
}

// Exact Robinson projection used by the Simplemaps 2000 x 857 world.svg.
// The SVG is a crop of the original 1.97165551906973 aspect-ratio canvas, so
// latitude is projected against that virtual canvas before being normalized
// to the visible 857px SVG viewport. These are the projection's native AA/BB
// coefficient tables at five-degree intervals.
const ROBINSON_SVG_WIDTH = 2000;
const ROBINSON_SVG_HEIGHT = 857;
const ROBINSON_ASPECT_RATIO = 1.97165551906973;
const ROBINSON_RADIUS_DIVISOR = 5.332539516;
const ROBINSON_AA = [
    0.8487, 0.84751182, 0.84479598, 0.840213, 0.83359314,
    0.8257851, 0.814752, 0.80006949, 0.78216192, 0.76060494,
    0.73658673, 0.7086645, 0.67777182, 0.64475739, 0.60987582,
    0.57134484, 0.52729731, 0.48562614, 0.45167814
];
const ROBINSON_BB = [
    0, 0.0838426, 0.1676852, 0.2515278, 0.3353704,
    0.419213, 0.5030556, 0.5868982, 0.67182264, 0.75336633,
    0.83518048, 0.91537187, 0.99339958, 1.06872269, 1.14066505,
    1.20841528, 1.27035062, 1.31998003, 1.3523
];

function projectRobinson(lon, lat) {
    const clampedLon = Math.max(-180, Math.min(180, lon));
    const clampedLat = Math.max(-90, Math.min(90, lat));
    const absoluteLatitude = Math.abs(clampedLat);
    const lowIndex = Math.min(17, Math.floor(absoluteLatitude / 5));
    const highIndex = lowIndex + 1;
    const ratio = absoluteLatitude === 90 ? 1 : (absoluteLatitude - (lowIndex * 5)) / 5;
    const aa = ROBINSON_AA[lowIndex] + ((ROBINSON_AA[highIndex] - ROBINSON_AA[lowIndex]) * ratio);
    const bb = ROBINSON_BB[lowIndex] + ((ROBINSON_BB[highIndex] - ROBINSON_BB[lowIndex]) * ratio);
    const earthRadius = ROBINSON_SVG_WIDTH / ROBINSON_RADIUS_DIVISOR;
    const virtualHeight = ROBINSON_SVG_WIDTH / ROBINSON_ASPECT_RATIO;
    const projectedX = (ROBINSON_SVG_WIDTH / 2) + (aa * clampedLon * (Math.PI / 180) * earthRadius);
    const projectedY = (virtualHeight / 2) - (bb * Math.sign(clampedLat) * earthRadius);

    return {
        x: projectedX / ROBINSON_SVG_WIDTH,
        y: projectedY / ROBINSON_SVG_HEIGHT
    };
}

// ===== LOAD AND INJECT WORLD MAP SVG =====
// NOTE: SVG is now embedded directly in index.html, so this function is not needed
// Keeping it here for reference if you want to use external SVG file later
/*
function initWorldMap() {
    const mapContainer = document.getElementById('worldMapSvg');
    if (!mapContainer) return;
    
    // Use XMLHttpRequest for better local file support
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../img/world.svg', true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200 || xhr.status === 0) { // 0 for local files
                mapContainer.innerHTML = xhr.responseText;
                
                // Position markers after SVG is loaded
                setTimeout(() => {
                    positionMapMarkers();
                    animateMarkersOnLoad();
                }, 100);
            } else {
                console.error('Error loading world map:', xhr.status);
                loadFallbackMap(mapContainer);
            }
        }
    };
    xhr.onerror = function() {
        console.error('Error loading world map');
        loadFallbackMap(mapContainer);
    };
    xhr.send();
}

// ===== FALLBACK MAP WITH SIMPLE WORLD OUTLINE =====
function loadFallbackMap(container) {
    // Simple world map SVG as fallback
    container.innerHTML = `
        <svg viewBox="0 0 2000 857" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
            <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#e8f0ed;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#d4e6df;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="2000" height="857" fill="url(#mapGradient)" rx="20"/>
            <g fill="none" stroke="#7FA69B" stroke-width="2" opacity="0.3">
                <ellipse cx="500" cy="400" rx="250" ry="180"/>
                <ellipse cx="1000" cy="350" rx="300" ry="200"/>
                <ellipse cx="1500" cy="450" rx="200" ry="150"/>
                <path d="M 300 200 Q 400 150 500 200 T 700 200" stroke-linecap="round"/>
                <path d="M 800 300 Q 900 250 1000 300 T 1200 300" stroke-linecap="round"/>
                <path d="M 1300 400 Q 1400 350 1500 400 T 1700 400" stroke-linecap="round"/>
            </g>
            <text x="1000" y="428" text-anchor="middle" fill="#7FA69B" font-size="24" font-weight="600" opacity="0.5">
                20 Microns Global Network
            </text>
        </svg>
    `;
    
    // Still position markers
    setTimeout(() => {
        positionMapMarkers();
        animateMarkersOnLoad();
    }, 100);
}
*/

// ===== POSITION MARKERS BASED ON COORDINATES =====
function positionMapMarkers() {
    const markers = document.querySelectorAll('.location-marker');
    const markerOverlay = document.querySelector('.map-markers-overlay');
    const mapImage = document.getElementById('worldMapImage');

    if (!markerOverlay || !mapImage || !mapImage.offsetWidth || !mapImage.offsetHeight || !markers.length) return;
    
    markers.forEach(marker => {
        // data-x/data-y keeps older static templates compatible with the PHP map.
        const lon = Number.parseFloat(marker.dataset.lng ?? marker.dataset.x);
        const lat = Number.parseFloat(marker.dataset.lat ?? marker.dataset.y);
        if (!Number.isFinite(lon) || !Number.isFinite(lat) || lon < -180 || lon > 180 || lat < -90 || lat > 90) {
            marker.hidden = true;
            return;
        }

        const projected = projectRobinson(lon, lat);
        marker.hidden = false;
        marker.style.left = (projected.x * 100).toFixed(6) + '%';
        marker.style.top = (projected.y * 100).toFixed(6) + '%';
    });
}

let mapResizeObserver;
function observeMapSize() {
    const mapZoomable = document.getElementById('mapZoomable');
    if (!mapZoomable || mapResizeObserver || typeof ResizeObserver === 'undefined') return;

    mapResizeObserver = new ResizeObserver(function() {
        positionMapMarkers();
    });
    mapResizeObserver.observe(mapZoomable);
}

// ===== ANIMATE MARKERS ON LOAD =====
function animateMarkersOnLoad() {
    const markers = document.querySelectorAll('.location-marker');
    
    markers.forEach((marker, index) => {
        if (marker.dataset.animated === 'true') return;
        marker.dataset.animated = 'true';

        const pin = marker.querySelector('.marker-pin');
        if (!pin || typeof pin.animate !== 'function') return;
        pin.animate([
            { opacity: 0, transform: 'scale(0)' },
            { opacity: 1, transform: 'scale(1)' }
        ], {
            duration: 500,
            delay: index * 60,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            fill: 'backwards'
        });
    });
}

// ===== MAP INTERACTIONS =====
function initMapInteractions() {
    const mapRoot = document.getElementById('mapZoomable');
    if (!mapRoot || mapRoot.dataset.interactionsReady === 'true') return;
    mapRoot.dataset.interactionsReady = 'true';

    const legendItems = document.querySelectorAll('.legend-item-premium, .legend-card-creative');
    const markers = document.querySelectorAll('.location-marker');
    
    // Legend item click - Filter markers by type
    legendItems.forEach(legendItem => {
        legendItem.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            
            // Toggle active state
            const isActive = this.classList.contains('active');
            
            if (isActive) {
                // Remove filter - show all markers
                this.classList.remove('active');
                markers.forEach(marker => {
                    marker.style.opacity = '1';
                    marker.style.pointerEvents = 'all';
                    marker.classList.remove('highlighted');
                    marker.style.zIndex = '10';
                });
            } else {
                // Remove active from all legend items
                legendItems.forEach(item => item.classList.remove('active'));
                
                // Add active to clicked item
                this.classList.add('active');
                
                // Filter markers - highlight matching, dim others
                markers.forEach(marker => {
                    const markerType = marker.getAttribute('data-location');
                    
                    if (markerType === type) {
                        marker.style.opacity = '1';
                        marker.style.pointerEvents = 'all';
                        marker.classList.add('highlighted');
                        marker.style.zIndex = '100';
                    } else {
                        marker.style.opacity = '0.15';
                        marker.style.pointerEvents = 'none';
                        marker.classList.remove('highlighted');
                        marker.style.zIndex = '5';
                    }
                });
            }
        });
        
        // Hover effect - highlight matching markers
        legendItem.addEventListener('mouseenter', function() {
            const type = this.getAttribute('data-type');
            
            markers.forEach(marker => {
                const markerType = marker.getAttribute('data-location');
                
                if (markerType === type) {
                    marker.classList.add('legend-hover');
                }
            });
        });
        
        legendItem.addEventListener('mouseleave', function() {
            markers.forEach(marker => {
                marker.classList.remove('legend-hover');
            });
        });
    });
    
    function closeMarkerLabels(exceptMarker) {
        markers.forEach(marker => {
            if (marker !== exceptMarker) {
                marker.classList.remove('is-open');
                marker.setAttribute('aria-expanded', 'false');
            }
        });
    }

    function toggleMarkerLabel(marker) {
        const shouldOpen = !marker.classList.contains('is-open');
        closeMarkerLabels(marker);
        marker.classList.toggle('is-open', shouldOpen);
        marker.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    }

    // Marker click/keyboard - show the location name until dismissed.
    markers.forEach(marker => {
        marker.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMarkerLabel(this);
            createRipple(this, e);
        });

        marker.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                toggleMarkerLabel(this);
            }
        });
    });

    document.addEventListener('click', function() {
        closeMarkerLabels();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeMarkerLabels();
    });
}

// ===== CREATE RIPPLE EFFECT ON MARKER CLICK =====
function createRipple(marker, event) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '60px';
    ripple.style.height = '60px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(56, 189, 248, 0.3)';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1';
    
    marker.appendChild(ripple);
    
    requestAnimationFrame(() => {
        ripple.style.transition = 'all 0.6s ease-out';
        ripple.style.transform = 'translate(-50%, -50%) scale(2)';
        ripple.style.opacity = '0';
    });
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== RESPONSIVE REPOSITIONING =====
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        positionMapMarkers();
    }, 250);
});

// ===== ZOOM FUNCTIONALITY =====
function initMapZoom() {
    const zoomInBtn = document.getElementById('mapZoomIn');
    const zoomOutBtn = document.getElementById('mapZoomOut');
    const zoomResetBtn = document.getElementById('mapZoomReset');
    const mapZoomable = document.getElementById('mapZoomable');
    const mapWrapper = document.getElementById('mapWrapperCreative');
    
    if (!mapZoomable || !mapWrapper || mapZoomable.dataset.zoomReady === 'true') return;
    mapZoomable.dataset.zoomReady = 'true';
    
    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let isDragging = false;
    let startX, startY;
    const minScale = 1;
    const maxScale = 4;
    const scaleStep = 0.5;
    
    // Scale markers inversely when zooming
    function updateMarkerScale() {
        const markers = document.querySelectorAll('.location-marker');
        const markerScale = 1 / scale; // Inverse scale
        
        markers.forEach(marker => {
            marker.style.transform = `translate(-50%, -50%) scale(${markerScale})`;
        });
    }
    
    function updateTransform() {
        mapZoomable.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
        
        // Update marker sizes inversely
        updateMarkerScale();
        
        if (scale > 1) {
            mapZoomable.classList.add('zoomed');
        } else {
            mapZoomable.classList.remove('zoomed');
        }
    }
    
    function constrainTranslation() {
        const wrapperRect = mapWrapper.getBoundingClientRect();
        const maxTranslateX = (wrapperRect.width * (scale - 1)) / 2;
        const maxTranslateY = (wrapperRect.height * (scale - 1)) / 2;
        
        translateX = Math.max(-maxTranslateX, Math.min(maxTranslateX, translateX));
        translateY = Math.max(-maxTranslateY, Math.min(maxTranslateY, translateY));
    }
    
    // Zoom In
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function() {
            if (scale < maxScale) {
                scale = Math.min(scale + scaleStep, maxScale);
                constrainTranslation();
                updateTransform();
            }
        });
    }
    
    // Zoom Out
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function() {
            if (scale > minScale) {
                scale = Math.max(scale - scaleStep, minScale);
                if (scale === 1) {
                    translateX = 0;
                    translateY = 0;
                }
                constrainTranslation();
                updateTransform();
            }
        });
    }
    
    // Reset Zoom
    if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', function() {
            scale = 1;
            translateX = 0;
            translateY = 0;
            updateTransform();
        });
    }
    
    // Mouse wheel zoom
    mapWrapper.addEventListener('wheel', function(e) {
        e.preventDefault();
        
        if (e.deltaY < 0) {
            // Zoom in
            if (scale < maxScale) {
                scale = Math.min(scale + 0.2, maxScale);
            }
        } else {
            // Zoom out
            if (scale > minScale) {
                scale = Math.max(scale - 0.2, minScale);
                if (scale === 1) {
                    translateX = 0;
                    translateY = 0;
                }
            }
        }
        constrainTranslation();
        updateTransform();
    }, { passive: false });
    
    // Pan/Drag functionality
    mapZoomable.addEventListener('mousedown', function(e) {
        if (scale > 1) {
            isDragging = true;
            startX = e.clientX - translateX;
            startY = e.clientY - translateY;
            mapZoomable.style.cursor = 'grabbing';
        }
    });
    
    document.addEventListener('mousemove', function(e) {
        if (isDragging && scale > 1) {
            translateX = e.clientX - startX;
            translateY = e.clientY - startY;
            constrainTranslation();
            updateTransform();
        }
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
        if (mapZoomable) {
            mapZoomable.style.cursor = scale > 1 ? 'grab' : 'default';
        }
    });
    
    // Touch support for mobile
    let touchStartX, touchStartY;
    
    mapZoomable.addEventListener('touchstart', function(e) {
        if (scale > 1 && e.touches.length === 1) {
            touchStartX = e.touches[0].clientX - translateX;
            touchStartY = e.touches[0].clientY - translateY;
        }
    }, { passive: true });
    
    mapZoomable.addEventListener('touchmove', function(e) {
        if (scale > 1 && e.touches.length === 1) {
            e.preventDefault();
            translateX = e.touches[0].clientX - touchStartX;
            translateY = e.touches[0].clientY - touchStartY;
            constrainTranslation();
            updateTransform();
        }
    }, { passive: false });
}

// ===== EXPORT FUNCTIONS FOR EXTERNAL USE =====
if (typeof window !== 'undefined') {
    window.WorldMap = {
        reposition: positionMapMarkers,
        animateMarkers: animateMarkersOnLoad,
        initZoom: initMapZoom
    };
}
