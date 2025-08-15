# OurClot - Luxury Fashion E-commerce

## Overview

OurClot is a luxury fashion e-commerce website specializing in high-end clothing, shoes, and jewelry. The platform features an elegant, rose-gold themed design that emphasizes premium user experience and sophisticated visual presentation. The site is built as a multi-page application with dedicated sections for different product categories, a shopping cart system, and detailed product pages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Multi-page HTML Structure**: The application uses traditional HTML pages for different sections (index.html, clothing.html, shoes.html, jewelry.html, cart.html, product.html)
- **Client-side JavaScript**: All functionality is handled through vanilla JavaScript in script.js, including cart management, product display, and user interactions
- **CSS Grid/Flexbox Layout**: Modern CSS layout techniques with custom properties for consistent theming
- **Responsive Design**: Mobile-first approach with responsive navigation and layout adjustments

### Design System
- **Rose Gold Theme**: Custom CSS variables define a sophisticated color palette centered around rose gold (#E8B4B8) and complementary neutral tones
- **Typography Hierarchy**: Uses Google Fonts (Playfair Display for headings, Inter for body text) to create visual hierarchy
- **Animation Framework**: Custom CSS transitions and animations using cubic-bezier functions for smooth, professional interactions

### Data Management
- **Local Storage**: Cart data and user preferences are stored in browser localStorage
- **Static Product Data**: Products are defined as JavaScript objects within the script.js file, organized by category (clothing, shoes, jewelry)
- **No Backend Database**: Currently operates as a frontend-only application without server-side data persistence

### Shopping Cart System
- **Session-based Cart**: Cart items persist across page refreshes using localStorage
- **Dynamic Updates**: Real-time cart count updates and item management
- **Product Variants**: Support for product sizes and other variations

### Navigation Structure
- **Category-based Organization**: Main navigation includes dedicated pages for each product category
- **Universal Header**: Consistent navigation bar across all pages with logo, menu, search, and cart functionality
- **Product Detail Views**: Dedicated product pages with image galleries and detailed information

## External Dependencies

### Third-party Services
- **Google Fonts API**: Provides Playfair Display and Inter font families for typography
- **Pixabay Images**: Product images are sourced from Pixabay's CDN for placeholder content

### Frontend Libraries
- **No Framework Dependencies**: Built with vanilla HTML, CSS, and JavaScript
- **SVG Icons**: Custom SVG icons for UI elements (search, cart, navigation)

### Asset Requirements
- **Logo Assets**: Requires crown-logo.svg in the assets directory
- **Product Images**: Currently uses external image URLs from Pixabay

### Browser APIs
- **localStorage**: For cart persistence and user data storage
- **DOM Manipulation**: Standard browser APIs for dynamic content updates
- **Event Handling**: Click events, form interactions, and navigation

The application is designed to be lightweight and performant, with no build process or complex dependencies, making it suitable for static hosting environments.