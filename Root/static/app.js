
document.addEventListener("DOMContentLoaded", () => {
    const masterCorridorFleets = [
        {
            no: 16345, name: "Netravati Express", tier: "Mail/Express",
            dep: "04:20", delay: "On Time", fare: 110.00,
            badge: "STANDARD RAKE", badgeBg: "var(--clr-amber)",
            crowd: "Moderate Commuter Standee Load",
            dot: "amber", alert: "ORANGE",
            startMin: 260, endMin: 487,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Ordinary Passenger counter tickets are completely invalid.",
            nodes: [
                {n: "MAJN (04:20)", m: 260},
                {n: "KGQ (05:03)", m: 303},
                {n: "PAY (05:54)", m: 354},
                {n: "CAN (06:32)", m: 392},
                {n: "CLT (08:07)", m: 487}
            ]
        },
        {
            no: 16649, name: "Parasuram Express", tier: "Mail/Express",
            dep: "05:00", delay: "On Time", fare: 143.65,
            badge: "STANDARD RAKE", badgeBg: "var(--clr-amber)",
            crowd: "Heavy Volume - Expect High Density",
            dot: "red", alert: "ORANGE",
            startMin: 300, endMin: 507,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Ordinary counter tickets are completely invalid.",
            nodes: [
                {n: "MAQ (05:00)", m: 300},
                {n: "KGQ (05:39)", m: 339},
                {n: "CAN (07:02)", m: 422},
                {n: "CLT (08:27)", m: 507}
            ]
        },
        {
            no: 16245, name: "Mangaluru - Palakkad Express", tier: "Mail/Express",
            dep: "05:30", delay: "15m Delay", fare: 110.00,
            badge: "STANDARD UNRESERVED RAKE", badgeBg: "var(--clr-green)",
            crowd: "Moderate Commuter Standee Load",
            dot: "amber", alert: "ORANGE",
            startMin: 330, endMin: 552,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Ordinary Passenger counter tickets are completely invalid.",
            nodes: [
                {n: "MAQ (05:30)", m: 330},
                {n: "KGQ (06:20)", m: 380},
                {n: "CAN (07:45)", m: 465},
                {n: "CLT (09:12)", m: 552}
            ]
        },
        {
            no: 16160, name: "MAQ - Chennai Express", tier: "Mail/Express",
            dep: "07:15", delay: "20m Delay", fare: 110.00,
            badge: "STANDARD RAKE", badgeBg: "var(--clr-amber)",
            crowd: "Moderate Commuter Standee Load",
            dot: "amber", alert: "ORANGE",
            startMin: 435, endMin: 647,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Ordinary Passenger counter tickets are completely invalid.",
            nodes: [
                {n: "MAQ (07:15)", m: 435},
                {n: "KGQ (08:12)", m: 492},
                {n: "CAN (09:30)", m: 570},
                {n: "CLT (10:47)", m: 647}
            ]
        },
        {
            no: 22609, name: "Mangaluru Central - Coimbatore Intercity Superfast Express",
            tier: "Superfast", dep: "11:05", delay: "On Time",
            fare: 143.65, badge: "STANDARD UNRESERVED RAKE",
            badgeBg: "var(--clr-green)",
            crowd: "Available Seating Tiers Present",
            dot: "green", alert: "RED",
            startMin: 665, endMin: 857,
            adv: "CRITICAL LEGAL ADVISORY: Superfast Surcharge Ticket Required. Boarding with ordinary ticket incurs fines.",
            nodes: [
                {n: "MAQ (11:05)", m: 665},
                {n: "KGQ (11:44)", m: 704},
                {n: "PAY (12:29)", m: 749},
                {n: "CLT (14:17)", m: 857}
            ]
        },
        {
            no: 12602, name: "MAQ Chennai Mail Express",
            tier: "Superfast", dep: "13:55", delay: "15m Delay",
            fare: 187.85, badge: "STANDARD RAKE",
            badgeBg: "var(--clr-amber)",
            crowd: "Available Seating Tiers Present",
            dot: "green", alert: "ORANGE",
            startMin: 835, endMin: 1047,
            adv: "CRITICAL LEGAL ADVISORY: Superfast Surcharge Ticket Required. Boarding with ordinary ticket incurs fines.",
            nodes: [
                {n: "MAQ (13:55)", m: 835},
                {n: "KGQ (14:33)", m: 873},
                {n: "CAN (15:57)", m: 957},
                {n: "CLT (17:27)", m: 1047}
            ]
        },
        {
            no: 16348, name: "Mangaluru - Trivandrum Express",
            tier: "Mail/Express", dep: "14:35", delay: "10m Delay",
            fare: 143.65, badge: "STANDARD RAKE",
            badgeBg: "var(--clr-amber)",
            crowd: "Heavy Volume - Expect High Density",
            dot: "red", alert: "ORANGE",
            startMin: 875, endMin: 1057,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Ordinary Passenger counter tickets are completely invalid.",
            nodes: [
                {n: "MAQ (14:35)", m: 875},
                {n: "KGQ (15:20)", m: 920},
                {n: "CAN (16:40)", m: 1000},
                {n: "CLT (17:37)", m: 1057}
            ]
        },
        {
            no: 12686, name: "MAQ - MGR Chennai Central Superfast Express",
            tier: "Superfast", dep: "16:55", delay: "30m Delay",
            fare: 187.85, badge: "STANDARD RAKE",
            badgeBg: "var(--clr-amber)",
            crowd: "Heavy Volume - Expect High Density",
            dot: "red", alert: "RED",
            startMin: 1015, endMin: 1227,
            adv: "CRITICAL LEGAL ADVISORY: Superfast Surcharge Ticket Required. Boarding with ordinary ticket incurs fines.",
            nodes: [
                {n: "MAQ (16:55)", m: 1015},
                {n: "KGQ (17:33)", m: 1053},
                {n: "PAY (18:24)", m: 1104},
                {n: "CAN (18:57)", m: 1137},
                {n: "TLY (19:18)", m: 1158},
                {n: "CLT (20:27)", m: 1227}
            ]
        },
        {
            no: 16630, name: "Malabar Express (Night Corridor)",
            tier: "Mail/Express", dep: "18:15", delay: "On Time",
            fare: 143.65, badge: "STANDARD RAKE",
            badgeBg: "var(--clr-amber)",
            crowd: "Moderate Commuter Standee Load",
            dot: "amber", alert: "ORANGE",
            startMin: 1095, endMin: 1345,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Passenger counter tickets are invalid.",
            nodes: [
                {n: "MAQ (18:15)", m: 1095},
                {n: "KGQ (19:09)", m: 1149},
                {n: "CAN (20:52)", m: 1252},
                {n: "CLT (22:25)", m: 1345}
            ]
        },
        {
            no: 16603, name: "Maveli Express (Night Corridor)",
            tier: "Mail/Express", dep: "19:50", delay: "15m Delay",
            fare: 143.65, badge: "STANDARD RAKE",
            badgeBg: "var(--clr-amber)",
            crowd: "Heavy Volume - Expect High Density",
            dot: "red", alert: "ORANGE",
            startMin: 1190, endMin: 1395,
            adv: "TTE PENALTY ALERT: Mail/Express ticket required. Basic Passenger counter tickets are invalid.",
            nodes: [
                {n: "MAQ (19:50)", m: 1190},
                {n: "KGQ (20:35)", m: 1235},
                {n: "CAN (21:55)", m: 1315},
                {n: "CLT (23:15)", m: 1395}
            ]
        }
    ];

    const mountPoint = document.getElementById("cards-mount-point");
    const clockBadge = document.getElementById("live-clock-badge");

    function processCorridorGridRefresh() {
        const now = new Date();

        // IST clock
        const istTime = new Date(
            now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"})
        );

        const totalSysMins =
            istTime.getHours() * 60 + istTime.getMinutes();

        if (clockBadge) {
            clockBadge.textContent =
                "Live Sync IST: " +
                istTime.toLocaleTimeString("en-IN", {
                    hour12: true,
                    timeZone: "Asia/Kolkata"
                });
        }

        if (!mountPoint) return;

        mountPoint.innerHTML = "";

        masterCorridorFleets.forEach(t => {
            const card = document.createElement("div");
            card.className = "card";

            let liveStatusString = "";
            let currentActiveNodeIndex = -1;

            if (totalSysMins < t.startMin) {
                liveStatusString = "Awaiting Start from yard.";
            } else if (totalSysMins >= t.endMin) {
                liveStatusString = "Run Completed - Rake Terminated.";
            } else {
                liveStatusString =
                    `In Transit along the corridor. (${t.delay})`;

                t.nodes.forEach((node, idx) => {
                    if (totalSysMins >= node.m) {
                        currentActiveNodeIndex = idx;
                    }
                });
            }

            let nodesHTML = "";

            t.nodes.forEach((node, idx) => {
                let nodeStateClass = "track-node";
                let prefixIcon = "";

                if (totalSysMins >= t.endMin) {
                    nodeStateClass += " passed";
                } else if (totalSysMins < t.startMin) {
                    // Upcoming station
                } else {
                    if (idx === currentActiveNodeIndex) {
                        nodeStateClass += " current-location";
                        prefixIcon = "📍 ";
                    } else if (idx < currentActiveNodeIndex) {
                        nodeStateClass += " passed";
                    }
                }

                nodesHTML +=
                    `<div class="${nodeStateClass}">` +
                    `${prefixIcon}${node.n}</div>`;
            });

            card.innerHTML = `
                <div class="card-top">
                    <div>
                        <h3>${t.name}</h3>
                        <div>
                            <span class="specialty-tag"
                                style="background:${t.badgeBg}; color:#000;">
                                ${t.badge}
                            </span>
                        </div>
                    </div>
                    <span class="train-id-badge">#${t.no}</span>
                </div>

                <div class="metrics-row">
                    <div class="metric-cell">
                        <span>Service Tier</span>
                        <strong>${t.tier}</strong>
                    </div>
                    <div class="metric-cell">
                        <span>Actual Dep</span>
                        <strong>${t.dep}</strong>
                    </div>
                </div>

                <p class="fare-text">
                    UTS Counter Fare:
                    <span>₹${t.fare.toFixed(2)}</span>
                </p>

                <div class="crowd-indicator">
                    <div class="dot dot-${t.dot}"></div>
                    <span>AI Crowd Forecast:
                        <strong>${t.crowd}</strong>
                    </span>
                </div>

                <div class="live-tracker-panel">
                    <div class="tracker-header">
                        <span>🛰️ Live Track: ${liveStatusString}</span>
                    </div>
                    <div class="vertical-track">
                        ${nodesHTML}
                    </div>
                </div>

                <div class="advisory alert-${t.alert}">
                    ${t.adv}
                </div>
            `;

            mountPoint.appendChild(card);
        });
    }

    // Initial render
    processCorridorGridRefresh();

    // Refresh every second
    setInterval(processCorridorGridRefresh, 1000);
});
