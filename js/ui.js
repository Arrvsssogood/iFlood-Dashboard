/* ============================================================
   iFlood LGU Dashboard - UI Rendering Module
   ============================================================ */

const UI = (function() {

    // ---- DOM Helpers ----
    const $ = (id) => document.getElementById(id);

    // ---- Utility ----
    function statusClass(status) {
        const map = { sos: 'sos', trapped: 'trapped', injured: 'injured', safe: 'safe', rescued: 'rescued' };
        return map[status] || 'safe';
    }

    function priorityLabel(p) {
        return p <= 1 ? 'Critical' : p === 2 ? 'High' : p === 3 ? 'Medium' : 'Low';
    }

    function formatTime() {
        const d = new Date();
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    }

    function icon(name, className = 'app-icon') {
        return Icon.svg(name, className);
    }

    function needLabel(need) {
        const labels = {
            water: 'Water',
            food: 'Food',
            meds: 'Meds',
            pets: 'Pets',
            family: 'Family',
            pickup: 'Pickup'
        };
        return labels[need] || need;
    }

    function demographicLabels(victim) {
        const labels = [];
        if (victim.demographics.elderly) labels.push('Elderly');
        if (victim.demographics.pwd) labels.push('PWD');
        if (victim.demographics.infant) labels.push('Infant');
        if (victim.demographics.pregnant) labels.push('Pregnant');
        return labels;
    }

    // ---- Render: Statistics ----
    function renderStats() {
        const grid = $('statGrid');
        if (!grid) return;

        const s = MOCK.stats;
        grid.innerHTML = `
                <div class="stat-card blue">
                    ${icon('fa-users', 'app-icon stat-icon')}
                    <div class="stat-label">Individuals</div>
                    <div class="stat-value">${s.totalVictims}</div>
                    <div class="stat-change up">${icon('fa-arrow-up')} +${s.victimsToday} today</div>
                </div>
                <div class="stat-card red">
                    ${icon('fa-broadcast-tower', 'app-icon stat-icon')}
                    <div class="stat-label">SOS Active</div>
                    <div class="stat-value">${s.sosActive}</div>
                    <div class="stat-change down">${icon('fa-arrow-down')} ${s.sosChange} from peak</div>
                </div>
                <div class="stat-card green">
                    ${icon('fa-circle-check', 'app-icon stat-icon')}
                    <div class="stat-label">Rescued</div>
                    <div class="stat-value">${s.rescued}</div>
                    <div class="stat-change up">${icon('fa-arrow-up')} +${s.rescuedToday} today</div>
                </div>
                <div class="stat-card cyan">
                    ${icon('fa-satellite-dish', 'app-icon stat-icon')}
                    <div class="stat-label">Connected</div>
                    <div class="stat-value">${s.connected}</div>
                    <div class="stat-change neutral">${icon('fa-minus')} stable</div>
                </div>
            `;
    }

    // ---- Render: Notifications ----
    function renderNotifications(showAll = false) {
        const feed = $('notifFeed');
        if (!feed) return;

        const data = showAll ? MOCK.notifications : MOCK.notifications.slice(0, 4);
        feed.innerHTML = data.map(n => `
                <div class="notif-item is-clickable" data-target-victim-id="${n.targetVictimId || ''}" role="button" tabindex="0">
                    <div class="n-icon ${n.iconClass}">${icon(n.icon)}</div>
                    <div class="n-body">
                        <div class="n-text">${n.text}</div>
                        <div class="n-time">${icon('fa-clock')} ${n.time}</div>
                    </div>
                    <span class="n-priority ${n.priority}">${n.priority}</span>
                </div>
            `).join('');
    }

    // ---- Render: Priority Summary ----
    function renderPrioritySummary() {
        const container = $('prioritySummary');
        if (!container) return;

        const critical = MOCK.victims.filter(v => v.priority === 1).length;
        const medical = MOCK.victims.filter(v => v.status === 'injured' || v.needs.includes('meds')).length;
        const ready = MOCK.victims.filter(v => v.status === 'safe' || v.status === 'rescued').length;

        container.innerHTML = `
            <div class="priority-stat red">
                <span class="priority-stat__value">${critical}</span>
                <span class="priority-stat__label">Critical</span>
            </div>
            <div class="priority-stat yellow">
                <span class="priority-stat__value">${medical}</span>
                <span class="priority-stat__label">Medical</span>
            </div>
            <div class="priority-stat green">
                <span class="priority-stat__value">${ready}</span>
                <span class="priority-stat__label">Ready</span>
            </div>
        `;
    }

    // ---- Render: Victims ----
    function renderVictims(filter = 'all') {
        const list = $('victimList');
        if (!list) return;

        let data = MOCK.victims;
        if (filter !== 'all') {
            data = data.filter(v => v.status === filter);
        }
        data.sort((a, b) => a.priority - b.priority || b.score - a.score);

        list.innerHTML = data.map(v => {
            const victimIcon = v.status === 'sos' ? 'fa-triangle-exclamation' : v.status === 'trapped' ? 'fa-house' : v.status === 'injured' ? 'fa-suitcase-medical' : v.status === 'rescued' ? 'fa-circle-check' : 'fa-shield-halved';
            const needs = v.needs.length ? v.needs : ['pickup'];
            const needsHtml = needs.map(n => `<span class="need-pill">${needLabel(n)}</span>`).join('');
            const demoHtml = demographicLabels(v).map(label => `<span class="demo-pill">${label}</span>`).join('');

            return `
                    <div class="victim-card is-clickable" data-victim-id="${v.id}" data-map-point-id="${v.mapPointId}">
                        <div class="v-main">
                            <div class="v-topline">
                                <div class="v-identity">
                                    <div class="v-avatar priority-${v.priority}">${icon(victimIcon)}</div>
                                    <div class="v-heading">
                                        <div class="v-name">${v.name}</div>
                                        <div class="v-location">${icon('fa-location-dot')} ${v.location}</div>
                                    </div>
                                </div>
                                <div class="v-score">
                                    <span>${v.score}</span>
                                    <small>AI</small>
                                </div>
                            </div>

                            <div class="v-badges">
                                <span class="v-status ${statusClass(v.status)}">${v.status.toUpperCase()}</span>
                                <span class="v-priority priority-${v.priority}">${priorityLabel(v.priority)}</span>
                                ${demoHtml}
                            </div>

                            <div class="v-meta">
                                <span>${icon('fa-birthday-cake')} ${v.age}yr</span>
                                <span>${icon('fa-clock')} ${v.lastComm}</span>
                            </div>

                            <div class="v-needs">${needsHtml}</div>
                            <div class="v-route">${icon('fa-route')} <span>${v.route}</span></div>
                        </div>
                        <div class="v-action">${icon('fa-location-dot')} Map</div>
                    </div>
                `;
        }).join('');
    }

    // ---- Render: Filter Chips ----
    function renderFilterChips(active = 'all') {
        const container = $('filterChips');
        if (!container) return;

        const filters = [
            { value: 'all', label: 'All' },
            { value: 'sos', label: 'SOS' },
            { value: 'trapped', label: 'Trapped' },
            { value: 'injured', label: 'Injured' },
            { value: 'safe', label: 'Safe' },
            { value: 'rescued', label: 'Rescued' },
        ];

        container.innerHTML = filters.map(f =>
            `<button class="chip-filter ${f.value === active ? 'active' : ''}" data-filter="${f.value}">${f.label}</button>`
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
        renderPrioritySummary,
        renderVictims,
        renderFilterChips,
        renderMapStats,
        updateClock,
        statusClass,
        priorityLabel
    };

})();
