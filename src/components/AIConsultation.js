import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ChatBubbleLeftRightIcon,
  SparklesIcon,
  CpuChipIcon,
  DocumentTextIcon,
  BellIcon,
  ArrowRightIcon,
  PlayIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const AIConsultation = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [activeTab, setActiveTab] = useState('features');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: "Réponses Juridiques Rapides",
      description: "Obtenez des réponses précises à vos questions juridiques en quelques secondes",
      color: "from-law-royal to-law-royal-light"
    },
    {
      icon: SparklesIcon,
      title: "Orientation vers le Bon Avocat",
      description: "Notre IA vous recommande l'avocat parfait pour votre situation spécifique",
      color: "from-law-gold to-law-gold-dark"
    },
    {
      icon: DocumentTextIcon,
      title: "Aide sur Contrats et Documents",
      description: "Analyse et rédaction assistée de contrats, assurances et documents légaux",
      color: "from-law-royal to-law-royal-light"
    },
    {
      icon: BellIcon,
      title: "Alertes Légales Personnalisées",
      description: "Soyez informé des changements législatifs qui vous concernent",
      color: "from-law-gold to-law-gold-dark"
    }
  ];

  const useCases = [
    {
      category: "Droit Famille",
      examples: ["Mariage et divorce", "Garde des enfants", "Succession et héritage", "Pension alimentaire"]
    },
    {
      category: "Droit Travail",
      examples: ["Contrat de travail", "Licenciement", "Accidents du travail", "Droits syndicaux"]
    },
    {
      category: "Droit Immobilier",
      examples: ["Achat immobilier", "Baux et locations", "Construction", "Copropriété"]
    },
    {
      category: "Droit Affaires",
      examples: ["Création d'entreprise", "Contrats commerciaux", "Propriété intellectuelle", "Fiscalité"]
    }
  ];

  const stats = [
    { number: "95%", label: "Précision des réponses" },
    { number: "30s", label: "Temps de réponse moyen" },
    { number: "10K+", label: "Consultations IA/mois" },
    { number: "4.9/5", label: "Satisfaction utilisateurs" }
  ];

  return (
    <section id="ai-consultation" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-law-black via-law-dark to-law-black">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-law-royal/10 to-transparent rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-law-gold/10 to-transparent rounded-full blur-3xl floating-reverse"></div>
        
        {/* Circuit pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%231e3a8a' stroke-width='0.5' opacity='0.3'%3E%3Cpath d='M30 5v25M5 30h25m25 0v25M30 5h25m0 25H30'/%3E%3C/g%3E%3C/svg%3E")`,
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
            <span className="text-gradient-gold">IA Juridique</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            L'intelligence artificielle au service de la justice pour des réponses juridiques instantanées et fiables
          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-12"
        >
          <div className="glass p-1 rounded-full">
            {['features', 'usecases', 'stats'].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-law-gold to-law-gold-dark text-law-black'
                    : 'text-gray-300 hover:text-law-gold'
                }`}
              >
                {tab === 'features' ? 'Fonctionnalités' : tab === 'usecases' ? 'Cas d\'usage' : 'Statistiques'}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Features Tab */}
        {activeTab === 'features' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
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
                <div className="glass-dark p-8 rounded-2xl h-full transform transition-all duration-300 hover:shadow-3d">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gradient-gold mb-4 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-center leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Use Cases Tab */}
        {activeTab === 'usecases' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          >
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="glass-dark p-6 rounded-2xl"
              >
                <h4 className="text-lg font-bold text-law-gold mb-4">{useCase.category}</h4>
                <ul className="space-y-2">
                  {useCase.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-center space-x-2">
                      <CheckCircleIcon className="w-4 h-4 text-law-royal-light flex-shrink-0" />
                      <span className="text-gray-400 text-sm">{example}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center glass-dark p-8 rounded-2xl"
              >
                <div className="text-4xl font-bold text-gradient-gold mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Main AI Interface */}
        <motion.div
          variants={itemVariants}
          className="glass-dark p-12 rounded-3xl mb-16"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gradient-gold mb-6">
                Essayez notre IA Juridique
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Posez vos questions juridiques et obtenez des réponses immédiates et personnalisées. 
                Notre IA est entraînée sur la législation marocaine et vous guide vers les meilleures solutions.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-law-gold" />
                  <span className="text-gray-300">Réponses en temps réel</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-law-gold" />
                  <span className="text-gray-300">Basé sur la loi marocaine</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-law-gold" />
                  <span className="text-gray-300">Confidentialité garantie</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold text-lg px-8 py-4 flex items-center space-x-3"
              >
                <PlayIcon className="w-5 h-5" />
                <span>Commencer la consultation IA</span>
                <ArrowRightIcon className="w-5 h-5" />
              </motion.button>
            </div>
            
            <div className="relative">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-full h-64 bg-gradient-to-br from-law-royal/20 to-law-gold/20 rounded-2xl flex items-center justify-center"
              >
                <div className="text-center">
                  <CpuChipIcon className="w-20 h-20 text-law-gold mx-auto mb-4" />
                  <p className="text-xl font-bold text-gradient-gold">IA Juridique</p>
                  <div className="flex justify-center mt-4 space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        className="w-2 h-2 bg-law-gold rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIConsultation;
