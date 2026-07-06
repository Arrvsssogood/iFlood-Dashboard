/* ============================================================
   iFlood LGU Dashboard — UI Rendering Module
   ============================================================ */

const UI = (function() {

    // ---- DOM Helpers ----
    const $ = (id) => document.getElementById(id);

    // ---- Utility ----
    function statusClass(status) {
        const map = { sos: 'sos', trapped: 'trapped', injured: 'injured', safe: 'safe', rescued: 'rescued' };
        return map[status] || 'safe';
    }

    // Returns structural classes matching setup requirements
    function getStatusIcon(status) {
        const map = {
            sos: 'fa-triangle-exclamation',
            trapped: 'fa-house',
            injured: 'fa-suitcase-medical',
            safe: 'fa-shield-halved',
            rescued: 'fa-circle-check'
        };
        return map[status] || 'fa-user';
    }

    function priorityLabel(p) {
        return p <= 1 ? 'Critical' : p === 2 ? 'High' : p === 3 ? 'Medium' : 'Low';
    }

    function formatTime() {
        const d = new Date();
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    }

    // ---- Render: Statistics ----
    function renderStats() {
        const grid = $('statGrid');
        if (!grid) return;

        const s = MOCK.stats;
        grid.innerHTML = `
                <div class="stat-card blue">
                    <i class="fa-solid fa-users stat-icon"></i>
                    <div class="stat-label">Total Victims</div>
                    <div class="stat-value">${s.totalVictims}</div>
                    <div class="stat-change up"><i class="fa-solid fa-arrow-up"></i> Live updates</div>
                </div>
                <div class="stat-card red">
                    <i class="fa-solid ${s.icon} stat-icon"></i>
                    <div class="stat-label">SOS Active</div>
                    <div class="stat-value">${s.sosActive}</div>
                    <div class="stat-change down"><i class="fa-solid fa-arrow-down"></i> ${s.sosChange} from last hr</div>
                </div>
            `;
    }

    // ---- Render: Notifications Feed ----
    function renderNotifications(isExpanded = false) {
        const container = $('notifFeed');
        if (!container) return;

        const list = isExpanded ? MOCK.notifications : MOCK.notifications.slice(0, 3);

        container.innerHTML = list.map(n => `
                <div class="notif-item ${n.priority === 'high' ? 'unread' : ''}" data-victim-id="${n.targetVictimId || ''}">
                    <div class="notif-icon-box ${n.iconClass || 'blue'}">
                        <i class="fa-solid ${n.icon}"></i>
                    </div>
                    <div class="notif-details">
                        <p>${n.text}</p>
                        <span class="time">${n.time}</span>
                    </div>
                </div>
            `).join('');
    }

    // ---- Render: Victim List cards ----
    function renderVictims(filterStatus = 'all') {
        const container = $('victimList');
        if (!container) return;

        let filtered = MOCK.victims;
        if (filterStatus !== 'all') {
            filtered = MOCK.victims.filter(v => v.status === filterStatus);
        }

        // Sort by priority score descending
        filtered.sort((a, b) => b.score - a.score);

        if (filtered.length === 0) {
            container.innerHTML = `<div class="empty-state">No records found matching filter.</div>`;
            return;
        }

        container.innerHTML = filtered.map(v => {
            const sClass = statusClass(v.status);
            const pLabel = priorityLabel(v.priority);
            const statusIcon = getStatusIcon(v.status);

            const tagsHtml = Object.entries(v.demographics)
                .filter(([_, active]) => active)
                .map(([key]) => `<span class="demo-tag">${key.toUpperCase()}</span>`)
                .join('');

            const needsHtml = v.needs.map(n => `<span class="need-chip">${n}</span>`).join('');

            return `
                    <div class="victim-card priority-${v.priority}" data-point-id="${v.mapPointId}">
                        <div class="v-header">
                            <div class="v-identity">
                                <span class="v-status-dot ${sClass}"><i class="fa-solid ${statusIcon}"></i></span>
                                <div>
                                    <h4>${v.name}</h4>
                                    <span class="v-meta">Age ${v.age} · ${v.gender} · Last signal ${v.lastComm}</span>
                                </div>
                            </div>
                            <div class="v-score-badge">
                                <span class="score">${v.score}</span>
                                <span class="lbl">AI Priority</span>
                            </div>
                        </div>

                        <div class="v-tags-row">
                            ${tagsHtml}
                        </div>

                        <div class="v-body">
                            <div class="info-line">
                                <i class="fa-solid fa-location-dot"></i> <span>${v.location}</span>
                            </div>
                            <div class="info-line">
                                <i class="fa-solid fa-route"></i> <span class="text-truncate">${v.route}</span>
                            </div>
                        </div>

                        <div class="v-footer">
                            <div class="needs-row">${needsHtml}</div>
                            <span class="p-badge p-${v.priority}">${pLabel}</span>
                        </div>
                    </div>
                `;
        }).join('');
    }

    // ---- Render: Filtering System Chips ----
    function renderFilterChips(activeFilter = 'all') {
        const container = $('filterChips');
        if (!container) return;

        const filters = [
            { label: 'All Cases', value: 'all' },
            { label: 'SOS', value: 'sos' },
            { label: 'Trapped', value: 'trapped' },
            { label: 'Injured', value: 'injured' },
            { label: 'Safe', value: 'safe' }
        ];

        container.innerHTML = filters.map(f =>
            `<button class="chip ${activeFilter === f.value ? 'active' : ''}" data-filter="${f.value}">${f.label}</button>`
        ).join('');
    }

    // ---- Render: Map Stats ----
    function renderMapStats() {
        const container = $('mapStats');
        if (!container) return;

        const critical = MOCK.victims.filter(v => v.priority === 1).length;
        const active = MOCK.victims.filter(v => v.priority === 2).length;
        const cleared = MOCK.victims.filter(v => v.status === 'safe' || v.status === 'rescued').length;
        container.innerHTML = `
                <div class="map-stat">
                    <div class="value red">${critical}</div>
                    <div class="label">Critical</div>
                </div>
                <div class="map-stat">
                    <div class="value cyan">${active}</div>
                    <div class="label">High</div>
                </div>
                <div class="map-stat">
                    <div class="value green">${cleared}</div>
                    <div class="label">Cleared</div>
                </div>
            `;
    }

    // ---- Update Clock ----
    function updateClock() {
        const el = document.getElementById('statusTime');
        if (el) el.textContent = formatTime();
    }

    // ---- Public API ----
    return {
        renderStats,
        renderNotifications,
        renderVictims,
        renderFilterChips,
        renderMapStats,
        updateClock
    };

})();