import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Target, Users, Zap, ShieldCheck, BrainCircuit, Workflow, Award, Brain } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.15 }
};

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-electric/[0.03] rounded-full blur-[140px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-night/[0.02] rounded-full blur-[120px] translate-y-1/4 -translate-x-1/4" />
          <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-brand-light border border-brand-night/5 text-brand-electric text-[10px] font-bold uppercase tracking-[0.2em] mb-10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-electric animate-pulse" />
              Intelligence d'Organisation
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-brand-night leading-[1.05] mb-10 text-balance"
            >
              Aligner votre stratégie, votre <span className="text-brand-electric">organisation</span> et vos outils.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-brand-gray max-w-2xl mb-14 leading-relaxed font-medium text-balance"
            >
              CIO accompagne les organisations complexes là où la performance se joue réellement : 
              dans l'exploitation de la <span className="text-brand-night font-bold">DATA métier</span>, la structuration des processus et la gouvernance des environnements collaboratifs.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
            >
              <Link to="/contact" className="btn-primary px-10 py-5 text-base shadow-xl shadow-brand-electric/20">
                Sécuriser votre transformation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/carrieres" className="btn-secondary px-10 py-5 text-base">
                Rejoindre le cabinet
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 1: NOTRE CONVICTION */}
      <section className="py-32 bg-brand-light relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="max-w-3xl mb-24">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Notre Conviction</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-night leading-tight">
              La technologie n’a de valeur que lorsqu’elle renforce l’organisation.
            </h3>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {[
              { icon: Target, title: "Diagnostic par la DATA", desc: "Recueil et analyse systématique de vos données réelles pour fonder nos recommandations sur des faits indiscutables." },
              { icon: Workflow, title: "Intelligence d'Organisation", desc: "Structuration des processus et des flux pour transformer vos données en leviers de fluidité opérationnelle." },
              { icon: Zap, title: "IA & Performance", desc: "Déploiement de solutions d'IA optimisées par la maîtrise de vos données métiers pour un impact mesurable." }
            ].map((pillar, i) => (
              <motion.div key={i} variants={fadeIn} className="glass-card p-10 group hover:translate-y-[-8px] transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-brand-light flex items-center justify-center mb-8 text-brand-gray group-hover:text-brand-electric transition-colors">
                  <pillar.icon strokeWidth={1.5} className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-brand-night">{pillar.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* NEW SECTION: LE MOT DES FONDATEURS */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeIn} className="relative">
              <div className="aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/diverse-office-team-meeting/800/1000" 
                  alt="L'équipe mixte CIO en réunion" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-8 max-w-xs hidden md:block border-brand-electric/20">
                <p className="text-brand-night font-display font-bold italic mb-4">
                  "Nous ne livrons pas des rapports, nous bâtissons des structures qui respirent."
                </p>
                <p className="text-xs font-bold text-brand-electric uppercase tracking-widest">Nicolas & Cédric</p>
              </div>
            </motion.div>
            
            <motion.div {...fadeIn}>
              <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">L'Esprit CIO</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-night mb-8">L'humain au cœur de la structure.</h3>
              <div className="space-y-6 text-lg text-brand-gray leading-relaxed font-medium">
                <p>
                  Derrière chaque organisation complexe, il y a des flux de données et des talents qui cherchent à donner le meilleur d'eux-mêmes. Notre métier est de réconcilier la rigueur de la DATA avec l'agilité humaine.
                </p>
                <p>
                  Nous avons fondé CIO avec une conviction : la performance durable naît de la clarté. Quand les données métiers sont maîtrisées, les outils deviennent des accélérateurs et les processus retrouvent leur sens.
                </p>
                <p className="text-brand-night font-bold">
                  Nous intervenons en immersion totale pour transformer vos données brutes en intelligence d'organisation et vos irritants en leviers de croissance.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-6">
                <div className="h-[1px] w-12 bg-brand-electric" />
                <span className="font-display font-bold text-brand-night italic">Nicolas Agosse & Cédric Tremintin</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: NOS VALEURS */}
      <section className="py-32 bg-brand-light/50 border-y border-brand-light">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Nos Valeurs</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-brand-night">Ce qui nous anime au quotidien</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Empathie Opérationnelle", desc: "Nous nous mettons à la place de ceux qui utilisent les outils chaque jour pour concevoir des solutions réellement utiles." },
              { title: "Transmission de Savoir", desc: "Notre succès se mesure à votre autonomie. Nous formons vos équipes pour qu'elles s'approprient durablement le changement." },
              { title: "Exigence Bienveillante", desc: "Nous visons l'excellence dans nos livrables tout en maintenant une relation de proximité et d'écoute avec nos clients." }
            ].map((val, i) => (
              <div key={i} className="text-center">
                <h4 className="text-xl font-display font-bold text-brand-night mb-4">{val.title}</h4>
                <p className="text-brand-gray text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: CHAMPS D'INTERVENTION */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Expertises</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-night">Champs d'Intervention</h3>
            </div>
            <Link to="/expertises" className="btn-secondary">
              Voir nos missions types <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: ShieldCheck, title: "Gouvernance & DATA", desc: "Maîtrise et sécurisation des environnements collaboratifs et des flux de données pour garantir clarté et conformité." },
              { icon: BrainCircuit, title: "IA Métier & Exploitation", desc: "Déploiement d'IA générative et d'automatisation dopées par l'analyse et l'exploitation de votre DATA métier." },
              { icon: Workflow, title: "Intelligence des Processus", desc: "Audit par les données (Process Mining) et refonte des modes de fonctionnement pour éliminer les frictions." },
              { icon: Users, title: "Accompagnement & Adoption", desc: "Transfert de compétences et pilotage de l'adoption par la mesure d'impact réelle sur vos usages." }
            ].map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col sm:flex-row gap-8 p-10 glass-card hover:border-brand-electric/20 transition-all cursor-pointer"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-light flex items-center justify-center group-hover:bg-brand-electric/10 transition-colors">
                  <exp.icon strokeWidth={1.5} className="w-8 h-8 text-brand-night group-hover:text-brand-electric transition-colors" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold mb-4 text-brand-night group-hover:text-brand-electric transition-colors">{exp.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION: SECTEURS D'ACTIVITÉ */}
      <section id="secteurs" className="py-24 bg-brand-light/30 border-y border-brand-light">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {[
              { name: "Industrie & ETI", slug: "industrie-eti" },
              { name: "Secteur Public", slug: "secteur-public" },
              { name: "Services Financiers", slug: "services-financiers" },
              { name: "Luxe & Retail", slug: "luxe-retail" },
              { name: "Santé & Pharma", slug: "sante-pharma" },
              { name: "Énergie & Utilities", slug: "energie-utilities" },
              { name: "Transport & Logistique", slug: "transport-logistique" },
              { name: "Médias & Télécoms", slug: "medias-telecoms" },
              { name: "Immobilier & Logement Social", slug: "immobilier-logement-social" },
              { name: "Éducation & Recherche", slug: "education-recherche" },
              { name: "Associations & ONG", slug: "associations-ong" }
            ].map((sector) => (
              <Link 
                key={sector.slug} 
                to={`/secteurs/${sector.slug}`}
                className="text-lg font-display font-bold text-brand-night hover:text-brand-electric transition-colors"
              >
                {sector.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: NOTRE MÉTHODE */}
      <section id="methode" className="py-32 bg-brand-night relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1F5EFF_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Méthodologie</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-8">Pilotage de la Transformation</h3>
            <p className="text-lg text-brand-gray">De la vision stratégique au déploiement opérationnel, une approche rigoureuse et structurée.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: "01", title: "Audit & Recueil DATA", desc: "Analyse systématique de vos données métiers pour un diagnostic objectif de l'existant." },
              { step: "02", title: "Cadrage & IA", desc: "Conception de solutions d'IA et d'organisation fondées sur vos réalités opérationnelles." },
              { step: "03", title: "Déploiement & Flux", desc: "Mise en œuvre technique et intégration des outils dans vos flux de données." },
              { step: "04", title: "Mesure d'Impact", desc: "Pilotage par la donnée de la performance et pérennisation des acquis." }
            ].map((phase, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col"
              >
                <div className="text-5xl font-display font-extrabold text-brand-electric/20 mb-6">
                  {phase.step}
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-white">{phase.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: RÉFÉRENCES */}
      <section id="references" className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="mb-20">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">Impact</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-night">Cas d'usage & Références</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { 
                client: "Groupe Industriel International", 
                title: "Gouvernance M365", 
                impact: "-40% de tickets support",
                desc: "Audit et sécurisation de 12 000 comptes collaborateurs." 
              },
              { 
                client: "Secteur Public", 
                title: "Automatisation IA", 
                impact: "Gain de 2j/semaine par agent",
                desc: "Intégration d'un assistant IA pour le traitement des dossiers." 
              },
              { 
                client: "Retail Premium", 
                title: "Digital Workplace", 
                impact: "+25% d'engagement",
                desc: "Refonte complète de l'intranet collaboratif et des flux RH." 
              }
            ].map((caseStudy, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn} 
                className="glass-card p-8 border-t-4 border-t-brand-electric"
              >
                <p className="text-[10px] font-bold text-brand-gray uppercase tracking-widest mb-4">{caseStudy.client}</p>
                <h4 className="text-xl font-display font-bold text-brand-night mb-3">{caseStudy.title}</h4>
                <p className="text-sm text-brand-gray mb-6 leading-relaxed">{caseStudy.desc}</p>
                <div className="pt-6 border-t border-brand-light flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-electric">{caseStudy.impact}</span>
                  <ChevronRight className="w-4 h-4 text-brand-gray" />
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-30 grayscale mb-20">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 flex items-center justify-center border-b border-brand-light">
                <span className="text-[10px] font-bold text-brand-gray uppercase tracking-[0.2em]">Partenaire Stratégique {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ÉQUIPE */}
      <section id="equipe" className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="max-w-3xl mb-24">
            <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-6">L'Équipe</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-brand-night mb-8">Les Fondateurs</h3>
            <p className="text-lg text-brand-gray font-medium">
              Une vision commune de l'organisation portée par deux experts aux parcours complémentaires.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div {...fadeIn} className="group">
              <div className="aspect-[4/5] rounded-[24px] bg-brand-light mb-8 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-night/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Placeholder image */}
                <div className="w-full h-full flex items-center justify-center text-brand-gray/20 font-display font-extrabold text-6xl">NA</div>
              </div>
              <h4 className="text-2xl font-display font-bold text-brand-night mb-2">Nicolas Agosse</h4>
              <p className="text-brand-electric font-bold uppercase text-xs tracking-widest mb-6">Co-fondateur & Directeur Associé</p>
              <p className="text-brand-gray text-sm leading-relaxed max-w-md">
                Expert en stratégie d'organisation et pilotage de transformations complexes. Nicolas accompagne les directions générales dans l'alignement de leur vision avec leurs réalités opérationnelles.
              </p>
            </motion.div>

            <motion.div {...fadeIn} className="group">
              <div className="aspect-[4/5] rounded-[24px] bg-brand-light mb-8 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-night/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Placeholder image */}
                <div className="w-full h-full flex items-center justify-center text-brand-gray/20 font-display font-extrabold text-6xl">CT</div>
              </div>
              <h4 className="text-2xl font-display font-bold text-brand-night mb-2">Cédric Tremintin</h4>
              <p className="text-brand-electric font-bold uppercase text-xs tracking-widest mb-6">Co-fondateur & Directeur Associé</p>
              <p className="text-brand-gray text-sm leading-relaxed max-w-md">
                Spécialiste de l'intelligence d'organisation et des technologies collaboratives. Cédric pilote l'intégration pragmatique des solutions d'IA et la structuration des flux de travail.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: CERTIFICATION IA ADVANCED */}
      <section className="py-32 bg-brand-night relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,#1F5EFF_0%,transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeIn}>
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-brand-electric/10 border border-brand-electric/20 text-brand-electric text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
                <Award className="w-4 h-4" />
                Certification
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8 leading-tight">
                Testez votre niveau <span className="text-brand-electric">IA Advanced</span>.
              </h2>
              <p className="text-lg text-brand-gray mb-10 leading-relaxed font-medium">
                Découvrez le niveau d'exigence de notre certification interne à travers ce test d'exemple conçu pour les décideurs et experts.
              </p>
              <Link to="/certification" className="btn-primary px-10 py-5 text-base shadow-xl shadow-brand-electric/20">
                Lancer le test d'exemple
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card p-8 md:p-12 border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-electric flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold">Aperçu Certification</p>
                      <p className="text-brand-gray text-[10px] uppercase tracking-widest">Test d'exemple</p>
                    </div>
                  </div>
                  <div className="text-brand-electric font-display font-extrabold text-2xl">80+</div>
                </div>
                
                <div className="space-y-6">
                  {[
                    { label: "Architecture LLM & RAG", val: 92 },
                    { label: "Gouvernance & Sécurité", val: 88 },
                    { label: "Discernement Stratégique", val: 95 }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-brand-gray">
                        <span>{stat.label}</span>
                        <span>{stat.val}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.val}%` }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className="h-full bg-brand-electric"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-brand-gray uppercase tracking-widest">Seuil de réussite : 70%</span>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-brand-night bg-brand-light" />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-electric/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-electric/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: RECRUTEMENT CTA */}
      <section className="py-32 bg-white relative">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[24px] overflow-hidden bg-brand-light p-12 md:p-20 text-center border border-brand-night/5"
          >
            <div className="relative z-10">
              <h2 className="text-xs font-bold text-brand-electric uppercase tracking-[0.3em] mb-8">Carrières</h2>
              <h3 className="text-4xl md:text-6xl font-display font-extrabold text-brand-night mb-8">Bâtir l'intelligence de demain.</h3>
              <p className="text-lg text-brand-gray max-w-2xl mx-auto mb-12 font-medium">
                Nous recherchons des profils seniors et des experts passionnés capables de cumuler compréhension métier et maîtrise technologique.
              </p>
              <Link to="/carrieres" className="btn-primary px-12 py-5 text-base">
                Voir nos opportunités
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
