import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Brain, TrendingUp, ArrowRight, CheckCircle2, AlertTriangle, Award, RefreshCcw, Lock, ChevronLeft, Mail } from 'lucide-react';
import { FULL_EXAM_DATA } from '../data/fullExamData';
import { Question, Competence } from '../data/certificationData';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

// --- SUB-COMPONENTS ---

const Header = () => (
  <header className="py-6 px-6 md:px-12 border-b border-brand-light bg-white/80 backdrop-blur-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="relative flex items-center gap-1.5">
          <span className="text-xl font-display font-extrabold tracking-tighter text-brand-night">C</span>
          <div className="w-[2px] h-5 bg-amber-500 rounded-full" />
          <span className="text-xl font-display font-extrabold tracking-tighter text-brand-night">IO</span>
        </div>
        <div className="h-4 w-[1px] bg-brand-light mx-2" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gray">Examen Officiel</span>
      </div>
      <Link to="/" className="text-xs font-bold text-brand-gray hover:text-brand-night flex items-center gap-2 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Retour au site
      </Link>
    </div>
  </header>
);

const Landing = ({ onStart }: { onStart: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto text-center py-20"
  >
    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-brand-night text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
      <Lock className="w-3 h-3 text-amber-400" />
      Accès Restreint : Certification IA Advanced
    </div>
    <h1 className="text-5xl md:text-8xl font-display font-extrabold text-brand-night mb-8 leading-tight tracking-tighter">
      L'Excellence <br /><span className="text-brand-electric italic">Certifiée.</span>
    </h1>
    <p className="text-xl text-brand-gray mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
      Bienvenue dans l'examen de certification officielle **CIO IA Advanced**. Ce parcours de 80 questions valide votre expertise stratégique, technique et éthique sur l'IA Générative.
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
      {[
        { icon: Brain, title: "80 Questions", desc: "Un balayage complet des 6 piliers de l'IA moderne." },
        { icon: Shield, title: "Rigueur Maximale", desc: "Questions à haute valeur ajoutée technique et métier." },
        { icon: TrendingUp, title: "Rapport d'Expert", desc: "Analyse multidimensionnelle de votre profil." }
      ].map((item, i) => (
        <div key={i} className="glass-card p-8 border-brand-night/5 bg-white shadow-xl shadow-brand-night/5">
          <item.icon className="w-8 h-8 text-brand-electric mb-6" />
          <h3 className="text-lg font-display font-bold text-brand-night mb-3">{item.title}</h3>
          <p className="text-sm text-brand-gray leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    <div className="bg-brand-light/50 rounded-3xl p-10 mb-16 border border-brand-night/5">
      <div className="flex flex-col md:flex-row items-center gap-8 text-left">
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
          <AlertTriangle className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h4 className="font-display font-bold text-brand-night text-xl mb-2">Conditions de passage</h4>
          <p className="text-sm text-brand-gray leading-relaxed">
            L'examen dure environ 45 minutes. Une fois commencé, il ne peut être interrompu. Un score de 75% est requis pour la validation, sans aucune erreur sur les questions critiques de sécurité.
          </p>
        </div>
      </div>
    </div>

    <button onClick={onStart} className="btn-primary px-16 py-6 text-xl shadow-2xl shadow-brand-electric/30 hover:scale-105 transition-transform">
      Commencer la certification
      <ArrowRight className="w-6 h-6" />
    </button>
  </motion.div>
);

const Quiz = ({ questions, onComplete }: { questions: Question[], onComplete: (answers: Record<string, number>) => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  
  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleSelect = (optionIndex: number) => {
    const newAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(newAnswers);
    
    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 300);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      {/* Progress */}
      <div className="mb-16 bg-white p-6 rounded-2xl shadow-sm border border-brand-light">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-[10px] font-bold text-brand-electric uppercase tracking-[0.3em] block mb-2">
              Module : {currentQuestion.chapter}
            </span>
            <span className="text-3xl font-display font-extrabold text-brand-night">
              Question {currentIndex + 1} <span className="text-brand-gray/20">/ {questions.length}</span>
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-brand-gray block mb-1">Progression</span>
            <span className="text-xl font-display font-bold text-brand-night">{Math.round(progress)}%</span>
          </div>
        </div>
        <div className="h-2 w-full bg-brand-light rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-brand-electric"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="glass-card p-12 md:p-20 border-brand-night/5 bg-white shadow-2xl shadow-brand-night/5"
        >
          <div className="flex items-start gap-6 mb-12">
            <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
              <Brain className="w-6 h-6 text-brand-electric" />
            </div>
            <h3 className="text-3xl font-display font-bold text-brand-night leading-tight">
              {currentQuestion.question}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full text-left p-8 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between group ${
                  answers[currentQuestion.id] === i 
                    ? 'border-brand-electric bg-brand-electric/5' 
                    : 'border-brand-light hover:border-brand-electric/30 hover:bg-brand-light/50'
                }`}
              >
                <span className={`text-lg font-medium pr-8 ${answers[currentQuestion.id] === i ? 'text-brand-night' : 'text-brand-gray'}`}>
                  {option}
                </span>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                  answers[currentQuestion.id] === i ? 'border-brand-electric bg-brand-electric' : 'border-brand-light'
                }`}>
                  {answers[currentQuestion.id] === i && <CheckCircle2 className="w-5 h-5 text-white" />}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="mt-12 flex justify-between items-center text-brand-gray/40 text-[10px] font-bold uppercase tracking-[0.4em]">
        <span>CIO IA Advanced Certification v1.0</span>
        <span>Session Sécurisée</span>
      </div>
    </div>
  );
};

const Results = ({ questions, answers, onReset, onRegister }: { questions: Question[], answers: Record<string, number>, onReset: () => void, onRegister: () => void }) => {
  const stats = useMemo(() => {
    const scores: Record<Competence, { earned: number, total: number }> = {
      Strategy: { earned: 0, total: 0 },
      Tech: { earned: 0, total: 0 },
      Data: { earned: 0, total: 0 },
      Security: { earned: 0, total: 0 },
      Governance: { earned: 0, total: 0 },
      Change: { earned: 0, total: 0 }
    };

    let criticalFailed = false;
    let totalPoints = 0;
    let earnedPoints = 0;

    questions.forEach(q => {
      const isCorrect = answers[q.id] === q.correctIndex;
      scores[q.category].total += q.points;
      totalPoints += q.points;
      
      if (isCorrect) {
        scores[q.category].earned += q.points;
        earnedPoints += q.points;
      } else if (q.isCritical) {
        criticalFailed = true;
      }
    });

    const radarData = Object.entries(scores).map(([name, val]) => ({
      subject: name,
      A: (val.earned / val.total) * 100,
      fullMark: 100
    }));

    const globalScore = (earnedPoints / totalPoints) * 100;
    const passed = globalScore >= 75 && !criticalFailed;

    return { radarData, globalScore, passed, criticalFailed, scores };
  }, [questions, answers]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto py-20"
    >
      <div className="text-center mb-20">
        <div className={`inline-flex items-center gap-3 px-8 py-3 rounded-full mb-10 font-bold uppercase tracking-[0.3em] text-sm ${
          stats.passed ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
        }`}>
          {stats.passed ? <Award className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
          {stats.passed ? 'Certification IA Advanced Validée' : 'Certification Non Validée'}
        </div>
        <h2 className="text-5xl md:text-8xl font-display font-extrabold text-brand-night mb-8">
          Score : {Math.round(stats.globalScore)}%
        </h2>
        {stats.criticalFailed && (
          <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl max-w-2xl mx-auto">
            <p className="text-rose-600 font-bold text-sm uppercase tracking-widest">
              Échec automatique : Une erreur sur une question critique de sécurité a été détectée.
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="h-[500px] w-full glass-card p-10 flex items-center justify-center bg-white shadow-2xl shadow-brand-night/5">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats.radarData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#141414', fontSize: 14, fontWeight: 700 }} />
              <Radar
                name="Score"
                dataKey="A"
                stroke="#1F5EFF"
                fill="#1F5EFF"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-8">
          <h3 className="text-3xl font-display font-bold text-brand-night mb-10">Détail des Compétences</h3>
          {Object.entries(stats.scores).map(([name, val]) => {
            const pct = (val.earned / val.total) * 100;
            return (
              <div key={name} className="space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-brand-night uppercase tracking-[0.2em]">{name}</span>
                  <span className="text-brand-gray">{Math.round(pct)}%</span>
                </div>
                <div className="h-3 w-full bg-brand-light rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${pct >= 75 ? 'bg-brand-electric' : 'bg-brand-gray/30'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-brand-night rounded-[40px] p-16 text-white mb-20 relative overflow-hidden shadow-2xl shadow-brand-night/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/20 blur-[100px] -mr-32 -mt-32" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center relative z-10">
          <div className="lg:col-span-2">
            <h3 className="text-4xl font-display font-bold mb-8">Finalisez votre certification</h3>
            <p className="text-brand-gray text-xl leading-relaxed mb-10">
              Pour valider officiellement votre score et recevoir votre **Certificat CIO IA Advanced** ainsi que votre rapport d'expertise personnalisé (20 pages), veuillez confirmer vos informations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Certificat infalsifiable (Blockchain)",
                "Badge LinkedIn Officiel",
                "Rapport d'analyse comparative",
                "Accès au réseau d'experts CIO"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-brand-electric">
                  <CheckCircle2 className="w-5 h-5" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <button onClick={onRegister} className="btn-primary px-12 py-7 text-xl whitespace-nowrap shadow-2xl shadow-brand-electric/40">
              Confirmer & Recevoir
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={onReset} className="text-brand-gray hover:text-brand-night font-bold uppercase tracking-widest text-xs flex items-center gap-3 transition-colors">
          <RefreshCcw className="w-4 h-4" />
          Recommencer l'examen
        </button>
      </div>
    </motion.div>
  );
};

const RegistrationForm = ({ onSubmit, score, answers }: { onSubmit: () => void, score: number, answers: Record<string, number> }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/register-certification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          score,
          answers,
          type: 'FULL_EXAM'
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi. Veuillez réessayer.');
      }

      onSubmit();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-3xl mx-auto py-20"
    >
      <div className="glass-card p-16 border-brand-night/5 bg-white shadow-2xl shadow-brand-night/10">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-8">
            <Mail className="w-10 h-10 text-brand-electric" />
          </div>
          <h2 className="text-4xl font-display font-extrabold text-brand-night mb-4">Dernière étape</h2>
          <p className="text-brand-gray text-lg">Veuillez confirmer vos coordonnées professionnelles pour l'émission de votre certificat.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gray ml-1">Nom Complet</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-8 py-5 rounded-2xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-all text-lg font-medium"
                placeholder="Prénom Nom"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gray ml-1">Email Professionnel</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-8 py-5 rounded-2xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-all text-lg font-medium"
                placeholder="nom@entreprise.com"
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gray ml-1">Entreprise / Organisation</label>
            <input 
              required
              type="text" 
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              className="w-full px-8 py-5 rounded-2xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-all text-lg font-medium"
              placeholder="Nom de votre société"
            />
          </div>

          <button 
            disabled={isSubmitting}
            type="submit" 
            className="w-full btn-primary py-6 text-xl justify-center mt-12 shadow-2xl shadow-brand-electric/20"
          >
            {isSubmitting ? (
              <RefreshCcw className="w-6 h-6 animate-spin" />
            ) : (
              <>
                Valider & Recevoir mon Certificat
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>

          {error && (
            <p className="text-rose-600 text-center text-sm font-bold mt-6 flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              {error}
            </p>
          )}
        </form>
        
        <p className="mt-12 text-[11px] text-center text-brand-gray leading-relaxed max-w-lg mx-auto">
          En validant, vous acceptez les conditions d'utilisation de CIO Consulting. Vos données sont traitées avec la plus stricte confidentialité conformément au RGPD.
        </p>
      </div>
    </motion.div>
  );
};

const Success = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-3xl mx-auto text-center py-32"
  >
    <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-12">
      <CheckCircle2 className="w-12 h-12 text-emerald-500" />
    </div>
    <h2 className="text-5xl font-display font-extrabold text-brand-night mb-8">Félicitations !</h2>
    <p className="text-2xl text-brand-gray mb-16 leading-relaxed font-medium">
      Votre demande a été enregistrée avec succès. Un expert de <strong className="text-brand-night font-bold">CIO Consulting</strong> vous contactera <strong className="text-brand-night font-bold">sous 48h</strong> pour vous transmettre votre certificat officiel et votre rapport d'expertise détaillé.
    </p>
    <Link to="/" className="btn-secondary px-12 py-6 text-lg mx-auto">
      Retour au site principal
    </Link>
  </motion.div>
);

// --- MAIN PAGE ---

export default function FullExamPage() {
  const [step, setStep] = useState<'landing' | 'quiz' | 'results' | 'register' | 'success'>('landing');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => {
    setStep('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleComplete = (answers: Record<string, number>) => {
    setUserAnswers(answers);
    
    // Calculate score
    let totalPoints = 0;
    let earnedPoints = 0;
    FULL_EXAM_DATA.forEach(q => {
      totalPoints += q.points;
      if (answers[q.id] === q.correctIndex) earnedPoints += q.points;
    });
    setFinalScore(Math.round((earnedPoints / totalPoints) * 100));
    
    setStep('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegister = () => {
    setStep('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuccess = () => {
    setStep('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setUserAnswers({});
    setFinalScore(0);
    setStep('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-electric/10 selection:text-brand-electric font-sans">
      <Header />
      <main className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <Landing key="landing" onStart={handleStart} />
          )}
          {step === 'quiz' && (
            <Quiz key="quiz" questions={FULL_EXAM_DATA} onComplete={handleComplete} />
          )}
          {step === 'results' && (
            <Results 
              key="results" 
              questions={FULL_EXAM_DATA} 
              answers={userAnswers} 
              onReset={handleReset} 
              onRegister={handleRegister}
            />
          )}
          {step === 'register' && (
            <RegistrationForm 
              key="register" 
              onSubmit={handleSuccess} 
              score={finalScore}
              answers={userAnswers}
            />
          )}
          {step === 'success' && (
            <Success key="success" />
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer minimaliste */}
      <footer className="py-12 border-t border-brand-light bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] text-brand-gray uppercase tracking-[0.4em] font-bold">
            © {new Date().getFullYear()} CIO Consulting - Division Certification IA
          </p>
        </div>
      </footer>
    </div>
  );
}
