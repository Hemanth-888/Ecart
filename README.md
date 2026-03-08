# E-Shop - E-commerce Store Application

A full-featured e-commerce storefront built with React, TypeScript, and Tailwind CSS. The application includes user authentication, shopping cart functionality with persistent storage per user, product catalog, detailed product pages, real-time checkout, and responsive design.

## 🎯 Features

### User Authentication
- **User Registration**: Create a new account with email and password
- **User Login**: Sign in with existing credentials
- **Session Management**: Persistent sessions using cookies (7-day expiration)
- **Protected Routes**: Checkout page accessible only to authenticated users
- **User Profile Display**: Shows logged-in user email in header

### Shopping Cart
- **Add to Cart**: Add products from catalog or product detail page
- **Remove from Cart**: Remove items from cart
- **Update Quantities**: Change product quantities in real-time
- **User-Specific Carts**: Each user has their own saved cart
- **Guest Cart**: Non-authenticated users can store items in session
- **Cart Persistence**: Cart data saved in localStorage and synced per user

### Notifications
- **Real-time Feedback**: Visual notification banners for cart actions
- **Add to Cart Alert**: Green banner with checkmark appears when item is added
- **Remove from Cart Alert**: Red banner with X icon appears when item is removed
- **Auto-dismiss**: Notifications automatically disappear after 3 seconds
- **Non-intrusive UI**: Fixed position banner at top of page

### Product Features
- **Product Catalog**: Browse all available products on home page
- **Product Details**: View full product information, images, and descriptions
- **Add to Cart**: Quick add button in catalog and detailed product pages
- **Price Display**: Clear pricing with totals

### Checkout & Orders
- **Order Form**: Collect customer information (name, email, address, etc.)
- **Payment Methods**: Support for multiple payment methods
- **Order Confirmation**: Success page with order completion feedback
- **Cart Clearing**: Automatic cart clear after successful order

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19 | UI Library |
| TypeScript | ~5.9.3 | Type Safety |
| Vite | 7.3.1 | Build Tool & Dev Server |
| Tailwind CSS | 3.3.0 | Styling |
| React Router DOM | 6.30.3 | Client-side Routing |
| Lucide React | 0.263.1 | Icon Library |
| PostCSS | 8.4.0 | CSS Processing |
| Stripe | ^1.54.0 | Payment Integration |
| js-cookie | 3.0.1 | Cookie Management |

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher) or yarn

## 🚀 Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd practice
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

### Development Server

The Vite development server provides:
- Fast Hot Module Replacement (HMR)
- Instant server start
- On-demand file serving

### Building for Production

Build the application for production:
```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

Preview the production build locally:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Navigation header with auth UI
│   └── NotificationBanner.tsx  # Cart action notifications
├── context/
│   ├── CartContext.tsx         # Cart state management & logic
│   └── AuthContext.tsx         # Authentication state & logic
├── data/
│   └── products.ts             # Mock product data
├── pages/
│   ├── Home.tsx                # Product listing page
│   ├── ProductDetail.tsx       # Single product detail view
│   ├── Cart.tsx                # Shopping cart page
│   ├── Checkout.tsx            # Checkout form & order processing
│   ├── Login.tsx               # User login page
│   └── Register.tsx            # User registration page
├── App.tsx                      # Main app component & routes
├── main.tsx                     # Application entry point
└── index.css                    # Global styles
```

## 🔐 Authentication System

### How It Works

1. **Registration**: New users create an account with email and password
   - Data stored in localStorage under `users` key
   - Automatically logs in after successful registration

2. **Login**: Existing users sign in with credentials
   - Credentials verified against stored users in localStorage
   - Session created and stored in cookies (7-day expiration)

3. **Session Management**: 
   - User info persisted in cookies
   - Checked on app load to restore session
   - Logout clears cookies and auth state

4. **Cart Association**:
   - Cart key includes user email: `cart_${email}`
   - Guest users store in `cart_guest` key
   - Cart switches when user logs in/out

### User Data Storage

Currently, user data is stored in:
- **localStorage**: User credentials (for demo purposes only)
- **Cookies**: Active session information

⚠️ **Note**: For production, implement a backend with:
- Secure password hashing
- JWT token authentication
- Secure session management
- HTTPS encryption

## 🛒 Cart Management

### Context API Structure

```typescript
CartState {
  items: CartItem[]
  total: number
  notification: { message: string; type: 'add' | 'remove' } | null
}

CartAction
  - ADD_ITEM: Add product to cart
  - REMOVE_ITEM: Remove product from cart
  - UPDATE_QUANTITY: Change item quantity
  - CLEAR_CART: Empty entire cart
  - LOAD_CART: Load saved cart from storage
  - SET_NOTIFICATION: Display notification banner
```

### Features
- Add items with automatic quantity increment if already in cart
- Update quantities or remove items
- Automatic total calculation
- Real-time localStorage synchronization
- Auto-dismiss notifications after 3 seconds

## 🧪 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## 🌐 Deployment

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy React/Vite apps.

1. **Create Vercel Account**: Sign up at [vercel.com](https://vercel.com)

2. **Connect Repository**:
   - Go to Vercel dashboard
   - Click "New Project"
   - Import your GitHub/GitLab/Bitbucket repository

3. **Configure Build Settings**:
   ```
   Framework: Vite
   Build Command: npm run build
   Output Directory: dist
   ```

4. **Deploy**:
   - Vercel automatically deploys on git push
   - Your app is live at: `https://your-project.vercel.app`

5. **Environment Variables** (if needed):
   - Add environment variables in Vercel dashboard > Settings > Environment Variables

**Vercel Advantages**:
- Automatic deployments on push
- Free HTTPS SSL
- Global CDN
- Easy custom domains
- Zero configuration

### Option 2: Netlify

1. **Create Netlify Account**: Sign up at [netlify.com](https://netlify.com)

2. **Connect Repository**:
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Select your repository

3. **Configure Build**:
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Deploy**:
   - Netlify automatically deploys on push
   - Access at: `https://your-site.netlify.app`

### Option 3: GitHub Pages

1. **Update vite.config.ts**:
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/repository-name/',
   })
   ```

2. **Create GitHub Actions Workflow** (`.github/workflows/deploy.yml`):
   ```yaml
   name: Deploy

   on:
     push:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Enable GitHub Pages**:
   - Go to repository Settings > Pages
   - Set source to `gh-pages` branch
   - Your site is live at: `https://username.github.io/repository-name`

### Option 4: Self-Hosted (VPS)

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Upload to Server**:
   ```bash
   scp -r dist/* user@yourserver.com:/var/www/html/
   ```

3. **Configure Web Server** (Nginx example):
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;

     root /var/www/html;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }

     # Enable gzip compression
     gzip on;
     gzip_types text/plain text/css application/json application/javascript;
   }
   ```

4. **Enable HTTPS** using Let's Encrypt:
   ```bash
   sudo certbot certonly --nginx -d yourdomain.com
   ```

5. **Restart Web Server**:
   ```bash
   sudo systemctl restart nginx
   ```

## 📝 Important Notes for Production

### Security Improvements Needed

1. **Authentication**: Replace localStorage/cookies with:
   - Backend API with secure user database
   - JWT tokens or sessions
   - Password hashing (bcrypt)
   - HTTPS only

2. **Payment Processing**: 
   - Integrate Stripe securely
   - Use Stripe webhooks for order confirmation
   - Never handle payment data on frontend

3. **Data Protection**:
   - Add CORS security headers
   - Implement rate limiting
   - Use environment variables for API keys

### Environment Variables

Create a `.env.local` file:
```
VITE_STRIPE_PUBLIC_KEY=your_stripe_key
VITE_API_URL=https://your-api.com
```

Access in code:
```typescript
const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
```

## 🔄 Development Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```

2. Make your changes and test locally:
   ```bash
   npm run dev
   ```

3. Lint your code:
   ```bash
   npm run lint
   ```

4. Build and verify:
   ```bash
   npm run build
   npm run preview
   ```

5. Commit and push:
   ```bash
   git add .
   git commit -m "feat: describe your changes"
   git push origin feature/your-feature
   ```

6. Create a Pull Request

## 📦 Dependencies Overview

| Package | Purpose |
|---------|---------|
| react | UI framework |
| react-dom | React DOM rendering |
| react-router-dom | Client-side routing |
| tailwindcss | Utility-first CSS framework |
| lucide-react | Icon library |
| @stripe/react-stripe-js | Stripe component library |
| js-cookie | Secure cookie management |

## 🐛 Troubleshooting

### Port 5173 Already in Use
```bash
# Kill the process using port 5173
# Windows: netstat -ano | findstr :5173
# macOS/Linux: lsof -i :5173
# Then kill the process
```

### Build Fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Cart Not Persisting
- Check if localStorage is enabled in browser
- Check browser console for errors
- Ensure user is logged in (cart switches per user)

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
- [TypeScript Documentation](https://www.typescriptlang.org)

## 📄 License

This project is licensed under the MIT License.
```

## Security Considerations

- Cart data is stored in localStorage (client-side only)
- Payment information is not stored client-side
- In production, implement server-side payment processing with Stripe
- Use HTTPS for secure data transmission

## Future Enhancements

- User authentication
- Product search and filtering
- Order history
- Admin panel
- Real payment integration with Stripe
- Product reviews and ratings
