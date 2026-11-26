import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ShieldCheckIcon,
  BoltIcon,
  CpuChipIcon,
  UserCircleIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

const WhyChooseLawHouse = () => {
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
      icon: ShieldCheckIcon,
      title: "Sécurité",
      description: "Vos données juridiques sont protégées par un cryptage de niveau militaire et une confidentialité absolue.",
      color: "from-law-gold to-law-gold-dark",
      stats: "100%"
    },
    {
      icon: BoltIcon,
      title: "Rapidité",
      description: "Obtenez des réponses juridiques en quelques minutes grâce à notre technologie IA avancée.",
      color: "from-law-royal to-law-royal-light",
      stats: "5min"
    },
    {
      icon: CpuChipIcon,
      title: "Expertise Juridique",
      description: "Accédez à une base de connaissances juridiques complète et mise à jour en temps réel.",
      color: "from-law-gold to-law-gold-dark",
      stats: "50+"
    },
    {
      icon: CpuChipIcon,
      title: "Intelligence Artificielle",
      description: "Notre IA analyse votre situation et vous fournit des conseils juridiques personnalisés.",
      color: "from-law-royal to-law-royal-light",
      stats: "24/7"
    },
    {
      icon: UserCircleIcon,
      title: "Interface Simple",
      description: "Plateforme intuitive conçue pour faciliter l'accès aux services juridiques à tous.",
      color: "from-law-gold to-law-gold-dark",
      stats: "98%"
    },
    {
      icon: DocumentTextIcon,
      title: "Suivi des Dossiers",
      description: "Suivez l'évolution de vos dossiers juridiques en temps réel depuis votre tableau de bord.",
      color: "from-law-royal to-law-royal-light",
      stats: "100%"
    }
  ];

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-law-dark via-law-black to-law-dark">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fbbf24' fill-opacity='0.03'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="text-gradient-gold">Pourquoi choisir LawHouse ?</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Des avantages uniques qui font de LawHouse le leader des services juridiques digitaux au Maroc
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -15,
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="glass-dark p-8 rounded-2xl h-full transform transition-all duration-300 hover:shadow-3d-gold">
                {/* Icon with stats */}
                <div className="relative mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-law-gold rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-law-black">{feature.stats}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gradient-gold mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          variants={itemVariants}
          className="glass-dark p-12 rounded-3xl"
        >
          <h3 className="text-3xl font-bold text-gradient-gold mb-8 text-center">
            LawHouse vs Tradition
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-law-gold mb-6">LawHouse</h4>
              <div className="space-y-4">
                {[
                  "Disponible 24/7",
                  "Réponses immédiates",
                  "Tarifs transparents",
                  "Suivi digital",
                  "IA + Avocats certifiés",
                  "Confidentialité garantie"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-law-gold rounded-full"></div>
                    <span className="text-gray-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-gray-400 mb-6">Services Traditionnels</h4>
              <div className="space-y-4">
                {[
                  "Horaires limités",
                  "Délais d'attente",
                  "Tarifs variables",
                  "Suivi manuel",
                  "Méthodes classiques",
                  "Risques de confidentialité"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    <span className="text-gray-500">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseLawHouse;
