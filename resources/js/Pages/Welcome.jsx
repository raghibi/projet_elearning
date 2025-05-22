import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';

export default function Welcome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <Head title="Bienvenue sur Learnify" />
      <div className="min-h-screen flex flex-col bg-white font-sans text-gray-900">

        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <a href="/" className="text-3xl font-extrabold text-purple-700">Learnify</a>

            {/* Desktop menu */}
            <nav className="hidden md:flex items-center space-x-8">
              {['Accueil', 'Cours', 'À propos', 'Contact'].map((item, index) => (
                <a key={index} href="#" className="text-gray-700 hover:text-purple-700 font-medium transition">
                  {item}
                </a>
              ))}
            </nav>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-3">
              <a href="/login" className="text-purple-700 font-semibold hover:underline">Connexion</a>
              <a
                href="/register"
                className="bg-purple-700 text-white px-5 py-2 rounded-full font-semibold shadow-md hover:bg-purple-800 transition"
              >
                S'inscrire
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-purple-700 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-4 shadow">
              <nav className="flex flex-col space-y-2">
                <a href="#" className="text-gray-700 hover:text-purple-700">Accueil</a>
                <a href="#" className="text-gray-700 hover:text-purple-700">Cours</a>
                <a href="#" className="text-gray-700 hover:text-purple-700">À propos</a>
                <a href="#" className="text-gray-700 hover:text-purple-700">Contact</a>
                <hr className="my-2" />
                <a href="/login" className="text-purple-700 font-semibold">Connexion</a>
                <a
                  href="/register"
                  className="bg-purple-700 text-white w-full text-center py-2 rounded-full mt-2 font-semibold shadow hover:bg-purple-800"
                >
                  S'inscrire
                </a>
              </nav>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white overflow-hidden">
          <div className="absolute -top-32 -left-20 w-[400px] h-[400px] bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute top-10 right-0 w-72 h-72 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>

          <div className="max-w-6xl mx-auto px-6 py-32 text-center animate-fade-in-up">
            <h2 className="text-5xl font-extrabold mb-6 leading-tight">
              Débloquez votre potentiel avec <span className="text-yellow-300">Learnify</span>
            </h2>
            <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto">
              Une plateforme moderne, intuitive et adaptée à vos besoins pour apprendre de manière efficace.
            </p>
            <div className="flex justify-center gap-6 flex-wrap">
              <a href="/register" className="bg-yellow-300 text-purple-900 px-6 py-3 rounded-full text-lg font-semibold shadow hover:bg-yellow-400 transition">
                Commencer gratuitement
              </a>
              <a href="/courses" className="border border-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-purple-800 transition">
                Parcourir les cours
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-100 border-t mt-auto py-6">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <div className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Learnify. Tous droits réservés.</div>
            <div className="space-x-4">
              <a href="#" className="hover:underline">Confidentialité</a>
              <a href="#" className="hover:underline">Conditions</a>
              <a href="#" className="hover:underline">Aide</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
