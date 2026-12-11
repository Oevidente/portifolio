import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Sparkles, Mail, Lock, Unlock, ArrowUp } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { GlassCard, type GlassOptics } from './liquid-glass';

const ADMIN_EMAIL = "andreluiz1902@gmail.com";

const DOCK_OPTICS: GlassOptics = {
  dark: {
    tintColor: '#0e0f14',
    tint: 0.72,
    borderColor: '#ffffff',
    borderAlpha: 0.2,
    outlineColor: '#000000',
    outlineAlpha: 0.25,
  },
};

interface LiquidGlassDockProps {
  onAdminToggle: () => void;
}

function FilledBriefcaseIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4 6C2.89543 6 2 6.89543 2 8V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V8C22 6.89543 21.1046 6 20 6H4ZM10.25 11.25C10.25 10.8358 10.5858 10.5 11 10.5H13C13.4142 10.5 13.75 10.8358 13.75 11.25C13.75 11.6642 13.4142 12 13 12H11C10.5858 12 10.25 11.6642 10.25 11.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FilledMailIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4H20C21.1 4 22 4.9 22 6V6.65L13.06 12.24C12.41 12.65 11.59 12.65 10.94 12.24L2 6.65V6C2 4.9 2.9 4 4 4Z"
        fill="currentColor"
      />
      <path
        d="M2 8.75V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8.75L13.99 13.76C12.77 14.52 11.23 14.52 10.01 13.76L2 8.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LiquidGlassDock({ onAdminToggle }: LiquidGlassDockProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const dockRef = useRef<HTMLDivElement>(null);

  // Synced Auth State for unlocked icon state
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

  // Hide dock when case study modal, lightbox, or admin drawer are open
  useEffect(() => {
    const checkOverlay = () => {
      const hasOverlay = !!document.querySelector('#admin-backdrop, #case-study-modal, .fixed.inset-0');
      setIsOverlayOpen(hasOverlay);
    };

    checkOverlay();
    const observer = new MutationObserver(checkOverlay);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // Scroll detection: Auto hide/show dock based on scroll direction & bottom reach
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollYRef.current;
      const nearBottom =
        window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 60;

      if (currentScrollY < 100 || nearBottom) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
      } else if (delta > 36) {
        setIsVisible(false);
        lastScrollYRef.current = currentScrollY;
      } else if (delta < -36) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
      }

      if (currentScrollY < 200) {
        setActiveSection('hero');
      } else if (nearBottom) {
        setActiveSection('contato');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy via IntersectionObserver
  useEffect(() => {
    const sections = ['servicos', 'trabalhos', 'contato'];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (window.scrollY < 200) {
        setActiveSection('hero');
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contato');
        return;
      }

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const navItems = [
    { id: 'servicos', label: t('dock_services'), icon: Sparkles, href: '#servicos' },
    { id: 'trabalhos', label: t('dock_works'), icon: Briefcase, href: '#trabalhos' },
    { id: 'contato', label: t('dock_contact'), icon: Mail, href: '#contato' },
  ];

  const measureDock = () => {
    dockRef.current?.querySelectorAll('[data-glass-host]').forEach((el) => {
      el.dispatchEvent(new Event('glass-measure'));
    });
  };

  const shouldShow = isVisible && !isOverlayOpen;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          ref={dockRef}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={measureDock}
          className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-24px)] max-w-[760px]"
        >
          {/* Soft ambient shadow in both WebGL2 and CSS fallback modes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full shadow-[0_14px_38px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.3)]"
          />

          {/* X-style Liquid Glass Capsule Dock */}
          <GlassCard
            material="clear"
            blur={16}
            tint={0.72}
            live={false}
            optics={DOCK_OPTICS}
            className="relative w-full h-[60px] rounded-full p-1.5 flex items-center border-white/20! dark:border-white/20! bg-[#0e0f14]/76! dark:bg-[#0e0f14]/76! shadow-[0_14px_38px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.3)]"
          >
            {/* Subtle top edge glare sheen */}
            <div className="pointer-events-none absolute top-[1px] left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full" />

            {/* 1. Back to top */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`relative flex-1 h-12 rounded-full flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/40 ${
                activeSection === 'hero'
                  ? 'text-white'
                  : 'text-white/55 hover:text-white/85'
              }`}
              title={t('dock_top')}
              aria-label={t('dock_top')}
              aria-current={activeSection === 'hero' ? 'page' : undefined}
            >
              {activeSection === 'hero' && (
                <motion.span
                  layoutId="dock-active-oval"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white/[0.18]"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <ArrowUp size={26} strokeWidth={activeSection === 'hero' ? 2.6 : 1.75} />
              </span>
            </button>

            {/* 2, 3, 4. Services, Works, Contact */}
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative flex-1 h-12 rounded-full flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/55 hover:text-white/85'
                  }`}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-active-oval"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white/[0.18]"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center">
                    {isActive && item.id === 'trabalhos' ? (
                      <FilledBriefcaseIcon size={26} />
                    ) : isActive && item.id === 'contato' ? (
                      <FilledMailIcon size={26} />
                    ) : (
                      <Icon
                        size={26}
                        strokeWidth={isActive ? 2.1 : 1.75}
                        fill={isActive && item.id === 'servicos' ? 'currentColor' : 'none'}
                      />
                    )}
                  </span>
                </a>
              );
            })}

            {/* 5. Admin access */}
            <button
              type="button"
              onClick={onAdminToggle}
              className={`relative flex-1 h-12 rounded-full flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/40 ${
                isAdmin
                  ? 'text-white'
                  : 'text-white/55 hover:text-white/85'
              }`}
              title={isAdmin ? "Administrador Ativo (Clique para abrir painel)" : "Acesso Restrito ao Autor"}
              aria-label={isAdmin ? "Administrador Ativo (Clique para abrir painel)" : t('dock_admin')}
            >
              <span className="relative z-10 flex items-center justify-center">
                {isAdmin ? (
                  <Unlock size={26} strokeWidth={2.35} />
                ) : (
                  <Lock size={26} strokeWidth={1.75} />
                )}
              </span>
            </button>
          </GlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

