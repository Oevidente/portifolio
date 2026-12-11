import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Sparkles, Mail, Lock, Unlock, ArrowUp } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { GlassButton, GlassCard, type GlassOptics } from './liquid-glass';

const ADMIN_EMAIL = "andreluiz1902@gmail.com";

const DOCK_OPTICS: GlassOptics = {
  dark: {
    tintColor: '#0e0f14',
    tint: 0.76,
    borderColor: '#ffffff',
    borderAlpha: 0.2,
    outlineColor: '#000000',
    outlineAlpha: 0.25,
  },
};

interface LiquidGlassDockProps {
  onAdminToggle: () => void;
}

export function LiquidGlassDock({ onAdminToggle }: LiquidGlassDockProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const dockRef = useRef<HTMLDivElement>(null);

  // Synced Auth State for active glow
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const isVerified = !!(
        currentUser &&
        currentUser.email === ADMIN_EMAIL &&
        currentUser.emailVerified
      );
      setIsAdmin(isVerified);
    });
    return () => unsubscribe();
  }, []);

  // Scroll detection: Auto hide/show dock based on scroll direction (iOS Safari style)
  // And IntersectionObserver to set active indicator tab
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Keep visible at topmost, hide floating when scrolling down fast, show when scrolling up
      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 40) {
        setIsVisible(false); // Scrolling down
      } else if (lastScrollY - currentScrollY > 45) {
        setIsVisible(true); // Scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const sections = ['servicos', 'trabalhos', 'contato'];

    // Set up observer for section trigger tracking
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Center viewport trigger zone
      threshold: 0.1
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });

      // Special case: upper page tracking
      if (window.scrollY < 200) {
        setActiveSection('hero');
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const dockItems = [
    { id: 'servicos', label: t('dock_services'), icon: Sparkles, href: '#servicos' },
    { id: 'trabalhos', label: t('dock_works'), icon: Briefcase, href: '#trabalhos' },
    { id: 'contato', label: t('dock_contact'), icon: Mail, href: '#contato' },
  ];

  const measureDock = () => {
    dockRef.current?.querySelectorAll('[data-glass-host]').forEach((el) => {
      el.dispatchEvent(new Event('glass-measure'));
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={dockRef}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={measureDock}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[92vw] md:max-w-md w-full"
        >
          {/* Main Floating Liquid Glass Capsule Dock */}
          <GlassCard
            material="clear"
            blur={14}
            tint={0.76}
            live={false}
            optics={DOCK_OPTICS}
            className="rounded-full p-1.5 flex items-center justify-between relative gap-2 h-14 border-white/10 dark:border-white/10 bg-[#0e0f14]/85 dark:bg-[#0e0f14]/85"
          >
            {/* Top edge glare sheen line */}
            <div className="absolute top-[1px] left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full pointer-events-none" />

            {/* Back to top item */}
            <GlassButton
              material={activeSection === 'hero' ? 'tinted' : 'clear'}
              size="sm"
              tint={0.55}
              pull={false}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`w-10 !h-10 !px-0 gap-0 rounded-full shrink-0 transition-colors ${
                activeSection === 'hero'
                  ? 'bg-white/20 dark:bg-white/20 border border-white/25 dark:border-white/25 text-white'
                  : 'bg-white/[0.04] dark:bg-white/[0.04] border border-white/10 dark:border-white/10 text-white/60 hover:text-white'
              }`}
              title={t('dock_top')}
              aria-label={t('dock_top')}
            >
              <ArrowUp size={15} />
            </GlassButton>

            {/* Vertical dividing line */}
            <div className="w-[1px] h-6 bg-white/10 shrink-0" />

            {/* Main Nav Items */}
            <div className="flex-1 flex items-center justify-center gap-1">
              {dockItems.map((item) => {
                const isActive = activeSection === item.id;
                const Icon = item.icon;

                return (
                  <GlassButton
                    key={item.id}
                    asChild
                    material={isActive ? 'tinted' : 'clear'}
                    size="sm"
                    tint={0.55}
                    pull={false}
                    className={`flex-1 !h-10 !px-2.5 gap-1.5 rounded-full transition-colors ${
                      isActive
                        ? 'bg-white/20 dark:bg-white/20 border border-white/25 dark:border-white/25 text-white font-semibold'
                        : 'bg-white/[0.04] dark:bg-white/[0.04] border border-transparent text-white/60 hover:text-white'
                    }`}
                  >
                    <a href={item.href}>
                      <Icon size={14} />
                      <span className="hidden xs:inline text-[10px] uppercase tracking-widest font-semibold">{item.label}</span>
                    </a>
                  </GlassButton>
                );
              })}
            </div>

            {/* Vertical dividing line */}
            <div className="w-[1px] h-6 bg-white/10 shrink-0" />

            {/* Integrated Admin Panel triggering key */}
            <button
              onClick={onAdminToggle}
              className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-300 relative shrink-0 ${
                isAdmin
                  ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                  : 'text-white/40 hover:text-white/80 hover:bg-white/[0.04]'
              }`}
              title={isAdmin ? "Administrador Ativo (Clique para abrir painel)" : "Acesso Restrito ao Autor"}
            >
              {isAdmin ? (
                <Unlock size={14} />
              ) : (
                <Lock size={14} />
              )}
            </button>
          </GlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
