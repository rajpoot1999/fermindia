<<<<<<< HEAD
# Fern India — Full-Stack-Ready React App

React 18 + Vite 5 + Tailwind CSS v4 + React Router v6. Complete multi-page frontend for Fern India's Interior Design + Furniture E-commerce + AI + Admin platform.

## Quick start

```bash
npm install
npm run dev         # http://localhost:5173
npm run build       # production build in dist/
npm run preview     # preview the built version
```

Node 18+ required.

## 45+ pages across three surfaces

### 🏠 Public site (shared Header + Footer)
| URL | Page |
|---|---|
| `/` | Homepage |
| `/services` · `/services/:slug` | Services + detail |
| `/shop` · `/shop/:productSlug` | Catalog + product detail |
| `/projects` · `/projects/:id` | Portfolio + project detail |
| `/ai-studio` | Full AI Room Studio |
| `/budget-calculator` | Budget calculator |
| `/designers` | Designer profiles |
| `/book-consultation` | 3-step consultation booking |
| `/blog` · `/blog/:slug` | Blog + post |
| `/about` · `/contact` | About + Contact |
| `/cart` · `/checkout` | Cart + 3-step checkout |
| `/login` · `/register` | Auth |
| `*` | 404 |

### 👤 Customer Dashboard (sidebar layout)
| URL | Page |
|---|---|
| `/account` | Dashboard home (project timeline) |
| `/account/orders` | Order history + tracking |
| `/account/projects` | Interior project tracker |
| `/account/saved-designs` | AI-generated designs |
| `/account/profile` | Profile + addresses + security |

### 🛡️ Admin Panel (dark sidebar, 20 modules)
| URL | Page |
|---|---|
| `/admin/login` | Admin sign-in (standalone) |
| `/admin` | Dashboard (KPIs, charts, recent orders, leads feed) |
| `/admin/analytics` | Traffic, devices, funnel, top pages |
| `/admin/products` | Products catalog (search, filter, bulk actions) |
| `/admin/inventory` | Stock across warehouses with alerts |
| `/admin/orders` | Orders with status filters |
| `/admin/coupons` | Coupons & promotional campaigns |
| `/admin/leads` | **Kanban-style CRM** pipeline + table view |
| `/admin/int-projects` | Interior project cards with progress |
| `/admin/designs` | Design versions + approvals |
| `/admin/manufacturing` | Factory floor: work orders + production lines |
| `/admin/customers` | Customer database |
| `/admin/staff` | Employees + roles + permissions |
| `/admin/suppliers` | Vendor database |
| `/admin/tickets` | Customer support tickets |
| `/admin/reviews` | Review moderation |
| `/admin/notifications` | Email/SMS/WhatsApp/Push templates |
| `/admin/cms` | Content management |
| `/admin/ai` | AI feature toggles + cost monitoring |
| `/admin/reports` | 12 pre-built reports |
| `/admin/settings` | Platform configuration (brand, payment, security…) |

## Structure

```
src/
├── main.jsx                    # BrowserRouter
├── App.jsx                     # All routes
├── index.css                   # Tailwind v4 + tokens
├── data/content.js
├── layouts/
│   ├── Layout.jsx              # Public shell
│   ├── DashboardLayout.jsx     # Customer dashboard
│   └── AdminLayout.jsx         # Admin panel (dark sidebar, top bar)
├── pages/
│   ├── HomePage.jsx + 18 public pages
│   ├── dashboard/              # 5 customer dashboard pages
│   └── admin/                  # 21 admin pages
└── components/
    ├── Header.jsx, Footer.jsx, etc. (23 site components)
    └── admin/                  # Admin-specific components
        ├── AdminPageHead.jsx
        ├── StatCard.jsx
        ├── StatusBadge.jsx
        └── BarChart.jsx        # BarChart, LineChart, DonutChart
```

## Admin panel highlights

- **Dark sidebar** grouped into Overview / Commerce / Interior / People / Support / System
- **Sticky top bar** with search, notifications, profile, "View site" link
- **Mobile responsive** — sidebar collapses to drawer
- **Lead CRM** with kanban board (6 pipeline stages, drag-ready cards)
- **Interior project cards** with live progress bars, team assignments
- **Manufacturing dashboard** with 3 production lines + work orders
- **Charts throughout** — inline SVG bar, line, donut (no external library)
- **Status badges** with semantic colours (12+ statuses mapped)
- **Data tables** with search, filters, bulk select, pagination
- **Role-based thinking** baked in — Staff page shows 10 roles with permissions

## Customising

- **Add admin page**: create `pages/admin/MyPage.jsx`, add to sidebar `navGroups` in `AdminLayout.jsx`, add route in `App.jsx`
- **Colours / fonts**: `src/index.css`
- **Content / mock data**: `src/data/content.js`
- **Icons**: add path in `src/components/Icon.jsx`

## Next steps for production

1. **Auth guards** — wrap `/admin` routes with a check that redirects to `/admin/login`
2. **API integration** — Laravel backend (as proposed). Replace mock arrays in each admin page with `useEffect` + fetch
3. **State management** — Zustand or Redux for cart + user context
4. **Charts** — swap SVG for Recharts/Visx if interactive tooltips needed
5. **Table library** — TanStack Table for sorting/virtual scrolling on big datasets
6. **Real-time** — hook WebSockets into admin notifications (as per proposal: Laravel Reverb)
7. **Permissions** — hide sidebar items based on user role

## License

Proprietary — Fern India Pvt Ltd.
=======
# fermindia
>>>>>>> 0a880629cbcf027cc565ec8cfa793bf1527d285e
