# Product Requirements Document
**Project:** TaskFlow
**Team:** Team 8
**Team Number:** 8
**Participant:** Rahul Singh
**Date:** April 23, 2026
**Version:** 1.0

---

## 1. Executive Summary

TaskFlow is a project management dashboard designed for PMs, developers, and team leads to visualize and manage the full lifecycle of work items — from email and PRD intake through Azure DevOps ticket creation, task progress tracking, and Teams notification updates. The app provides a single-pane-of-glass view so teams can stay aligned without switching between tools.

---

## 2. Goals & Success Criteria

- [ ] SC-1: Users can view the status of all active work items on a single dashboard — within 5 seconds of opening the app
- [ ] SC-2: The app loads and runs entirely from static HTML/CSS/JS files (no server required)
- [ ] SC-3: The app is responsive on mobile (< 640px), tablet (640–1024px), and desktop (> 1024px)
- [ ] SC-4: Users can filter and find any ticket by status, priority, or assignee in under 3 clicks
- [ ] SC-5: Users can drag a ticket between Kanban columns and see the status update instantly

---

## 3. Target Audience

Internal team members — specifically **project managers**, **developers**, and **team leads** — who need a centralized view of work items flowing from intake (emails, PRDs) through execution and communication. These users currently switch between email, Azure DevOps, and Microsoft Teams to track progress. TaskFlow consolidates this information into one dashboard so they can make faster decisions and stay aligned.

---

## 4. Visual Design

- **Style:** Clean & Minimal — generous white space, subtle colours, modern sans-serif fonts
- **Colour palette:**
  - Primary: `#2563EB` (blue)
  - Secondary: `#0EA5E9` (sky blue)
  - Success: `#16A34A` (green)
  - Warning: `#F59E0B` (amber)
  - Danger: `#DC2626` (red)
  - Background: `#F8FAFC` (light grey)
  - Surface: `#FFFFFF` (white)
  - Text Primary: `#1E293B` (dark slate)
  - Text Secondary: `#64748B` (slate)
  - Border: `#E2E8F0` (light border)
- **Typography:** Inter (headings and body) via Google Fonts — clean, highly legible, modern
- **Layout:** Single page with a sticky top navigation bar and tabbed content sections below. Cards and panels with subtle shadows and rounded corners. Ample whitespace between elements.

---

## 5. Application Structure

### Pages / Sections
| Section | Description |
|---------|-------------|
| **Dashboard** | Overview with summary stats (total tickets, open, in progress, done, blocked) and a table/card grid of all work items |
| **Intake** | Panel showing incoming emails and PRD excerpts with extracted requirements and a preview of tickets to be created |
| **Progress** | Kanban board with columns: New, In Progress, Review, Done, Blocked — tickets displayed as draggable cards |
| **Notifications** | Chronological feed of Teams notification messages grouped by ticket |
| **Analytics** | Charts showing ticket velocity, average time-to-close, tickets by priority, and team workload distribution |

### Navigation
Sticky top header bar with:
- App logo and name ("TaskFlow") on the left
- Tab links: Dashboard, Intake, Progress, Notifications, Analytics
- Active tab highlighted with an underline accent

### Footer
No footer.

---

## 6. Core Features

### Feature 1 — Work Item Dashboard ⭐ MVP
**Priority:** P1 — Critical (core business value; the app is not useful without this)
**Description:** Users can view a centralized dashboard displaying all work items with their current status, priority, assignee, and due date. Summary stat cards at the top show counts for each status category.
**User story:** As a team lead, I want to see all active work items and their statuses on one screen so that I can quickly assess team progress without checking multiple tools.
**Acceptance criteria:**
- [ ] AC-1: The dashboard displays at least 10 work items with title, status, priority, assignee, and due date visible
- [ ] AC-2: Summary stat cards show the count of tickets in each status (New, In Progress, Review, Done, Blocked) and update when filters are applied
- [ ] AC-3: Clicking a work item opens a detail modal showing full information including source, description, acceptance criteria, and activity history
- [ ] AC-4: Users can search work items by title using a text search bar, with results updating as they type
- [ ] AC-5: Users can filter work items by status, priority (P1/P2/P3), and assignee using dropdown filters

### Feature 2 — Email/PRD Intake Panel ⭐ MVP
**Priority:** P1 — Critical (the primary intake workflow; without it, there's no way to see how tickets originate)
**Description:** Users can view incoming emails and PRD documents in a dedicated intake panel. Each source shows extracted requirements and a preview of the Azure DevOps ticket that would be created from it.
**User story:** As a project manager, I want to see how incoming emails and PRD documents are converted into actionable tickets so that I can verify requirements are captured correctly before work begins.
**Acceptance criteria:**
- [ ] AC-1: The intake panel displays at least 5 sample emails with sender, subject, date, and a body excerpt
- [ ] AC-2: Each email shows 1–3 extracted requirements highlighted in the body text
- [ ] AC-3: At least 3 PRD excerpts are shown with their parsed feature items
- [ ] AC-4: Each intake item shows a "Ticket Preview" card with the proposed title, priority, and acceptance criteria
- [ ] AC-5: Users can click "Create Ticket" on a preview card and see it animate into the work item list (mock action)

### Feature 3 — Task Progress Tracker ⭐ MVP
**Priority:** P1 — Critical (essential for day-to-day task management and visibility)
**Description:** Users can track the progress of all tasks through a Kanban-style board with columns representing workflow stages. Cards can be dragged between columns to update status.
**User story:** As a developer, I want to move my tasks through workflow stages on a visual board so that my team can see what I'm working on and what's ready for review.
**Acceptance criteria:**
- [ ] AC-1: The Kanban board displays 5 columns: New, In Progress, Review, Done, and Blocked
- [ ] AC-2: Each card shows the ticket title, priority badge, assignee avatar, and due date
- [ ] AC-3: Users can drag and drop cards between columns, and the card's status updates visually on drop
- [ ] AC-4: Column headers display the count of tickets in that column
- [ ] AC-5: Cards in the "Blocked" column are visually distinct (e.g. red border or badge)

### Feature 4 — Teams Notification Feed
**Priority:** P2 — Important (enhances communication visibility but not essential for first use)
**Description:** Users can view a chronological feed of all Microsoft Teams notification messages associated with tickets, showing what was communicated and when.
**User story:** As a team lead, I want to see all Teams messages related to a work item in one feed so that I can track communication history without searching through Teams channels.
**Acceptance criteria:**
- [ ] AC-1: The notification feed displays at least 15 messages with timestamp, sender, ticket reference, and message content
- [ ] AC-2: Messages are grouped by ticket, with the ticket title as a collapsible section header
- [ ] AC-3: Each message shows a status indicator icon (info, warning, update, completion)
- [ ] AC-4: Users can filter notifications by ticket or by date range

### Feature 5 — Analytics Dashboard
**Priority:** P3 — Nice-to-Have (optional polish; provides insights but not required for core workflow)
**Description:** Users can view charts and metrics summarizing team performance, including ticket velocity, average time-to-close, distribution by priority, and team workload.
**User story:** As a project manager, I want to see visual analytics of my team's ticket throughput and workload so that I can identify bottlenecks and plan capacity.
**Acceptance criteria:**
- [ ] AC-1: A bar chart displays ticket velocity (tickets closed per week) for the last 4 weeks
- [ ] AC-2: A doughnut/pie chart shows the distribution of tickets by priority (P1, P2, P3)
- [ ] AC-3: A horizontal bar chart shows workload per team member (number of active tickets each)
- [ ] AC-4: A stat card shows average time-to-close in days
- [ ] AC-5: Charts animate on initial load with a smooth fade/grow transition

---

## 7. Data & Content

- **Data source:** Hardcoded mock data in JavaScript
- **Data model:**
  - **Work Items (10):** id, title, description, status (New/In Progress/Review/Done/Blocked), priority (P1/P2/P3), assignee, dueDate, source (email/PRD), createdDate, acceptanceCriteria[]
  - **Emails (5):** id, sender, subject, date, bodyExcerpt, extractedRequirements[], linkedTicketId
  - **PRD Excerpts (3):** id, projectName, sectionTitle, content, parsedFeatures[]
  - **Teams Messages (15):** id, sender, timestamp, ticketId, messageContent, type (info/warning/update/completion)
  - **Team Members (3):** id, name, avatarInitials, role
- **Sample data:** Include 10 work items covering a realistic mix of statuses and priorities, 5 emails from different senders with varied request types (bug report, feature request, change request, escalation, status inquiry), 3 PRD sections showing feature extraction, 15 Teams messages spread across tickets, and 3 team members (e.g. "Priya Sharma — PM", "Alex Chen — Developer", "Jordan Taylor — Team Lead")

---

## 8. Interactivity & Animations

- **Hover effects:** Cards lift with a subtle shadow increase on hover; buttons brighten on hover
- **Modal popup:** Clicking any ticket card opens a centered modal overlay with full ticket details, close on click-outside or X button
- **Search/filter bar:** Real-time text search filters the work item list as the user types; dropdown filters for status, priority, and assignee
- **Smooth scroll:** Clicking a nav tab smoothly scrolls to the corresponding section
- **Animated counters:** Dashboard stat cards count up from 0 to their value on page load
- **Animated charts:** Analytics charts animate with a grow/fade-in effect when the section comes into view
- **Drag-and-drop:** Kanban board cards can be dragged between columns with a visual placeholder during drag
- **Form validation:** The intake "Create Ticket" action validates that required fields are present before showing a success toast notification
- **Toast notifications:** Brief success/error messages slide in from the top-right corner and auto-dismiss after 3 seconds

---

## 9. Technical Requirements

- **Delivery format:** Static HTML/CSS/JS files only (no build tools, no framework required)
- **HTML:** Semantic HTML5
- **CSS:** Modern CSS (flexbox/grid), with clean utility classes
- **JavaScript:** Vanilla JS or a CDN-loaded library (e.g. Chart.js for analytics, SortableJS for drag-and-drop)
- **No backend:** All data is hardcoded or stored in localStorage
- **Browser support:** Latest versions of Chrome, Edge, Firefox
- **Responsive breakpoints:** Mobile (< 640px), Tablet (640–1024px), Desktop (> 1024px)

---

## 10. Out of Scope

- User authentication / login
- Backend API or database
- Build pipeline or bundler
- Real Azure DevOps API integration
- Real Microsoft Teams integration
- Real email service integration
- Third-party integrations (unless via CDN)
- Multi-user collaboration or real-time sync
- Data persistence beyond localStorage

---

## 11. Coverage Matrix

| Business Requirement | Description | Features | Status |
|---|---|---|---|
| BR-1 | Centralized view of all work items and statuses | Feature 1 (Work Item Dashboard) | ✅ Covered |
| BR-2 | Visualize email/PRD intake converting to tickets | Feature 2 (Email/PRD Intake Panel) | ✅ Covered |
| BR-3 | Track tasks through workflow stages | Feature 3 (Task Progress Tracker) | ✅ Covered |
| BR-4 | View Teams communication history per ticket | Feature 4 (Teams Notification Feed) | ✅ Covered |
| BR-5 | See team performance metrics and ticket analytics | Feature 5 (Analytics Dashboard) | ✅ Covered |
| BR-6 | Search and filter work items quickly | Feature 1 (search/filter in Dashboard) | ✅ Covered |
| BR-7 | Responsive access from mobile and tablet | All features (responsive design) | ✅ Covered |

---

## 12. Assumptions & Open Questions

### Assumptions Made

| # | Assumption | Based On | Impact if Wrong |
|---|---|---|---|
| 1 | Primary users are internal team members, not external clients | Participant specified PMs, developers, team leads | Would need role-based access and different data visibility |
| 2 | Azure DevOps tickets are represented as mock data — no real API integration | Workshop constraint (static HTML/CSS/JS only) | Would require backend services and authentication |
| 3 | Teams notifications are a read-only feed, not a real integration | Workshop constraint | Would require Microsoft Graph API integration |
| 4 | The app name "TaskFlow" is acceptable | Suggested by coach, confirmed by participant | Can be renamed in the header and throughout |

### Open Questions

- Should the Kanban board persist column changes in localStorage so they survive page refresh?
- Should the intake panel support manually adding a new email/PRD entry via a form, or is it purely a display of pre-loaded data?
- Are there specific Azure DevOps field names (e.g. "User Story", "Bug", "Task") that should be reflected in the ticket types?

---

## 13. Appendix — Wireframe Notes

### Dashboard Section
```
┌─────────────────────────────────────────────────────────┐
│  🔷 TaskFlow    [Dashboard] [Intake] [Progress] [Notif] [Analytics]  │
├─────────────────────────────────────────────────────────┤
│  [Total: 10]  [New: 3]  [In Progress: 3]  [Review: 2]  [Done: 1]  [Blocked: 1]  │
├─────────────────────────────────────────────────────────┤
│  🔍 Search...          [Status ▾] [Priority ▾] [Assignee ▾]         │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ Ticket 1 │ │ Ticket 2 │ │ Ticket 3 │ │ Ticket 4 │   │
│  │ P1 · Alex│ │ P2 · Priya│ │ P1 · Jordan│ │ P3 · Alex│   │
│  │ In Prog  │ │ New      │ │ Review   │ │ Done     │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Intake Section
```
┌─────────────────────────────────────────────────────────┐
│  📧 Emails (5)                    📄 PRD Excerpts (3)   │
├──────────────────────┬──────────────────────────────────┤
│  From: john@mmc.com  │  Extracted Requirements:         │
│  Subj: New feature   │  • Req 1: [highlighted]          │
│  Date: Apr 20, 2026  │  • Req 2: [highlighted]          │
│                      │                                  │
│  [body excerpt...]   │  Ticket Preview:                 │
│                      │  ┌─ Title: ... ──────────┐       │
│                      │  │  Priority: P1          │       │
│                      │  │  [Create Ticket]       │       │
│                      │  └────────────────────────┘       │
└──────────────────────┴──────────────────────────────────┘
```

### Progress (Kanban) Section
```
┌──────────┬──────────┬──────────┬──────────┬──────────┐
│  New (3) │ In Prog  │ Review   │ Done (1) │ Blocked  │
│          │   (3)    │   (2)    │          │   (1)    │
├──────────┼──────────┼──────────┼──────────┼──────────┤
│ [Card]   │ [Card]   │ [Card]   │ [Card]   │ [Card]   │
│ [Card]   │ [Card]   │ [Card]   │          │          │
│ [Card]   │ [Card]   │          │          │          │
└──────────┴──────────┴──────────┴──────────┴──────────┘
  ↕ drag     ↕ drag     ↕ drag     ↕ drag     ↕ drag
```
