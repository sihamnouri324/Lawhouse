import React,{useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Register(){
 const {register}=useAuth();
 const nav=useNavigate();
 const [form,setForm]=useState({name:'',email:'',password:'',confirmPassword:'',role:'client'});

 const submit=async e=>{
  e.preventDefault();
  try{
   await register(form);
   toast.success('Compte créé avec succès.');
   nav('/dashboard')
  }catch(err){toast.error(err.message)}
 };

 return (
  <div className="min-h-screen pt-32 pb-16 flex justify-center px-4">
   <form onSubmit={submit} className="card-dark p-8 w-full max-w-lg">
    <h1 className="text-3xl font-black text-gradient-gold text-center">Inscription</h1>
    <p className="text-center text-gray-300 mt-2">Créez un compte pour accéder aux services.</p>

    <input className="w-full mt-4 p-3 rounded-xl bg-white text-law-black" placeholder="Nom complet" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
    <input className="w-full mt-4 p-3 rounded-xl bg-white text-law-black" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <input className="w-full mt-4 p-3 rounded-xl bg-white text-law-black" type="password" placeholder="Mot de passe" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    <input className="w-full mt-4 p-3 rounded-xl bg-white text-law-black" type="password" placeholder="Confirmer le mot de passe" value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})}/>

    <select className="w-full mt-4 p-3 rounded-xl bg-white text-law-black" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
     <option value="client">Client</option>
     <option value="avocat">Avocat</option>
     <option value="stagiaire">Stagiaire</option>
    </select>

    <button className="btn-gold w-full mt-6">Créer un compte</button>

    <p className="text-center mt-4 text-gray-300">
     Vous avez déjà un compte ? <Link className="text-law-gold" to="/connexion">Se connecter</Link>
    </p>
   </form>
  </div>
 );
}
