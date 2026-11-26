import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  StarIcon,
  UserCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const Reviews = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: ''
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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const initialReviews = [
    {
      id: 1,
      name: "Karim Benali",
      rating: 5,
      comment: "Service exceptionnel ! L'IA juridique m'a aidé à comprendre mes droits dans une situation complexe. Les avocats sont très professionnels et disponibles.",
      date: "2024-01-15",
      type: "platform",
      verified: true
    },
    {
      id: 2,
      name: "Fatima El Amrani",
      rating: 4,
      comment: "Très bonne plateforme, j'ai pu trouver rapidement un avocat spécialisé en droit des affaires. Le suivi du dossier est très pratique.",
      date: "2024-01-12",
      type: "platform",
      verified: true
    },
    {
      id: 3,
      name: "Youssef Rahman",
      rating: 5,
      comment: "LawHouse a révolutionné ma façon d'accéder aux services juridiques. Plus besoin de prendre rendez-vous pour des questions simples, l'IA est très efficace.",
      date: "2024-01-10",
      type: "platform",
      verified: true
    },
    {
      id: 4,
      name: "Amina Jamaï",
      rating: 5,
      comment: "Excellente expérience avec Me. Tazi en droit fiscal. La consultation vidéo était très pratique et les conseils étaient pertinents.",
      date: "2024-01-08",
      type: "lawyer",
      lawyer: "Dr. Omar Tazi",
      verified: true
    },
    {
      id: 5,
      name: "Sara Idrissi",
      rating: 4,
      comment: "Plateforme intuitive et très utile pour les étudiants en droit. J'ai trouvé un stage intéressant grâce à LawHouse.",
      date: "2024-01-05",
      type: "platform",
      verified: false
    },
    {
      id: 6,
      name: "Mohamed El Khatib",
      rating: 5,
      comment: "L'assistance assurance a été un vrai sauveur après mon accident. L'équipe m'a guidé dans toutes les démarches avec l'assurance.",
      date: "2024-01-03",
      type: "platform",
      verified: true
    }
  ];

  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('lawhouse_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });
  const [reviewMessage, setReviewMessage] = useState('');

  const renderStars = (rating, interactive = false) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={interactive ? () => setNewReview({...newReview, rating: star}) : undefined}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
            disabled={!interactive}
          >
            {star <= rating ? (
              <StarIconSolid className="w-5 h-5 text-law-gold" />
            ) : (
              <StarIcon className="w-5 h-5 text-gray-400" />
            )}
          </button>
        ))}
      </div>
    );

  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim() || !newReview.rating) {
      setReviewMessage('Veuillez remplir le nom, la note et le commentaire.');
      return;
    }
    const review = {
      id: Date.now(),
      name: newReview.name.trim(),
      rating: newReview.rating,
      comment: newReview.comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      type: 'platform',
      verified: false
    };
    const nextReviews = [review, ...reviews];
    setReviews(nextReviews);
    localStorage.setItem('lawhouse_reviews', JSON.stringify(nextReviews));
    setNewReview({ name: '', rating: 5, comment: '' });
    setReviewMessage('Merci ! Votre avis a été ajouté avec succès.');
  };

  const averageRating = useMemo(() => reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length, [reviews]);

  return (
    <section id="reviews" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-law-black via-law-dark to-law-black">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-law-royal/10 to-transparent rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-law-gold/10 to-transparent rounded-full blur-3xl floating-reverse"></div>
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
            <span className="text-gradient-gold">Avis des Utilisateurs</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-law-gold to-law-royal mx-auto mb-8"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
          >
            Découvrez ce que nos clients disent de LawHouse
          </motion.p>

          {/* Overall Rating */}
          <motion.div
            variants={itemVariants}
            className="glass-dark p-8 rounded-2xl inline-block mb-12"
          >
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="text-6xl font-bold text-gradient-gold">{averageRating.toFixed(1)}</div>
              <div>
                {renderStars(Math.round(averageRating))}
                <div className="text-gray-400 text-sm mt-1">{reviews.length} avis</div>
              </div>
            </div>
            <div className="text-gray-300">Note moyenne basée sur {reviews.length} avis vérifiés</div>
          </motion.div>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="glass-dark p-8 rounded-2xl h-full transform transition-all duration-300 hover:shadow-3d-gold">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-law-royal to-law-royal-light rounded-full flex items-center justify-center">
                      <UserCircleIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{review.name}</h4>
                      <div className="text-xs text-gray-400">{review.date}</div>
                    </div>
                  </div>
                  {review.verified && (
                    <div className="px-2 py-1 bg-law-gold/20 text-law-gold text-xs rounded-full flex items-center space-x-1">
                      <span>✓</span>
                      <span>Vérifié</span>
                    </div>
                  )}
                </div>

                {/* Rating */}
                <div className="mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Comment */}
                <p className="text-gray-300 leading-relaxed mb-4">
                  "{review.comment}"
                </p>

                {/* Lawyer info if applicable */}
                {review.lawyer && (
                  <div className="text-xs text-law-royal-light border-t border-gray-700 pt-3">
                    Consultation avec {review.lawyer}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add Review Form */}
        <motion.div
          variants={itemVariants}
          className="glass-dark p-12 rounded-3xl"
        >
          <h3 className="text-3xl font-bold text-gradient-gold text-center mb-8">
            Partagez votre expérience
          </h3>
          
          <form onSubmit={handleSubmitReview} className="max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-300 mb-2">Votre nom</label>
                <input
                  type="text"
                  value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  className="w-full px-4 py-3 bg-law-dark border border-gray-700 rounded-lg text-white focus:border-law-gold focus:outline-none transition-colors"
                  placeholder="Entrez votre nom"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Note</label>
                <div className="flex items-center space-x-2">
                  {renderStars(newReview.rating, true)}
                  <span className="text-gray-400 ml-2">({newReview.rating}/5)</span>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-300 mb-2">Votre avis</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                className="w-full px-4 py-3 bg-law-dark border border-gray-700 rounded-lg text-white focus:border-law-gold focus:outline-none transition-colors resize-none"
                rows={4}
                placeholder="Partagez votre expérience avec LawHouse..."
                required
              />
            </div>
            
            {reviewMessage && (
              <p className={`text-center mb-4 ${reviewMessage.includes('Merci') ? 'text-green-300' : 'text-red-300'}`}>{reviewMessage}</p>
            )}
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="btn-gold text-lg px-8 py-3 flex items-center space-x-3 mx-auto"
              >
                <PlusIcon className="w-5 h-5" />
                <span>Ajouter mon avis</span>
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
