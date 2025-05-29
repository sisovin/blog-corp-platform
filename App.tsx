
import React, { useState, useEffect, createContext, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ArticleEditorPage from './pages/ArticleEditorPage';
import ArticlePage from './pages/ArticlePage';
import BlogListPage from './pages/BlogListPage';
import { User, Article, Comment as CommentType, Theme } from './types';

// Initial Mock Data
const initialUsers: User[] = [
  { id: 'user1', name: 'Alice Admin', email: 'alice@example.com' },
];
const initialArticles: Article[] = [
  {
    id: 'article1', title: 'Welcome to Our New Blog!',
    content: 'This is the very first article on our brand new platform. We are excited to share updates, insights, and news with you.\n\nStay tuned for more content!',
    authorId: 'user1', authorName: 'Alice Admin', slug: 'welcome-to-our-new-blog',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    publishedAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
  },
  {
    id: 'article2', title: 'Understanding Tailwind CSS',
    content: 'Tailwind CSS is a utility-first CSS framework that allows for rapid UI development. It provides low-level utility classes that you can compose to build any design, directly in your markup.\n\n### Key Benefits\n- Speed\n- Maintainability\n- Customization',
    authorId: 'user1', authorName: 'Alice Admin', slug: 'understanding-tailwind-css',
    createdAt: new Date().toISOString(),
    // No publishedAt - this is a draft
  },
];
const initialComments: CommentType[] = [
  { id: 'comment1', articleId: 'article1', authorName: 'Bob Reader', content: 'Great first post! Looking forward to more.', createdAt: new Date().toISOString() }
];


// --- Theme Context ---
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
export const AppThemeContext = createContext<ThemeContextType | null>(null);

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const localTheme = localStorage.getItem('theme') as Theme;
    if (localTheme) return localTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? Theme.Dark : Theme.Light;
  }); useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.Dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return <AppThemeContext.Provider value={{ theme, setTheme }}>{children}</AppThemeContext.Provider>;
};

// --- Auth Context ---
interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<void>;
  signup: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
}
export const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('currentUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  // In a real app, users would come from a database. For this demo, we'll use initialUsers.
  const [users, setUsers] = useState<User[]>(initialUsers);


  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const login = useCallback(async (email: string, _pass: string): Promise<void> => {
    // Simulate API call & password check
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(u => u.email === email);
        // In a real app, you'd hash and compare passwords. This is simplified.
        if (user) { // Simplified: just check if user exists, ignore password for demo
          setCurrentUser(user);
          resolve();
        } else {
          reject(new Error('Invalid email or password.'));
        }
      }, 500);
    });
  }, [users]);

  const signup = useCallback(async (name: string, email: string, _pass: string): Promise<void> => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (users.find(u => u.email === email)) {
          reject(new Error('User with this email already exists.'));
          return;
        }
        const newUser: User = { id: Date.now().toString(), name, email };
        setUsers(prevUsers => [...prevUsers, newUser]);
        setCurrentUser(newUser);
        resolve();
      }, 500);
    });
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return <AuthContext.Provider value={{ currentUser, login, signup, logout }}>{children}</AuthContext.Provider>;
};


// --- Article Context ---
interface ArticleContextType {
  articles: Article[];
  comments: CommentType[];
  addArticle: (article: Article) => void;
  updateArticle: (article: Article) => void;
  deleteArticle: (articleId: string) => void;
  addComment: (comment: CommentType) => void;
}
export const ArticleContext = createContext<ArticleContextType | null>(null);

const ArticleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [comments, setComments] = useState<CommentType[]>(initialComments);

  const addArticle = (article: Article) => {
    setArticles(prev => [article, ...prev]);
  };

  const updateArticle = (updatedArticle: Article) => {
    setArticles(prev => prev.map(art => art.id === updatedArticle.id ? updatedArticle : art));
  };

  const deleteArticle = (articleId: string) => {
    setArticles(prev => prev.filter(art => art.id !== articleId));
    // Optionally, delete comments associated with the article
    setComments(prev => prev.filter(comment => comment.articleId !== articleId));
  };

  const addComment = (comment: CommentType) => {
    setComments(prev => [comment, ...prev]);
  };

  return (
    <ArticleContext.Provider value={{ articles, comments, addArticle, updateArticle, deleteArticle, addComment }}>
      {children}
    </ArticleContext.Provider>
  );
};


// --- Protected Route ---
const ProtectedRoute: React.FC = () => {
  const authContext = React.useContext(AuthContext);
  if (!authContext) return null; // Or some loading/error state

  if (!authContext.currentUser) {
    return <Navigate to="/auth" replace />;
  }
  return <Outlet />;
};


// --- App Component ---
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ArticleProvider>
          <HashRouter>
            <Layout>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/blogs" element={<BlogListPage />} />
                <Route path="/article/:articleSlug" element={<ArticlePage />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/create-article" element={<ArticleEditorPage />} />
                  <Route path="/edit-article/:articleId" element={<ArticleEditorPage />} />
                </Route>

                {/* Fallback for unknown routes */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Layout>
          </HashRouter>
        </ArticleProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
