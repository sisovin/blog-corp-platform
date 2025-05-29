# BlogCorp Platform

A modern, responsive internal blog platform for companies and teams to share insights, updates, and knowledge across their organization. Built with React, TypeScript, and Tailwind CSS.

![BlogCorp Platform](https://img.shields.io/badge/React-19.1.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-blue) ![Vite](https://img.shields.io/badge/Vite-6.2.0-green) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-blue)

## ✨ Features

- **Modern React Application**: Built with React 19, TypeScript, and Vite
- **Responsive Design**: Beautiful, mobile-first UI with Tailwind CSS
- **Dark/Light Theme**: Automatic theme switching with user preference support
- **User Authentication**: Company/admin registration and login system
- **Article Management**: Create, edit, publish, and unpublish articles
- **Draft System**: Save articles as drafts before publishing
- **Comment System**: Interactive commenting on published articles
- **Search & Filter**: Find articles by title, content, or author
- **Dashboard**: Comprehensive admin panel for content management
- **Real-time Statistics**: Track published articles, drafts, and engagement
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/blog-corp-platform.git
   cd blog-corp-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Setup Guide

### Development Environment

1. **Clone and Install**
   ```bash
   git clone https://github.com/your-username/blog-corp-platform.git
   cd blog-corp-platform
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` or 'https://blog-corp-platform.vercel.app/'

3. **Build for Production**
   ```bash
   npm run build
   ```
   Built files will be in the `dist/` directory.

### Project Structure

```
blog-corp-platform/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   └── ui.tsx          # UI component library
├── pages/              # Application pages
│   ├── HomePage.tsx    # Landing page
│   ├── AuthPage.tsx    # Login/Registration
│   ├── DashboardPage.tsx # Admin dashboard
│   ├── ArticleEditorPage.tsx # Article creation/editing
│   ├── ArticlePage.tsx # Article viewing
│   └── BlogListPage.tsx # Blog listing
├── App.tsx             # Main application component
├── types.ts            # TypeScript type definitions
├── styles.css          # Global styles and Tailwind imports
└── index.html          # HTML entry point
```

### Key Technologies

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 6.2.0
- **Language**: TypeScript 5.7.2
- **Styling**: Tailwind CSS 3.4.17
- **Routing**: React Router DOM 7.6.1
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Context API

## 🎯 Usage

### For Users

1. **Registration/Login**
   - Visit the platform and click "Login"
   - Create a new account with company/admin name and email
   - Login with existing credentials

2. **Reading Articles**
   - Browse published articles on the home page
   - Use the "All Blog Posts" section to search and filter
   - Comment on articles to engage with content

3. **Writing Articles**
   - Access the Dashboard after logging in
   - Click "Create New Article" to start writing
   - Save as draft or publish immediately
   - Edit existing articles anytime

### For Developers

1. **Adding New Features**
   - Components are in `components/` directory
   - Pages are in `pages/` directory
   - Global state is managed via React Context in `App.tsx`

2. **Styling**
   - Uses Tailwind CSS utility classes
   - Dark mode is automatically handled
   - Custom styles are in `styles.css`

3. **Routing**
   - Routes are defined in `App.tsx`
   - Protected routes require authentication
   - Uses React Router DOM for navigation

## 🤝 Contributing

We welcome contributions to the BlogCorp Platform! Here's how you can help:

### Getting Started

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Development Guidelines

- **Code Style**: Follow TypeScript and React best practices
- **Commit Messages**: Use clear, descriptive commit messages
- **Testing**: Ensure your changes don't break existing functionality
- **Documentation**: Update README and comments as needed

### Areas for Contribution

- 🐛 Bug fixes and improvements
- ✨ New features and enhancements
- 📚 Documentation improvements
- 🎨 UI/UX enhancements
- ⚡ Performance optimizations
- 🧪 Testing improvements

## 🙏 Acknowledgements

We'd like to thank the following technologies and communities that made this project possible:

- **React Team** - For the amazing React framework
- **Vite Team** - For the lightning-fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **TypeScript Team** - For type safety and developer experience
- **Lucide** - For the beautiful icon library
- **Open Source Community** - For the countless libraries and tools

### Special Thanks

- **ESM.sh** - For CDN-based module serving
- **date-fns** - For date manipulation utilities
- **React Router** - For client-side routing
- **PostCSS & Autoprefixer** - For CSS processing

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 BlogCorp Platform

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👨‍💻 Author

**GitHub Copilot** - AI Programming Assistant

- Built with modern React patterns and TypeScript
- Designed for scalability and maintainability
- Optimized for developer experience

---

**Made with ❤️ for internal team collaboration and knowledge sharing**

## 📞 Support

If you have any questions or need help getting started:

1. **Check the Documentation** - Review this README thoroughly
2. **Browse the Code** - The codebase is well-commented and structured
3. **Open an Issue** - For bugs or feature requests
4. **Start a Discussion** - For general questions and ideas

---

*BlogCorp Platform - Empowering teams through shared knowledge*
