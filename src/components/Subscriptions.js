import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircleIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid, CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid';

const Subscriptions = () => {
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [billingCycle, setBillingCycle] = useState('monthly');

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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const plans = [
    {
      id: 'monthly',
      name: 'Mensuel',
      price: 100,
      period: 'mois',
      description: 'Accès complet aux services juridiques',
      features: [
        'Consultations IA illimitées',
        'Accès aux avocats certifiés',
        'Gestion des dossiers',
        'Alertes légales',
        'Support email',
        'Documents illimités'
      ],
      color: 'from-law-royal to-law-royal-light',
      borderColor: 'border-law-royal',
      popular: false,
      savings: 0
    },
    {
      id: 'annual_standard',
      name: 'Annuel Standard',
      price: 800,
      period: 'an',
      originalPrice: 1200,
      description: 'Le meilleur rapport qualité-prix',
      features: [
        'Consultations IA illimitées',
        'Accès prioritaire aux avocats',
        'Gestion avancée des dossiers',
        'Alertes légales personnalisées',
        'Support prioritaire 24/7',
        'Documents et signatures électroniques',
        'Consultations vidéo illimitées',
        'Analyse de contrats IA'
      ],
      color: 'from-law-gold to-law-gold-dark',
      borderColor: 'border-law-gold',
      popular: true,
      savings: 400
    },
    {
      id: 'annual_loyalty',
      name: 'Annuel Fidélité',
      price: 600,
      period: 'an',
      originalPrice: 1200,
      description: 'Pour nos clients les plus fidèles',
      features: [
        'Consultations IA illimitées',
        'Accès VIP aux avocats seniors',
        'Gestion premium des dossiers',
        'Alertes légales exclusives',
        'Support dédié personnel',
        'Documents et signatures électroniques',
        'Consultations vidéo illimitées',
        'Analyse de contrats IA',
        'Services d\'urgence 24/7',
        'Accompagnement personnalisé'
      ],
      color: 'from-purple-600 to-purple-800',
      borderColor: 'border-purple-600',
      popular: false,
      savings: 600,
      exclusive: true
    }
  ];

  const benefits = [
    {
      icon: CheckCircleIcon,
      title: 'Annulation flexible',
      description: 'Annulez votre abonnement à tout moment sans frais'
    },
    {
      icon: CheckCircleIcon,
      title: 'Mise à niveau facile',
      description: 'Passez à un plan supérieur quand vous le souhaitez'
    },
    {
      icon: CheckCircleIcon,
      title: 'Support client',
      description: 'Assistance 24/7 par téléphone, email et chat'
    },
    {
      icon: CheckCircleIcon,
      title: 'Garantie de satisfaction',
      description: 'Remboursement complet sous 30 jours si vous n\'êtes pas satisfait'
    }
  ];

  const faqs = [
    {
      question: 'Puis-je changer de plan à tout moment ?',
      answer: 'Oui, vous pouvez passer à un plan supérieur immédiatement. Pour passer à un plan inférieur, le changement prendra effet au début du prochain cycle de facturation.'
    },
    {
      question: 'Qu\'est-ce qui est inclus dans l\'abonnement ?',
      answer: 'Tous nos abonnements incluent l\'accès aux consultations IA, aux avocats certifiés, la gestion de dossiers, les alertes légales et le support client selon le niveau de votre plan.'
    },
    {
      question: 'Comment fonctionne l\'essai gratuit ?',
      answer: 'Les nouveaux bénéficient de 7 jours d\'essai gratuit sur tous les plans. Vous pouvez annuler avant la fin de la période d\'essai sans aucun frais.'
    },
    {
      question: 'Y a-t-il des frais cachés ?',
      answer: 'Non, le prix affiché est le prix que vous payez. Aucun frais d\'inscription, frais d\'annulation ou frais cachés.'
    }
  ];

  return (
    <section id="subscriptions" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-law-black via-law-dark to-law-black">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-law-royal/10 to-transparent rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-law-gold/10 to-transparent rounded-full blur-3xl floating-reverse"></div>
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
            <span className="text-gradient-gold">Abonnements</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Choisissez le plan qui vous convient et accédez à tous nos services juridiques
          </motion.p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-12"
        >
          <div className="glass p-1 rounded-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-law-gold to-law-gold-dark text-law-black'
                  : 'text-gray-300 hover:text-law-gold'
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-law-gold to-law-gold-dark text-law-black'
                  : 'text-gray-300 hover:text-law-gold'
              }`}
            >
              Annuel <span className="text-law-gold">(-20%)</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              whileHover={{ 
                y: -20,
                scale: plan.popular ? 1.05 : 1.02,
                transition: { duration: 0.3 }
              }}
              className={`relative ${plan.popular ? 'md:scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-law-gold to-law-gold-dark text-law-black px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2">
                    <StarIconSolid className="w-4 h-4" />
                    <span>Populaire</span>
                  </div>
                </div>
              )}
              
              {plan.exclusive && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2">
                    <SparklesIcon className="w-4 h-4" />
                    <span>Exclusif</span>
                  </div>
                </div>
              )}

              <div className={`glass-dark p-8 rounded-2xl h-full border-2 ${plan.borderColor} transform transition-all duration-300 hover:shadow-3d ${
                plan.popular ? 'shadow-gold-glow' : ''
              }`}>
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    {plan.originalPrice && (
                      <div className="text-gray-500 line-through text-sm mb-2">
                        {plan.originalPrice} DH/{plan.period}
                      </div>
                    )}
                    <div className="text-5xl font-bold text-gradient-gold">
                      {plan.price} DH
                      <span className="text-lg text-gray-400">/{plan.period}</span>
                    </div>
                    {plan.savings > 0 && (
                      <div className="text-law-gold text-sm font-medium mt-2">
                        Économisez {plan.savings} DH/an
                      </div>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircleIconSolid className="w-5 h-5 text-law-gold flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/abonnement')}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular || plan.exclusive
                      ? `bg-gradient-to-r ${plan.color} text-white hover:shadow-lg`
                      : 'glass text-gray-300 hover:text-law-gold hover:border-law-gold'
                  }`}
                >
                  {plan.popular ? 'Choisir ce plan' : 'Commencer'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-20"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-gradient-gold text-center mb-12"
          >
            Pourquoi nous choisir ?
          </motion.h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center glass-dark p-6 rounded-2xl"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-br from-law-gold to-law-gold-dark rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <benefit.icon className="w-6 h-6 text-law-black" />
                </motion.div>
                <h4 className="text-lg font-bold text-white mb-2">{benefit.title}</h4>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-gradient-gold text-center mb-12"
          >
            Questions fréquentes
          </motion.h3>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="glass-dark p-6 rounded-2xl"
              >
                <h4 className="text-lg font-bold text-white mb-3">{faq.question}</h4>
                <p className="text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Subscriptions;
