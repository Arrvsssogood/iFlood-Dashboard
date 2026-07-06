/* ============================================================
   iFlood LGU Dashboard — Mock Data
   ============================================================ */

const MOCK = {

    // ---- Statistics ----
    stats: {
        totalVictims: 10,
        sosActive: 4,
        icon: 'fa-solid fa-heart-pulse',
        connected: 8,
        victimsToday: 3,
        sosChange: -1,
        rescued: 1,
        rescuedToday: 1
    },

    // ---- Notifications ----
    notifications: [{
        id: 1,
        icon: 'fa-solid fa-life-ring',
        iconClass: 'red',
        text: '<strong>SOS</strong> from Elena Reyes — trapped in Zone A',
        time: '2 min ago',
        priority: 'high',
        targetVictimId: 1
    }, {
        id: 2,
        icon: 'fa-solid fa-heart-pulse',
        iconClass: 'orange',
        text: '<strong>Maria Santos</strong> flagged for medical pickup',
        time: '8 min ago',
        priority: 'high',
        targetVictimId: 3
    }, {
        id: 3,
        icon: 'fa-solid fa-house',
        iconClass: 'red',
        text: '<strong>Lucas Fernandez</strong> needs rescue from Zone A flood line',
        time: '14 min ago',
        priority: 'high',
        targetVictimId: 2
    }, {
        id: 4,
        icon: 'fa-solid fa-circle-info',
        iconClass: 'blue',
        text: '<strong>Rosa Mendoza</strong> marked safe, awaiting evacuation',
        time: '22 min ago',
        priority: 'low',
        targetVictimId: 6
    }, {
        id: 5,
        icon: 'fa-solid fa-route',
        iconClass: 'cyan',
        text: '<strong>Isabel Cruz</strong> priority route updated for extraction',
        time: '35 min ago',
        priority: 'medium',
        targetVictimId: 8
    }],

    // ---- Victims ----
    victims: [{
        id: 1,
        name: 'Elena Reyes',
        age: 72,
        gender: 'F',
        status: 'sos',
        priority: 1,
        score: 96,
        needs: ['water', 'meds'],
        location: 'Zone A, Brgy. 1',
        route: 'Evac Center → Brgy. 1 riverside access',
        lastComm: '2 min ago',
        demographics: { elderly: true, pwd: false, infant: false, pregnant: false },
        mapPointId: 1
    }, {
        id: 2,
        name: 'Lucas Fernandez',
        age: 8,
        gender: 'M',
        status: 'sos',
        priority: 1,
        score: 94,
        needs: ['water', 'food', 'meds'],
        location: 'Zone A, Brgy. 1',
        route: 'Evac Center → Brgy. 1 school gate',
        lastComm: '5 min ago',
        demographics: { elderly: false, pwd: false, infant: true, pregnant: false },
        mapPointId: 2
    }, {
        id: 3,
        name: 'Maria Santos',
        age: 28,
        gender: 'F',
        status: 'injured',
        priority: 2,
        score: 88,
        needs: ['meds'],
        location: 'Zone B, Brgy. 3',
        route: 'Evac Center → Brgy. 3 clinic access',
        lastComm: '12 min ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: true },
        mapPointId: 3
    }, {
        id: 4,
        name: 'Carlos Dimagiba',
        age: 35,
        gender: 'M',
        status: 'trapped',
        priority: 2,
        score: 82,
        needs: ['food', 'water'],
        location: 'Zone A, Brgy. 2',
        route: 'Evac Center → Brgy. 2 elevated walkway',
        lastComm: '8 min ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: false },
        mapPointId: 4
    }, {
        id: 5,
        name: 'Josefa Bautista',
        age: 42,
        gender: 'F',
        status: 'trapped',
        priority: 2,
        score: 79,
        needs: ['water', 'food'],
        location: 'Zone B, Brgy. 4',
        route: 'Evac Center → Brgy. 4 road cut-off',
        lastComm: '18 min ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: false },
        mapPointId: 5
    }, {
        id: 6,
        name: 'Rosa Mendoza',
        age: 65,
        gender: 'F',
        status: 'safe',
        priority: 3,
        score: 64,
        needs: [],
        location: 'Zone C, Brgy. 5',
        route: 'Evac Center → Brgy. 5 pickup point',
        lastComm: '45 min ago',
        demographics: { elderly: true, pwd: true, infant: false, pregnant: false },
        mapPointId: 6
    }, {
        id: 7,
        name: 'Andres Gomez',
        age: 19,
        gender: 'M',
        status: 'rescued',
        priority: 4,
        score: 58,
        needs: [],
        location: 'Zone C, Brgy. 6',
        route: 'Evac Center → Relief post',
        lastComm: '1h ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: false },
        mapPointId: 7
    }, {
        id: 8,
        name: 'Isabel Cruz',
        age: 31,
        gender: 'F',
        status: 'sos',
        priority: 1,
        score: 92,
        needs: ['meds', 'water'],
        location: 'Zone A, Brgy. 1',
        route: 'Evac Center → Brgy. 1 low-lying homes',
        lastComm: '3 min ago',
        demographics: { elderly: false, pwd: false, infant: true, pregnant: false },
        mapPointId: 8
    }, {
        id: 9,
        name: 'Nestor Villanueva',
        age: 54,
        gender: 'M',
        status: 'injured',
        priority: 2,
        score: 84,
        needs: ['meds', 'water'],
        location: 'Zone B, Brgy. 4',
        route: 'Evac Center → Brgy. 4 clinic road',
        lastComm: '21 min ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: false },
        mapPointId: 9
    }, {
        id: 10,
        name: 'Ana Lim',
        age: 23,
        gender: 'F',
        status: 'safe',
        priority: 3,
        score: 61,
        needs: ['food'],
        location: 'Zone C, Brgy. 6',
        route: 'Evac Center → Brgy. 6 road access',
        lastComm: '27 min ago',
        demographics: { elderly: false, pwd: false, infant: false, pregnant: false },
        mapPointId: 10
    }],

    // ---- Map Points ----
    mapPoints: [{
        id: 1,
        victimId: 1,
        title: 'Elena Reyes',
        type: 'sos',
        icon: 'fa-solid fa-triangle-exclamation',
        route: 'Evac Center → Brgy. 1 riverside access',
        details: 'Elderly, needs water and medication.',
        lat: 13.6188,
        lng: 123.1875
    }, {
        id: 2,
        victimId: 2,
        title: 'Lucas Fernandez',
        type: 'sos',
        icon: 'fa-solid fa-child',
        route: 'Evac Center → Brgy. 1 school gate',
        details: 'Child in flood-prone area, needs immediate pickup.',
        lat: 13.6172,
        lng: 123.1855
    }, {
        id: 3,
        victimId: 3,
        title: 'Maria Santos',
        type: 'injured',
        icon: 'fa-solid fa-suitcase-medical',
        route: 'Evac Center → Brgy. 3 clinic access',
        details: 'Pregnant and injured, requires medical evacuation.',
        lat: 13.6182,
        lng: 123.1885
    }, {
        id: 4,
        victimId: 4,
        title: 'Carlos Dimagiba',
        type: 'trapped',
        icon: 'fa-solid fa-house',
        route: 'Evac Center → Brgy. 2 elevated walkway',
        details: 'Trapped residents in a blocked street segment.',
        lat: 13.6195,
        lng: 123.1845
    }, {
        id: 5,
        victimId: 5,
        title: 'Josefa Bautista',
        type: 'trapped',
        icon: 'fa-solid fa-users',
        route: 'Evac Center → Brgy. 4 road cut-off',
        details: 'Household cut off by floodwater and debris.',
        lat: 13.6178,
        lng: 123.1872
    }, {
        id: 6,
        victimId: 6,
        title: 'Rosa Mendoza',
        type: 'safe',
        icon: 'fa-solid fa-shield-halved',
        route: 'Evac Center → Brgy. 5 pickup point',
        details: 'Safe location, awaiting transport to shelter.',
        lat: 13.6165,
        lng: 123.1868
    }, {
        id: 7,
        victimId: 7,
        title: 'Andres Gomez',
        type: 'rescued',
        icon: 'fa-solid fa-circle-check',
        route: 'Evac Center → Relief post',
        details: 'Already rescued and moving to the relief post.',
        lat: 13.6190,
        lng: 123.1860
    }, {
        id: 8,
        victimId: 8,
        title: 'Isabel Cruz',
        type: 'sos',
        icon: 'fa-solid fa-triangle-exclamation',
        route: 'Evac Center → Brgy. 1 low-lying homes',
        details: 'Infant on site, priority rescue requested.',
        lat: 13.6155,
        lng: 123.1850
    }, {
        id: 9,
        victimId: 9,
        title: 'Nestor Villanueva',
        type: 'injured',
        icon: 'fa-solid fa-suitcase-medical',
        route: 'Evac Center → Brgy. 4 clinic road',
        details: 'Injured resident, needs meds and water.',
        lat: 13.6185,
        lng: 123.1892
    }, {
        id: 10,
        victimId: 10,
        title: 'Ana Lim',
        type: 'safe',
        icon: 'fa-solid fa-location-dot',
        route: 'Evac Center → Brgy. 6 road access',
        details: 'Safe and reachable by the current road route.',
        lat: 13.6200,
        lng: 123.1838
    }]
};