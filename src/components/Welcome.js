import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SparklesIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const Welcome = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: SparklesIcon,
      title: "Intelligence Artificielle",
      description: "Technologie IA avancée pour des réponses juridiques rapides et précises"
    },
    {
      icon: ShieldCheckIcon,
      title: "Avocats Certifiés",
      description: "Réseau d'avocats experts et vérifiés à travers tout le Maroc"
    },
    {
      icon: GlobeAltIcon,
      title: "Accessibilité Totale",
      description: "Services juridiques accessibles 24/7 depuis n'importe où"
    },
    {
      icon: AcademicCapIcon,
      title: "Excellence Juridique",
      description: "Standards élevés de qualité et d'éthique professionnelle"
    }
  ];

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-law-dark via-law-black to-law-dark">
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a8a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-gold">Bienvenue chez LawHouse</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 leading-relaxed">
              LawHouse - Dar Al Qanoun révolutionne l'accès à la justice au Maroc en combinant 
              l'intelligence artificielle de pointe avec l'expertise d'avocats certifiés. 
              Notre plateforme offre des solutions juridiques innovantes, accessibles et personnalisées 
              pour répondre à tous vos besoins légaux.
            </p>
          </motion.div>

          {/* Main Welcome Content */}
          <motion.div
            variants={itemVariants}
            className="glass-dark p-12 rounded-2xl mb-16 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <h3 className="text-3xl font-bold text-gradient-blue mb-6">
                  Justice Digitale pour Tous
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Notre mission est de démocratiser l'accès aux services juridiques au Maroc. 
                  Grâce à notre technologie innovante, nous rendons la consultation juridique 
                  simple, rapide et abordable pour tous les citoyens et entreprises.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-law-gold rounded-full"></div>
                    <span className="text-gray-300">Consultations IA instantanées</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-law-gold rounded-full"></div>
                    <span className="text-gray-300">Avocats experts disponibles 24/7</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-law-gold rounded-full"></div>
                    <span className="text-gray-300">Suivi digital de vos dossiers</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-full h-64 bg-gradient-to-br from-law-royal/20 to-law-gold/20 rounded-2xl flex items-center justify-center"
                >
                  <img src="/photo-profil.jpg" alt="Votre profil" className="w-full h-64 object-cover rounded-2xl" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(251, 191, 36, 0.2)"
                }}
                className="glass p-8 rounded-xl text-center group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-law-gold to-law-gold-dark rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-gold-glow"
                >
                  <feature.icon className="w-8 h-8 text-law-black" />
                </motion.div>
                <h4 className="text-xl font-bold text-law-gold mb-3">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-law-royal to-law-royal-light p-1 rounded-2xl">
              <div className="bg-law-black p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gradient-gold mb-4">
                  Prêt à commencer votre parcours juridique ?
                </h3>
                <p className="text-gray-300 mb-6">
                  Rejoignez des milliers de Marocains qui font confiance à LawHouse 
                  pour leurs besoins juridiques.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-gold text-lg px-8 py-3"
                >
                  Commencer Gratuitement
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Welcome;
