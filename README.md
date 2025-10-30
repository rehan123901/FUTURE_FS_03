# Nike Website Redesign

A modern, responsive Nike-inspired website built with Next.js, Tailwind CSS, and a mock CMS structure that simulates Strapi functionality.

## 🚀 Features

- **Modern Design**: Clean, minimalist design inspired by Nike's aesthetic
- **Responsive Layout**: Fully responsive design that works on all devices
- **Product Catalog**: Dynamic product pages with filtering and search
- **SEO Optimized**: Built-in SEO features with sitemap and robots.txt
- **Mock CMS**: Simulated Strapi-like API structure for content management
- **Performance**: Optimized for speed and user experience

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **CMS**: Mock API structure (simulating Strapi)
- **Icons**: Heroicons (SVG)
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nike-redesign
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── products/          # Product pages
│   │   ├── page.tsx       # Products listing
│   │   └── [slug]/        # Dynamic product pages
│   ├── not-found.tsx      # 404 page
│   ├── sitemap.ts         # SEO sitemap
│   └── robots.ts          # SEO robots.txt
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── FeaturedProducts.tsx
│   ├── Categories.tsx
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx
│   ├── ProductDetails.tsx
│   ├── RelatedProducts.tsx
│   └── Footer.tsx
└── lib/                   # Utilities and mock data
    └── mockData.ts        # Mock API data
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Black (#000000)
- **Secondary**: White (#ffffff)
- **Accent**: Orange (#ff6900)
- **Gray**: Multiple shades for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Components
- **Responsive Navigation**: Mobile-friendly header with hamburger menu
- **Hero Section**: Eye-catching landing area with call-to-action
- **Product Grid**: Responsive product cards with hover effects
- **Category Sections**: Visual category browsing
- **Product Details**: Comprehensive product pages with galleries
- **Footer**: Complete site footer with links and newsletter signup

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔧 Mock CMS Structure

The project includes a mock CMS structure that simulates Strapi functionality:

### Data Models
- **Products**: Complete product information with variants
- **Categories**: Product categories with metadata
- **Hero Banners**: Dynamic banner content

### API Functions
- `getProducts()`: Fetch products with filtering
- `getProductBySlug()`: Get single product by slug
- `getCategories()`: Fetch all categories
- `getHeroBanners()`: Get active hero banners

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔄 Converting to Real Strapi

To replace the mock data with real Strapi:

1. **Install Strapi**:
```bash
npx create-strapi-app@latest my-strapi-backend --quickstart
```

2. **Create Content Types**:
   - Product (with fields matching the Product interface)
   - Category
   - Hero Banner

3. **Update API Calls**:
   - Replace mock functions in `lib/mockData.ts`
   - Use Strapi's REST or GraphQL API
   - Handle authentication if needed

4. **Environment Variables**:
```env
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-api-token
```

## 📈 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting by Next.js
- **SEO**: Built-in meta tags, sitemap, and robots.txt
- **Accessibility**: Semantic HTML and ARIA labels
- **Mobile-First**: Responsive design starting from mobile

## 🎯 Future Enhancements

- **E-commerce Integration**: Add shopping cart and checkout
- **User Authentication**: User accounts and profiles
- **Search Functionality**: Advanced product search
- **Reviews System**: Product reviews and ratings
- **Wishlist**: Save favorite products
- **Real CMS**: Replace mock data with Strapi
- **Analytics**: Add Google Analytics or similar
- **PWA**: Make it a Progressive Web App

## 📄 License

This project is for educational purposes. Nike is a trademark of Nike, Inc.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.