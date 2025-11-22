import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/layout';
import { ProgressProvider } from './context';
import { Home, About, NotFound } from './pages';
import Level1 from './components/level/Level1';
import './styles/globals.css';

/**
 * Layout Component
 * Wraps pages with Header and Footer
 */
function Layout({ children }) {
  const location = useLocation();

  // Don't show header/footer on level pages (full-screen editor)
  const isLevelPage = location.pathname.startsWith('/level/');

  if (isLevelPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

/**
 * Main App Component
 * Sets up routing and global context
 */
function App() {
  return (
    <BrowserRouter basename="/CSS-Rettungsmission">
      <ProgressProvider>
        <Layout>
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* Level Pages */}
            <Route path="/level/1" element={<Level1 />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </ProgressProvider>
    </BrowserRouter>
  );
}

export default App;
