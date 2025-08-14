# 🎵 Jammin' 92 - Radio Station Frontend

A modern, responsive radio station website built with HTML5, CSS3, and JavaScript. Features a professional black theme with vibrant colors, smooth animations, and an interactive audio player.

## ✨ Features

### 🎨 **Design & UI**
- **Professional Black Theme** with vibrant neon accents
- **Responsive Design** - works on all devices
- **Glass Morphism** effects with backdrop blur
- **Custom Branding** - "Jammin' 92" logo with glow effects
- **Modern Typography** using Inter font family

### 🎭 **Animations & Effects**
- **Scroll-triggered animations** using Intersection Observer
- **Parallax effects** for immersive experience
- **CSS keyframe animations** (fade, scale, bounce, slide, rotate)
- **Glow effects** and neon flicker animations
- **Staggered animations** for smooth visual flow
- **Scroll progress indicator**

### 🎵 **Audio Features**
- **Interactive Audio Player** with play/pause controls
- **Volume control** and track information
- **Now Playing bar** with live updates
- **Player modal** for enhanced listening experience

### 📱 **Interactive Elements**
- **Download App modal** with platform selection
- **Responsive navigation** with smooth transitions
- **Contact form** with validation
- **Social media integration**
- **Live stats display**

## 🚀 Quick Start

### **Option 1: Open Directly in Browser**
1. Download all files to your computer
2. Double-click `index.html`
3. Your website opens in your default browser

### **Option 2: Use Local Server (Recommended)**
```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP (if installed)
php -S localhost:8000
```

Then open: `http://localhost:8000`

### **Option 3: Live Server Extension**
1. Install Live Server extension in VS Code/Cursor
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
frontend-only/
├── index.html          # Main website file
├── css/
│   └── app.css        # Custom styles and animations
├── js/
│   ├── app.js         # Main JavaScript utilities
│   └── player.js      # Audio player functionality
├── package.json        # Node.js dependencies
├── tailwind.config.js  # Tailwind CSS configuration
├── vite.config.js      # Vite build configuration
├── postcss.config.js   # PostCSS configuration
├── resources/
│   ├── css/
│   │   └── app.css    # Tailwind directives
│   └── js/
│       └── app.js     # JavaScript entry point
└── README.md          # This file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Interactive functionality
- **Tailwind CSS** - Utility-first CSS framework
- **Alpine.js** - Lightweight JavaScript framework
- **Font Awesome** - Icon library
- **Google Fonts** - Inter font family

## 🎨 Customization

### **Colors & Theme**
The website uses a custom color palette:
- **Background**: Black (`#000000`)
- **Primary**: Cyan to Pink gradients
- **Accents**: Purple, Yellow, Green
- **Text**: White and Gray tones

### **Branding**
- **Logo**: "Jammin' 92" with custom styling
- **Colors**: Yellow outlined text with blue badge
- **Effects**: Glow animations and neon flicker

### **Animations**
All animations are CSS-based for performance:
- **Scroll animations**: Triggered when elements come into view
- **Hover effects**: Interactive feedback on user actions
- **Page load**: Smooth entrance animations

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🌐 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🔧 Development

### **Prerequisites**
- Node.js 16+ (for build tools)
- Modern web browser

### **Install Dependencies**
```bash
npm install
```

### **Build for Production**
```bash
npm run build
```

### **Development Server**
```bash
npm run dev
```

## 📝 Features Breakdown

### **Navigation**
- Sticky navigation with backdrop blur
- Smooth scroll to sections
- Mobile-responsive hamburger menu

### **Hero Section**
- Gradient background with parallax effects
- Animated title and description
- Call-to-action buttons
- Live statistics display

### **Shows Section**
- Daily show schedule
- Interactive show cards
- Time-based information

### **News Section**
- Latest news and updates
- Card-based layout
- Hover effects

### **Contact Section**
- Contact form with validation
- Contact information cards
- Social media links

### **Footer**
- Brand information
- Quick links
- Social media integration

## 🎯 Performance Features

- **Lazy loading** for images and content
- **CSS animations** instead of JavaScript for smooth performance
- **Optimized assets** for fast loading
- **Responsive images** for different screen sizes

## 🔒 Security Features

- **Form validation** on client-side
- **XSS protection** through proper HTML encoding
- **No external dependencies** that could pose security risks

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you have any questions or need help:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🚀 Deployment

### **GitHub Pages**
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Select source branch
4. Your site will be available at `https://username.github.io/repository-name`

### **Netlify**
1. Connect your GitHub repository
2. Build command: `npm run build` (if using build tools)
3. Publish directory: `.` (or `dist` if building)
4. Deploy automatically on push

### **Vercel**
1. Import your GitHub repository
2. Framework preset: Other
3. Build command: `npm run build` (if using build tools)
4. Output directory: `.` (or `dist` if building)

---

**Built with ❤️ for the Jammin' 92 Radio Station**

*Enjoy the music! 🎵*
