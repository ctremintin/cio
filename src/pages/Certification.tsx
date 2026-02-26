import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Brain, Database, TrendingUp, Settings, Users, ArrowRight, CheckCircle2, AlertTriangle, Award, RefreshCcw } from 'lucide-react';
import { CERTIFICATION_DATA, Question, Competence } from '../data/certificationData';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

// --- SUB-COMPONENTS ---

const Landing = ({ onStart }: { onStart: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto text-center"
  >
    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-brand-electric/10 border border-brand-electric/20 text-brand-electric text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
      <Award className="w-4 h-4" />
      Certification
    </div>
    <h1 className="text-5xl md:text-7xl font-display font-extrabold text-brand-night mb-8 leading-tight">
      Test d'Exemple <span className="text-brand-electric">IA Advanced</span>
    </h1>
    <p className="text-xl text-brand-gray mb-12 leading-relaxed max-w-2xl mx-auto">
      Découvrez le niveau d'exigence de notre certification interne. Cet aperçu vous permet de tester votre maturité stratégique et technique sur les enjeux de l'IA Générative.
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 text-left">
      {[
        { icon: Brain, title: "80-100 Questions", desc: "Couvrant 12 chapitres stratégiques." },
        { icon: Shield, title: "Niveau Exigeant", desc: "Validation des acquis critiques et sécurité." },
        { icon: TrendingUp, title: "Analyse de Profil", desc: "Mapping complet de vos compétences." }
      ].map((item, i) => (
        <div key={i} className="glass-card p-6 border-brand-night/5">
          <item.icon className="w-6 h-6 text-brand-electric mb-4" />
          <h3 className="font-display font-bold text-brand-night mb-2">{item.title}</h3>
          <p className="text-xs text-brand-gray leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    <button onClick={onStart} className="btn-primary px-12 py-5 text-lg shadow-2xl shadow-brand-electric/20">
      Démarrer le test d'exemple
      <ArrowRight className="w-5 h-5" />
    </button>
    <p className="mt-6 text-xs text-brand-gray/60 font-medium">Temps estimé : 5-10 minutes (Test d'exemple)</p>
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
      setTimeout(() => setCurrentIndex(currentIndex + 1), 300);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-[10px] font-bold text-brand-electric uppercase tracking-widest block mb-1">
              Chapitre : {currentQuestion.chapter}
            </span>
            <span className="text-2xl font-display font-extrabold text-brand-night">
              Question {currentIndex + 1} <span className="text-brand-gray/30">/ {questions.length}</span>
            </span>
          </div>
          <span className="text-xs font-bold text-brand-gray">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full bg-brand-light rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-brand-electric"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-10 md:p-14 border-brand-night/5"
        >
          <h3 className="text-2xl font-display font-bold text-brand-night mb-10 leading-tight">
            {currentQuestion.question}
          </h3>
          
          <div className="space-y-4">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-between group ${
                  answers[currentQuestion.id] === i 
                    ? 'border-brand-electric bg-brand-electric/5' 
                    : 'border-brand-light hover:border-brand-electric/30 hover:bg-brand-light/50'
                }`}
              >
                <span className={`text-base font-medium ${answers[currentQuestion.id] === i ? 'text-brand-night' : 'text-brand-gray'}`}>
                  {option}
                </span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  answers[currentQuestion.id] === i ? 'border-brand-electric bg-brand-electric' : 'border-brand-light'
                }`}>
                  {answers[currentQuestion.id] === i && <CheckCircle2 className="w-4 h-4 text-white" />}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="mt-8 flex justify-between items-center text-brand-gray/40 text-[10px] font-bold uppercase tracking-widest">
        <span>Aperçu Certification CIO IA Advanced</span>
        <span>Test d'exemple public</span>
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
    const passed = globalScore >= 70 && !criticalFailed;

    return { radarData, globalScore, passed, criticalFailed, scores };
  }, [questions, answers]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto"
    >
      <div className="text-center mb-16">
        <div className={`inline-flex items-center gap-3 px-6 py-2 rounded-full mb-8 font-bold uppercase tracking-[0.2em] text-sm ${
          stats.passed ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
        }`}>
          {stats.passed ? <Award className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          {stats.passed ? 'Niveau IA Advanced Démontré' : 'Niveau à Consolider'}
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold text-brand-night mb-6">
          Votre Score : {Math.round(stats.globalScore)}%
        </h2>
        {stats.criticalFailed && (
          <p className="text-rose-600 font-bold text-sm uppercase tracking-widest mb-4">
            Échec automatique : Lacune critique en sécurité/gouvernance détectée.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="h-[400px] w-full glass-card p-8 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats.radarData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#141414', fontSize: 12, fontWeight: 600 }} />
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

        <div className="space-y-6">
          <h3 className="text-2xl font-display font-bold text-brand-night mb-8">Analyse par Compétence</h3>
          {Object.entries(stats.scores).map(([name, val]) => {
            const pct = (val.earned / val.total) * 100;
            return (
              <div key={name} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-brand-night uppercase tracking-widest">{name}</span>
                  <span className="text-brand-gray">{Math.round(pct)}%</span>
                </div>
                <div className="h-2 w-full bg-brand-light rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${pct >= 70 ? 'bg-brand-electric' : 'bg-brand-gray/40'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-card p-12 border-brand-night/5 mb-16 bg-brand-night text-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-display font-bold mb-6">Obtenir la certification officielle</h3>
            <p className="text-brand-gray text-lg leading-relaxed mb-8">
              Ce test n'est qu'un aperçu. Pour obtenir votre certification <strong className="text-white font-bold">IA Advanced</strong> officielle et recevoir votre rapport d'expertise complet, inscrivez-vous gratuitement. Nos experts vous recontacteront pour valider les modalités de passage.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-electric">
                <CheckCircle2 className="w-4 h-4" /> Examen surveillé
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-electric">
                <CheckCircle2 className="w-4 h-4" /> Rapport de 15 pages
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-electric">
                <CheckCircle2 className="w-4 h-4" /> Badge LinkedIn certifié
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <button onClick={onRegister} className="btn-primary px-10 py-6 text-lg whitespace-nowrap">
              S'inscrire gratuitement
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <button onClick={onReset} className="btn-secondary px-10 py-5">
          <RefreshCcw className="w-5 h-5" />
          Recommencer le test d'exemple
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
          answers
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
      className="max-w-2xl mx-auto glass-card p-12 border-brand-night/5"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-display font-extrabold text-brand-night mb-4">Finaliser mon inscription</h2>
        <p className="text-brand-gray">Laissez-nous vos coordonnées pour recevoir les modalités de passage de la certification officielle.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gray ml-1">Nom Complet</label>
          <input 
            required
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-6 py-4 rounded-xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-colors"
            placeholder="Jean Dupont"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gray ml-1">Email Professionnel</label>
          <input 
            required
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-6 py-4 rounded-xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-colors"
            placeholder="jean.dupont@entreprise.com"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-gray ml-1">Entreprise / Organisation</label>
          <input 
            required
            type="text" 
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            className="w-full px-6 py-4 rounded-xl border-2 border-brand-light focus:border-brand-electric focus:outline-none transition-colors"
            placeholder="Nom de votre société"
          />
        </div>

        <button 
          disabled={isSubmitting}
          type="submit" 
          className="w-full btn-primary py-5 text-lg justify-center mt-8"
        >
          {isSubmitting ? (
            <RefreshCcw className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Confirmer mon inscription
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

        {error && (
          <p className="text-rose-600 text-center text-sm font-bold mt-4">{error}</p>
        )}
      </form>
      
      <p className="mt-8 text-[10px] text-center text-brand-gray leading-relaxed">
        En vous inscrivant, vous acceptez que CIO Consulting utilise vos données pour vous recontacter concernant la certification. Vos données ne seront jamais cédées à des tiers.
      </p>
    </motion.div>
  );
};

const Success = ({ onReset }: { onReset: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-2xl mx-auto text-center py-20"
  >
    <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-10">
      <CheckCircle2 className="w-10 h-10 text-emerald-500" />
    </div>
    <h2 className="text-4xl font-display font-extrabold text-brand-night mb-6">Inscription validée !</h2>
    <p className="text-xl text-brand-gray mb-12 leading-relaxed">
      Merci pour votre intérêt. Un expert de <strong className="text-brand-night font-bold">CIO Consulting</strong> vous contactera <strong className="text-brand-night font-bold">sous 48h</strong> pour vous transmettre les modalités de passage et votre accès à la plateforme d'examen officielle.
    </p>
    <button onClick={onReset} className="btn-secondary px-10 py-5 mx-auto">
      Retour à l'accueil
    </button>
  </motion.div>
);

// --- MAIN PAGE ---

export default function CertificationPage() {
  const [step, setStep] = useState<'landing' | 'quiz' | 'results' | 'register' | 'success'>('landing');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => setStep('quiz');
  const handleComplete = (answers: Record<string, number>) => {
    setUserAnswers(answers);
    
    // Calculate score for registration
    let totalPoints = 0;
    let earnedPoints = 0;
    CERTIFICATION_DATA.forEach(q => {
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
    <div className="pt-40 pb-32 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <Landing key="landing" onStart={handleStart} />
          )}
          {step === 'quiz' && (
            <Quiz key="quiz" questions={CERTIFICATION_DATA} onComplete={handleComplete} />
          )}
          {step === 'results' && (
            <Results 
              key="results" 
              questions={CERTIFICATION_DATA} 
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
            <Success key="success" onReset={handleReset} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
