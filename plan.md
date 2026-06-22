# SHONA GARMENTS — Project Requirements Document

## 1. Project Overview

SHONA GARMENTS requires a premium, professional, production-ready garment website for showcasing and selling men's and women's night wear and casual wear.

The website must provide a modern fashion-brand browsing experience for customers and a simple Admin Dashboard for the business owner to manage products, combo offers, orders, images, and website content.

The primary ordering method is WhatsApp Checkout. No online payment gateway is required. No customer login is required.

The application must be built as a bundled web app with its own local database using SQLite, making it easy to deploy, backup, and maintain for a single-business use case.

---

## 2. Business Information

### Brand Name

SHONA GARMENTS

### Business Type

Men's and Women's Night Wear and Casual Wear

### Target Customers

* Retail customers
* Wholesale buyers
* Dealers
* Bulk order customers

### Core Business Goal

Create a premium digital storefront where customers can browse products, view details, add items to cart, and place orders directly through WhatsApp.

---

## 3. Core Objectives

The website must achieve the following objectives:

* Premium fashion-brand visual quality
* Minimal, elegant, professional interface
* Mobile-first responsive experience
* Fast product browsing
* WhatsApp-based ordering
* Simple Admin Dashboard
* Easy product and combo management
* Local image upload support
* SQLite-based bundled database
* Production-ready deployment
* SEO-friendly pages
* No unnecessary complexity

---

## 4. Technology Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Framer Motion
* React Router
* Axios or TanStack Query

### Backend

* Node.js
* Express.js

### Database

* SQLite

### ORM

* Prisma ORM

### Authentication

* JWT
* bcrypt

### Image Upload

* Multer

### File Storage

* Local server storage

### Deployment Model

The application must be bundled as a single deployable web app.

The backend will serve:

* API routes
* Admin authentication
* Uploaded product images
* Built frontend static files
* SQLite database connection

The frontend will be built using Vite and served from the Express backend in production.

---

## 5. Database Decision

SQLite must be used as the primary database for this project.

### SQLite Usage

SQLite will store:

* Products
* Product images
* Categories
* Combo offers
* Cart-converted order records
* Admin account
* Website settings
* Contact information
* Homepage banner data
* Bulk enquiry logs

### SQLite Storage Location

Recommended structure:

```txt
/server/data/shona.db
/server/uploads/products
/server/uploads/combos
/server/uploads/banners
```

### SQLite Requirements

* Prisma must manage the database schema.
* Migrations must be included.
* Database file must be easy to backup.
* Upload folders must be included in backup instructions.
* Application must not depend on external database services.
* The database path must be configurable using environment variables.

---

## 6. Product Scope

### Included Features

The project must include:

* Public customer-facing website
* Product listing pages
* Product details page
* Category filtering
* Product search
* Cart system
* WhatsApp Checkout
* Combo offer display
* Bulk order enquiry
* About page
* Quality page
* Contact page
* Admin Dashboard
* Product management
* Combo management
* Order record viewing
* Website settings management
* Image upload management

### Excluded Features

The project must not include:

* Customer login
* Customer account system
* Payment gateway
* Online transaction processing
* Multi-admin system
* Staff roles
* Fake reviews
* Demo products in production
* Dummy prices in production
* Complex ERP features
* Delivery tracking system
* Coupon engine
* Wishlist system

---

## 7. User Types

## 7.1 Customer

A customer can:

* Visit the website
* Browse products
* Search products
* Filter by category
* View product details
* Select size, color, and quantity
* Add products to cart
* Place order through WhatsApp
* Submit bulk enquiry through WhatsApp

No customer login is required.

---

## 7.2 Admin

The admin is the business owner.

There must be only one admin account.

The admin can:

* Login securely
* Add products
* Edit products
* Delete products
* Upload product images
* Enable or disable products
* Update stock status
* Manage combo offers
* View received order records
* Update WhatsApp number
* Update business information
* Update homepage banner
* Update contact details

No staff accounts or role-based access control are required.

---

# 8. Public Website Structure

## 8.1 Home Page

The home page must create a premium first impression.

### Home Page Sections

1. Hero banner
2. Featured collections
3. Men's collection preview
4. Women's collection preview
5. Combo offers
6. Quality and manufacturing highlights
7. Why choose SHONA GARMENTS
8. Bulk order call-to-action
9. Contact call-to-action
10. Footer

---

## 8.2 Hero Banner

### Purpose

The hero section must position SHONA GARMENTS as a premium garment brand.

### Content

* Brand headline
* Short brand description
* Primary CTA: Shop Collection
* Secondary CTA: Bulk Orders
* Premium product or lifestyle image
* Optional seasonal banner controlled from Admin Dashboard

### Visual Requirements

* Full-width section
* Clean typography
* Elegant spacing
* Warm ivory or soft beige background
* Luxury bronze CTA button
* No clutter
* No excessive animation

---

## 8.3 Featured Collections

### Collections

* Men's Night Wear
* Men's Casual Wear
* Women's Night Wear
* Women's Casual Wear
* Combo Offers

Each collection card must include:

* Collection image
* Collection title
* Short description
* View Collection action

---

## 8.4 Products Page

The products page must allow customers to browse all available products.

### Features

* Product grid
* Category filter
* Gender filter
* Search bar
* Sort by latest
* Sort by price
* Product availability display
* Responsive grid layout

### Product Card Content

Each product card must show:

* Product image
* Product name
* Category
* Price
* Available sizes
* Quick view or View Details button
* Add to Cart button

### Product Card Design

Product cards must feel premium and minimal.

Requirements:

* Clean image area
* Consistent aspect ratio
* Soft border
* Subtle shadow
* Smooth hover transition
* Clear product name
* Price should be readable but not visually aggressive
* No bright discount stickers unless controlled by combo section

---

## 8.5 Men's Collection Page

The men's collection page must display:

* Men's Night Wear
* Men's Casual Wear

### Filters

* Category
* Size
* Color
* Price range
* Availability

---

## 8.6 Women's Collection Page

The women's collection page must display:

* Women's Night Wear
* Women's Casual Wear

### Filters

* Category
* Size
* Color
* Price range
* Availability

---

## 8.7 Product Details Page

The product details page must show complete product information.

### Required Product Details

* Product images
* Product name
* Description
* Category
* Sizes
* Colors
* Price
* Stock status
* Quantity selector

### Actions

* Add to Cart
* WhatsApp Order

### Product Detail Layout

Desktop:

* Left side: product image gallery
* Right side: product information and actions

Mobile:

* Image gallery first
* Product information below
* Sticky bottom action area may be used for Add to Cart and WhatsApp Order

---

## 8.8 Combo Offers Page

The combo page must display active combo offers.

### Combo Display Content

Each combo must include:

* Combo image
* Combo title
* Included products
* Description
* Original price
* Combo price
* Discount information
* WhatsApp Order button

### Combo Actions

* Add combo to cart
* Order combo through WhatsApp

---

## 8.9 Quality Page

The quality page must build trust in the brand.

### Content Sections

* Fabric quality
* Manufacturing standards
* Stitching quality
* Comfort features
* Product durability
* Finishing process
* Quality checking process

### Purpose

This page must communicate that SHONA GARMENTS products are reliable, comfortable, and professionally manufactured.

---

## 8.10 About Page

The About page must explain the brand clearly.

### Required Sections

* Company introduction
* Brand story
* Vision
* Mission
* Quality commitment
* Manufacturing excellence
* Customer trust statement

### Tone

Professional, warm, confident, and trustworthy.

No exaggerated claims.

---

## 8.11 Bulk Orders Page

The bulk order page is for:

* Dealers
* Retailers
* Wholesale customers
* Bulk buyers

### Form Fields

* Name
* Company name
* Phone number
* Requirement details

### Submission Behavior

When the user submits the form, WhatsApp must open with a pre-filled enquiry message.

### WhatsApp Message Format

```txt
Bulk Order Enquiry - SHONA GARMENTS

Name:
Company Name:
Phone Number:
Requirement Details:
```

No backend form submission is required unless order logging is enabled.

---

## 8.12 Contact Page

The contact page must display:

* Business address
* Phone number
* WhatsApp number
* Email address
* Google Maps location
* Business hours, if provided

### Contact Actions

* Call button
* WhatsApp button
* Email button
* Open Maps button

---

## 8.13 Cart Page

The cart page must show products selected by the customer.

### Cart Details

Each cart item must include:

* Product image
* Product name
* Selected size
* Selected color
* Quantity
* Price
* Subtotal
* Remove item action

### Cart Summary

The cart summary must show:

* Total items
* Total quantity
* Total amount
* Checkout with WhatsApp button

---

# 9. WhatsApp Checkout

## 9.1 Customer Workflow

```txt
Customer visits website
↓
Browses products
↓
Views product details
↓
Selects size, color, and quantity
↓
Adds product to cart
↓
Goes to cart
↓
Clicks WhatsApp Checkout
↓
WhatsApp opens
↓
Pre-filled order message is sent to business WhatsApp
```

---

## 9.2 Checkout Fields

Before WhatsApp checkout, customer must provide:

* Customer name
* Phone number

No customer account should be created.

---

## 9.3 WhatsApp Order Message Format

```txt
New Order - SHONA GARMENTS

Customer Name:
Customer Phone:

Order Details:

1. Product Name:
   Size:
   Color:
   Quantity:
   Price:
   Subtotal:

2. Product Name:
   Size:
   Color:
   Quantity:
   Price:
   Subtotal:

Total Quantity:
Total Amount:

Please confirm availability and order details.
```

---

## 9.4 Order Logging

When WhatsApp Checkout is clicked, the backend must save an order record.

### Stored Order Data

* Customer name
* Customer phone number
* Ordered products
* Quantity
* Selected size
* Selected color
* Price at time of order
* Total amount
* Order date
* Order status

### Order Status Values

* WhatsApp Initiated
* Confirmed
* Cancelled
* Completed

Only basic status management is required.

---

# 10. Navigation Requirements

## 10.1 Desktop Navigation

Desktop navigation must include:

```txt
HOME
PRODUCTS
  - Men's Collection
  - Women's Collection
COMBOS
QUALITY
ABOUT
BULK ORDERS
CONTACT
CART
```

### Desktop Navigation Behavior

* Products item must support dropdown menu.
* Active page must be visually indicated.
* Navigation must remain clean and minimal.
* Header may become sticky on scroll.
* Header must not cover page content.

---

## 10.2 Mobile Navigation

Mobile navigation must use a premium hamburger menu.

### Mobile Menu Structure

```txt
HOME
PRODUCTS
  - Men's Collection
  - Women's Collection
COMBOS
QUALITY
ABOUT
BULK ORDERS
CONTACT
CART
```

### Mobile Menu Requirements

* Smooth slide animation
* Auto close on navigation
* Clear touch targets
* No layout flickering
* No broken scroll behavior
* Menu overlay must feel polished
* Cart link must be easily accessible

---

# 11. Admin Dashboard

## 11.1 Admin Authentication

The admin dashboard must be protected.

### Requirements

* Single admin account
* Login using email or username and password
* Password hashed using bcrypt
* JWT-based session
* Protected API routes
* Logout functionality

### Not Required

* Forgot password flow
* Multi-admin system
* Staff accounts
* Role management

---

## 11.2 Admin Dashboard Layout

The dashboard must be simple and usable.

### Sidebar Navigation

```txt
Dashboard
Products
Combos
Orders
Website Settings
Logout
```

### Dashboard Home

Display summary cards:

* Total products
* Active products
* Disabled products
* Total combos
* Active combos
* Total WhatsApp orders

---

## 11.3 Product Management

Admin can:

* Add product
* Edit product
* Delete product
* Upload product images
* Change price
* Update stock
* Enable product
* Disable product

### Product Fields

* Product name
* Slug
* Description
* Gender category
* Product category
* Sizes
* Colors
* Price
* Stock status
* Active status
* Product images
* Featured status

### Product Category Values

```txt
Men's Night Wear
Men's Casual Wear
Women's Night Wear
Women's Casual Wear
```

### Product Status

```txt
Active
Disabled
Out of Stock
```

---

## 11.4 Product Image Management

### Requirements

* Admin can upload multiple images per product.
* Images must be stored locally.
* Image path must be stored in SQLite.
* Admin can delete product images.
* One image must be marked as primary image.
* Product cards must use the primary image.

### Image Validation

* Accept only image files.
* Recommended formats: JPG, JPEG, PNG, WebP.
* Limit file size.
* Prevent unsafe file names.
* Store files with generated unique names.

---

## 11.5 Combo Management

Admin can:

* Add combo
* Edit combo
* Delete combo
* Enable combo
* Disable combo
* Upload combo image

### Combo Fields

* Combo title
* Slug
* Description
* Included products
* Original price
* Combo price
* Discount text
* Combo image
* Active status

---

## 11.6 Order Management

Admin can view WhatsApp checkout records.

### Order List Display

* Customer name
* Phone number
* Ordered products
* Total amount
* Order date
* Order status

### Order Detail Display

* Customer information
* Product list
* Size and color selections
* Quantity
* Price
* Total amount
* WhatsApp initiated date
* Status update option

---

## 11.7 Website Settings

Admin can update:

* WhatsApp number
* Phone number
* Email address
* Business address
* Google Maps link
* Homepage hero title
* Homepage hero subtitle
* Homepage banner image
* Business information
* About page content
* Quality page content

### Settings Storage

Website settings must be stored in SQLite.

The website must read dynamic settings from the backend.

---

# 12. Design Requirements

## 12.1 Brand Direction

The website must feel like a premium fashion brand.

### Visual Character

* Minimal
* Elegant
* Calm
* Professional
* Trustworthy
* Retail-ready

### Design Inspiration

The visual standard should be inspired by modern fashion and lifestyle websites such as:

* Zara
* H&M
* Lifestyle
* Myntra

The design must not copy these brands directly.

---

## 12.2 Color Palette

### Primary Background

Warm Ivory

Suggested value:

```txt
#FAF7F0
```

### Secondary Background

Soft Beige

Suggested value:

```txt
#EFE7DA
```

### Primary Text

Charcoal

Suggested value:

```txt
#252525
```

### Secondary Text

Muted Taupe

Suggested value:

```txt
#6F665C
```

### Accent

Luxury Bronze

Suggested value:

```txt
#A67845
```

### Border

Light Sand

Suggested value:

```txt
#DDD0BF
```

### White Surface

Soft White

Suggested value:

```txt
#FFFDF8
```

---

## 12.3 Typography

Typography must be clean, premium, and readable.

### Font Direction

Use a refined font pairing.

Recommended style:

* Elegant display font for headings
* Clean sans-serif font for body text

### Suggested Fonts

Headings:

```txt
Playfair Display
Cormorant Garamond
Libre Baskerville
```

Body:

```txt
Inter
Manrope
Lato
```

### Typography Rules

* Headings must have strong hierarchy.
* Body text must remain highly readable.
* Product names must be clear and not overly decorative.
* Buttons must use clean uppercase or title case styling.
* Avoid playful fonts.
* Avoid overly condensed fonts.
* Avoid inconsistent font sizes.

---

## 12.4 Layout Rules

The layout must follow these rules:

* Consistent spacing
* Clear section separation
* Wide breathing space
* Clean grid alignment
* No crowded product cards
* No unnecessary decorative elements
* No harsh colors
* No random gradients
* No emoji usage
* No unprofessional icons
* No excessive shadows
* No layout shifts

---

## 12.5 Animation Rules

Animations must be subtle.

### Allowed Animations

* Fade in
* Fade up
* Smooth hover effects
* Gentle menu slide
* Soft image reveal
* Smooth page transitions where appropriate

### Avoid

* Bounce effects
* Excessive zoom
* Flash animations
* Spinning loaders unless necessary
* Heavy parallax
* Animation that delays browsing
* Animation that causes layout shift

---

# 13. Responsive Requirements

The website must be fully responsive.

### Breakpoints

Support:

* Mobile
* Tablet
* Laptop
* Desktop

### Mobile Requirements

* Product grid must adapt to one or two columns.
* Navigation must use hamburger menu.
* Buttons must be easy to tap.
* Cart checkout must be easy to access.
* Product details must be readable.
* Forms must be simple and touch-friendly.
* No horizontal scrolling.

---

# 14. Performance Requirements

The website must load fast.

### Requirements

* Optimized images
* Lazy loading for product images
* Minified production build
* Efficient API queries
* No unnecessary frontend libraries
* No layout shifts
* No flickering
* Smooth scrolling
* Fast admin operations

### Image Performance

* Product images must use consistent dimensions.
* Images should be compressed before or during upload.
* Product cards must not jump while images load.
* Use placeholder skeletons or reserved image containers.

---

# 15. SEO Requirements

The website must be SEO-friendly.

### Requirements

* Proper page titles
* Meta descriptions
* Clean URLs
* Product slugs
* Open Graph metadata
* Structured content headings
* Alt text for product images
* Sitemap support
* Robots.txt support

### URL Structure

```txt
/
/products
/products/men
/products/women
/products/:slug
/combos
/quality
/about
/bulk-orders
/contact
/cart
/admin/login
/admin/dashboard
```

---

# 16. Backend API Requirements

## 16.1 Public APIs

### Products

```txt
GET /api/products
GET /api/products/:slug
GET /api/products/category/:category
```

### Combos

```txt
GET /api/combos
GET /api/combos/:slug
```

### Settings

```txt
GET /api/settings
```

### Orders

```txt
POST /api/orders
```

---

## 16.2 Admin APIs

### Authentication

```txt
POST /api/admin/login
GET /api/admin/me
POST /api/admin/logout
```

### Product Management

```txt
GET /api/admin/products
POST /api/admin/products
PUT /api/admin/products/:id
DELETE /api/admin/products/:id
POST /api/admin/products/:id/images
DELETE /api/admin/products/images/:imageId
```

### Combo Management

```txt
GET /api/admin/combos
POST /api/admin/combos
PUT /api/admin/combos/:id
DELETE /api/admin/combos/:id
```

### Order Management

```txt
GET /api/admin/orders
GET /api/admin/orders/:id
PUT /api/admin/orders/:id/status
```

### Website Settings

```txt
GET /api/admin/settings
PUT /api/admin/settings
POST /api/admin/settings/banner
```

---

# 17. Database Schema Requirements

## 17.1 Admin

Stores the single admin account.

Fields:

* id
* username
* email
* passwordHash
* createdAt
* updatedAt

---

## 17.2 Product

Stores product details.

Fields:

* id
* name
* slug
* description
* gender
* category
* price
* stockStatus
* isActive
* isFeatured
* createdAt
* updatedAt

---

## 17.3 ProductImage

Stores product image paths.

Fields:

* id
* productId
* imageUrl
* altText
* isPrimary
* createdAt

---

## 17.4 ProductVariant

Stores available product options.

Fields:

* id
* productId
* size
* color
* stockQuantity
* createdAt
* updatedAt

---

## 17.5 Combo

Stores combo offer details.

Fields:

* id
* title
* slug
* description
* originalPrice
* comboPrice
* discountText
* imageUrl
* isActive
* createdAt
* updatedAt

---

## 17.6 ComboItem

Stores products included in combos.

Fields:

* id
* comboId
* productId
* quantity

---

## 17.7 Order

Stores WhatsApp checkout records.

Fields:

* id
* customerName
* customerPhone
* totalAmount
* status
* createdAt
* updatedAt

---

## 17.8 OrderItem

Stores products inside each order.

Fields:

* id
* orderId
* productId
* productName
* selectedSize
* selectedColor
* quantity
* price
* subtotal

---

## 17.9 WebsiteSettings

Stores website and business settings.

Fields:

* id
* whatsappNumber
* phoneNumber
* email
* address
* googleMapsUrl
* heroTitle
* heroSubtitle
* heroBannerImage
* aboutContent
* qualityContent
* businessInfo
* updatedAt

---

# 18. Suggested Project Structure

```txt
shona-garments/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── product/
│   │   │   ├── cart/
│   │   │   └── admin/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   └── admin/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── styles/
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── data/
│   │   └── shona.db
│   ├── uploads/
│   │   ├── products/
│   │   ├── combos/
│   │   └── banners/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   ├── package.json
│   └── .env
│
├── package.json
├── README.md
└── PROJECT_REQUIREMENTS.md
```

---

# 19. Environment Variables

The backend must support environment configuration.

```txt
NODE_ENV=production
PORT=5000
DATABASE_URL="file:./data/shona.db"
JWT_SECRET=
ADMIN_EMAIL=
ADMIN_USERNAME=
ADMIN_PASSWORD=
WHATSAPP_NUMBER=
UPLOAD_DIR=./uploads
```

Admin password must be hashed during initial setup or seed process.

---

# 20. Security Requirements

### Authentication Security

* Passwords must be hashed using bcrypt.
* JWT secret must be stored in environment variables.
* Admin routes must be protected.
* Tokens must expire.
* Invalid login attempts must return safe error messages.

### Upload Security

* Validate file type.
* Restrict upload size.
* Rename uploaded files safely.
* Do not expose system file paths.
* Serve only files from allowed upload folders.

### API Security

* Validate request body data.
* Sanitize inputs.
* Prevent path traversal.
* Use CORS configuration properly.
* Do not expose stack traces in production.

---

# 21. Production Deployment Requirements

The project must be production deployable.

### Requirements

* Frontend production build
* Backend serves frontend build
* SQLite database stored in persistent storage
* Uploads stored in persistent storage
* Environment variables documented
* HTTPS compatible
* Domain ready
* Mobile responsive
* SEO configured
* Error handling included
* Backup instructions included

### Production Run Behavior

The deployed app should run with a command similar to:

```txt
npm run build
npm start
```

The backend must serve the built frontend from:

```txt
/client/dist
```

---

# 22. Backup Requirements

Since SQLite and local uploads are used, backup must include:

```txt
/server/data/shona.db
/server/uploads/
```

### Backup Notes

* Database backup alone is not enough.
* Uploaded images must be backed up with the database.
* File paths stored in SQLite must match uploaded image locations.
* Backup process must be documented in README.

---

# 23. Admin Setup Requirements

The project must include an initial admin setup method.

### Option 1: Seed Script

A seed script creates the first admin account.

```txt
npm run seed
```

### Option 2: Environment-Based Admin Creation

Admin credentials are read from environment variables during first setup.

Required:

* Admin email
* Admin username
* Admin password

After setup, password must be stored only as a bcrypt hash.

---

# 24. Content Rules

The website must not include fake or placeholder business claims.

### Not Allowed

* Fake customer reviews
* Fake ratings
* Fake delivery guarantees
* Fake brand history
* Dummy product prices in production
* Random stock images without replacement
* Unverified manufacturing claims

### Allowed

* Real product descriptions
* Real business information
* Real contact details
* Real quality details
* Real product images
* Real combo offers

---

# 25. UI Quality Acceptance Criteria

The final website must satisfy these criteria:

* Looks like a serious garment brand website
* Uses consistent spacing
* Uses strong typography hierarchy
* Has a refined color palette
* Has polished product cards
* Has smooth mobile navigation
* Has no flickering
* Has no layout shifts
* Has no emoji usage
* Has no childish visual elements
* Has no excessive animation
* Has clean admin forms
* Has readable product information
* Works properly on mobile and desktop

---

# 26. Functional Acceptance Criteria

## Customer Side

The customer must be able to:

* Open the home page
* Browse products
* Filter products by category
* Search products
* View product details
* Select size and color
* Add product to cart
* Update quantity in cart
* Remove product from cart
* Enter name and phone number
* Checkout through WhatsApp
* Submit bulk enquiry through WhatsApp
* View contact information

---

## Admin Side

The admin must be able to:

* Login securely
* View dashboard summary
* Add product
* Edit product
* Delete product
* Upload product images
* Disable product
* Enable product
* Add combo offer
* Edit combo offer
* Delete combo offer
* Disable combo offer
* Enable combo offer
* View WhatsApp order records
* Update order status
* Update WhatsApp number
* Update business contact details
* Update homepage banner
* Logout

---

# 27. Visual Direction Summary

The website must use a quiet luxury design style.

### Design Feel

* Ivory backgrounds
* Beige surfaces
* Charcoal text
* Bronze accents
* Soft borders
* High-quality product imagery
* Spacious layout
* Minimal interface
* Premium typography

### Overall Impression

The site must feel calm, refined, and commercially trustworthy.

It should not look like a generic template, a student project, or an auto-generated website.

---

# 28. Final Objective

Build a bundled, production-ready garment business website for SHONA GARMENTS using React, Vite, Tailwind CSS, Framer Motion, Node.js, Express.js, Prisma, and SQLite.

The website must allow customers to browse products and place orders through WhatsApp, while allowing the business owner to manage products, combos, images, orders, and website content from a simple single-admin dashboard.

The final application must be professional, minimal, elegant, mobile responsive, SEO-friendly, fast, and ready for real business deployment.
