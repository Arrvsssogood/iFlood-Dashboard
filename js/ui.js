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
                    <div class="stat-change up"><i class="fa-solid fa-arrow-up"></i> +${s.victimsToday} today</div>
                </div>
                <div class="stat-card red">
                    <i class="fa-solid fa-broadcast-tower stat-icon"></i>
                    <div class="stat-label">SOS Active</div>
                    <div class="stat-value">${s.sosActive}</div>
                    <div class="stat-change down"><i class="fa-solid fa-arrow-down"></i> ${s.sosChange} from peak</div>
                </div>
                <div class="stat-card green">
                    <i class="fa-solid fa-circle-check stat-icon"></i>
                    <div class="stat-label">Rescued</div>
                    <div class="stat-value">${s.rescued}</div>
                    <div class="stat-change up"><i class="fa-solid fa-arrow-up"></i> +${s.rescuedToday} today</div>
                </div>
                <div class="stat-card cyan">
                    <i class="fa-solid fa-satellite-dish stat-icon"></i>
                    <div class="stat-label">Connected</div>
                    <div class="stat-value">${s.connected}</div>
                    <div class="stat-change neutral"><i class="fa-solid fa-minus"></i> stable</div>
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
                    <div class="n-icon ${n.iconClass}"><i class="${n.icon}"></i></div>
                    <div class="n-body">
                        <div class="n-text">${n.text}</div>
                        <div class="n-time"><i class="fa-regular fa-clock"></i> ${n.time}</div>
                    </div>
                    <span class="n-priority ${n.priority}">${n.priority}</span>
                </div>
            `).join('');
    }

    // ---- Render: Victims ----
    function renderVictims(filter = 'all') {
        const list = $('victimList');
        if (!list) return;

        let data = MOCK.victims;
        if (filter !== 'all') {
            data = data.filter(v => v.status === filter);
        }
        data.sort((a, b) => a.priority - b.priority);

        list.innerHTML = data.map(v => {
            const victimIcon = v.status === 'sos' ? 'fa-triangle-exclamation' : v.status === 'trapped' ? 'fa-house' : v.status === 'injured' ? 'fa-suitcase-medical' : v.status === 'rescued' ? 'fa-circle-check' : 'fa-shield-halved';
            const needsHtml = ['water', 'food', 'meds', 'pets', 'family']
                .map(n => `<i class="fa-solid ${n === 'water' ? 'fa-droplet' : n === 'food' ? 'fa-utensils' : n === 'meds' ? 'fa-briefcase-medical' : n === 'pets' ? 'fa-paw' : 'fa-users'} ${v.needs.includes(n) ? 'active' : ''}"></i>`)
                .join('');
            const demo = [];
            if (v.demographics.elderly) demo.push('👴');
            if (v.demographics.pwd) demo.push('♿');
            if (v.demographics.infant) demo.push('👶');
            if (v.demographics.pregnant) demo.push('🤰');
            const demoStr = demo.join(' ');

            return `
                    <div class="victim-card is-clickable" data-victim-id="${v.id}" data-map-point-id="${v.mapPointId}">
                        <div class="v-avatar priority-${v.priority}"><i class="fa-solid ${victimIcon}"></i></div>
                        <div class="v-info">
                            <div class="v-name">${v.name} ${demoStr}</div>
                            <div class="v-score-row">
                                <span class="v-score"><i class="fa-solid fa-bolt"></i> AI ${v.score}/100</span>
                                <span class="v-priority">${priorityLabel(v.priority)}</span>
                            </div>
                            <div class="v-meta">
                                <span><i class="fa-solid fa-birthday-cake"></i> ${v.age}yr</span>
                                <span><i class="fa-solid fa-location-dot"></i> ${v.location}</span>
                                <span><i class="fa-regular fa-clock"></i> ${v.lastComm}</span>
                            </div>
                            <div class="v-route"><i class="fa-solid fa-route"></i> ${v.route}</div>
                        </div>
                        <div class="v-needs">${needsHtml}</div>
                        <span class="v-status ${statusClass(v.status)}">${v.status.toUpperCase()}</span>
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
        renderVictims,
        renderFilterChips,
        renderMapStats,
        updateClock,
        statusClass,
        priorityLabel
    };

})();
