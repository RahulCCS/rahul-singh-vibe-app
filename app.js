// ===== Mock Data =====

const teamMembers = [
    { id: 1, name: "Priya Sharma", initials: "PS", role: "PM" },
    { id: 2, name: "Alex Chen", initials: "AC", role: "Developer" },
    { id: 3, name: "Jordan Taylor", initials: "JT", role: "Team Lead" }
];

const workItems = [
    {
        id: 1, title: "Implement user authentication flow for SSO integration",
        description: "Set up single sign-on authentication using Azure AD so that users can log in with their corporate credentials without creating separate accounts.",
        status: "In Progress", priority: "P1", assignee: teamMembers[1],
        dueDate: "2026-04-28", source: "email", createdDate: "2026-04-15",
        acceptanceCriteria: ["Users can sign in using corporate SSO credentials", "Session persists for 8 hours before requiring re-authentication", "Failed login attempts show a clear error message"]
    },
    {
        id: 2, title: "Design dashboard layout for ticket overview",
        description: "Create the visual layout for the main dashboard showing all active tickets with status indicators, priority badges, and assignee information.",
        status: "Review", priority: "P1", assignee: teamMembers[0],
        dueDate: "2026-04-25", source: "PRD", createdDate: "2026-04-14",
        acceptanceCriteria: ["Dashboard displays at least 10 tickets in a card grid", "Each card shows title, status, priority, and assignee", "Layout is responsive across mobile, tablet, and desktop"]
    },
    {
        id: 3, title: "Build email parsing service for requirement extraction",
        description: "Develop the service that parses incoming emails, identifies actionable requirements, and prepares them for ticket creation in Azure DevOps.",
        status: "In Progress", priority: "P1", assignee: teamMembers[1],
        dueDate: "2026-04-30", source: "PRD", createdDate: "2026-04-16",
        acceptanceCriteria: ["Service correctly extracts subject, sender, and body from emails", "At least 3 requirements are identified per email", "Extracted items are formatted as ticket previews"]
    },
    {
        id: 4, title: "Create Kanban board with drag-and-drop functionality",
        description: "Implement a Kanban-style board with five columns (New, In Progress, Review, Done, Blocked) where tickets can be dragged between columns to update their status.",
        status: "New", priority: "P1", assignee: teamMembers[1],
        dueDate: "2026-05-02", source: "PRD", createdDate: "2026-04-17",
        acceptanceCriteria: ["Board has 5 status columns with ticket counts", "Cards can be dragged between columns", "Status updates visually on drop"]
    },
    {
        id: 5, title: "Integrate Teams notification webhook",
        description: "Connect to Microsoft Teams webhooks to send automated status update messages when tickets change status or are assigned to team members.",
        status: "New", priority: "P2", assignee: teamMembers[2],
        dueDate: "2026-05-05", source: "email", createdDate: "2026-04-18",
        acceptanceCriteria: ["Notifications sent when ticket status changes", "Messages include ticket title, new status, and assignee", "Notification history is visible in the app"]
    },
    {
        id: 6, title: "Add search and filter functionality to dashboard",
        description: "Implement real-time search by ticket title and dropdown filters for status, priority, and assignee to help users quickly find specific work items.",
        status: "In Progress", priority: "P1", assignee: teamMembers[1],
        dueDate: "2026-04-27", source: "PRD", createdDate: "2026-04-16",
        acceptanceCriteria: ["Text search filters results as the user types", "Status filter shows only tickets matching the selected status", "Filters can be combined for targeted results"]
    },
    {
        id: 7, title: "Build analytics charts for team performance",
        description: "Create visual charts showing ticket velocity (closed per week), priority distribution, team workload, and average time-to-close metrics.",
        status: "New", priority: "P3", assignee: teamMembers[0],
        dueDate: "2026-05-10", source: "PRD", createdDate: "2026-04-19",
        acceptanceCriteria: ["Bar chart shows tickets closed per week for last 4 weeks", "Doughnut chart shows tickets by priority", "Horizontal bar chart shows workload per team member"]
    },
    {
        id: 8, title: "Design mobile-responsive layout for all sections",
        description: "Ensure all app sections (dashboard, intake, progress, notifications, analytics) render correctly and are usable on mobile devices under 640px wide.",
        status: "Review", priority: "P2", assignee: teamMembers[0],
        dueDate: "2026-04-26", source: "PRD", createdDate: "2026-04-15",
        acceptanceCriteria: ["Kanban columns stack vertically on mobile", "Navigation collapses to a hamburger menu", "Stat cards display in a 2-column grid on mobile"]
    },
    {
        id: 9, title: "Implement ticket detail modal with full history",
        description: "Create a modal overlay that opens when clicking any ticket card, showing complete details including source, description, acceptance criteria, and activity timeline.",
        status: "Done", priority: "P1", assignee: teamMembers[1],
        dueDate: "2026-04-22", source: "PRD", createdDate: "2026-04-14",
        acceptanceCriteria: ["Modal opens on card click with smooth animation", "Shows all ticket fields including acceptance criteria", "Closes on X button click or clicking outside the modal"]
    },
    {
        id: 10, title: "Set up PRD document parser for feature extraction",
        description: "Build the parser that reads PRD documents, identifies feature sections, and breaks them down into individual work items with priorities and acceptance criteria.",
        status: "Blocked", priority: "P1", assignee: teamMembers[2],
        dueDate: "2026-04-29", source: "email", createdDate: "2026-04-17",
        acceptanceCriteria: ["Parser identifies feature names, priorities, and descriptions from PRD format", "Each feature is converted to a ticket preview with acceptance criteria", "Blocked pending decision on PRD format standardization"]
    }
];

const emails = [
    {
        id: 1, sender: "sarah.martinez@mmc.com", subject: "New feature request: SSO integration",
        date: "2026-04-15", bodyExcerpt: "Hi team, we need to implement <span class='highlight'>single sign-on authentication</span> for our internal users. The current login process requires separate credentials which is causing friction. Please prioritize <span class='highlight'>Azure AD integration</span> with an <span class='highlight'>8-hour session timeout</span>.",
        extractedRequirements: ["Implement Azure AD SSO authentication", "Configure 8-hour session persistence", "Add clear error messages for failed logins"],
        linkedTicketId: 1
    },
    {
        id: 2, sender: "david.kumar@mmc.com", subject: "Urgent: Teams notification webhook down",
        date: "2026-04-18", bodyExcerpt: "The <span class='highlight'>Teams notification webhook</span> has been intermittent since last Friday. Status update messages are not reaching the team channel. We need to <span class='highlight'>investigate the webhook connection</span> and add <span class='highlight'>retry logic</span> for failed deliveries.",
        extractedRequirements: ["Investigate Teams webhook connection issues", "Implement retry logic for failed notifications", "Add delivery status tracking for sent messages"],
        linkedTicketId: 5
    },
    {
        id: 3, sender: "emma.wilson@mmc.com", subject: "PRD parser format standardization",
        date: "2026-04-17", bodyExcerpt: "We're currently blocked on the <span class='highlight'>PRD parser development</span> because there's no standard format across teams. I'm proposing we adopt a <span class='highlight'>markdown-based template</span> with required sections for features, priorities, and acceptance criteria. Can we schedule a decision meeting this week?",
        extractedRequirements: ["Define standardized PRD markdown template", "Add required section validation to parser", "Schedule team decision meeting on format"],
        linkedTicketId: 10
    },
    {
        id: 4, sender: "james.lopez@mmc.com", subject: "Dashboard performance improvement needed",
        date: "2026-04-20", bodyExcerpt: "The dashboard is loading slowly when there are more than 50 tickets. We should look into <span class='highlight'>lazy loading for ticket cards</span> and <span class='highlight'>pagination or virtual scrolling</span>. Also, the <span class='highlight'>stat counters should cache their values</span> instead of recalculating on every render.",
        extractedRequirements: ["Add lazy loading for ticket card rendering", "Implement pagination or virtual scrolling", "Cache stat counter calculations"],
        linkedTicketId: null
    },
    {
        id: 5, sender: "lisa.chen@mmc.com", subject: "Request: Export functionality for analytics",
        date: "2026-04-21", bodyExcerpt: "The PM team would love to be able to <span class='highlight'>export analytics charts as PDF</span> for stakeholder reports. We also need a <span class='highlight'>CSV export for raw ticket data</span> so we can do custom analysis in Excel. Please consider adding this as a P2 feature.",
        extractedRequirements: ["Add PDF export for analytics charts", "Add CSV export for ticket data", "Include date range selection for exports"],
        linkedTicketId: null
    }
];

const prdExcerpts = [
    {
        id: 1, projectName: "TaskFlow v2.0", sectionTitle: "Section 6 — Core Features",
        content: "The application must provide a centralized dashboard displaying all work items with real-time status tracking. Key capabilities include Kanban-style progress boards, automated email-to-ticket conversion, and integrated Teams notifications.",
        parsedFeatures: [
            { title: "Centralized Work Item Dashboard", priority: "P1", ac: ["Display all tickets with status, priority, assignee", "Summary stats updated in real-time", "Search and filter functionality"] },
            { title: "Kanban Progress Board", priority: "P1", ac: ["5-column layout with drag-and-drop", "Visual status indicators per column", "Ticket count per column header"] }
        ]
    },
    {
        id: 2, projectName: "TaskFlow v2.0", sectionTitle: "Section 7 — Data & Content",
        content: "The application will work with work item data including title, description, status, priority, assignee, due dates, and source tracking. Integration points include email inboxes and PRD document repositories.",
        parsedFeatures: [
            { title: "Email Intake Processing", priority: "P1", ac: ["Parse emails for sender, subject, requirements", "Highlight extracted requirements in body text", "Generate ticket previews from parsed data"] }
        ]
    },
    {
        id: 3, projectName: "TaskFlow v2.0", sectionTitle: "Section 8 — Interactivity",
        content: "The interface should include smooth animations, drag-and-drop interactions on the Kanban board, modal detail views, toast notifications for actions, and animated chart rendering in the analytics section.",
        parsedFeatures: [
            { title: "Interactive Kanban Drag-and-Drop", priority: "P1", ac: ["Cards draggable between columns", "Visual placeholder during drag", "Status auto-updates on drop"] },
            { title: "Analytics Chart Animations", priority: "P3", ac: ["Charts animate on initial render", "Fade/grow transitions on scroll into view", "Hover tooltips on data points"] }
        ]
    }
];

const teamsMessages = [
    { id: 1, sender: "Priya Sharma", timestamp: "2026-04-23T09:15:00", ticketId: 1, ticketTitle: "Implement user authentication flow for SSO integration", message: "SSO authentication ticket has been assigned to Alex. Sprint deadline is April 28.", type: "info" },
    { id: 2, sender: "Alex Chen", timestamp: "2026-04-23T10:30:00", ticketId: 1, ticketTitle: "Implement user authentication flow for SSO integration", message: "Started work on the Azure AD integration. Initial setup looks straightforward — should have a prototype by tomorrow.", type: "update" },
    { id: 3, sender: "Jordan Taylor", timestamp: "2026-04-23T11:00:00", ticketId: 2, ticketTitle: "Design dashboard layout for ticket overview", message: "Dashboard design is ready for review. Priya, can you take a look at the layout and color choices?", type: "info" },
    { id: 4, sender: "Priya Sharma", timestamp: "2026-04-22T14:20:00", ticketId: 2, ticketTitle: "Design dashboard layout for ticket overview", message: "Moving this to Review — the mockups look good but I want to verify the responsive breakpoints.", type: "update" },
    { id: 5, sender: "Alex Chen", timestamp: "2026-04-22T16:45:00", ticketId: 3, ticketTitle: "Build email parsing service for requirement extraction", message: "Email parser is extracting requirements correctly for 4 out of 5 test cases. Working on edge case handling.", type: "update" },
    { id: 6, sender: "Jordan Taylor", timestamp: "2026-04-21T09:00:00", ticketId: 10, ticketTitle: "Set up PRD document parser for feature extraction", message: "⚠️ PRD parser is BLOCKED — we need a decision on the standard PRD format before we can proceed. Meeting scheduled for Thursday.", type: "warning" },
    { id: 7, sender: "Priya Sharma", timestamp: "2026-04-21T11:30:00", ticketId: 5, ticketTitle: "Integrate Teams notification webhook", message: "Teams webhook integration is now in the backlog. Scheduling this for next sprint since SSO and dashboard are the current priority.", type: "info" },
    { id: 8, sender: "Alex Chen", timestamp: "2026-04-20T15:00:00", ticketId: 6, ticketTitle: "Add search and filter functionality to dashboard", message: "Search is working! Filter dropdowns are next. Should be done by end of week.", type: "update" },
    { id: 9, sender: "Jordan Taylor", timestamp: "2026-04-20T16:30:00", ticketId: 9, ticketTitle: "Implement ticket detail modal with full history", message: "Ticket detail modal is complete and merged. All acceptance criteria met. ✅", type: "completion" },
    { id: 10, sender: "Priya Sharma", timestamp: "2026-04-19T10:00:00", ticketId: 4, ticketTitle: "Create Kanban board with drag-and-drop functionality", message: "Kanban board ticket has been created and added to the sprint backlog. Alex will pick this up after finishing the search feature.", type: "info" },
    { id: 11, sender: "Alex Chen", timestamp: "2026-04-19T14:15:00", ticketId: 9, ticketTitle: "Implement ticket detail modal with full history", message: "Modal is mostly done — adding the activity timeline section now. Will submit for review today.", type: "update" },
    { id: 12, sender: "Jordan Taylor", timestamp: "2026-04-18T09:30:00", ticketId: 8, ticketTitle: "Design mobile-responsive layout for all sections", message: "Mobile responsive design is in review. Tested on iPhone 14, Galaxy S23, and iPad Air — all looking good.", type: "info" },
    { id: 13, sender: "Priya Sharma", timestamp: "2026-04-18T13:00:00", ticketId: 7, ticketTitle: "Build analytics charts for team performance", message: "Analytics charts are a nice-to-have (P3). Parking this for now but keeping it in the backlog.", type: "info" },
    { id: 14, sender: "Alex Chen", timestamp: "2026-04-17T10:45:00", ticketId: 3, ticketTitle: "Build email parsing service for requirement extraction", message: "Started on the email parser. Using a regex-based approach for requirement extraction from email bodies.", type: "update" },
    { id: 15, sender: "Jordan Taylor", timestamp: "2026-04-17T15:00:00", ticketId: 10, ticketTitle: "Set up PRD document parser for feature extraction", message: "PRD parser ticket created. This depends on the format standardization decision — marking as blocked for now.", type: "warning" }
];

// ===== App State =====
let currentSection = "dashboard";
let chartsInitialized = false;

// ===== Initialization =====
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initDashboard();
    initIntake();
    initKanban();
    initNotifications();
    populateFilters();
    showSection("dashboard");
});

// ===== Navigation =====
function initNavigation() {
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("nav");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            showSection(section);
            nav.classList.remove("open");
        });
    });

    mobileBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add("active");
        currentSection = sectionId;
    }

    // Initialize analytics charts when the section is first shown
    if (sectionId === "analytics" && !chartsInitialized) {
        setTimeout(() => initAnalytics(), 100);
        chartsInitialized = true;
    }

    // Animate stat counters when dashboard is shown
    if (sectionId === "dashboard") {
        animateCounters();
    }
}

// ===== Dashboard =====
function initDashboard() {
    renderWorkItems(workItems);
    setupFilters();
}

function renderWorkItems(items) {
    const grid = document.getElementById("workItemsGrid");

    if (items.length === 0) {
        grid.innerHTML = `<div class="empty-state"><i class="fas fa-search"></i><p>No work items match your filters.</p></div>`;
        return;
    }

    grid.innerHTML = items.map(item => `
        <div class="work-item-card" data-id="${item.id}" onclick="openTicketModal(${item.id})">
            <div class="card-top">
                <span class="card-title">${escapeHtml(item.title)}</span>
                <span class="priority-badge ${item.priority.toLowerCase()}">${item.priority}</span>
            </div>
            <span class="status-badge ${statusClass(item.status)}">${item.status}</span>
            <div class="card-meta">
                <div class="card-assignee">
                    <div class="avatar">${item.assignee.initials}</div>
                    <span>${escapeHtml(item.assignee.name)}</span>
                </div>
                <div class="card-due">
                    <i class="fas fa-calendar"></i> ${formatDate(item.dueDate)}
                </div>
            </div>
        </div>
    `).join("");
}

function setupFilters() {
    const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");
    const priorityFilter = document.getElementById("priorityFilter");
    const assigneeFilter = document.getElementById("assigneeFilter");

    const applyFilters = () => {
        const search = searchInput.value.toLowerCase();
        const status = statusFilter.value;
        const priority = priorityFilter.value;
        const assignee = assigneeFilter.value;

        let filtered = workItems.filter(item => {
            if (search && !item.title.toLowerCase().includes(search)) return false;
            if (status && item.status !== status) return false;
            if (priority && item.priority !== priority) return false;
            if (assignee && item.assignee.name !== assignee) return false;
            return true;
        });

        renderWorkItems(filtered);
        updateStatCards(filtered);
    };

    searchInput.addEventListener("input", applyFilters);
    statusFilter.addEventListener("change", applyFilters);
    priorityFilter.addEventListener("change", applyFilters);
    assigneeFilter.addEventListener("change", applyFilters);
}

function updateStatCards(filteredItems) {
    const counts = {
        all: filteredItems.length,
        "New": filteredItems.filter(i => i.status === "New").length,
        "In Progress": filteredItems.filter(i => i.status === "In Progress").length,
        "Review": filteredItems.filter(i => i.status === "Review").length,
        "Done": filteredItems.filter(i => i.status === "Done").length,
        "Blocked": filteredItems.filter(i => i.status === "Blocked").length
    };

    document.querySelectorAll(".stat-card").forEach(card => {
        const status = card.dataset.status;
        const numEl = card.querySelector(".stat-number");
        if (numEl && counts[status] !== undefined) {
            numEl.textContent = counts[status];
            numEl.dataset.target = counts[status];
        }
    });
}

function populateFilters() {
    const assigneeFilter = document.getElementById("assigneeFilter");
    teamMembers.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.name;
        opt.textContent = m.name;
        assigneeFilter.appendChild(opt);
    });
}

// ===== Animated Counters =====
function animateCounters() {
    document.querySelectorAll(".stat-number").forEach(el => {
        const target = parseFloat(el.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 1000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = target * eased;
            el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ===== Ticket Modal =====
function openTicketModal(id) {
    const item = workItems.find(i => i.id === id);
    if (!item) return;

    const modal = document.getElementById("modalOverlay");
    const body = document.getElementById("modalBody");

    body.innerHTML = `
        <h2 id="modalTitle">${escapeHtml(item.title)}</h2>
        <div class="modal-badges">
            <span class="priority-badge ${item.priority.toLowerCase()}">${item.priority}</span>
            <span class="status-badge ${statusClass(item.status)}">${item.status}</span>
            <span class="status-badge" style="background:rgba(37,99,235,0.1);color:var(--primary);">
                <i class="fas fa-${item.source === 'email' ? 'envelope' : 'file-alt'}"></i> ${item.source}
            </span>
        </div>
        <div class="modal-meta-grid modal-section">
            <div class="meta-item">
                <div class="meta-label">Assignee</div>
                <div class="meta-value">${escapeHtml(item.assignee.name)} (${escapeHtml(item.assignee.role)})</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Due Date</div>
                <div class="meta-value">${formatDate(item.dueDate)}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Created</div>
                <div class="meta-value">${formatDate(item.createdDate)}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Source</div>
                <div class="meta-value">${item.source === 'email' ? 'Email' : 'PRD Document'}</div>
            </div>
        </div>
        <div class="modal-section">
            <h4>Description</h4>
            <p>${escapeHtml(item.description)}</p>
        </div>
        <div class="modal-section">
            <h4>Acceptance Criteria</h4>
            <ul>
                ${item.acceptanceCriteria.map(ac => `<li>${escapeHtml(ac)}</li>`).join("")}
            </ul>
        </div>
        <div class="modal-section">
            <h4>Activity</h4>
            ${renderTicketActivity(item.id)}
        </div>
    `;

    modal.classList.add("active");

    // Close handlers
    document.getElementById("modalClose").onclick = closeModal;
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    document.addEventListener("keydown", escClose);
}

function closeModal() {
    document.getElementById("modalOverlay").classList.remove("active");
    document.removeEventListener("keydown", escClose);
}

function escClose(e) {
    if (e.key === "Escape") closeModal();
}

function renderTicketActivity(ticketId) {
    const messages = teamsMessages.filter(m => m.ticketId === ticketId);
    if (messages.length === 0) return '<p style="color:var(--text-secondary);font-size:0.85rem;">No activity yet.</p>';

    return messages.map(m => `
        <div class="notif-message" style="padding:10px 0;">
            <div class="notif-icon ${m.type}">
                <i class="fas fa-${notifIcon(m.type)}"></i>
            </div>
            <div class="notif-content">
                <span class="notif-sender">${escapeHtml(m.sender)}</span>
                <p class="notif-text">${escapeHtml(m.message)}</p>
            </div>
            <span class="notif-time">${formatDateTime(m.timestamp)}</span>
        </div>
    `).join("");
}

// ===== Intake =====
function initIntake() {
    renderEmails();
    renderPRDs();

    document.querySelectorAll(".intake-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".intake-tab").forEach(t => t.classList.remove("active"));
            document.querySelectorAll(".intake-panel").forEach(p => p.classList.remove("active"));
            tab.classList.add("active");
            document.getElementById(tab.dataset.tab === "emails" ? "emailsPanel" : "prdsPanel").classList.add("active");
        });
    });
}

function renderEmails() {
    const panel = document.getElementById("emailsPanel");
    panel.innerHTML = emails.map(email => `
        <div class="intake-item">
            <div class="intake-source">
                <h3><i class="fas fa-envelope" style="color:var(--primary);margin-right:6px;"></i> ${escapeHtml(email.subject)}</h3>
                <div class="email-meta">
                    <span><strong>From:</strong> ${escapeHtml(email.sender)}</span>
                    <span><strong>Date:</strong> ${formatDate(email.date)}</span>
                </div>
                <div class="body-excerpt">${email.bodyExcerpt}</div>
            </div>
            <div class="intake-preview">
                <h4>Extracted Requirements</h4>
                <div class="ticket-preview-card">
                    <div class="tp-title">${escapeHtml(email.extractedRequirements[0])}</div>
                    <div class="tp-ac">
                        <ul>${email.extractedRequirements.map(r => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
                    </div>
                </div>
                <button class="btn-create-ticket" onclick="createTicketFromIntake(this, ${email.id}, 'email')" ${email.linkedTicketId ? 'disabled' : ''}>
                    <i class="fas fa-plus"></i> ${email.linkedTicketId ? 'Ticket Created' : 'Create Ticket'}
                </button>
            </div>
        </div>
    `).join("");
}

function renderPRDs() {
    const panel = document.getElementById("prdsPanel");
    panel.innerHTML = prdExcerpts.map(prd => `
        <div class="intake-item">
            <div class="intake-source">
                <h3><i class="fas fa-file-alt" style="color:var(--primary);margin-right:6px;"></i> ${escapeHtml(prd.sectionTitle)}</h3>
                <div class="email-meta">
                    <span><strong>Project:</strong> ${escapeHtml(prd.projectName)}</span>
                </div>
                <div class="body-excerpt">${escapeHtml(prd.content)}</div>
            </div>
            <div class="intake-preview">
                <h4>Parsed Features</h4>
                ${prd.parsedFeatures.map(f => `
                    <div class="ticket-preview-card">
                        <div class="tp-title">${escapeHtml(f.title)}</div>
                        <div class="tp-details">Priority: <span class="priority-badge ${f.priority.toLowerCase()}">${f.priority}</span></div>
                        <div class="tp-ac">
                            <ul>${f.ac.map(a => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

function createTicketFromIntake(btn, id, source) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-check"></i> Ticket Created';
    showToast("Ticket created successfully!", "success");
}

// ===== Kanban Board =====
function initKanban() {
    renderKanbanCards();
    initSortable();
}

function renderKanbanCards() {
    const columns = {
        "New": document.getElementById("kanban-new"),
        "In Progress": document.getElementById("kanban-inprogress"),
        "Review": document.getElementById("kanban-review"),
        "Done": document.getElementById("kanban-done"),
        "Blocked": document.getElementById("kanban-blocked")
    };

    // Clear all
    Object.values(columns).forEach(col => col.innerHTML = "");

    workItems.forEach(item => {
        const col = columns[item.status];
        if (!col) return;

        const card = document.createElement("div");
        card.className = "kanban-card";
        card.dataset.id = item.id;
        card.innerHTML = `
            <div class="kc-title">${escapeHtml(item.title)}</div>
            <div class="kc-meta">
                <div style="display:flex;align-items:center;gap:6px;">
                    <div class="avatar">${item.assignee.initials}</div>
                    <span class="priority-badge ${item.priority.toLowerCase()}">${item.priority}</span>
                </div>
                <span class="kc-due"><i class="fas fa-calendar"></i> ${formatDate(item.dueDate)}</span>
            </div>
        `;
        card.addEventListener("click", () => openTicketModal(item.id));
        col.appendChild(card);
    });

    updateKanbanCounts();
}

function updateKanbanCounts() {
    const statusMap = { "New": "new", "In Progress": "inprogress", "Review": "review", "Done": "done", "Blocked": "blocked" };

    Object.entries(statusMap).forEach(([status, id]) => {
        const col = document.getElementById(`kanban-${id}`);
        const countEl = document.getElementById(`kanban-count-${id}`);
        if (col && countEl) {
            countEl.textContent = col.children.length;
        }
    });
}

function initSortable() {
    const columnIds = ["kanban-new", "kanban-inprogress", "kanban-review", "kanban-done", "kanban-blocked"];
    const statusMap = {
        "kanban-new": "New",
        "kanban-inprogress": "In Progress",
        "kanban-review": "Review",
        "kanban-done": "Done",
        "kanban-blocked": "Blocked"
    };

    columnIds.forEach(colId => {
        const el = document.getElementById(colId);
        if (!el) return;

        new Sortable(el, {
            group: "kanban",
            animation: 150,
            ghostClass: "sortable-ghost",
            dragClass: "sortable-drag",
            onEnd: (evt) => {
                const cardId = parseInt(evt.item.dataset.id);
                const newStatus = statusMap[evt.to.id];
                const item = workItems.find(i => i.id === cardId);
                if (item) {
                    item.status = newStatus;
                    updateKanbanCounts();
                    updateStatCards(workItems);
                    renderWorkItems(workItems);
                    showToast(`Ticket moved to ${newStatus}`, "success");
                }
            }
        });
    });
}

// ===== Notifications =====
function initNotifications() {
    renderNotifications(teamsMessages);

    // Populate ticket filter
    const ticketFilter = document.getElementById("notifTicketFilter");
    const uniqueTickets = [...new Map(teamsMessages.map(m => [m.ticketId, m.ticketTitle])).entries()];
    uniqueTickets.forEach(([id, title]) => {
        const opt = document.createElement("option");
        opt.value = id;
        opt.textContent = title.length > 40 ? title.substring(0, 40) + "…" : title;
        ticketFilter.appendChild(opt);
    });

    // Filter handlers
    ticketFilter.addEventListener("change", filterNotifications);
    document.getElementById("notifDateFrom").addEventListener("change", filterNotifications);
    document.getElementById("notifDateTo").addEventListener("change", filterNotifications);
}

function filterNotifications() {
    const ticketId = document.getElementById("notifTicketFilter").value;
    const dateFrom = document.getElementById("notifDateFrom").value;
    const dateTo = document.getElementById("notifDateTo").value;

    let filtered = teamsMessages.filter(m => {
        if (ticketId && m.ticketId !== parseInt(ticketId)) return false;
        const msgDate = m.timestamp.split("T")[0];
        if (dateFrom && msgDate < dateFrom) return false;
        if (dateTo && msgDate > dateTo) return false;
        return true;
    });

    renderNotifications(filtered);
}

function renderNotifications(messages) {
    const feed = document.getElementById("notifFeed");

    if (messages.length === 0) {
        feed.innerHTML = `<div class="empty-state"><i class="fas fa-bell-slash"></i><p>No notifications match your filters.</p></div>`;
        return;
    }

    // Group by ticket
    const grouped = {};
    messages.forEach(m => {
        if (!grouped[m.ticketId]) {
            grouped[m.ticketId] = { title: m.ticketTitle, messages: [] };
        }
        grouped[m.ticketId].messages.push(m);
    });

    feed.innerHTML = Object.entries(grouped).map(([ticketId, group]) => `
        <div class="notif-group">
            <div class="notif-group-header" onclick="toggleNotifGroup(this)">
                <i class="fas fa-chevron-down toggle"></i>
                <span>${escapeHtml(group.title)}</span>
                <span class="badge" style="background:var(--border);padding:2px 8px;border-radius:9999px;font-size:0.7rem;margin-left:auto;">${group.messages.length}</span>
            </div>
            <div class="notif-group-messages">
                ${group.messages.map(m => `
                    <div class="notif-message">
                        <div class="notif-icon ${m.type}">
                            <i class="fas fa-${notifIcon(m.type)}"></i>
                        </div>
                        <div class="notif-content">
                            <span class="notif-sender">${escapeHtml(m.sender)}</span>
                            <p class="notif-text">${escapeHtml(m.message)}</p>
                        </div>
                        <span class="notif-time">${formatDateTime(m.timestamp)}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

function toggleNotifGroup(header) {
    header.classList.toggle("collapsed");
    const messages = header.nextElementSibling;
    messages.classList.toggle("collapsed");
}

// ===== Analytics =====
function initAnalytics() {
    animateCounters();

    // Ticket Velocity Chart
    new Chart(document.getElementById("velocityChart"), {
        type: "bar",
        data: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            datasets: [{
                label: "Tickets Closed",
                data: [3, 5, 2, 4],
                backgroundColor: "rgba(37,99,235,0.7)",
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, ticks: { stepSize: 1 } },
                x: { grid: { display: false } }
            },
            animation: { duration: 1000, easing: "easeOutQuart" }
        }
    });

    // Priority Distribution Chart
    new Chart(document.getElementById("priorityChart"), {
        type: "doughnut",
        data: {
            labels: ["P1 — Critical", "P2 — Important", "P3 — Nice-to-Have"],
            datasets: [{
                data: [
                    workItems.filter(i => i.priority === "P1").length,
                    workItems.filter(i => i.priority === "P2").length,
                    workItems.filter(i => i.priority === "P3").length
                ],
                backgroundColor: ["#DC2626", "#F59E0B", "#16A34A"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: "bottom", labels: { padding: 16, font: { size: 12 } } }
            },
            animation: { duration: 1000, easing: "easeOutQuart" }
        }
    });

    // Team Workload Chart
    new Chart(document.getElementById("workloadChart"), {
        type: "bar",
        data: {
            labels: teamMembers.map(m => m.name),
            datasets: [{
                label: "Active Tickets",
                data: teamMembers.map(m => workItems.filter(i => i.assignee.id === m.id && i.status !== "Done").length),
                backgroundColor: ["#2563EB", "#0EA5E9", "#8B5CF6"],
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { display: false } },
                y: { grid: { display: false } }
            },
            animation: { duration: 1000, easing: "easeOutQuart" }
        }
    });
}

// ===== Toast Notifications =====
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${escapeHtml(message)}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== Utility Functions =====
function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}

function formatDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDateTime(timestamp) {
    const d = new Date(timestamp);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " +
           d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function notifIcon(type) {
    const icons = { info: "info-circle", warning: "exclamation-triangle", update: "sync-alt", completion: "check-circle" };
    return icons[type] || "info-circle";
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
