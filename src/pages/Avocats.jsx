import React,{useEffect,useState} from 'react';
import PageShell from './PageShell';
import { lawyerProfiles } from '../data';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Avocats(){
 const [lawyers,setLawyers]=useState(lawyerProfiles);
 const [comments,setComments]=useState({});
 useEffect(()=>{api.get('/lawyers').then(({data})=>{
   const mapped=(data.data||[]).map(l=>({id:l.id,name:l.name,image:l.avatar_url||'/logo.png',available:l.available,specialty:l.specialty||'Avocat',city:l.city||'',experience:`${l.experience_years||0} ans`,bio:l.bio||'',nextAvailable:l.available?'Disponible maintenant':`Disponible ${l.next_available_at||'bientôt'}`,rating:l.rating||0,reviews:l.reviews_count||0,comments:(l.reviews||[]).map(r=>r.comment)}));
   if(mapped.length) setLawyers(mapped);
 }).catch(()=>{});},[]);
 const top=[...lawyers].sort((a,b)=>(b.rating||0)-(a.rating||0))[0];
 const sendReview=async(lawyer)=>{const comment=comments[lawyer.id]; if(!comment) return toast.error('Écrivez votre avis'); try{await api.post(`/lawyers/${lawyer.id}/reviews`,{rating:5,comment}); toast.success('Merci pour votre avis'); setComments({...comments,[lawyer.id]:''});}catch(err){toast.error(err?.response?.data?.message||'Connectez-vous pour ajouter un avis')}};
 return <PageShell title="Avocats" subtitle="Choisissez un avocat selon disponibilité, spécialité, avis et délai d'attente."><div className="mb-8 p-5 rounded-2xl bg-law-gold/10 border border-law-gold/30">Meilleur choix recommandé: <b className="text-law-gold">{top?.name}</b> — note {top?.rating}/5, beaucoup d'avis, disponible rapidement.</div><div className="grid lg:grid-cols-2 gap-7">{lawyers.map(l=><div key={l.id} className="card-dark overflow-hidden grid md:grid-cols-2"><img src={l.image} alt={l.name} className="h-full min-h-72 object-cover"/><div className="p-6"><div className="flex justify-between"><h3 className="text-2xl font-bold">{l.name}</h3><span className={l.available?'text-green-400':'text-orange-300'}>{l.available?'Disponible':'Indisponible'}</span></div><p className="text-law-gold">{l.specialty}</p><p className="text-gray-400">{l.city} • {l.experience}</p><p className="my-3">{l.bio}</p><p>⏱ {l.nextAvailable}</p><p>⭐ {l.rating} / 5 — {l.reviews} avis</p><div className="mt-4 space-y-2">{(l.comments||[]).map(c=><p className="bg-white/5 rounded-xl p-3 text-sm" key={c}>“{c}”</p>)}</div><textarea value={comments[l.id]||''} onChange={e=>setComments({...comments,[l.id]:e.target.value})} placeholder="Donnez votre avis sur cet avocat" className="mt-4 w-full rounded-xl p-3 bg-white text-law-black"/><button className="btn-gold mt-3" onClick={()=>sendReview(l)}>Envoyer avis</button></div></div>)}</div></PageShell>
}
