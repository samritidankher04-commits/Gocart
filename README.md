# GoCart - Multi-Vendor E-Commerce Platform

GoCart is a production-ready, full-stack multi-vendor e-commerce platform built with Next.js, React, Redux Toolkit, and Prisma ORM.

## Tech Stack

- **Frontend:** Next.js (App Router), React.js, Tailwind CSS
- **State Management:** Redux Toolkit
- **Database ORM:** Prisma
- **Database:** PostgreSQL
- **Authentication:** JWT with Role-Based Access Control (RBAC)
- **File Uploads:** Cloudinary

## Features

- **Authentication:** Login, Register (Customer & Vendor), Role-based Protected Routes.
- **Customer:** Browse products, Search/Filter, Cart management, Wishlist, Checkout, Order tracking.
- **Vendor:** Dashboard, Manage products (Add/Edit/Delete), View orders, Sales statistics.
- **Admin:** Dashboard, Manage users/vendors, Manage categories, Global order management, Analytics.

## Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd Gocart
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root directory and add the following:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/gocart?schema=public"
JWT_SECRET="your_jwt_secret"
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

### 4. Database Setup
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 5. Run the development server
```bash
npm run dev
```

## Folder Structure

- `app/`: Next.js App Router pages and API routes.
- `components/`: Reusable UI components.
- `redux/`: Redux Toolkit store and slices.
- `lib/`: Utility libraries (Prisma, Auth).
- `prisma/`: Database schema and seed scripts.
- `utils/`: Helper functions.

## License
MIT
