import React,{useState} from 'react';
import { Link,useNavigate,useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login(){
 const {login,resetPassword}=useAuth();
 const nav=useNavigate();
 const loc=useLocation();
 const [forgot,setForgot]=useState(false);
 const [form,setForm]=useState({email:'',password:'',confirmPassword:''});

 const submit=async e=>{
  e.preventDefault();
  try{
   if(forgot){
    await resetPassword(form);
    toast.success('Mot de passe modifié. Connectez-vous maintenant.');
    setForgot(false);
    return;
   }
   await login(form);
   toast.success('Connexion réussie.');
   nav(loc.state?.from||'/dashboard');
  }catch(err){toast.error(err.message)}
 };

 return (
  <div className="min-h-screen pt-32 pb-16 flex justify-center px-4">
   <form onSubmit={submit} className="card-dark p-8 w-full max-w-md">
    <img src="/logo.png" alt="logo" className="h-24 mx-auto rounded-xl mb-5"/>
    <h1 className="text-3xl font-black text-gradient-gold text-center">
     {forgot?'Mot de passe oublié':'Connexion'}
    </h1>

    <input className="w-full mt-6 p-3 rounded-xl bg-white text-law-black" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <input className="w-full mt-3 p-3 rounded-xl bg-white text-law-black" type="password" placeholder="Mot de passe" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>

    {forgot&&<input className="w-full mt-3 p-3 rounded-xl bg-white text-law-black" type="password" placeholder="Confirmer le mot de passe" value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})}/>}

    <button className="btn-gold w-full mt-5">{forgot?'Changer le mot de passe':'Se connecter'}</button>

    <button type="button" onClick={()=>setForgot(!forgot)} className="text-law-gold mt-4 w-full">
     {forgot?'Retour à la connexion':'Mot de passe oublié ?'}
    </button>

    <p className="text-center mt-4 text-gray-300">
     Pas encore de compte ? <Link className="text-law-gold" to="/inscription">Créer un compte</Link>
    </p>

    <p className="text-xs text-gray-500 mt-4">Compte démo admin: admin@lawhouse.ma / admin123456</p>
   </form>
  </div>
 );
}
