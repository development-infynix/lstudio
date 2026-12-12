import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Menu from './pages/Menu';
import WhatsAppButton from './components/WhatsAppButton';

import ScrollToTop from './components/ScrollToTop';
import SiteUnavailable from './components/SiteUnavailable';

const SHOW_SITE_UNAVAILABLE = false;

function NotFound() {
  return (
    <section style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: '120px 24px' }}>
      <Helmet>
        <title>Page not found | L Studio Family Salon</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div>
        <h1>Page not found</h1>
        <p>This page has moved. Visit our <Link to="/">home page</Link>, <Link to="/menu">price menu</Link> or <Link to="/contact">contact page</Link>.</p>
      </div>
    </section>
  );
}

function AppContent() {
  const location = useLocation();
  const isMenuPage = location.pathname === '/menu';

  return (
    <>
      <ScrollToTop />
      {!isMenuPage && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isMenuPage && <Footer />}
      {!isMenuPage && <WhatsAppButton />}
    </>
  );
}

function App() {
  if (SHOW_SITE_UNAVAILABLE) {
    return <SiteUnavailable />;
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
