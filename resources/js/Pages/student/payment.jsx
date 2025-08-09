import React, { useState } from 'react';
import {
  CreditCard,
  Shield,
  PlayCircle,
  BookOpen,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { router, usePage } from '@inertiajs/react';

export default function PaymentPage({ course }) {
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const courseData = course || {
    id: 1,
    title: 'Formation React avancée',
    description: 'Apprenez React de manière complète avec des projets réels.',
    price: 99,
    instructor: {
      name: 'Jean Dupont',
    },
  };

  const validateCardNumber = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    return cleanNumber.length === 14 && /^\d{14}$/.test(cleanNumber);
  };

  const validateExpiry = (expiry) => {
    const [month, year] = expiry.split('/');
    if (!month || !year) return false;

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    const expMonth = parseInt(month);
    const expYear = parseInt(year);

    if (expMonth < 1 || expMonth > 12) return false;
    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;

    return true;
  };

  const validateCVC = (cvc) => {
    return cvc.length === 3 && /^\d{3}$/.test(cvc);
  };

  const handleCardChange = (field, value) => {
    if (field === 'number') {
      value = value.replace(/\D/g, '');
      if (value.length > 14) return;
      value = value.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    } else if (field === 'expiry') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      if (value.length > 5) return;
    } else if (field === 'cvc') {
      value = value.replace(/\D/g, '');
      if (value.length > 3) return;
    }

    setCardDetails(prev => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePayment = () => {
    const newErrors = {};

    if (!cardDetails.name.trim()) {
      newErrors.name = 'Le nom est requis';
    }

    if (!validateCardNumber(cardDetails.number)) {
      newErrors.number = 'Le numéro de carte doit contenir exactement 14 chiffres';
    }

    if (!validateExpiry(cardDetails.expiry)) {
      newErrors.expiry = 'Date d\'expiration invalide ou expirée';
    }

    if (!validateCVC(cardDetails.cvc)) {
      newErrors.cvc = 'Le CVC doit contenir exactement 3 chiffres';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsProcessing(true);

      setTimeout(() => {
        setIsProcessing(false);
        // ✅ Redirection Inertia après paiement simulé
        router.visit(route(`courses.enroll`,course), {
          method: 'get',
          preserveState: false,
           onSuccess: () => {
          // Étape 2 : redirection vers la page du cours
          router.visit(route('course.show', course));
        }
      });
    }, 2000);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6">
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">Paiement sécurisé</h1>
            <div className="text-center mb-6">
              <span className="text-3xl font-bold text-purple-600">{courseData.price} €</span>
            </div>

            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-600" />
              Informations de paiement
            </h2>

            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom sur la carte</label>
              <input
                type="text"
                value={cardDetails.name}
                onChange={(e) => handleCardChange('name', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Jean Dupont"
              />
              {errors.name && (
                <div className="flex items-center gap-1 mt-1 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.name}
                </div>
              )}
            </div>

            {/* Numéro de carte */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de carte (14 chiffres)</label>
              <input
                type="text"
                value={cardDetails.number}
                onChange={(e) => handleCardChange('number', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  errors.number ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="1234 5678 9012 34"
              />
              {errors.number && (
                <div className="flex items-center gap-1 mt-1 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.number}
                </div>
              )}
            </div>

            {/* Expiration & CVC */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date d'expiration</label>
                <input
                  type="text"
                  value={cardDetails.expiry}
                  onChange={(e) => handleCardChange('expiry', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.expiry ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="MM/AA"
                />
                {errors.expiry && (
                  <div className="flex items-center gap-1 mt-1 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {errors.expiry}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVC (3 chiffres)</label>
                <input
                  type="text"
                  value={cardDetails.cvc}
                  onChange={(e) => handleCardChange('cvc', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    errors.cvc ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="123"
                />
                {errors.cvc && (
                  <div className="flex items-center gap-1 mt-1 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {errors.cvc}
                  </div>
                )}
              </div>
            </div>

            {/* Bouton */}
            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isProcessing ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Traitement en cours...
                </div>
              ) : (
                `Payer ${courseData.price} € maintenant`
              )}
            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Paiement 100% sécurisé • Garantie satisfait ou remboursé 30 jours
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

