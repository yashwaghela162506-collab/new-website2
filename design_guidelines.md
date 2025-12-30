# Asia Grace Limited - Design Guidelines
**Next-Generation AI-Powered Corporate Platform**

## Design Approach
**Hybrid Approach**: Enterprise SaaS sophistication inspired by Stripe, Linear, and Vercel, combined with AWS Console patterns for admin interfaces. This platform demands premium corporate aesthetics with intelligent automation visibility.

## Core Design Principles
1. **Premium Enterprise Identity**: International corporate standards with subtle innovation signals
2. **Intelligent Clarity**: AI features visible but not overwhelming, sophisticated automation
3. **Trust & Authority**: Professional, secure, data-transparent experience
4. **Dual Personality**: Public-facing elegance + powerful admin control center

---

## Typography System

**Primary Font**: Inter or IBM Plex Sans via Google Fonts
- Headings: 600-700 weight, generous letter-spacing (-0.02em)
- Body: 400 weight, 1.6 line-height for readability
- Captions/Labels: 500 weight, uppercase for emphasis

**Hierarchy**:
- Hero Headlines: text-5xl to text-7xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Feature Titles: text-xl, font-semibold
- Body Text: text-base, font-normal
- Admin Data: text-sm to text-base, monospace for IDs/keys

---

## Layout & Spacing System

**Tailwind Units**: Standardize on 4, 6, 8, 12, 16, 20, 24 for consistency
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 (mobile)
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl for content, max-w-screen-2xl for admin

**Grid Strategy**:
- Public pages: 1-3 column responsive grids
- Admin panels: Dense 2-4 column data layouts with sidebar navigation
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Component Library

### Public Website Components

**Hero Section**:
- Full-width container with provided logo/image prominently displayed
- Overlay gradient (subtle dark gradient bottom-to-top for text readability)
- CTA buttons with backdrop-blur-md background treatment
- Voice greeting UI indicator (subtle, unobtrusive, mutable icon)

**Navigation**:
- Fixed header with subtle backdrop blur on scroll
- Logo left, navigation center, CTA right alignment
- Mobile: hamburger menu with smooth slide-in drawer

**Feature Cards**:
- Elevated cards with subtle border (border-gray-200)
- Icon + Title + Description + Subtle hover lift (transform scale)
- 3-column desktop, 1-column mobile

**AI Chat Interface**:
- Fixed bottom-right floating button
- Expandable chat window (400px width, 600px height)
- Message bubbles, typing indicators, professional avatar

### Authentication & Forms

**Login Pages**:
- Centered card layout (max-w-md)
- Social auth buttons with provider icons
- Clean form inputs with focus states (ring-2)
- Role-specific routing post-login

**Form Inputs**:
- Consistent height (h-12), rounded corners (rounded-lg)
- Clear labels above inputs, helper text below
- Validation states with color-coded borders

### Client Dashboard

**Layout**: Sidebar navigation (fixed left, 240px) + main content area
**Dashboard Cards**:
- Stats overview: 4-column grid showing key metrics
- Recent activity feed with timeline visualization
- Service subscription cards with status badges
- Quick actions panel with icon buttons

**Data Tables**:
- Striped rows for readability
- Sortable columns with icons
- Pagination controls bottom-center
- Action buttons right-aligned per row

### Admin Control Panel

**Super Admin Navigation**:
- Collapsible sidebar (expanded: 280px, collapsed: 64px)
- Grouped menu items with dividers
- Active state highlighting
- Top bar: breadcrumbs, notifications, user menu

**Admin Dashboard Density**:
- Multi-metric overview with sparkline charts
- Real-time status indicators
- Log viewer with monospace font, syntax highlighting
- Modal-based detail views (not new pages)

**Data Management Tables**:
- Bulk selection checkboxes
- Inline editing capabilities
- Advanced filters dropdown
- Export/import actions

---

## Images & Visual Assets

**Hero Image**: Provided screenshot/logo prominently featured full-width, high-resolution, with subtle parallax on scroll

**Supporting Images**:
- Team/about section: Professional corporate photography
- Service illustrations: Custom AI/tech-themed graphics or abstract visuals
- Dashboard: Chart placeholders, data visualization elements
- Trust indicators: Client logos, certification badges (if applicable)

---

## Animations & Interactions

**Minimal Strategic Animation**:
- Page transitions: Smooth fade (200ms)
- Card hover: Subtle lift (translateY -2px) + shadow increase
- Button states: Scale 0.98 on active
- Skeleton loading: Pulse animation for async content
- NO excessive scroll animations or parallax (professional restraint)

---

## Accessibility & Quality Standards

- WCAG AA compliance minimum
- Keyboard navigation throughout
- ARIA labels on interactive elements
- Sufficient contrast ratios (4.5:1 text, 3:1 UI)
- Focus indicators visible and clear

---

## Page-Specific Layouts

**Homepage**:
1. Hero with voice greeting UI
2. Services overview (3-column cards)
3. AI capabilities showcase (asymmetric 2-column)
4. Trust/credibility section (client logos, stats)
5. CTA section with demo request
6. Footer with company info, quick links

**Client Dashboard**:
- Overview, Services, Billing, Invoices, Support tabs
- Personalized greeting
- AI assistant always accessible

**Admin Panel**:
- Users, Roles, Services, Payments, Analytics, Settings, Logs sections
- System health indicators
- Comprehensive CRUD interfaces

---

**Design Philosophy Summary**: Enterprise-grade professionalism with AI-forward positioning. Every element conveys trust, capability, and global standards. The public site impresses; the admin panel empowers.