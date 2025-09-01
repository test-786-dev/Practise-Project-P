# 3D Developer Portfolio Website

A highly detailed, professional 3D developer portfolio website built with Next.js, featuring immersive 3D animations, smooth transitions, and a modern design that adapts to light/dark themes.

## ✨ Features

- **🎨 Modern Design**: Clean, professional layout with smooth animations
- **🌓 Theme Switching**: Light mode, dark mode, and system preference detection
- **🚀 3D Animations**: Interactive Three.js elements throughout the site
- **📱 Responsive**: Mobile-first design that works on all devices
- **⚡ Performance**: Optimized with Next.js App Router and server-side rendering
- **🎭 Smooth Animations**: Framer Motion for engaging user interactions
- **🎯 SEO Optimized**: Built-in metadata and optimization features

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 3d-developer-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.jsx           # Root layout with theme provider
│   └── page.jsx             # Main page component
├── components/
│   ├── 3D/                  # Three.js components
│   │   ├── CodeSphere.jsx   # 3D code sphere for hero
│   │   └── ThreeCanvas.jsx  # Three.js canvas wrapper
│   ├── Header.jsx           # Navigation header
│   ├── Hero.jsx             # Hero section with 3D background
│   ├── About.jsx            # About section
│   ├── Skills.jsx           # Skills showcase
│   ├── Projects.jsx         # Projects grid with filters
│   ├── Experience.jsx       # Timeline experience view
│   ├── Contact.jsx          # Contact form and info
│   ├── FAQ.jsx              # FAQ accordion
│   ├── Footer.jsx           # Footer with links
│   └── ThemeProvider.jsx    # Theme context provider
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── next.config.js           # Next.js configuration
└── README.md                # This file
```

## 🎨 Customization

### Personal Information

Update the following files with your information:

- **Contact details**: `components/Contact.jsx`
- **Social links**: `components/Footer.jsx` and `components/Contact.jsx`
- **Projects**: `components/Projects.jsx`
- **Experience**: `components/Experience.jsx`
- **Skills**: `components/Skills.jsx`
- **About content**: `components/About.jsx`

### Colors and Theme

The color scheme is defined in `tailwind.config.js` and `app/globals.css`. You can customize:

- Primary colors (currently cyan/blue)
- Dark mode colors
- Light mode colors
- Custom gradients

### 3D Elements

The 3D components are located in `components/3D/`:

- **CodeSphere.jsx**: Hero background 3D scene
- **ThreeCanvas.jsx**: Reusable Three.js wrapper

You can modify these or create new 3D components for different sections.

## 📱 Responsive Design

The website is built mobile-first with Tailwind breakpoints:

- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+

## 🌓 Theme System

The theme system supports:

- **Light Mode**: White background with dark text
- **Dark Mode**: Black background with white text
- **System Preference**: Automatically follows OS theme
- **Persistent**: Remembers user choice in localStorage

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Deploy to Other Platforms

The built application can be deployed to any static hosting service:

- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- Any VPS with nginx/Apache

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for any environment-specific configuration:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### Next.js Configuration

Modify `next.config.js` for:

- Image optimization
- Webpack configurations
- Build optimizations

### Tailwind Configuration

Customize `tailwind.config.js` for:

- Color schemes
- Font families
- Custom animations
- Extended utilities

## 📊 Performance

The website is optimized for performance:

- **Lazy Loading**: 3D components load on demand
- **Image Optimization**: Next.js built-in image optimization
- **Code Splitting**: Automatic code splitting by Next.js
- **CSS Optimization**: Tailwind CSS purging in production

## 🧪 Testing

### Run Linting

```bash
npm run lint
# or
yarn lint
```

### Browser Testing

Test the website across different browsers:

- Chrome/Edge (Chromium-based)
- Firefox
- Safari
- Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Three.js Community** for 3D web graphics
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling

## 📞 Support

If you have questions or need help:

- Create an issue in this repository
- Check the FAQ section on the website
- Contact through the contact form

---

**Happy Coding! 🚀**
