import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero(){
  return (
    <section className="hero-video-section relative min-h-screen flex items-center overflow-hidden pt-20">
      <video
        className="hero-bg-video"
        autoPlay
        muted
        loop
        playsInline
        poster="/logo.png"
      >
        <source src="/law-video.mp4" type="video/mp4" />
      </video>

      <div className="hero-video-overlay"></div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
          <span className="text-law-gold font-bold">Plateforme juridique intelligente</span>

          <h1 className="text-5xl lg:text-7xl font-black mt-4 leading-tight">
            Votre accès simple au droit avec <br/>
            <span className="text-gradient-gold">LawHouse</span>
          </h1>

          <p className="text-xl text-gray-200 mt-6 max-w-2xl">
            Trouvez un avocat, demandez une consultation, suivez vos services et accédez à votre espace personnel en toute simplicité.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/inscription" className="btn-gold">Commencer maintenant</Link>
            <Link to="/avocats" className="btn-outline">Voir les avocats</Link>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} className="relative hidden lg:block">
          <img src="/photo-profil.jpg" alt="Votre photo" className="rounded-3xl shadow-2xl border border-law-gold/30 w-full max-w-md ml-auto h-[420px] object-cover"/>
        </motion.div>
      </div>
    </section>
  );
}
