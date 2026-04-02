# Har Krishna Pharma - Product Requirements Document

## Project Overview
**Project Name:** Har Krishna Pharma Website  
**Type:** B2B Pharmaceutical Distribution Website  
**Owner:** Jaspal Singh  
**Started:** January 2, 2026  

## Original Problem Statement
Design a premium, modern, and highly professional website for a pharmaceutical firm named "Har Krishna Pharma." The website should reflect trust, quality, and large-scale distribution capability, targeting pharmaceutical companies, distributors, and healthcare partners.

### Key Requirements:
- Ultra-clean, minimalistic design inspired by luxury brands
- White + soft blue + subtle green color palette
- Smooth animations, glassmorphism or soft shadows
- High-quality imagery placeholders
- Modern, sharp, and readable typography
- B2B focus with TWO distinct audiences:
  - **Clients:** Pharma manufacturers (suppliers)
  - **Consumers:** Distributors/medical shops (buyers)

## Business Information
- **Company Name:** Har Krishna Pharma
- **Owner:** Jaspal Singh
- **Phone:** 8009004666
- **Email:** jaspaljaspaal@gmail.com
- **Address:** MMD1 413 sector d1 lda colony kanpur road lucknow 226012
- **Map Link:** https://maps.app.goo.gl/x3URG5HYhjb8HhSZ6

## User Personas

### Persona 1: Pharmaceutical Manufacturer
- **Goal:** Find reliable distributor to expand market reach
- **Needs:** Pan-India distribution, compliance, tracking, fast market penetration
- **Pain Points:** Limited distribution channels, slow market entry

### Persona 2: Medical Shop/Distributor
- **Goal:** Source quality medicines at competitive prices
- **Needs:** Wide product range, genuine products, fast delivery, good margins
- **Pain Points:** Product authenticity concerns, delivery delays, pricing issues

## Architecture & Tech Stack
- **Frontend:** React with Tailwind CSS, Shadcn UI components
- **Backend:** FastAPI (Python) - *To be implemented*
- **Database:** MongoDB - *To be implemented*
- **Styling:** Tailwind CSS with custom design system
- **Icons:** Lucide React
- **Notifications:** Sonner (toast notifications)
- **Maps:** Google Maps embed integration

## What's Been Implemented (Jan 2, 2026)

### ✅ Frontend Pages (Mock Data)
1. **Home Page**
   - Hero section with dual CTA buttons
   - Stats section (500+ partners, 50+ manufacturers, 15+ states, 99.8% delivery)
   - For Manufacturers section (4 benefit cards)
   - For Distributors section (4 benefit cards)
   - Why Choose Us section (4 key points)
   - Testimonials section (3 testimonials)
   - Partners section (6 placeholder logos)
   - Final CTA section

2. **About Us Page**
   - Mission & Vision sections
   - Company story with owner information
   - Core values (4 values)
   - Journey/Milestones (4 key metrics)
   - Leadership section
   - Certifications & Compliance

3. **Products Page**
   - Product categories grid (6 categories)
   - 1000+ SKUs showcase
   - CTA for product enquiry

4. **Distribution Network Page**
   - Pan-India coverage map with Google Maps integration
   - States coverage list (15+ states)
   - Warehouse locations (Lucknow, Delhi, Mumbai)
   - Logistics capabilities showcase

5. **Contact Page**
   - Contact information cards (Phone, Email, Address)
   - Contact form (Name, Email, Phone, Business Type, Message)
   - Business hours display
   - Google Maps integration

6. **Product Enquiry Page**
   - Comprehensive enquiry form
   - Personal information section
   - Product information section
   - Business type selection
   - Stats display (24hr response, 1000+ products, 100% genuine)

7. **Admin Login Page**
   - Secure login form
   - Email and password fields
   - Remember me & Forgot password options

### ✅ Components
- **Header:** Sticky navigation with top bar (contact info, admin login)
- **Footer:** Multi-column footer with links, services, contact info, social media
- **Mock Data:** Comprehensive mock data structure for all content

### ✅ Design Features
- Premium white + soft blue + soft green color palette
- Glassmorphism and subtle shadow effects
- Smooth transitions and hover effects
- Responsive design (mobile-first)
- Custom scrollbar styling
- Professional B2B aesthetic
- Clear visual separation for manufacturers vs distributors

## Prioritized Backlog

### P0 - Backend Development (Next Phase)
1. **Authentication System**
   - Admin login/logout
   - JWT token management
   - Session handling
   - Password reset functionality

2. **Admin Dashboard**
   - Product management (CRUD)
   - Enquiry management
   - Contact form submissions view
   - Partner/testimonial management
   - Content management system

3. **API Endpoints Required**
   - `POST /api/auth/login` - Admin authentication
   - `POST /api/enquiry` - Product enquiry submission
   - `GET /api/enquiry` - Get all enquiries (admin)
   - `POST /api/contact` - Contact form submission
   - `GET /api/contact` - Get all contact submissions (admin)
   - `GET /api/products` - Get all products
   - `POST /api/products` - Create product (admin)
   - `PUT /api/products/:id` - Update product (admin)
   - `DELETE /api/products/:id` - Delete product (admin)

4. **Database Models**
   - User (Admin)
   - Product
   - ProductCategory
   - Enquiry
   - ContactSubmission
   - Partner
   - Testimonial

### P1 - Enhanced Features
1. Newsletter subscription functionality
2. Product search and filtering
3. Bulk order functionality
4. Real-time inventory tracking integration
5. Email notifications for enquiries
6. WhatsApp integration for quick contact

### P2 - Future Enhancements
1. Distributor portal (view orders, track shipments)
2. Manufacturer portal (view distribution analytics)
3. Multi-language support
4. Blog/Resources section
5. Live chat support
6. Mobile app
7. Advanced analytics dashboard

## API Contracts (To Be Implemented)

### Admin Authentication
```
POST /api/auth/login
Body: { email, password }
Response: { token, user: { id, email, name } }
```

### Product Enquiry
```
POST /api/enquiry
Body: {
  name, email, phone, company, businessType,
  productCategory, productName, quantity, message
}
Response: { success, enquiryId, message }
```

### Contact Form
```
POST /api/contact
Body: { name, email, phone, businessType, message }
Response: { success, contactId, message }
```

## Next Action Items
1. **Immediate:** Implement backend authentication system
2. **Next:** Create admin dashboard for content management
3. **Then:** Build API endpoints for enquiry and contact forms
4. **Finally:** Integrate frontend with backend, remove mock data

## Notes
- All forms currently use mock submissions (console.log + toast)
- Partner logos are placeholders - client will provide actual logos
- Product images are placeholders - will be updated with real images
- Google Maps is embedded with provided address
- Mock data is stored in `/app/frontend/src/mock/mockData.js`
- Admin authentication logic to be implemented with backend
