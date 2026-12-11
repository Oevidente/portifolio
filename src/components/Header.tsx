import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { GlassButton, GlassCard, GlassTabs, type GlassOptics } from './liquid-glass';

const HEADER_OPTICS: GlassOptics = {
  dark: {
    tintColor: '#0e0f14',
    tint: 0.72,
    borderColor: '#ffffff',
    borderAlpha: 0.2,
    outlineColor: '#000000',
    outlineAlpha: 0.25,
  },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const headerRef = useRef<HTMLElement>(null);

  const langOptions = useMemo(
    () => [
      { value: 'pt' as const, label: 'PT', 'aria-label': 'Português (Brasil)' },
      { value: 'en' as const, label: 'EN', 'aria-label': 'English (Global)' },
    ],
    [],
  );

  const handleEntranceComplete = () => {
    headerRef.current?.querySelectorAll('[data-glass-host]').forEach((el) => {
      el.dispatchEvent(new Event('glass-measure'));
    });
  };

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={handleEntranceComplete}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4 flex justify-center"
    >
      <GlassCard
        material="clear"
        blur={10}
        tint={0.72}
        optics={HEADER_OPTICS}
        className="w-full max-w-5xl rounded-full px-6 py-3 flex items-center justify-between border-white/10 bg-[#0e0f14]/80"
      >
        <a
          href="#"
          className="font-display font-bold text-lg tracking-tight text-white hover:text-white/90 transition-colors whitespace-nowrap shrink-0"
        >
          André Luiz
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#trabalhos" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t('nav_works')}
          </a>
          <a href="#servicos" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t('nav_specialties')}
          </a>
          <a href="#sobre" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t('nav_about')}
          </a>

          <GlassButton
            asChild
            material="tinted"
            size="sm"
            pull={false}
            className="bg-[#f5f5f7] text-black hover:bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider"
          >
            <a href="#contato">{t('nav_contact')}</a>
          </GlassButton>

          {/* Liquid Glass Language Switcher */}
          <GlassTabs
            aria-label={t('lang_toggle_aria')}
            value={lang}
            onValueChange={setLang}
            options={langOptions}
            size="sm"
            highlightClassName="bg-white/20"
            className="border border-white/10 bg-white/[0.06] shrink-0"
          />
        </nav>

        {/* Mobile Actions: Language Switcher + Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <GlassTabs
            aria-label={t('lang_toggle_aria')}
            value={lang}
            onValueChange={setLang}
            options={langOptions}
            size="sm"
            highlightClassName="bg-white/20"
            className="border border-white/10 bg-white/[0.06] shrink-0 [&_[role=radio]]:px-2 [&_[role=radio]]:h-6 [&_[role=radio]]:text-[10px]"
          />

          <button
            className="p-2 text-white/80 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? t('nav_close_menu') : t('nav_open_menu')}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </GlassCard>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="absolute top-[76px] left-4 right-4 md:hidden"
        >
          <GlassCard
            material="clear"
            blur={14}
            tint={0.78}
            optics={HEADER_OPTICS}
            className="w-full rounded-2xl p-6 flex flex-col gap-4 border-white/10 bg-[#0e0f14]/90 shadow-2xl"
          >
            <a
              href="#trabalhos"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-white/80 hover:text-white transition-colors py-1"
            >
              {t('nav_works')}
            </a>
            <a
              href="#servicos"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-white/80 hover:text-white transition-colors py-1"
            >
              {t('nav_specialties')}
            </a>
            <a
              href="#sobre"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-white/80 hover:text-white transition-colors py-1"
            >
              {t('nav_about')}
            </a>
            <GlassButton
              asChild
              material="tinted"
              size="md"
              pull={false}
              className="w-full rounded-xl bg-[#f5f5f7] text-black hover:bg-white px-4 py-3 mt-2 uppercase tracking-widest text-xs font-bold"
            >
              <a href="#contato" onClick={() => setIsOpen(false)}>
                {t('nav_contact')}
              </a>
            </GlassButton>
          </GlassCard>
        </motion.div>
      )}
    </motion.header>
  );
}


