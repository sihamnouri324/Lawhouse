import React, { useState } from 'react';
import { AcademicCapIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import PageShell, { GlassCard } from './PageShell';

const offers = ['Stage en droit des affaires - Casablanca','Stage cabinet généraliste - Rabat','Stage droit fiscal - Tanger','Stage assurance et accident - Marrakech'];
const StageEtudiant = () => {
  const [apply, setApply] = useState(null);
  const [ok, setOk] = useState('');
  const submit = (e) => { e.preventDefault(); setOk(`Candidature envoyée pour: ${apply}`); setApply(null); };
  return <PageShell title="Stages Étudiants" subtitle="Trouvez des opportunités de stage et suivez vos candidatures." badge="Espace étudiant">
    {ok && <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-200">{ok}</div>}
    <div className="grid md:grid-cols-2 gap-8">{offers.map((o)=><GlassCard key={o}><AcademicCapIcon className="w-10 h-10 text-law-gold mb-4" /><h3 className="text-xl font-bold mb-3">{o}</h3><p className="text-gray-400 mb-5">Durée: 2 à 3 mois • Attestation incluse • Encadrement avocat.</p><button onClick={()=>setApply(o)} className="btn-gold">Postuler maintenant</button></GlassCard>)}</div>
    <GlassCard className="mt-8"><h3 className="text-2xl font-bold text-law-gold mb-4">Suivi candidature</h3><div className="grid md:grid-cols-3 gap-4">{['Envoyée','En étude','Réponse avocat'].map((s)=><div key={s} className="bg-white/5 rounded-xl p-4 flex items-center gap-3"><CheckCircleIcon className="w-6 h-6 text-law-gold" />{s}</div>)}</div></GlassCard>
    {apply && <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4"><form onSubmit={submit} className="glass-dark border border-law-gold/30 rounded-2xl p-8 max-w-lg w-full space-y-4"><h3 className="text-2xl font-bold text-gradient-gold">Postuler</h3><p className="text-gray-300">{apply}</p><input required placeholder="Nom complet" className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" /><input required placeholder="Email" type="email" className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" /><textarea required placeholder="Motivation" className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" /><div className="flex gap-3"><button className="btn-gold flex-1">Envoyer</button><button type="button" onClick={()=>setApply(null)} className="btn-blue flex-1">Annuler</button></div></form></div>}
  </PageShell>;
};
export default StageEtudiant;
