import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { 
  AcademicCapIcon,
  BriefcaseIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const Internships = () => {
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [selectedType, setSelectedType] = useState('all');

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

  const internships = [
    {
      id: 1,
      title: "Stage en Droit des Affaires",
      company: "Cabinet El Amrani & Associés",
      location: "Casablanca",
      type: "full_time",
      duration: 12,
      isPaid: true,
      stipend: 2500,
      deadline: "2024-02-15",
      requirements: ["Étudiant en droit 3ème année", "Bonne maîtrise de l'arabe et français", "Rigueur et motivation"],
      description: "Stage au sein du département droit des affaires, participation à des dossiers de création d'entreprises et de contrats commerciaux."
    },
    {
      id: 2,
      title: "Stage en Droit Pénal",
      company: "Cabinet Benali Avocats",
      location: "Rabat",
      type: "part_time",
      duration: 8,
      isPaid: false,
      stipend: 0,
      deadline: "2024-01-30",
      requirements: ["Étudiant en droit 4ème année", "Intérêt pour le droit pénal", "Capacité d'analyse"],
      description: "Découverte de la pratique du droit pénal, assistance dans la préparation des dossiers et recherche juridique."
    },
    {
      id: 3,
      title: "Stage en Droit Immobilier",
      company: "LawHouse Legal Services",
      location: "Marrakech",
      type: "remote",
      duration: 6,
      isPaid: true,
      stipend: 1500,
      deadline: "2024-02-28",
      requirements: ["Étudiant en droit 2ème année minimum", "Bonne connaissance en droit immobilier", "Autonomie"],
      description: "Stage à distance sur les dossiers immobiliers, rédaction de contrats de bail et analyse de documents fonciers."
    },
    {
      id: 4,
      title: "Stage en Droit du Travail",
      company: "Cabinet Idrissi & Partners",
      location: "Tanger",
      type: "full_time",
      duration: 10,
      isPaid: true,
      stipend: 2000,
      deadline: "2024-02-10",
      requirements: ["Étudiant en droit 3ème année", "Intérêt pour les relations de travail", "Esprit d'équipe"],
      description: "Stage pratique en droit du travail, participation aux consultations et rédaction de contrats de travail."
    },
    {
      id: 5,
      title: "Stage en Droit Fiscal",
      company: "Cabinet Tazi Fiscal",
      location: "Casablanca",
      type: "part_time",
      duration: 8,
      isPaid: true,
      stipend: 1800,
      deadline: "2024-02-20",
      requirements: ["Étudiant en droit 4ème année", "Connaissances en fiscalité", "Précision"],
      description: "Stage spécialisé en droit fiscal, assistance dans l'optimisation fiscale et déclarations fiscales."
    },
    {
      id: 6,
      title: "Stage en Droit International",
      company: "Cabinet International Law Group",
      location: "Rabat",
      type: "full_time",
      duration: 16,
      isPaid: true,
      stipend: 3000,
      deadline: "2024-03-01",
      requirements: ["Étudiant en droit master", "Excellent niveau d'anglais", "Mobilité internationale"],
      description: "Stage en droit international commercial, participation à des dossiers transfrontaliers et contrats internationaux."
    }
  ];

  const types = [
    { value: 'all', label: 'Tous les types' },
    { value: 'full_time', label: 'Temps plein' },
    { value: 'part_time', label: 'Temps partiel' },
    { value: 'remote', label: 'À distance' }
  ];

  const filteredInternships = selectedType === 'all' 
    ? internships 
    : internships.filter(internship => internship.type === selectedType);

  const getTypeDisplay = (type) => {
    switch(type) {
      case 'full_time': return 'Temps plein';
      case 'part_time': return 'Temps partiel';
      case 'remote': return 'À distance';
      default: return type;
    }
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = Math.abs(deadlineDate - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <section id="internships" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-law-black via-law-dark to-law-black">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-law-royal/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-law-gold/10 to-transparent rounded-full blur-3xl"></div>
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
            <span className="text-gradient-gold">Stages Étudiants</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
          >
            Des opportunités de stage exclusives dans les meilleurs cabinets d'avocats du Maroc
          </motion.p>

          {/* Type Filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {types.map((type) => (
              <motion.button
                key={type.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedType(type.value)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedType === type.value
                    ? 'bg-gradient-to-r from-law-gold to-law-gold-dark text-law-black'
                    : 'glass text-gray-300 hover:text-law-gold'
                }`}
              >
                {type.label}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Internships Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {filteredInternships.map((internship, index) => (
            <motion.div
              key={internship.id}
              variants={itemVariants}
              whileHover={{ 
                y: -15,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="glass-dark p-8 rounded-2xl h-full transform transition-all duration-300 hover:shadow-3d-gold">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-law-royal to-law-royal-light rounded-xl flex items-center justify-center">
                    <AcademicCapIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    internship.isPaid 
                      ? 'bg-law-gold/20 text-law-gold' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {internship.isPaid ? 'Rémunéré' : 'Non rémunéré'}
                  </div>
                </div>

                {/* Company */}
                <div className="text-law-royal-light font-medium mb-2">{internship.company}</div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4">{internship.title}</h3>
                
                {/* Description */}
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {internship.description}
                </p>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPinIcon className="w-4 h-4 text-law-gold" />
                    <span className="text-gray-300 text-sm">{internship.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BriefcaseIcon className="w-4 h-4 text-law-gold" />
                    <span className="text-gray-300 text-sm">{getTypeDisplay(internship.type)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="w-4 h-4 text-law-gold" />
                    <span className="text-gray-300 text-sm">{internship.duration} semaines</span>
                  </div>
                  {internship.isPaid && (
                    <div className="flex items-center space-x-2">
                      <CurrencyDollarIcon className="w-4 h-4 text-law-gold" />
                      <span className="text-gray-300 text-sm">{internship.stipend} DH/mois</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="w-4 h-4 text-law-gold" />
                    <span className="text-gray-300 text-sm">
                      {getDaysRemaining(internship.deadline)} jours restants
                    </span>
                  </div>
                </div>

                {/* Requirements */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-law-gold mb-2">Prérequis:</h4>
                  <div className="space-y-1">
                    {internship.requirements.slice(0, 2).map((req, reqIndex) => (
                      <div key={reqIndex} className="flex items-center space-x-2">
                        <div className="w-1 h-1 bg-law-gold rounded-full"></div>
                        <span className="text-gray-400 text-xs">{req}</span>
                      </div>
                    ))}
                    {internship.requirements.length > 2 && (
                      <span className="text-gray-500 text-xs">+{internship.requirements.length - 2} autres</span>
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/stage-etudiant')}
                  className="w-full btn-gold font-medium"
                  >
                    Postuler maintenant
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full glass text-gray-300 hover:text-law-gold font-medium py-2 px-4 rounded-lg transition-all duration-300"
                  >
                    Voir les détails
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-law-royal to-law-royal-light p-1 rounded-2xl inline-block">
            <div className="bg-law-black p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gradient-gold mb-4">
                Vous êtes un cabinet d'avocats ?
              </h3>
              <p className="text-gray-300 mb-6">
                Publiez vos offres de stage et accédez aux meilleurs talents en droit du Maroc
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-blue text-lg px-8 py-3"
              >
                Déposer une offre de stage
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Internships;
