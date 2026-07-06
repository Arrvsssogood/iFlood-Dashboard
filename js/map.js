/* ============================================================
   iFlood LGU Dashboard — Map Module
   ============================================================ */

const MapModule = (function() {

    let mapInstance = null;
    let pointIndex = new Map();
    let routeLayer = null;
    const BASE_POINT = [13.6180, 123.1865];

    const COLORS = {
        sos: '#FF4D6A',
        trapped: '#FB8B4A',
        injured: '#FACC15',
        safe: '#34D399',
        rescued: '#4D94FF'
    };

    const CURRENT_LOCATION = {
        label: 'My location'
    };

    const LEGEND_ROWS = [
        { color: 'var(--red)', label: 'SOS / Critical' },
        { color: 'var(--orange)', label: 'Trapped / Blocked' },
        { color: 'var(--yellow)', label: 'Injured / Needs meds' },
        { color: 'var(--green)', label: 'Safe / Ready for pickup' },
        { color: 'var(--blue)', label: 'Rescued / Closed' },
    ];

    function markerHtml(point) {
        const color = COLORS[point.type] || COLORS.safe;
        return `
            <div class="map-pin" style="--pin-color:${color};">
                <i class="fa-solid ${point.icon}"></i>
            </div>
        `;
    }

    function popupHtml(point) {
        return `
            <div class="map-popup">
                <div class="map-popup__title">${point.title}</div>
                <div class="map-popup__meta">${point.details}</div>
                <div class="map-popup__route"><i class="fa-solid fa-route"></i> ${point.route}</div>
            </div>
        `;
    }

    function init(containerId) {
        if (mapInstance) return mapInstance;

        const container = document.getElementById(containerId);
        if (!container) return null;

        mapInstance = L.map(containerId, {
            zoomControl: false,
            attributionControl: false,
            center: BASE_POINT,
            zoom: 15
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19
        }).addTo(mapInstance);

        addMarkers(MOCK.mapPoints);

        L.circle(BASE_POINT, {
            radius: 140,
            color: '#4D94FF',
            weight: 1,
            dashArray: '6,6',
            fill: false,
            opacity: 0.45
        }).addTo(mapInstance);

        addCenterLocationMarker();

        buildLegend();

        return mapInstance;
    }

    function addMarkers(points) {
        if (!mapInstance) return;

        pointIndex.clear();

        points.forEach(point => {
            const color = COLORS[point.type] || COLORS.safe;
            const icon = L.divIcon({
                className: 'map-div-icon',
                html: markerHtml(point),
                iconSize: [28, 28],
                iconAnchor: [14, 14],
                popupAnchor: [0, -14]
            });

            const marker = L.marker([point.lat, point.lng], { icon })
                .bindPopup(popupHtml(point))
                .addTo(mapInstance);

            marker.on('click', () => focusPoint(point.id, true));
            pointIndex.set(String(point.id), { point, marker, color });
        });
    }

    function addCenterLocationMarker() {
        if (!mapInstance) return;

        L.circleMarker(BASE_POINT, {
            radius: 10,
            color: '#4D94FF',
            weight: 2,
            fillColor: '#4D94FF',
            fillOpacity: 0.18
        }).addTo(mapInstance).bindTooltip(CURRENT_LOCATION.label, {
            permanent: true,
            direction: 'top',
            offset: [0, -8],
            className: 'location-tooltip'
        });

        const labelEl = document.getElementById('mapLocationLabel');
        if (labelEl) {
            labelEl.textContent = 'My location: centered on the map';
        }
    }

    function focusPoint(pointId, openPopup = true) {
        if (!mapInstance) return;

        const entry = pointIndex.get(String(pointId));
        if (!entry) return;

        const { point, marker, color } = entry;

        if (routeLayer) {
            routeLayer.remove();
            routeLayer = null;
        }

        routeLayer = L.polyline([BASE_POINT, [point.lat, point.lng]], {
            color,
            weight: 3,
            opacity: 0.9,
            dashArray: '8,8'
        }).addTo(mapInstance);

        mapInstance.fitBounds(routeLayer.getBounds().pad(0.28), {
            animate: true,
            duration: 0.35
        });

        if (openPopup) {
            marker.openPopup();
        }
    }

    function buildLegend() {
        const container = document.getElementById('mapLegend');
        if (!container) return;

        container.innerHTML = LEGEND_ROWS.map(row => `
                <div class="row">
                    <span class="dot" style="background:${row.color};"></span>
                    ${row.label}
                </div>
            `).join('');
    }

    function invalidateSize() {
        if (mapInstance) {
            setTimeout(() => mapInstance.invalidateSize(), 100);
        }
    }

    function toggleLegend() {
        const legend = document.getElementById('mapLegend');
        if (legend) {
            legend.style.display = legend.style.display === 'none' ? 'block' : 'none';
        }
    }

    return {
        init,
        invalidateSize,
        toggleLegend,
        focusPoint,
        getInstance: () => mapInstance
    };

})();
