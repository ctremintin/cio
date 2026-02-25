import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Linkedin, MessageSquare, Users, ShieldCheck, BrainCircuit, Workflow } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

interface SectorData {
  name: string;
  hook: string;
  description: string;
  expertises: { title: string; desc: string; icon: any }[];
  leads: { name: string; role: string; bio: string; linkedin: string; vision: string; photo: string }[];
}

const SECTORS_DATA: Record<string, SectorData> = {
  "immobilier-logement-social": {
    name: "Immobilier & Logement Social",
    hook: "Réinventer la proximité par la maîtrise de la DATA patrimoniale.",
    description: "Accompagner les bailleurs sociaux et acteurs de l'immobilier public dans l'exploitation de leurs données pour optimiser la gestion patrimoniale et la relation locataire.",
    expertises: [
      { icon: ShieldCheck, title: "Gouvernance de la DATA patrimoniale", desc: "Structurer et sécuriser les flux de données entre les outils de gestion locative et les plateformes collaboratives." },
      { icon: BrainCircuit, title: "IA & Analyse Locataire", desc: "Déploiement d'IA nourries par vos données métiers pour automatiser le traitement des sollicitations et améliorer la satisfaction." },
      { icon: Workflow, title: "Maintenance Pilotée par la Donnée", desc: "Digitalisation des interventions techniques et exploitation des données terrain pour une maintenance prédictive et réactive." }
    ],
    leads: [
      {
        name: "Marc-Antoine Lefebvre",
        role: "Directeur de Mission - Immobilier",
        bio: "Expert en gestion patrimoniale et SI immobilier, Marc-Antoine accompagne les bailleurs dans leur transition numérique.",
        linkedin: "#",
        vision: "Le logement social doit s'approprier l'IA pour redonner du temps de proximité aux gardiens et gestionnaires d'immeubles.",
        photo: "https://picsum.photos/seed/businessman-marc/200/200"
      },
      {
        name: "Sophie Vallet",
        role: "Manager Transformation Digitale",
        bio: "Spécialiste de l'accompagnement au changement, Sophie assure l'adoption des nouveaux outils collaboratifs sur le terrain.",
        linkedin: "#",
        vision: "La réussite d'un projet ERP ou CRM dans l'immobilier dépend à 80% de l'adhésion des équipes opérationnelles.",
        photo: "https://picsum.photos/seed/businesswoman-sophie/200/200"
      }
    ]
  },
  "secteur-public": {
    name: "Secteur Public",
    hook: "Une administration agile pilotée par la DATA.",
    description: "Moderniser l'action publique par l'intelligence d'organisation et l'exploitation rigoureuse des données administratives au service de l'intérêt général.",
    expertises: [
      { icon: ShieldCheck, title: "Gouvernance & Souveraineté DATA", desc: "Sécurisation des flux de données sensibles et accompagnement vers des solutions collaboratives souveraines." },
      { icon: BrainCircuit, title: "IA & Intelligence Administrative", desc: "Simplification des tâches complexes grâce à l'IA générative alimentée par vos référentiels métiers." },
      { icon: Workflow, title: "Design de Services par la Donnée", desc: "Analyse des parcours usagers par les données pour une administration plus agile, transparente et efficace." }
    ],
    leads: [
      {
        name: "Jean-Baptiste Morel",
        role: "Directeur de Mission - Secteur Public",
        bio: "Ancien cadre de l'administration, Jean-Baptiste maîtrise les enjeux de modernisation de l'État et des collectivités.",
        linkedin: "#",
        vision: "L'intelligence d'organisation est le levier manquant pour réconcilier efficacité publique et épanouissement des agents.",
        photo: "https://picsum.photos/seed/consultant-jb/200/200"
      },
      {
        name: "Hélène Girard",
        role: "Consultante Senior Gouvernance",
        bio: "Experte en cybersécurité et outils souverains, elle sécurise les environnements collaboratifs des institutions.",
        linkedin: "#",
        vision: "La souveraineté numérique n'est pas une contrainte, c'est une opportunité de repenser nos modes de travail.",
        photo: "https://picsum.photos/seed/expert-helene/200/200"
      }
    ]
  },
  "industrie-eti": {
    name: "Industrie & ETI",
    hook: "L'excellence industrielle par l'intelligence des données.",
    description: "Accélérer la performance des ETI par l'alignement des flux d'information et l'exploitation systématique de la DATA métier.",
    expertises: [
      { icon: Workflow, title: "Supply Chain Pilotée par la DATA", desc: "Optimisation de la visibilité et de la collaboration par l'analyse en temps réel des flux de données." },
      { icon: BrainCircuit, title: "IA & Maintenance Intelligente", desc: "Exploitation des données de production pour anticiper les pannes et optimiser les cycles industriels." },
      { icon: ShieldCheck, title: "Sécurisation du Patrimoine DATA", desc: "Protection de la propriété intellectuelle et des données critiques dans vos outils collaboratifs." }
    ],
    leads: [
      {
        name: "Thomas Roussel",
        role: "Directeur de Mission Industrie",
        bio: "Ingénieur de formation, Thomas fait le pont entre les enjeux de production et les solutions numériques.",
        linkedin: "#",
        vision: "L'industrie 4.0 commence par une organisation 4.0 : des flux d'information aussi fluides que les lignes de production.",
        photo: "https://picsum.photos/seed/engineer-thomas/200/200"
      },
      {
        name: "Claire Méline",
        role: "Manager Excellence Opérationnelle",
        bio: "Experte Lean et digitalisation, elle optimise les processus administratifs et industriels des ETI.",
        linkedin: "#",
        vision: "L'automatisation doit servir à éliminer les tâches sans valeur ajoutée pour redonner du sens au travail industriel.",
        photo: "https://picsum.photos/seed/manager-claire/200/200"
      }
    ]
  },
  "luxe-retail": {
    name: "Luxe & Retail",
    hook: "L'organisation au service de l'exceptionnel et de la DATA.",
    description: "Sublimer l'expérience client par une organisation agile et une exploitation fine des données de vente et de comportement.",
    expertises: [
      { icon: Users, title: "Client Experience & DATA 360", desc: "Unification et analyse des données clients pour une personnalisation poussée en boutique et en ligne." },
      { icon: Workflow, title: "Agilité Retail par la Donnée", desc: "Optimisation de la communication siège-boutiques fondée sur l'analyse des flux opérationnels." },
      { icon: BrainCircuit, title: "IA & Merchandising Prédictif", desc: "Aide à la décision pour l'assortiment et les stocks via l'IA nourrie par vos historiques de vente." }
    ],
    leads: [
      {
        name: "Isabelle de Saint-Phalle",
        role: "Directrice de Mission Luxe",
        bio: "Spécialiste du secteur du luxe, elle accompagne les maisons dans leur transformation sans compromis sur l'exclusivité.",
        linkedin: "#",
        vision: "Dans le luxe, l'organisation doit être invisible pour que seule l'émotion et l'expérience client subsistent.",
        photo: "https://picsum.photos/seed/luxury-isabelle/200/200"
      },
      {
        name: "Julien Masson",
        role: "Expert Digital Workplace Retail",
        bio: "Il déploie des solutions collaboratives mobiles pour les équipes en point de vente.",
        linkedin: "#",
        vision: "Le digital en boutique ne doit pas remplacer l'humain, mais l'augmenter pour offrir un service mémorable.",
        photo: "https://picsum.photos/seed/retail-julien/200/200"
      }
    ]
  }
};

const DEFAULT_DATA: SectorData = {
  name: "Expertise Sectorielle",
  hook: "L'intelligence d'organisation pilotée par la DATA.",
  description: "CIO déploie son expertise en plaçant le recueil et l'exploitation de vos données métiers au cœur de la transformation de votre secteur.",
  expertises: [
    { icon: ShieldCheck, title: "Gouvernance & DATA", desc: "Maîtrise des environnements collaboratifs et sécurisation des flux de données critiques." },
    { icon: BrainCircuit, title: "IA & Intelligence Donnée", desc: "Intégration de l'IA nourrie par vos données pour booster la performance opérationnelle." },
    { icon: Workflow, title: "Processus & Flux DATA", desc: "Optimisation des flux de travail par l'analyse systématique de vos données métiers." }
  ],
  leads: [
    {
      name: "Nicolas Agosse",
      role: "Directeur Associé",
      bio: "Expert en stratégie d'organisation et pilotage de transformations complexes.",
      linkedin: "#",
      vision: "Chaque secteur a ses propres codes, mais l'exigence de clarté organisationnelle est universelle.",
      photo: "https://picsum.photos/seed/nicolas-founder/200/200"
    },
    {
      name: "Cédric Tremintin",
      role: "Directeur Associé",
      bio: "Spécialiste de l'intelligence d'organisation et des technologies collaboratives.",
      linkedin: "#",
      vision: "L'outil doit s'adapter à l'organisation, et non l'inverse. C'est notre boussole dans chaque secteur.",
      photo: "https://picsum.photos/seed/cedric-founder/200/200"
    }
  ]
};

export default function SectorDetail() {
  const { slug } = useParams<{ slug: string }>();
  const data = (slug && SECTORS_DATA[slug]) || DEFAULT_DATA;

  return (
    <div className="pt-40 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Hero */}
        <motion.div {...fadeIn} className="max-w-4xl mb-24">
          <Link to="/" className="inline-flex items-center gap-2 text-brand-electric text-sm font-bold uppercase tracking-widest mb-8 hover:gap-3 transition-all">
            <ArrowRight className="w-4 h-4 rotate-180" /> Retour aux secteurs
          </Link>
          <div className="mb-6 flex flex-col gap-2">
            <span className="text-brand-electric font-bold uppercase text-xs tracking-[0.3em]">
              {data.name}
            </span>
            <span className="text-brand-gray/60 font-bold uppercase text-[10px] tracking-[0.2em]">
              Vision & Innovation
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-brand-night mb-8 leading-tight">
            {data.hook}
          </h1>
          <div className="h-1 w-24 bg-brand-electric mb-12" />
          <p className="text-xl text-brand-gray leading-relaxed font-medium max-w-2xl">
            {data.description}
          </p>
        </motion.div>

        {/* Expertises Section */}
        <section className="mb-32">
          <motion.div {...fadeIn} className="mb-16">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Expertises Dédiées</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-night">Répondre à vos enjeux verticaux</h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.expertises.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-light flex items-center justify-center mb-8 text-brand-night group-hover:text-brand-electric transition-colors">
                  <exp.icon strokeWidth={1.5} className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-display font-bold text-brand-night mb-4">{exp.title}</h4>
                <p className="text-brand-gray text-sm leading-relaxed">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Porteurs d'offres Section */}
        <section className="py-24 bg-brand-light/30 rounded-[32px] px-8 md:px-16 border border-brand-light">
          <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Porteurs d'Offres</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-night mb-6">Nos experts prennent la parole</h3>
            <p className="text-brand-gray font-medium">Découvrez les convictions et la vision de ceux qui pilotent nos interventions dans votre secteur.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {data.leads.map((lead, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-10 shadow-sm border border-brand-night/5"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-brand-light flex-shrink-0">
                    <img 
                      src={lead.photo} 
                      alt={lead.name} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display font-bold text-brand-night mb-1">{lead.name}</h4>
                    <p className="text-brand-electric font-bold uppercase text-xs tracking-widest mb-4">{lead.role}</p>
                    <p className="text-brand-gray text-sm leading-relaxed mb-4">{lead.bio}</p>
                    <a href={lead.linkedin} className="inline-flex items-center gap-2 text-brand-night hover:text-brand-electric transition-colors text-sm font-bold">
                      <Linkedin className="w-4 h-4" /> Suivre sur LinkedIn
                    </a>
                  </div>
                </div>
                <div className="bg-brand-light/50 rounded-xl p-8 border-l-4 border-brand-electric">
                  <div className="flex items-center gap-2 mb-4 text-brand-electric">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Conviction & Vision</span>
                  </div>
                  <p className="text-brand-night font-display font-bold italic leading-relaxed">
                    "{lead.vision}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-brand-night mb-8">Un enjeu spécifique à votre organisation ?</h3>
          <Link to="/contact" className="btn-primary px-12 py-5 text-base">
            Échanger avec un expert {data.name}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
