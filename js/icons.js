/* ============================================================
   iFlood LGU Dashboard - Local SVG Icons
   ============================================================ */

const Icon = (function() {
    const paths = {
        'arrow-down': 'M12 5v14m0 0-6-6m6 6 6-6',
        'arrow-up': 'M12 19V5m0 0-6 6m6-6 6 6',
        'bell': 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20a2 2 0 0 0 4 0',
        'birthday-cake': 'M7 21h10a3 3 0 0 0 3-3v-5H4v5a3 3 0 0 0 3 3Zm-3-8c1.2 0 1.2-1 2.4-1s1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1M8 8V5m4 3V5m4 3V5',
        'bolt': 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
        'briefcase-medical': 'M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1m-9 0h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm7 5v6m-3-3h6',
        'broadcast-tower': 'M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 0v11m-4 0h8M6.3 12.7a8 8 0 0 1 0-9.4m11.4 0a8 8 0 0 1 0 9.4',
        'child': 'M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2v12m-5-8 5-3 5 3M9 21l3-7 3 7',
        'circle-check': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-13-1 3 3 5-6',
        'circle-info': 'M12 17v-5m0-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
        'clock': 'M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
        'droplet': 'M12 2s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12Z',
        'heart-pulse': 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l3-3M3 13h4l2-4 4 8 2-4h6',
        'house': 'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z',
        'life-ring': 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-6.4-6.1-2.1 3.7m-1 4.8-2.1 3.7m8.7-3.5-3.7-2.1m-4.8-1-3.7-2.1M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
        'location-dot': 'M12 21s7-5.3 7-12a7 7 0 1 0-14 0c0 6.7 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
        'minus': 'M5 12h14',
        'paw': 'M8 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6.5 17.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5c0 2-1.5 3.5-3.3 2.5a4.2 4.2 0 0 0-4.4 0c-1.8 1-3.3-.5-3.3-2.5Z',
        'route': 'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 16h3c3 0 4-2 4-4s1-4 5-4',
        'satellite-dish': 'M4 10a10 10 0 0 1 10 10M4 14a6 6 0 0 1 6 6M4 18a2 2 0 0 1 2 2M12 4l8 8',
        'shield-halved': 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm0-17v14',
        'suitcase-medical': 'M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1m-9 0h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm7 5v6m-3-3h6',
        'triangle-exclamation': 'M12 3 2 21h20L12 3Zm0 6v5m0 3h.01',
        'users': 'M16 11a4 4 0 1 0-3.95-4.63A4 4 0 0 0 16 11Zm-8 1a3 3 0 1 0-2.95-3.52A3 3 0 0 0 8 12Zm0 2c-3.33 0-6 1.72-6 4v1h8v-1c0-.98.3-1.88.8-2.64A8 8 0 0 0 8 14Zm8 0c-1.6 0-3 .39-4.1 1.02A5.99 5.99 0 0 1 14 19v1h8v-1c0-2.28-2.67-4-6-4Z',
        'utensils': 'M4 3v7a3 3 0 0 0 3 3v8m0-18v6m3-6v6m7-6v18m0-18c2.5 1.5 3 4 3 7 0 2-1.5 3-3 3'
    };

    function normalize(name) {
        const match = String(name || '').match(/fa-([a-z0-9-]+)/);
        return match ? match[1] : 'circle-info';
    }

    function svg(name, className = 'app-icon') {
        const key = normalize(name);
        const path = paths[key] || paths['circle-info'];
        return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"></path></svg>`;
    }

    return { svg };
})();
