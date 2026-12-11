import { motion } from 'motion/react';
import { useRef } from 'react';
import { Compass, GraduationCap, Briefcase, Building2, CheckCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { aboutTranslations } from '../i18n/projectsTranslations';
import { GlassCard, type GlassOptics } from './liquid-glass';

const ABOUT_CARD_OPTICS: GlassOptics = {
  dark: {
    tintColor: '#0e0f14',
    tint: 0.72,
    borderColor: '#ffffff',
    borderAlpha: 0.16,
    outlineColor: '#000000',
    outlineAlpha: 0.25,
  },
};

export function About() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const currentDeliverables = aboutTranslations.deliverables[lang];
  const referenceClients = aboutTranslations.referenceClients[lang];
  const additionalClients = aboutTranslations.additionalClients[lang];

  const measureAboutCards = () => {
    sectionRef.current?.querySelectorAll('[data-glass-host]').forEach((el) => {
      el.dispatchEvent(new Event('glass-measure'));
    });
  };

  return (
    <section ref={sectionRef} id="sobre" className="py-24 px-6 w-full max-w-[1024px] mx-auto">
      <div className="w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 border-b border-white/10 pb-6"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 block">
            {t('about_kicker')}
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tighter uppercase text-[#f0f0f0]">
            {t('about_title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Philosophy Banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            onAnimationComplete={measureAboutCards}
            className="md:col-span-12"
          >
            <GlassCard
              material="clear"
              blur={12}
              tint={0.72}
              live={false}
              optics={ABOUT_CARD_OPTICS}
              className="p-8 md:p-10 rounded-2xl border-white/10 dark:border-white/10 bg-[#0e0f14]/80 dark:bg-[#0e0f14]/80"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
                <div className="w-12 h-12 rounded-xl minimal-glass-subtle flex items-center justify-center text-white/80 shrink-0">
                  <Compass size={24} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-1">
                    {t('about_philosophy_kicker')}
                  </span>
                  <p className="text-base md:text-lg text-white/90 font-light leading-relaxed italic">
                    {t('about_philosophy_quote')}
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Reference Clients Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onAnimationComplete={measureAboutCards}
            className="md:col-span-12"
          >
            <GlassCard
              material="clear"
              blur={12}
              tint={0.72}
              live={false}
              optics={ABOUT_CARD_OPTICS}
              className="p-6 md:p-8 rounded-2xl border-white/10 dark:border-white/10 bg-[#0e0f14]/80 dark:bg-[#0e0f14]/80"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="w-10 h-10 rounded-xl minimal-glass-subtle flex items-center justify-center text-white/80">
                  <Building2 size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 block">
                    {t('about_ref_clients_kicker')}
                  </span>
                  <h3 className="text-lg font-light uppercase text-white tracking-tight">
                    {t('about_ref_clients_title')}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {referenceClients.map((client, idx) => (
                  <div key={idx} className="p-4 rounded-xl minimal-glass-subtle hover:bg-white/[0.05] transition-all">
                    <span className="text-[9px] uppercase tracking-wider text-white/60 mb-2 inline-block">
                      {client.badge}
                    </span>
                    <h4 className="text-sm font-medium text-white uppercase tracking-tight">{client.name}</h4>
                    <p className="text-xs text-white/60 font-light mt-1 leading-relaxed">
                      {client.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Other Notable Clients Roster */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <span className="text-[10px] uppercase text-white/40 tracking-wider block mb-3">
                  {t('about_other_clients_kicker')}
                </span>
                <div className="flex flex-wrap gap-2">
                  {additionalClients.map((client, idx) => (
                    <div key={idx} className="px-3 py-1.5 rounded-xl minimal-glass-subtle hover:bg-white/[0.06] transition-all flex items-center gap-2">
                      <span className="text-xs font-medium text-white/90">{client.name}</span>
                      <span className="text-[9px] text-white/40">
                        · {client.segment}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Timeline - Jornada (Education & Origins) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onAnimationComplete={measureAboutCards}
            className="md:col-span-6 flex flex-col"
          >
            <GlassCard
              material="clear"
              blur={12}
              tint={0.72}
              live={false}
              optics={ABOUT_CARD_OPTICS}
              className="h-full p-6 md:p-8 rounded-2xl flex flex-col justify-between border-white/10 dark:border-white/10 bg-[#0e0f14]/80 dark:bg-[#0e0f14]/80"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl minimal-glass-subtle flex items-center justify-center text-white/80">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block">
                      {t('about_edu_kicker')}
                    </span>
                    <h3 className="text-lg font-light uppercase text-white tracking-tight">
                      {t('about_edu_title')}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Milestone 2010 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex flex-col items-center self-stretch shrink-0 pt-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-white/70 ring-4 ring-[#0d0e14] shrink-0" />
                      <div className="w-[1px] bg-white/15 flex-1 my-1" />
                    </div>
                    <div className="flex-1 pb-4">
                      <span className="text-[10px] font-semibold text-white/50 block mb-1">2010</span>
                      <h4 className="text-sm font-medium text-white">{t('about_edu_2010_title')}</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed mt-1">
                        {t('about_edu_2010_desc')}
                      </p>
                    </div>
                  </div>

                  {/* Milestone 2014 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex flex-col items-center self-stretch shrink-0 pt-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-white/40 ring-4 ring-[#0d0e14] shrink-0" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-semibold text-white/50 block mb-1">2014</span>
                      <h4 className="text-sm font-medium text-white">{t('about_edu_2014_title')}</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed mt-1">
                        {t('about_edu_2014_desc')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Timeline - Experiência Atual (Atuação Freelancer/PJ) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onAnimationComplete={measureAboutCards}
            className="md:col-span-6 flex flex-col"
          >
            <GlassCard
              material="clear"
              blur={12}
              tint={0.72}
              live={false}
              optics={ABOUT_CARD_OPTICS}
              className="h-full p-6 md:p-8 rounded-2xl flex flex-col justify-between border-white/10 dark:border-white/10 bg-[#0e0f14]/80 dark:bg-[#0e0f14]/80"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl minimal-glass-subtle flex items-center justify-center text-white/80">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block">
                      {t('about_career_kicker')}
                    </span>
                    <h3 className="text-lg font-light uppercase text-white tracking-tight">
                      {t('about_career_title')}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Milestone 2017 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex flex-col items-center self-stretch shrink-0 pt-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-white/40 ring-4 ring-[#0d0e14] shrink-0" />
                      <div className="w-[1px] bg-white/15 flex-1 my-1" />
                    </div>
                    <div className="flex-1 pb-4">
                      <span className="text-[10px] font-semibold text-white/50 block mb-1">2017</span>
                      <h4 className="text-sm font-medium text-white">{t('about_career_2017_title')}</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed mt-1">
                        {t('about_career_2017_desc')}
                      </p>
                    </div>
                  </div>

                  {/* Milestone Atual */}
                  <div className="flex gap-4 items-start">
                    <div className="flex flex-col items-center self-stretch shrink-0 pt-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-500/20 shrink-0" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-semibold text-emerald-400 block mb-1">
                        {t('about_career_present_tag')}
                      </span>
                      <h4 className="text-sm font-medium text-white">
                        {t('about_career_present_title')}
                      </h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed mt-1 mb-3">
                        {t('about_career_present_desc')}
                      </p>
                      <ul className="space-y-1.5">
                        {currentDeliverables.map((item, idx) => (
                          <li key={idx} className="text-[11px] text-white/80 font-light flex items-center gap-2">
                            <CheckCircle size={12} className="text-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


