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
      title: "Gouvernance des Environnements Collaboratifs",
      desc: "Dans des organisations de plus en plus éclatées, la maîtrise des outils (M365, Google Workspace, Slack, Notion) est un enjeu de sécurité et de clarté. Nous définissons les règles du jeu pour que la collaboration reste fluide et sécurisée.",
      points: ["Audit de sécurité et de conformité", "Cycle de vie des espaces collaboratifs", "Politiques de partage et de droits", "Optimisation des coûts de licence"]
    },
    {
      icon: BrainCircuit,
      title: "Intelligence Artificielle & Automatisation",
      desc: "L'IA n'est pas une fin en soi, mais un accélérateur d'organisation. Nous intégrons les solutions d'IA générative et d'automatisation (No-code/Low-code) au plus près de vos processus métiers pour un impact immédiat.",
      points: ["Cadrage d'opportunités IA", "Automatisation de processus complexes", "Acculturation et formation des équipes", "Mise en place de 'Copilots' métiers"]
    },
    {
      icon: Workflow,
      title: "Structuration & Intelligence des Processus",
      desc: "La performance se joue dans la fluidité des flux. Nous analysons vos modes de fonctionnement pour identifier les goulots d'étranglement et concevoir des processus alignés sur vos objectifs stratégiques.",
      points: ["Process Mapping & Mining", "Identification des irritants organisationnels", "Design de flux optimisés", "Pilotage de la performance (KPIs)"]
    },
    {
      icon: Users,
      title: "Accompagnement au Changement & Adoption",
      desc: "Une transformation réussie est une transformation adoptée. Nous intervenons sur le volet humain pour garantir que les nouveaux outils et processus deviennent la norme au sein de vos équipes.",
      points: ["Stratégie de communication interne", "Réseaux d'ambassadeurs et champions", "Parcours de formation personnalisés", "Mesure continue de l'adoption"]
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
            Nous intervenons sur les leviers critiques de votre organisation pour garantir un alignement parfait entre votre vision stratégique et votre réalité opérationnelle.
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
