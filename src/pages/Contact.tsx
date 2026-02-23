import { motion } from 'motion/react';
import { Mail, MessageSquare, Calendar, MapPin, ArrowRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Contact() {
  return (
    <div className="pt-40 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...fadeIn} className="max-w-3xl mb-24">
          <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Contact</h2>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-brand-night mb-8">
            Sécurisons votre performance
          </h1>
          <p className="text-xl text-brand-gray leading-relaxed font-medium">
            Vous faites face à une organisation complexe ou à une transformation technologique majeure ? Discutons de vos enjeux et de la manière dont nous pouvons y répondre.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <form className="space-y-8 glass-card p-10 md:p-14">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-brand-gray uppercase tracking-widest ml-1">Nom complet</label>
                  <input 
                    type="text" 
                    placeholder="Jean Dupont"
                    className="w-full bg-brand-light border border-brand-night/5 rounded-[6px] px-5 py-4 text-brand-night focus:border-brand-electric focus:ring-1 focus:ring-brand-electric outline-none transition-all placeholder:text-brand-gray/50"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-brand-gray uppercase tracking-widest ml-1">Email professionnel</label>
                  <input 
                    type="email" 
                    placeholder="jean@entreprise.com"
                    className="w-full bg-brand-light border border-brand-night/5 rounded-[6px] px-5 py-4 text-brand-night focus:border-brand-electric focus:ring-1 focus:ring-brand-electric outline-none transition-all placeholder:text-brand-gray/50"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-brand-gray uppercase tracking-widest ml-1">Sujet de votre demande</label>
                <div className="relative">
                  <select className="w-full bg-brand-light border border-brand-night/5 rounded-[6px] px-5 py-4 text-brand-night focus:border-brand-electric focus:ring-1 focus:ring-brand-electric outline-none transition-all appearance-none">
                    <option>Gouvernance & Sécurité</option>
                    <option>IA & Automatisation</option>
                    <option>Audit Organisationnel</option>
                    <option>Accompagnement au changement</option>
                    <option>Autre</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ArrowRight className="w-4 h-4 rotate-90 text-brand-gray" />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-brand-gray uppercase tracking-widest ml-1">Votre message</label>
                <textarea 
                  rows={5}
                  placeholder="Décrivez brièvement votre contexte et vos objectifs..."
                  className="w-full bg-brand-light border border-brand-night/5 rounded-[6px] px-5 py-4 text-brand-night focus:border-brand-electric focus:ring-1 focus:ring-brand-electric outline-none transition-all resize-none placeholder:text-brand-gray/50"
                />
              </div>
              <button className="btn-primary w-full py-5 text-base">
                Envoyer ma demande
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="space-y-10">
            <div className="p-10 glass-card">
              <h3 className="text-lg font-display font-bold text-brand-night mb-8 uppercase tracking-widest text-xs">Contact Direct</h3>
              <div className="space-y-8">
                <a href="mailto:contact@cio-conseil.fr" className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center text-brand-night group-hover:bg-brand-electric group-hover:text-white transition-all">
                    <Mail strokeWidth={1.5} className="w-6 h-6" />
                  </div>
                  <span className="text-brand-gray text-sm font-bold group-hover:text-brand-night transition-colors">contact@cio-conseil.fr</span>
                </a>
                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center text-brand-night">
                    <MapPin strokeWidth={1.5} className="w-6 h-6" />
                  </div>
                  <span className="text-brand-gray text-sm font-bold">Paris, France</span>
                </div>
              </div>
            </div>

            <div className="p-10 rounded-[12px] bg-brand-electric text-white shadow-xl shadow-brand-electric/20">
              <h3 className="text-lg font-display font-bold mb-6 flex items-center gap-3">
                <Calendar className="w-6 h-6" />
                Prise de RDV
              </h3>
              <p className="text-sm text-white/80 mb-8 leading-relaxed font-medium">
                Vous préférez un échange direct ? Planifiez un créneau de 15 minutes avec l'un de nos directeurs de mission.
              </p>
              <button className="w-full py-4 rounded-[6px] bg-white text-brand-electric text-sm font-bold hover:bg-brand-light transition-all">
                Voir les disponibilités
              </button>
            </div>

            <div className="p-10 glass-card">
              <h3 className="text-lg font-display font-bold text-brand-night mb-6 flex items-center gap-3 text-xs uppercase tracking-widest">
                <MessageSquare strokeWidth={1.5} className="w-5 h-5 text-brand-electric" />
                Réponse rapide
              </h3>
              <p className="text-sm text-brand-gray leading-relaxed font-medium">
                Notre équipe s'engage à vous recontacter sous 24 heures ouvrées pour qualifier votre besoin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
