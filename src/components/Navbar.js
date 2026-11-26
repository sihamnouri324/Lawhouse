import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3Icon, XMarkIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);
  const menuItems = [
    { name: 'Accueil', to: '/' }, { name: 'IA juridique', to: '/consultation-ia' }, { name: 'Avocats', to: '/avocats' },
    { name: 'Sinistres', to: '/assurance' }, { name: 'Stages', to: '/stage-etudiant' }, { name: 'Abonnement', to: '/abonnement' },
    ...(user?.role === 'admin' ? [{ name: 'Admin', to: '/admin' }] : []),
  ];
  const handleLogout = () => { logout(); setIsOpen(false); navigate('/'); };
  return <>
    <motion.nav initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} className={`fixed top-0 inset-x-0 z-50 ${scrolled ? 'glass-dark shadow-xl' : 'bg-law-black/70 backdrop-blur-md'}`}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3"><img src="/logo.png" alt="LawHouse" className="h-14 w-20 object-cover rounded-xl border border-law-gold/30"/><div><h1 className="font-black text-xl text-gradient-gold">LawHouse</h1><p className="text-xs text-law-gold-light">Maison du droit</p></div></Link>
        <div className="hidden lg:flex items-center gap-5">{menuItems.map(i=><NavLink key={i.to} to={i.to} className={({isActive})=>`text-sm font-semibold ${isActive?'text-law-gold':'text-gray-200 hover:text-law-gold'}`}>{i.name}</NavLink>)}</div>
        <div className="hidden lg:flex items-center gap-3">{isAuthenticated ? <><Link to="/dashboard" className="flex items-center gap-2 text-gray-200 hover:text-law-gold"><UserCircleIcon className="w-5"/>{user?.name}</Link><button onClick={handleLogout} className="text-red-300"><ArrowRightOnRectangleIcon className="w-6"/></button></> : <><Link to="/connexion" className="text-gray-200 hover:text-law-gold">Connexion</Link><Link to="/inscription" className="btn-gold">Inscription</Link></>}</div>
        <button onClick={()=>setIsOpen(!isOpen)} className="lg:hidden text-white">{isOpen?<XMarkIcon className="w-7"/>:<Bars3Icon className="w-7"/>}</button>
      </div>
    </motion.nav>
    <AnimatePresence>{isOpen && <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} className="fixed inset-0 z-40 bg-law-black pt-28 flex flex-col items-center gap-6">{menuItems.map(i=><Link key={i.to} to={i.to} onClick={()=>setIsOpen(false)} className="text-xl text-white">{i.name}</Link>)}{isAuthenticated?<button onClick={handleLogout} className="text-red-300 text-xl">Déconnexion</button>:<Link to="/connexion" onClick={()=>setIsOpen(false)} className="btn-gold">Connexion</Link>}</motion.div>}</AnimatePresence>
  </>;
};
export default Navbar;
