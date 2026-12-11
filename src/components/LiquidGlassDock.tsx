import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Briefcase, Sparkles, Mail, Lock, Unlock, ArrowUp } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { GlassCard, type GlassOptics } from './liquid-glass';

const ADMIN_EMAIL = "andreluiz1902@gmail.com";

const DOCK_OPTICS: GlassOptics = {
  dark: {
    tintColor: '#0c0d12',
    tint: 0.74,
    borderColor: '#ffffff',
    borderAlpha: 0.15,
    outlineColor: '#000000',
    outlineAlpha: 0.28,
  },
  shadow: 0.85,
  shadowSoftness: 1.25,
};

interface LiquidGlassDockProps {
  onAdminToggle: () => void;
}

function DockIcon({
  id,
  active,
  isAdmin,
}: {
  id: 'hero' | 'servicos' | 'trabalhos' | 'contato' | 'admin';
  active: boolean;
  isAdmin?: boolean;
}) {
  if (id === 'hero') {
    if (active) {
      return (
        <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="currentColor" aria-hidden="true">
          <path d="M12.88 4.12a1.25 1.25 0 0 0-1.76 0l-6.5 6.5a1.25 1.25 0 0 0 .88 2.13h3.75v6.5a1.5 1.5 0 0 0 1.5 1.5h2.5a1.5 1.5 0 0 0 1.5-1.5v-6.5h3.75a1.25 1.25 0 0 0 .88-2.13l-6.5-6.5Z" />
        </svg>
      );
    }
    return <ArrowUp size={26} strokeWidth={1.75} aria-hidden="true" />;
  }

  if (id === 'servicos') {
    if (active) {
      return (
        <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="currentColor" aria-hidden="true">
          <path d="M10.8 2.4c.3-.9 1.6-.9 1.9 0l1.45 4.35a2 2 0 0 0 1.27 1.27l4.35 1.45c.9.3.9 1.6 0 1.9l-4.35 1.45a2 2 0 0 0-1.27 1.27L12.7 18.44c-.3.9-1.6.9-1.9 0l-1.45-4.35a2 2 0 0 0-1.27-1.27L3.73 11.37c-.9-.3-.9-1.6 0-1.9l4.35-1.45a2 2 0 0 0 1.27-1.27L10.8 2.4Z" />
          <path d="M19 2a1 1 0 0 1 1 1v1h1a1 1 0 1 1 0 2h-1v1a1 1 0 1 1-2 0V6h-1a1 1 0 1 1 0-2h1V3a1 1 0 0 1 1-1Z" />
          <circle cx="5.5" cy="18.5" r="1.75" />
        </svg>
      );
    }
    return <Sparkles size={26} strokeWidth={1.75} aria-hidden="true" />;
  }

  if (id === 'trabalhos') {
    if (active) {
      return (
        <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="none" aria-hidden="true">
          <defs>
            <mask id="dock-briefcase-mask">
              <rect width="24" height="24" fill="white" />
              <rect x="2" y="12.2" width="20" height="1.6" fill="black" />
            </mask>
          </defs>
          <path
            d="M8.5 7V5.2A2.2 2.2 0 0 1 10.7 3h2.6a2.2 2.2 0 0 1 2.2 2.2V7"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <rect x="2" y="6.75" width="20" height="13.75" rx="3" fill="currentColor" mask="url(#dock-briefcase-mask)" />
        </svg>
      );
    }
    return <Briefcase size={26} strokeWidth={1.75} aria-hidden="true" />;
  }

  if (id === 'contato') {
    if (active) {
      return (
        <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="none" aria-hidden="true">
          <defs>
            <mask id="dock-mail-mask">
              <rect width="24" height="24" fill="white" />
              <path
                d="M2.2 6.8 10.7 12.6a2.3 2.3 0 0 0 2.6 0L21.8 6.8"
                stroke="black"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </mask>
          </defs>
          <rect x="2" y="4.25" width="20" height="15.5" rx="3" fill="currentColor" mask="url(#dock-mail-mask)" />
        </svg>
      );
    }
    return <Mail size={26} strokeWidth={1.75} aria-hidden="true" />;
  }

  if (isAdmin) {
    return (
      <svg viewBox="0 0 24 24" className="w-[25px] h-[25px]" fill="none" aria-hidden="true">
        <defs>
          <mask id="dock-unlock-mask">
            <rect width="24" height="24" fill="white" />
            <circle cx="12" cy="15.5" r="1.4" fill="black" />
          </mask>
        </defs>
        <path
          d="M7.5 10.5V7.2a4.5 4.5 0 0 1 8.6-1.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <rect x="4" y="10.25" width="16" height="10.75" rx="2.75" fill="currentColor" mask="url(#dock-unlock-mask)" />
      </svg>
    );
  }

  return active ? (
    <Unlock size={25} strokeWidth={1.75} aria-hidden="true" />
  ) : (
    <Lock size={25} strokeWidth={1.75} aria-hidden="true" />
  );
}

export function LiquidGlassDock({ onAdminToggle }: LiquidGlassDockProps) {
  const { lang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const dockRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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

  // Scroll detection (auto hide/show dock) + accurate scrollspy across all sections
  useEffect(() => {
    const sectionIds = ['servicos', 'trabalhos', 'contato'];

    const updateOnScroll = () => {
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;

      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 40) {
        setIsVisible(false);
      } else if (lastScrollY - currentScrollY > 45) {
        setIsVisible(true);
      }
      lastScrollYRef.current = currentScrollY;

      // Scrollspy
      if (currentScrollY < 160) {
        setActiveSection('hero');
        return;
      }

      const nearBottom =
        window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contato');
        return;
      }

      const anchorY = window.innerHeight * 0.42;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchorY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  const dockItems: Array<{
    id: 'servicos' | 'trabalhos' | 'contato';
    label: string;
    href: string;
  }> = [
    { id: 'servicos', label: t('dock_services'), href: '#servicos' },
    { id: 'trabalhos', label: t('dock_works'), href: '#trabalhos' },
    { id: 'contato', label: t('dock_contact'), href: '#contato' },
  ];

  const measureDock = () => {
    dockRef.current?.querySelectorAll('[data-glass-host]').forEach((el) => {
      el.dispatchEvent(new Event('glass-measure'));
    });
  };

  const ovalTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 360, damping: 32 };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          ref={dockRef}
          aria-label={lang === 'en' ? 'Quick navigation' : 'Navegação rápida'}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={measureDock}
          className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-24px)] max-w-[760px]"
        >
          {/* Wide X-style Floating Liquid Glass Capsule */}
          <GlassCard
            material="clear"
            blur={18}
            tint={0.74}
            live={false}
            optics={DOCK_OPTICS}
            className="w-full rounded-full p-1.5 flex items-center justify-between gap-1 h-[62px] border border-white/15 dark:border-white/15 bg-[#0c0d12]/80 dark:bg-[#0c0d12]/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          >
            {/* Back to top */}
            <button
              type="button"
              onClick={() => {
                setActiveSection('hero');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`relative flex-1 h-full rounded-full flex items-center justify-center cursor-pointer select-none transition-colors duration-200 ${
                activeSection === 'hero'
                  ? 'text-white'
                  : 'text-white/65 hover:text-white/95'
              }`}
              title={t('dock_top')}
              aria-label={t('dock_top')}
              aria-current={activeSection === 'hero' ? 'page' : undefined}
            >
              {activeSection === 'hero' && (
                <motion.span
                  layoutId="dockActiveOval"
                  transition={ovalTransition}
                  className="absolute inset-0 rounded-full bg-white/[0.17] pointer-events-none"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <DockIcon id="hero" active={activeSection === 'hero'} />
              </span>
            </button>

            {/* Section Anchor Links (#servicos, #trabalhos, #contato) */}
            {dockItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex-1 h-full rounded-full flex items-center justify-center cursor-pointer select-none transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/65 hover:text-white/95'
                  }`}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dockActiveOval"
                      transition={ovalTransition}
                      className="absolute inset-0 rounded-full bg-white/[0.17] pointer-events-none"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center">
                    <DockIcon id={item.id} active={isActive} />
                  </span>
                </a>
              );
            })}

            {/* Admin Access Trigger */}
            <button
              type="button"
              onClick={onAdminToggle}
              className={`relative flex-1 h-full rounded-full flex items-center justify-center cursor-pointer select-none transition-colors duration-200 ${
                isAdmin
                  ? 'text-emerald-400'
                  : 'text-white/65 hover:text-white/95'
              }`}
              title={isAdmin ? 'Administrador Ativo (Clique para abrir painel)' : 'Acesso Restrito ao Autor'}
              aria-label={isAdmin ? 'Administrador Ativo' : 'Acesso Restrito ao Autor'}
            >
              {isAdmin && (
                <span className="absolute inset-0 rounded-full bg-emerald-500/15 pointer-events-none" />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <DockIcon id="admin" active={isAdmin} isAdmin={isAdmin} />
              </span>
            </button>
          </GlassCard>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
