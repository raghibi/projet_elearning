import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, Legend, ResponsiveContainer
} from 'recharts';
import {
  LayoutDashboard,
  BookOpen,
  User,
  LogOut,
  Pencil,
  PlusCircle,
} from 'lucide-react';
import CourseCard from '@/Components/CourseCard';

export default function Dashboard() {
  const { auth, courses } = usePage().props;
  const user = auth?.user;
  const [activeTab, setActiveTab] = useState('overview');

  // Données exemples
  const statsData = [
    { name: 'Cours', value: courses.length },
    { name: 'Étudiants', value: 132 },
  ];

  const inscriptionsParMois = [
    { mois: 'Jan', inscriptions: 20 },
    { mois: 'Fév', inscriptions: 40 },
    { mois: 'Mar', inscriptions: 25 },
    { mois: 'Avr', inscriptions: 50 },
    { mois: 'Mai', inscriptions: 30 },
  ];

  const coursParEtudiant = courses.map(course => ({
    nom: course.title.length > 10 ? course.title.substring(0, 10) + '…' : course.title,
    etudiants: Math.floor(Math.random() * 50 + 10),
  }));

  const COLORS = ['#7e3af2', '#a78bfa'];

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-purple-700 to-indigo-800 text-white p-6 hidden md:block shadow-lg">
        <h1 className="text-2xl font-extrabold mb-8">Learnify</h1>
        <nav className="space-y-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 ${activeTab === 'overview' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Tableau de bord
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 ${activeTab === 'courses' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'}`}
          >
            <BookOpen className="w-5 h-5" />
            Mes cours
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 ${activeTab === 'stats' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'}`}
          >
            📊 Statistiques
          </button>
          <Link
            href="/instructor/profile/edit"
            className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-purple-600 hover:text-white transition-all duration-200"
          >
            <User className="w-5 h-5" />
            Profil
          </Link>
          <a href={route('logout')} className="block mt-6">
            <button className="flex items-center gap-3 py-2 px-3 w-full text-left rounded-md hover:bg-red-600 hover:text-white transition-all duration-200">
              <LogOut className="w-5 h-5" />
              Déconnexion
            </button>
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <header className="bg-white border-b border-gray-200 shadow-sm p-4 flex justify-between items-center sticky top-0 z-10 bg-opacity-90 backdrop-blur-md">
          <span className="text-lg font-medium text-purple-700">Espace Instructeur</span>
          <div className="text-sm text-gray-500">
            Bonjour, <span className="font-semibold text-purple-800">{user?.name}</span>
          </div>
        </header>

        {/* Content */}
        <main className="p-6 flex-1 overflow-auto">

          {/* Affichage des tabs */}
          {activeTab === 'overview' && (
            <>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Bienvenue, {user?.name ?? 'Instructeur'}
                  </h2>
                  <p className="text-gray-600">Gérez vos cours et votre profil ici.</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0 flex-wrap">
                  <Link
                    href="/profile"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-purple-700 text-purple-700 rounded-full hover:bg-purple-50 transition-all shadow-sm"
                  >
                    <Pencil className="w-4 h-4" />
                    Modifier le profil
                  </Link>
                  <a
                    href={route('instructor.courses.create')}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all shadow"
                  >
                    <PlusCircle className="w-5 h-5" />
                    Ajouter un cours
                  </a>
                </div>
              </div>

              {/* Mini graphiques alignés */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Camembert */}
                <div className="bg-white rounded-xl shadow-md p-4 transition-transform hover:scale-[1.02]">
                  <h4 className="text-center mb-2 font-semibold text-gray-700">Répartition Cours / Étudiants</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={statsData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        innerRadius={35}
                        label={false}
                      >
                        {statsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Graphe évolution inscriptions */}
                <div className="bg-white rounded-xl shadow-md p-4 transition-transform hover:scale-[1.02]">
                  <h4 className="text-center mb-2 font-semibold text-gray-700">Inscriptions mensuelles</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={inscriptionsParMois} margin={{ top: 10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="inscriptions" stroke="#7e3af2" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Graphe barres étudiants/cours */}
                <div className="bg-white rounded-xl shadow-md p-4 transition-transform hover:scale-[1.02]">
                  <h4 className="text-center mb-2 font-semibold text-gray-700">Étudiants par cours</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={coursParEtudiant} margin={{ top: 10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="nom" interval={0} tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="etudiants" fill="#a78bfa" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {activeTab === 'stats' && (
            <section className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-6 text-gray-700">Statistiques</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-5 bg-purple-50 border border-purple-200 rounded-lg text-center shadow-sm">
                  <h4 className="text-sm text-gray-600">Total des cours</h4>
                  <p className="text-3xl font-bold text-purple-700">{courses.length}</p>
                </div>
                <div className="p-5 bg-purple-50 border border-purple-200 rounded-lg text-center shadow-sm">
                  <h4 className="text-sm text-gray-600">Étudiants inscrits</h4>
                  <p className="text-3xl font-bold text-purple-700">132</p>
                </div>
                <div className="p-5 bg-purple-50 border border-purple-200 rounded-lg text-center shadow-sm">
                  <h4 className="text-sm text-gray-600">Taux d’engagement</h4>
                  <p className="text-3xl font-bold text-purple-700">78%</p>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'courses' && (
            <section>
              <h3 className="text-xl font-semibold mb-6 text-gray-700">Vos cours</h3>
              {courses.length === 0 ? (
                <p className="text-gray-500 italic">Vous n'avez pas encore créé de cours.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </section>
          )}

        </main>
      </div>
    </div>
  );
}
