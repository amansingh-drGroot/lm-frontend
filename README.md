# Membership Management Platform - Vue.js Frontend

A modern Vue.js frontend built with Nuxt 3 for the Membership Management Platform backend.

## Technology Stack

- **Framework**: Nuxt 3 (Vue.js 3)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Pinia (optional, using composables for now)
- **HTTP Client**: Axios

## Project Structure

```
membership-management-frontend/
├── assets/
│   └── css/
│       └── main.css          # Tailwind CSS imports
├── composables/
│   ├── useApi.ts             # API client with all endpoints
│   └── useAuth.ts            # Authentication composable
├── layouts/
│   ├── default.vue           # Default layout
│   ├── admin.vue             # Admin dashboard layout
│   └── customer.vue          # Customer portal layout
├── middleware/
│   ├── auth.ts               # Authentication middleware
│   ├── admin.ts              # Admin-only middleware
│   └── customer.ts           # Customer-only middleware
├── pages/
│   ├── login.vue             # Login page (admin/customer)
│   ├── signup.vue            # Customer signup page
│   ├── admin/
│   │   └── dashboard.vue     # Admin dashboard
│   └── customer/
│       ├── dashboard.vue      # Customer membership view
│       └── history.vue        # Membership history
├── types/
│   └── index.ts              # TypeScript types matching backend DTOs
├── nuxt.config.ts            # Nuxt configuration
├── package.json              # Dependencies
└── tailwind.config.js        # Tailwind CSS configuration
```

## Features

### Authentication
- Admin login
- Customer login
- Customer signup
- JWT token management
- Role-based route protection

### Admin Dashboard
- Overview statistics (customers, memberships, revenue)
- Recent activities feed
- Navigation to management pages

### Customer Portal
- View current membership
- Membership history
- Request/deactivate memberships

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend API running on `http://localhost:8080` (or configure via `.env`)

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd membership-management-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Create a `.env` file (optional, defaults to `http://localhost:8080`):
   ```env
   API_BASE_URL=http://localhost:8080
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run generate` - Generate static site
- `npm run preview` - Preview production build

## API Integration

The frontend is fully integrated with the Swift backend API. All endpoints are available through the `useApi()` composable:

```typescript
const api = useApi()

// Authentication
await api.adminLogin(email, password)
await api.customerLogin(email, password)
await api.customerSignup({ name, email, phone, password })

// Dashboard
await api.getDashboard()

// Customers
await api.listCustomers(page, limit, search)
await api.createCustomer({ name, email, phone })
await api.updateCustomer(id, { name, phone })
await api.deleteCustomer(id)

// Membership Plans
await api.listPacks(page, limit)
await api.createPack({ name, description, sku, price, validity_months })
await api.updatePack(id, { name, description, sku, price, validity_months })
await api.deletePack(id)

// Memberships
await api.listSubscriptions(page, limit, status)
await api.approveSubscription(id)
await api.assignSubscription(customerId, packId)
await api.unassignSubscription(customerId, subscriptionId)

// Customer Self-Service
await api.getCurrentSubscription()
await api.requestSubscription(sku)
await api.deactivateSubscription()
await api.getSubscriptionHistory(page, limit)
```

## Authentication Flow

1. User logs in via `/login` (admin or customer)
2. JWT token is stored in `localStorage`
3. Token is automatically added to all API requests via axios interceptor
4. Middleware protects routes based on user role
5. On 401 errors, user is automatically logged out and redirected

## Default Credentials

Use the default admin credentials from your backend:
- Email: `admin@example.com`
- Password: `admin123`

## Next Steps

To complete the frontend, you may want to add:

1. **Admin Management Pages**:
   - `/admin/customers` - Customer list with CRUD
   - `/admin/packs` - Membership plan management
   - `/admin/subscriptions` - Membership management

2. **Customer Pages**:
   - `/customer/request` - Request new membership

3. **Additional Features**:
   - Form validation
   - Loading states
   - Error handling improvements
   - Toast notifications
   - Data tables with sorting/filtering

## Development Notes

- The API client automatically handles JWT tokens
- All API calls are typed with TypeScript
- Tailwind CSS is used for styling with teal color scheme
- The app uses Nuxt 3's file-based routing
- Middleware ensures proper authentication and authorization

## License

See LICENSE file for details.
