# EcoGoKart Server

Backend server for EcoGoKart - A location-based grocery and e-commerce delivery platform.

## Features

- 🛒 Multi-category product management
- 📦 Subcategory system with delivery type configuration
- 📍 Location-based delivery (Kadapa quick delivery zone)
- ⚡ Quick Delivery (within 1 hour for Kadapa)
- 📅 Scheduled Delivery (for all locations)
- 👤 User authentication (Customer, Delivery Partner, Admin)
- 🏪 Branch management
- 📱 Real-time order tracking with Socket.IO
- 🎨 AdminJS dashboard for easy management

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Fastify
- **Database:** MongoDB with Mongoose
- **Admin Panel:** AdminJS
- **Real-time:** Socket.IO
- **Authentication:** JWT

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install --force

# Create .env file
cp env.local .env

# Update .env with your credentials
MONGO_URI=your_mongodb_connection_string
USERNAME=your_admin_username
PASSWORD=your_admin_password
COOKIE_PASSWORD=your_secure_random_string_min_32_chars
PORT=3000
```

## Database Setup

```bash
# Seed the database (first time only)
node seedScript.js
```

## Running the Server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Server will run on: `http://localhost:3000`

Admin panel: `http://localhost:3000/admin`

## API Endpoints

### Authentication
- `POST /api/customer/register` - Register customer
- `POST /api/customer/login` - Customer login
- `POST /api/delivery/register` - Register delivery partner
- `POST /api/delivery/login` - Delivery partner login

### Categories
- `GET /api/categories` - Get all categories (with location filtering)
- Query params: `latitude`, `longitude`

### SubCategories
- `GET /api/subcategories` - Get all subcategories
- `GET /api/subcategories/:categoryId` - Get subcategories by category
- Query params: `latitude`, `longitude`, `deliveryType`

### Products
- `GET /api/products/:categoryId` - Get products by category
- `GET /api/products/subcategory/:subcategoryId` - Get products by subcategory
- Query params: `subcategoryId`

### Orders
- `POST /api/order` - Create order
- `GET /api/order/:id` - Get order by ID
- `GET /api/order` - Get orders (with filters)
- `PATCH /api/order/:id/status` - Update order status
- `POST /api/order/:id/confirm` - Confirm order

## Admin Panel

Access at: `http://localhost:3000/admin`

**Default Credentials (after seeding):**
- Email: `ritik@gmail.com`
- Password: `12345678`

**Resources:**
- Customer Management
- Delivery Partner Management
- Admin Management
- Branch Management
- Category Management
- SubCategory Management (with delivery types)
- Product Management
- Order Management

## Location-Based Delivery

### Kadapa Delivery Zone
- **Coordinates:** 14.477234, 78.804932
- **Radius:** 10km
- **Quick Delivery:** Available within zone
- **Delivery Time:** Within 1 hour

### Outside Kadapa
- **Quick Delivery:** Not available
- **Scheduled Delivery:** Available
- **Products:** Only non-perishable items (Electronics, Clothing, etc.)

## Delivery Types

### Quick Delivery
- Available only in Kadapa (10km radius)
- Delivery within 1 hour
- For perishable items (Groceries, Fresh produce)

### Scheduled Delivery
- Available for all locations
- Plan delivery for later
- For all product types

### Both
- Flexible delivery option
- Available based on user location
- For packaged foods, beverages, etc.

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── config.js          # Environment & session config
│   │   ├── connect.js         # Database connection
│   │   └── setup.js           # AdminJS setup
│   ├── controllers/
│   │   ├── auth/              # Authentication controllers
│   │   ├── order/             # Order controllers
│   │   ├── product/           # Product, category, subcategory controllers
│   │   └── tracking/          # Tracking controllers
│   ├── middleware/            # Custom middleware
│   ├── models/                # Mongoose models
│   │   ├── user.js
│   │   ├── branch.js
│   │   ├── category.js
│   │   ├── subcategory.js
│   │   ├── products.js
│   │   ├── order.js
│   │   └── counter.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── order.js
│   │   ├── products.js
│   │   └── index.js
│   └── utils/
│       └── locationUtils.js   # Location calculation utilities
├── app.js                     # Main application file
├── seedScript.js              # Database seeding script
├── package.json
├── .env                       # Environment variables (not in git)
└── README.md
```

## Environment Variables

```env
MONGO_URI=mongodb://localhost:27017/ecogokart
USERNAME=admin
PASSWORD=admin123
COOKIE_PASSWORD=your_secure_random_string_minimum_32_characters
PORT=3000
NODE_ENV=development
```

## Deployment

See [RAILWAY_DEPLOYMENT.md](../RAILWAY_DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Railway

1. Push code to GitHub
2. Connect Railway to your repository
3. Add environment variables
4. Deploy automatically

## Development

### Local Development
```bash
npm run dev
```

### Testing API
Use Postman, Thunder Client, or curl:
```bash
# Test categories endpoint
curl http://localhost:3000/api/categories

# Test with location
curl "http://localhost:3000/api/categories?latitude=14.477234&longitude=78.804932"
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Private - All rights reserved

## Support

For issues or questions:
- Email: iamrkp05@gmail.com
- Create an issue in the repository

## Changelog

### v1.0.0
- Initial release
- Basic CRUD operations
- Location-based filtering
- Delivery type system
- SubCategory implementation
- Admin panel integration
