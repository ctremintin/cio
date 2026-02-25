import { motion } from 'motion/react';
import { ShieldCheck, BrainCircuit, Workflow, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Expertise() {
  const expertises = [
    {
      icon: ShieldCheck,
      title: "Gouvernance & Sécurisation de la DATA",
      desc: "Dans des organisations éclatées, la maîtrise des flux de données et des outils collaboratifs (M365, Google Workspace) est critique. Nous définissons une gouvernance rigoureuse pour garantir que vos données restent claires, accessibles et sécurisées.",
      points: ["Audit de sécurité et flux de données", "Cycle de vie des espaces & données", "Politiques de partage et de droits", "Gouvernance des environnements complexes"]
    },
    {
      icon: BrainCircuit,
      title: "IA Métier & Intelligence de la Donnée",
      desc: "L'efficacité de l'IA dépend directement de la qualité de vos données. Nous exploitons votre DATA métier pour déployer des solutions d'IA générative et d'automatisation (No-code/Low-code) qui apportent une valeur immédiate et pertinente.",
      points: ["Exploitation DATA pour l'IA", "Automatisation de processus complexes", "Mise en place de 'Copilots' métiers", "Acculturation à l'IA par l'usage"]
    },
    {
      icon: Workflow,
      title: "Structuration & Analyse par les Données",
      desc: "La performance naît de la fluidité des flux, validée par les faits. Nous utilisons le recueil et l'analyse de vos données métiers pour identifier les frictions réelles et concevoir des organisations alignées sur vos objectifs.",
      points: ["Process Mining & Data Analysis", "Identification des irritants par les faits", "Design de flux de travail optimisés", "Pilotage de la performance par KPIs"]
    },
    {
      icon: Users,
      title: "Accompagnement & Pilotage de l'Adoption",
      desc: "Une transformation réussie est une transformation mesurée. Nous utilisons la donnée pour piloter l'adoption de vos nouveaux outils et garantir que le changement s'ancre durablement dans les usages de vos équipes.",
      points: ["Stratégie de communication ciblée", "Réseaux d'ambassadeurs & champions", "Parcours de formation personnalisés", "Mesure DATA de l'adoption réelle"]
    }
  ];

  return (
    <div className="pt-40 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...fadeIn} className="max-w-3xl mb-24">
          <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Expertises</h2>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-brand-night mb-8">
            Domaines d'Intervention
          </h1>
          <p className="text-xl text-brand-gray leading-relaxed font-medium">
            Nous intervenons sur les leviers critiques de votre organisation en plaçant la <span className="text-brand-night font-bold">maîtrise de la DATA</span> au cœur de chaque recommandation stratégique et opérationnelle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
          {expertises.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-12 p-10 md:p-14 glass-card hover:border-brand-electric/20 transition-all"
            >
              <div>
                <div className="w-16 h-16 rounded-xl bg-brand-light flex items-center justify-center mb-10 text-brand-night group-hover:text-brand-electric transition-all">
                  <exp.icon strokeWidth={1.5} className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-display font-bold text-brand-night mb-8">{exp.title}</h2>
                <p className="text-lg text-brand-gray mb-10 leading-relaxed">{exp.desc}</p>
                <Link to="/contact" className="btn-secondary group-hover:bg-brand-electric group-hover:text-white group-hover:border-brand-electric transition-all">
                  Discuter de cet enjeu <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="bg-brand-light/50 rounded-xl p-10 border border-brand-night/5">
                <h3 className="text-xs font-bold text-brand-gray uppercase tracking-widest mb-8">Nos interventions types</h3>
                <ul className="grid grid-cols-1 gap-6">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-4 text-brand-night">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-electric flex-shrink-0" />
                      <span className="text-sm font-semibold">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
