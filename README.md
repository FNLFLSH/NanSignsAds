# Nansigns - Digital Signage Advertising Platform

A modern React web application for purchasing and managing digital signage advertisements online.

## Features

### Customer Features
- **Guest Checkout**: Purchase ads without creating an account
- **User Accounts**: Sign up and login to manage your ads
- **Ad Creation**: 
  - Upload custom ad images
  - Select multiple display locations
  - Set daily budget and campaign duration (similar to TikTok/Instagram ads)
  - Apply discount codes
- **Payment Integration**: Stripe and Square payment options (UI scaffolding)
- **Dashboard**: View all your ads, track status, and see purchase history

### Admin Features
- **Ad Approval Queue**: Review, approve, or reject customer-submitted ads
- **Ad Editing**: Edit customer ads (budget, duration, locations)
- **Customer Management**: View and edit customer information table
- **Dashboard**: Overview of revenue, active ads, and pending reviews

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Stripe** - Payment processing (UI scaffolding)
- **Square** - Payment processing (UI scaffolding)
- **Context API** - State management

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Start the development server:
```bash
npm run dev
```

3. Open the application in your browser:
   - The development server will start and display the local URL (typically `http://localhost:5173/`)
   - Open this URL in your web browser to access the application
   - The server will automatically reload when you make changes to the code

### Accessing the UI

Once the development server is running:

1. **Homepage**: Navigate to `http://localhost:5173/` to see the landing page
2. **Customer Portal**: 
   - Click "Get Started" or "Customer Portal" in the navigation
   - Or go directly to `http://localhost:5173/customer/dashboard`
   - To test without an account, click "Continue as guest" during checkout
3. **Admin Portal**:
   - Click "Login" in the navigation
   - Check the "Admin login" checkbox
   - Enter any email and password (mock authentication)
   - Click "Sign in" to access the admin dashboard at `http://localhost:5173/admin`
4. **Create an Ad**:
   - Navigate to `http://localhost:5173/customer/purchase`
   - Follow the step-by-step process to create and purchase an ad

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

This will start a local server to preview the production build.

## Project Structure

```
src/
├── components/
│   ├── admin/          # Admin-specific components
│   ├── auth/           # Authentication components
│   ├── customer/       # Customer-specific components
│   ├── layout/         # Header, Footer, Navigation
│   └── payment/        # Payment integration components
├── context/            # React Context providers
├── pages/              # Main page components
├── utils/              # Helper functions and constants
└── App.jsx             # Main app component
```

## Usage

### Customer Flow
1. Visit the homepage
2. Click "Get Started" or "Create Your First Ad"
3. Upload an ad image
4. Select one or more locations
5. Set daily budget and campaign duration
6. Apply discount code (optional)
7. Choose payment method (Stripe or Square)
8. Complete payment
9. Ad is submitted for admin approval

### Admin Flow
1. Login with admin credentials (check "Admin login" checkbox)
2. View pending ads in the approval queue
3. Approve, reject, or edit ads
4. Manage customer information
5. View dashboard metrics

## Color Scheme

The app uses a primary blue color scheme that can be customized in `tailwind.config.js`. The color scheme is designed to match the nansigns.com brand.

## Payment Integration

**Note**: The payment integrations are UI scaffolding only. In production, you'll need to:
- Set up Stripe/Square backend APIs
- Add environment variables for API keys
- Implement actual payment processing
- Handle webhooks for payment confirmations

## Mobile-First Design

The application is built with a mobile-first approach, ensuring optimal user experience across all device sizes.

## Development Notes

- All state is managed client-side using React Context
- No backend integration is included (frontend scaffolding only)
- Mock data is used for demonstration purposes
- Authentication is simulated (no real backend validation)

## License

Private project for Nansigns
