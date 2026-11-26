import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparklesIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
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
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const footerLinks = {
    "Liens Utiles": [
      { name: "Accueil", href: "#home" },
      { name: "Services", href: "#services" },
      { name: "Avocats", href: "#lawyers" },
      { name: "Consultation IA", href: "#ai-consultation" },
      { name: "Stages", href: "#internships" },
      { name: "Abonnements", href: "#subscriptions" }
    ],
    "Services": [
      { name: "Consultation Juridique", href: "#" },
      { name: "Avocats Certifiés", href: "#" },
      { name: "Assurances & Accidents", href: "#" },
      { name: "Stages Étudiants", href: "#" },
      { name: "Alertes Légales", href: "#" },
      { name: "Documents Juridiques", href: "#" }
    ],
    "Légal": [
      { name: "Mentions Légales", href: "#" },
      { name: "Politique de Confidentialité", href: "#" },
      { name: "Conditions Générales", href: "#" },
      { name: "Cookies", href: "#" },
      { name: "RGPD", href: "#" },
      { name: "FAQ", href: "#" }
    ]
  };

  const socialLinks = [
    { name: "Email", icon: EnvelopeIcon, href: "mailto:contact@lawhouse.ma" },
    { name: "Phone", icon: PhoneIcon, href: "tel:+2125XXXXXXXX" }
  ];

  const contactInfo = [
    { icon: PhoneIcon, label: "Téléphone", value: "+212 5XX-XXX-XXX" },
    { icon: EnvelopeIcon, label: "Email", value: "contact@lawhouse.ma" },
    { icon: MapPinIcon, label: "Adresse", value: "123 Avenue Mohammed V, Casablanca, Maroc" }
  ];

  const features = [
    { icon: ShieldCheckIcon, title: "Sécurité", description: "Données protégées" },
    { icon: SparklesIcon, title: "IA Avancée", description: "Technologie de pointe" },
    { icon: AcademicCapIcon, title: "Expertise", description: "Avocats certifiés" }
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-law-dark via-law-black to-law-black">
        <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fbbf24' fill-opacity='0.02'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat'
            }}></div>
          </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="py-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Logo and Description */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-law-gold to-law-gold-dark rounded-lg flex items-center justify-center">
                  <span className="text-law-black font-bold text-xl">LH</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gradient-gold">LawHouse</h3>
                  <p className="text-law-gold-light">Dar Al Qanoun</p>
                </div>
              </div>
              
              <div className="w-full h-0.5 bg-gradient-to-r from-law-gold to-transparent mb-6"></div>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                LawHouse - Dar Al Qanoun est la plateforme juridique de référence au Maroc, 
                combinant intelligence artificielle et expertise d'avocats certifiés pour 
                offrir des solutions juridiques innovantes et accessibles à tous.
              </p>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-10 h-10 bg-gradient-to-br from-law-royal to-law-royal-light rounded-lg flex items-center justify-center mx-auto mb-2"
                    >
                      <feature.icon className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="text-xs text-law-gold font-medium">{feature.title}</div>
                    <div className="text-xs text-gray-500">{feature.description}</div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-law-dark border border-gray-700 rounded-lg flex items-center justify-center hover:border-law-gold transition-colors"
                  >
                    <social.icon className="w-5 h-5 text-gray-400 hover:text-law-gold transition-colors" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div
                key={category}
                variants={itemVariants}
              >
                <h4 className="text-lg font-bold text-white mb-6">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link, index) => (
                    <li key={index}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="text-gray-400 hover:text-law-gold transition-colors duration-300"
                      >
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          variants={itemVariants}
          className="glass-dark p-8 rounded-2xl mb-12"
        >
          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((contact, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-4"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-br from-law-gold to-law-gold-dark rounded-lg flex items-center justify-center flex-shrink-0"
                >
                  <contact.icon className="w-6 h-6 text-law-black" />
                </motion.div>
                <div>
                  <div className="text-sm text-gray-400">{contact.label}</div>
                  <div className="text-white font-medium">{contact.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-12"
        >
          <h4 className="text-2xl font-bold text-gradient-gold mb-4">
            Restez informé
          </h4>
          <p className="text-gray-300 mb-6">
            Abonnez-vous à notre newsletter pour recevoir les dernières actualités juridiques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 bg-law-dark border border-gray-700 rounded-lg text-white focus:border-law-gold focus:outline-none transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold px-6 py-3"
            >
              S'abonner
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-gradient-to-r from-law-royal to-law-royal-light">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-between items-center text-white"
          >
            <div className="text-sm mb-4 md:mb-0">
              © 2024 LawHouse - Dar Al Qanoun. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="hover:text-law-gold transition-colors"
              >
                Mentions Légales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="hover:text-law-gold transition-colors"
              >
                Confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="hover:text-law-gold transition-colors"
              >
                Cookies
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
