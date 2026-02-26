import { motion } from 'motion/react';
import { BrainCircuit, Rocket, Star, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Careers() {
  return (
    <div className="pt-40 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Hero Section */}
        <motion.div {...fadeIn} className="max-w-3xl mb-24">
          <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Carrières</h2>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-brand-night mb-8">
            Rejoignez l'Intelligence d'Organisation
          </h1>
          <p className="text-xl text-brand-gray leading-relaxed mb-10 font-medium">
            Nous ne cherchons pas seulement des consultants, mais des architectes de la transformation capables de naviguer entre vision stratégique et excellence technologique.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="px-5 py-2 rounded-full bg-brand-light border border-brand-night/5 text-xs font-bold text-brand-gray uppercase tracking-widest">#Excellence</div>
            <div className="px-5 py-2 rounded-full bg-brand-light border border-brand-night/5 text-xs font-bold text-brand-gray uppercase tracking-widest">#Pragmatisme</div>
            <div className="px-5 py-2 rounded-full bg-brand-light border border-brand-night/5 text-xs font-bold text-brand-gray uppercase tracking-widest">#Innovation</div>
          </div>
        </motion.div>

        {/* Why DIO? */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-3xl font-display font-bold text-brand-night mb-12">Pourquoi DIO ?</h2>
            <div className="space-y-12">
              {[
                { icon: Star, title: "Culture d'Excellence", desc: "Travaillez sur des missions à fort enjeu pour des organisations complexes où votre impact est direct." },
                { icon: BrainCircuit, title: "Maîtrise Technologique", desc: "Accès aux outils d'IA les plus récents et liberté d'expérimenter pour nos clients." },
                { icon: Users, title: "Intelligence Collective", desc: "Évoluez au sein d'une équipe senior où le partage de connaissances est la norme." },
                { icon: Rocket, title: "Autonomie & Responsabilité", desc: "Nous valorisons l'initiative et la capacité à piloter des transformations de bout en bout." }
              ].map((item, i) => (
                <div key={i} className="flex gap-8">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-brand-light flex items-center justify-center text-brand-night">
                    <item.icon strokeWidth={1.5} className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-brand-night mb-3">{item.title}</h3>
                    <p className="text-brand-gray text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-[24px] overflow-hidden bg-brand-light p-10 md:p-14 border border-brand-night/5">
            <h3 className="text-2xl font-display font-bold text-brand-night mb-10">Ce que nous recherchons</h3>
            <ul className="space-y-8">
              {[
                "Profils seniors avec une double culture Métier & Tech",
                "Capacité à vulgariser des enjeux technologiques complexes",
                "Esprit analytique et rigueur méthodologique",
                "Passion pour l'organisation et l'efficacité",
                "Curiosité insatiable pour l'IA et les nouveaux usages"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-5 text-brand-night">
                  <CheckCircle2 className="w-6 h-6 text-brand-electric mt-0.5 flex-shrink-0" />
                  <span className="font-semibold text-lg">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-14 pt-10 border-t border-brand-night/10">
              <p className="text-brand-gray text-base italic leading-relaxed">
                "Chez DIO, nous ne subissons pas la transformation, nous la concevons par la donnée."
              </p>
            </div>
          </div>
        </div>

        {/* Apply Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-[24px] bg-brand-night p-12 md:p-24 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-8">Prêt à relever le défi ?</h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto mb-14">
            Envoyez-nous votre parcours et expliquez-nous comment vous envisagez l'intelligence d'organisation.
          </p>
          <a href="mailto:recrutement@dio-conseil.fr" className="btn-primary px-12 py-5 text-base bg-white text-brand-night hover:bg-brand-light">
            Candidature spontanée <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
