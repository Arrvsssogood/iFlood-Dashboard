/* ============================================================
   iFlood LGU Dashboard — Application Controller
   ============================================================ */

const App = (function() {

    // ---- DOM Refs ----
    const $ = (id) => document.getElementById(id);
    const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    let currentTab = 'panel-overview';
    let notifExpanded = false;
    let initialized = false;

    // ---- Tab Switching ----
    function switchTab(tabId) {
        // Hide all panels
        qsa('.tab-panel').forEach(el => el.classList.remove('active'));

        // Show target
        const panel = $(tabId);
        if (panel) panel.classList.add('active');

        // Update nav
        qsa('.nav-item').forEach(el => el.classList.remove('active'));
        const navBtn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
        if (navBtn) navBtn.classList.add('active');

        currentTab = tabId;

        // Lazy init map
        if (tabId === 'panel-map') {
            setTimeout(() => {
                if (!MapModule.getInstance()) {
                    MapModule.init('map');
                }
                MapModule.invalidateSize();
            }, 100);
        }

        // Scroll to top
        const content = document.getElementById('mainContent');
        if (content) content.scrollTop = 0;
    }

    // ---- Notification Toggle ----
    function toggleNotifications() {
        notifExpanded = !notifExpanded;
        UI.renderNotifications(notifExpanded);

        const badge = document.querySelector('.notif-btn .badge');
        if (badge) {
            badge.style.display = notifExpanded ? 'none' : 'flex';
        }

        const toggle = document.getElementById('notifToggle');
        if (toggle) {
            toggle.textContent = notifExpanded ? 'Collapse' : 'View all';
        }
    }

    // ---- Notification Bell Action ----
    function reviewActiveAlerts() {
        if (currentTab !== 'panel-overview') {
            switchTab('panel-overview');
        }

        notifExpanded = true;
        UI.renderNotifications(true);

        const badge = document.querySelector('.notif-btn .badge');
        if (badge) {
            badge.style.display = 'none';
        }

        const toggle = document.getElementById('notifToggle');
        if (toggle) {
            toggle.textContent = 'Collapse';
        }

        setTimeout(() => {
            const content = document.getElementById('mainContent');
            const feed = document.getElementById('notifFeed');
            if (content && feed) {
                content.scrollTop = Math.max(0, feed.offsetTop - 12);
            }

            const firstAlert = document.querySelector('.notif-item[data-target-victim-id]');
            if (firstAlert) {
                firstAlert.classList.add('is-highlighted');
                setTimeout(() => firstAlert.classList.remove('is-highlighted'), 1200);
            }
        }, 80);
    }

    // ---- Map Legend Toggle ----
    function toggleMapLegend() {
        MapModule.toggleLegend();
    }

    // ---- Map Focus Helper ----
    function openMapTarget(targetId) {
        if (!targetId) return;

        switchTab('panel-map');

        setTimeout(() => {
            if (!MapModule.getInstance()) {
                MapModule.init('map');
            }
            MapModule.focusPoint(targetId);
        }, 150);
    }

    // ---- Filter Chip Handler ----
    function setupFilterChips() {
        const container = document.getElementById('filterChips');
        if (!container) return;

        container.addEventListener('click', function(e) {
            const chip = e.target.closest('.chip-filter');
            if (!chip) return;

            const filter = chip.dataset.filter;
            // Update active style
            qsa('.chip-filter', container).forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            UI.renderVictims(filter);
        });
    }

    // ---- Bottom Nav ----
    function setupBottomNav() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const tab = this.dataset.tab;
                if (tab) switchTab(tab);
            });
        });
    }

    // ---- Notification Bell ----
    function setupNotificationBell() {
        const bell = document.getElementById('notifBell');
        if (bell) {
            bell.addEventListener('click', reviewActiveAlerts);
        }

        const toggle = document.getElementById('notifToggle');
        if (toggle) {
            toggle.addEventListener('click', toggleNotifications);
        }
    }

    // ---- Alert Feed Clicks ----
    function setupNotificationFeed() {
        const feed = document.getElementById('notifFeed');
        if (!feed) return;

        feed.addEventListener('click', function(e) {
            const item = e.target.closest('.notif-item');
            if (!item) return;

            const targetId = item.dataset.targetVictimId;
            if (targetId) {
                openMapTarget(targetId);
            }
        });
    }

    // ---- Victim Card Clicks ----
    function setupVictimListClicks() {
        const list = document.getElementById('victimList');
        if (!list) return;

        list.addEventListener('click', function(e) {
            const card = e.target.closest('.victim-card');
            if (!card) return;

            const targetId = card.dataset.mapPointId || card.dataset.victimId;
            if (targetId) {
                openMapTarget(targetId);
            }
        });
    }

    // ---- Map Legend Toggle Button ----
    function setupMapLegendToggle() {
        const btn = document.getElementById('mapLegendToggle');
        if (btn) {
            btn.addEventListener('click', toggleMapLegend);
        }
    }

    // ---- Clock ----
    function startClock() {
        UI.updateClock();
        setInterval(UI.updateClock, 30000);
    }

    // ---- Init ----
    function init() {
        if (initialized) return;
        initialized = true;

        // Render all UI
        UI.renderStats();
        UI.renderNotifications(false);
        UI.renderPrioritySummary();
        UI.renderVictims('all');
        UI.renderFilterChips('all');
        UI.renderMapStats();

        // Setup event listeners
        setupFilterChips();
        setupBottomNav();
        setupNotificationBell();
        setupNotificationFeed();
        setupVictimListClicks();
        setupMapLegendToggle();
        startClock();

        // Init map if overview tab is active (map tab not active initially)
        // Map will init when tab is switched to map

        console.log('🚀 iFlood LGU Dashboard initialized');
    }

    // ---- Public API ----
    return {
        init,
        switchTab,
        toggleNotifications,
        reviewActiveAlerts,
        toggleMapLegend
    };

})();

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', App.init);

// Also if DOM already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', App.init);
} else {
    App.init();
}
