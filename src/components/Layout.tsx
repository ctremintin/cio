import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex flex-col items-center gap-1 group">
    <div className="relative flex items-center justify-center py-1">
      <div className="relative flex items-center gap-1.5">
        <div className="relative">
          <span className={`text-2xl font-display font-extrabold tracking-tighter ${light ? 'text-white' : 'text-brand-night'}`}>C</span>
          <div className="absolute -inset-1 border-t-2 border-l-2 border-amber-400 rounded-full opacity-80 group-hover:rotate-12 transition-transform duration-500" />
          <div className="absolute -inset-1 border-b-2 border-l-2 border-slate-300 rounded-full opacity-60 group-hover:-rotate-12 transition-transform duration-500" />
        </div>
        <div className="w-[3px] h-6 bg-amber-500 rounded-full" />
        <span className={`text-2xl font-display font-extrabold tracking-tighter ${light ? 'text-white' : 'text-brand-night'}`}>IO</span>
      </div>
    </div>
    <div className={`h-[1px] w-full max-w-[140px] ${light ? 'bg-white/20' : 'bg-brand-night/10'}`} />
    <span className={`text-[8px] font-display font-bold tracking-[0.2em] uppercase ${light ? 'text-white/80' : 'text-brand-gray'}`}>
      Conseil en Intelligence d'Organisation
    </span>
  </div>
);

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    // Scroll to top on route change (if no hash)
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Expertises', path: '/expertises' },
    { name: 'Certification', path: '/certification' },
    { name: 'Secteurs', path: '/#secteurs' },
    { name: 'Méthode', path: '/#methode' },
    { name: 'Références', path: '/#references' },
    { name: 'Équipe', path: '/#equipe' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-electric/10 selection:text-brand-electric">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-brand-light py-3 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-semibold text-brand-gray hover:text-brand-electric transition-colors tracking-wide"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <Link
              to="/carrieres"
              className="text-sm font-semibold text-brand-gray hover:text-brand-night transition-colors"
            >
              Nous rejoindre
            </Link>
            <Link to="/contact" className="btn-primary">
              Parler à un expert
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            className="lg:hidden text-brand-night p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden"
        >
          <div className="flex flex-col gap-8 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-xl font-display font-bold text-brand-night border-b border-brand-light pb-4"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/carrieres"
              className="text-xl font-display font-bold text-brand-night border-b border-brand-light pb-4"
            >
              Nous rejoindre
            </Link>
            <Link to="/contact" className="btn-primary py-4 text-lg">
              Parler à un expert
            </Link>
          </div>
        </motion.div>
      )}

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-brand-night text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <Link to="/" className="inline-block mb-8">
                <Logo light />
              </Link>
              <p className="text-brand-gray text-sm max-w-sm leading-relaxed">
                CIO accompagne les organisations complexes dans l’alignement de leur stratégie, de leur organisation et de leurs outils.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-white mb-8 uppercase text-xs tracking-widest">Expertises</h4>
              <ul className="flex flex-col gap-4 text-sm text-brand-gray">
                <li><Link to="/expertises" className="hover:text-white transition-colors">Digital Workplace</Link></li>
                <li><Link to="/expertises" className="hover:text-white transition-colors">IA & Automatisation</Link></li>
                <li><Link to="/expertises" className="hover:text-white transition-colors">Gouvernance</Link></li>
                <li><Link to="/expertises" className="hover:text-white transition-colors">Conduite du changement</Link></li>
                <li><Link to="/certification" className="hover:text-white transition-colors">Certification IA Advanced</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-white mb-8 uppercase text-xs tracking-widest">Cabinet</h4>
              <ul className="flex flex-col gap-4 text-sm text-brand-gray">
                <li><Link to="/#secteurs" className="hover:text-white transition-colors">Nos Secteurs</Link></li>
                <li><Link to="/#methode" className="hover:text-white transition-colors">Notre Méthode</Link></li>
                <li><Link to="/#references" className="hover:text-white transition-colors">Références</Link></li>
                <li><Link to="/carrieres" className="hover:text-white transition-colors">Nous rejoindre</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-brand-gray uppercase tracking-widest">
            <p>© {new Date().getFullYear()} CIO Consulting. Tous droits réservés.</p>
            <div className="flex gap-8">
              <Link to="#" className="hover:text-white transition-colors">Mentions légales</Link>
              <Link to="#" className="hover:text-white transition-colors">Confidentialité</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
