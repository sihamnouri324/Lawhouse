import React, { useMemo, useState } from 'react';
import { PaperAirplaneIcon, SparklesIcon, ClockIcon } from '@heroicons/react/24/outline';
import PageShell, { GlassCard } from './PageShell';

const examples = [
  '    accident de voiture',
  'Comment créer une SARL au Maroc ?',
  'Quels sont mes droits en cas de licenciement ?',
  '  contrat de bail ',
];

const ConsultationAI = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Bonjour, je suis LawHouse AI. Posez votre question juridique. :      .' }
  ]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  const history = useMemo(() => messages.filter((m) => m.role === 'user'), [messages]);

  const getDemoAnswer = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('accident') || lower.includes('assurance')) {
      return "Après un accident au Maroc, gardez le constat amiable, prenez des photos, contactez l'assurance rapidement et conservez tous les documents médicaux ou de réparation.        .";
    }
    if (lower.includes('stage') || lower.includes('stag')) {
      return "Pour un stage juridique, préparez CV, lettre de motivation et relevés. LawHouse peut vous aider à postuler auprès d'avocats partenaires et suivre la candidature.   .";
    }
    if (lower.includes('contrat') || lower.includes('bail')) {
      return "Avant de signer un contrat, vérifiez l'identité des parties, l'objet, les obligations, le prix, la durée, les clauses de résiliation et les signatures. Consultez un avocat pour validation finale.";
    }
    return "Votre question est bien reçue. En droit marocain, il faut d'abord identifier le domaine juridique, rassembler les documents et vérifier les délais légaux. Je peux vous orienter, mais cette réponse reste informative et ne remplace pas un avocat certifié.";
  };

  const send = (e) => {
    e?.preventDefault();
    if (!question.trim()) return;
    const userMessage = { role: 'user', content: question.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion('');
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', content: getDemoAnswer(userMessage.content) }]);
      setLoading(false);
    }, 700);
  };

  return (
    <PageShell title="Consultation IA" subtitle="Assistant juridique intelligent pour répondre à vos questions et vous orienter vers le bon service." badge="Service protégé">
      <div className="grid lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-law-gold to-law-royal flex items-center justify-center"><SparklesIcon className="w-6 h-6" /></div>
            <div><h2 className="text-2xl font-bold">LawHouse AI</h2><p className="text-gray-400">Réponse demo locale, prête à connecter avec OpenAI via Laravel.</p></div>
          </div>
          <div className="h-[420px] overflow-y-auto space-y-4 pr-2 mb-5">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${msg.role === 'user' ? 'bg-law-royal text-white' : 'bg-law-dark border border-law-gold/20 text-gray-100'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && <div className="text-law-gold animate-pulse">LawHouse AI écrit...</div>}
          </div>
          <form onSubmit={send} className="flex gap-3">
            <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Écrivez votre question juridique..." className="flex-1 px-4 py-3 bg-law-dark border border-gray-700 rounded-xl focus:outline-none focus:border-law-gold" />
            <button className="btn-gold flex items-center gap-2" type="submit"><PaperAirplaneIcon className="w-5 h-5" />Envoyer</button>
          </form>
        </GlassCard>
        <div className="space-y-6">
          <GlassCard>
            <h3 className="text-xl font-bold text-law-gold mb-4">Questions rapides</h3>
            <div className="space-y-3">{examples.map((ex) => <button key={ex} onClick={() => setQuestion(ex)} className="w-full text-left bg-white/5 hover:bg-law-gold/10 border border-white/10 rounded-xl p-3 text-gray-300">{ex}</button>)}</div>
          </GlassCard>
          <GlassCard>
            <h3 className="text-xl font-bold text-law-gold mb-4 flex items-center gap-2"><ClockIcon className="w-5 h-5" /> Historique</h3>
            {history.length ? history.map((h, i) => <p key={i} className="text-sm text-gray-300 border-b border-white/10 py-2">{h.content}</p>) : <p className="text-gray-400">Aucune consultation pour le moment.</p>}
          </GlassCard>
        </div>
      </div>
    </PageShell>
  );
};

export default ConsultationAI;
