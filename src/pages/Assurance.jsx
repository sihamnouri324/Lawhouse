import React, { useState } from 'react';
import { CloudArrowUpIcon, DocumentCheckIcon } from '@heroicons/react/24/outline';
import PageShell, { GlassCard } from './PageShell';

const Assurance = () => {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return <PageShell title="Assurances & Accidents" subtitle="Déclarez un accident, ajoutez vos documents et suivez votre dossier." badge="Assistance assurance">
    {sent && <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-200">Dossier assurance créé avec succès.</div>}
    <div className="grid lg:grid-cols-2 gap-8">
      <GlassCard><h2 className="text-2xl font-bold text-law-gold mb-6">Déclaration accident</h2><form onSubmit={submit} className="space-y-4"><input required placeholder="Nom complet" className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" /><input required type="date" className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" /><select className="w-full p-3 rounded-lg bg-law-dark border border-gray-700"><option>Accident voiture</option><option>Dégât matériel</option><option>Assurance santé</option></select><textarea required placeholder="Description du dossier..." className="w-full p-3 rounded-lg bg-law-dark border border-gray-700" rows="5" /><label className="flex items-center justify-center gap-3 p-5 border border-dashed border-law-gold/50 rounded-xl cursor-pointer hover:bg-law-gold/10"><CloudArrowUpIcon className="w-6 h-6 text-law-gold" /> Upload documents<input type="file" className="hidden" multiple /></label><button className="btn-gold w-full">Envoyer dossier</button></form></GlassCard>
      <GlassCard><h2 className="text-2xl font-bold text-law-gold mb-6">Suivi dossier</h2>{['Dossier reçu','Documents en vérification','Assistance juridique','Réponse assurance'].map((s,i)=><div key={s} className="flex items-center gap-4 mb-5"><div className="w-10 h-10 rounded-full bg-law-gold/20 flex items-center justify-center"><DocumentCheckIcon className="w-5 h-5 text-law-gold" /></div><div><p className="font-semibold">{s}</p><p className="text-gray-400 text-sm">Étape {i+1}</p></div></div>)}</GlassCard>
    </div>
  </PageShell>;
};
export default Assurance;
