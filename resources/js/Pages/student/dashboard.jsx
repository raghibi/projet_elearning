import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, Legend, ResponsiveContainer,
  RadialBarChart, RadialBar
} from 'recharts';
import {
  LayoutDashboard,
  BookOpen,
  User,
  LogOut,
  Award,
  Calendar,
  TrendingUp,
  Clock,
  Star,
  PlayCircle,
  CheckCircle,
  Target,
  Crown,
  Lock,
  Gift
} from 'lucide-react';

export default function StudentDashboard({ courses, user, userSubscriptions = [] }) {
  const [activeTab, setActiveTab] = useState('overview');

  // Vérifier si l'utilisateur a accès à un cours premium
  const hasAccessToCourse = (course) => {
    if (!course.is_premium) return true; // Cours gratuit

    // Vérifier si l'utilisateur a une souscription active pour ce cours
    return userSubscriptions.some(sub =>
      sub.course_id === course.id && sub.status === 'active'
    );
  };

  // Gérer le clic sur un cours
  const handleCourseClick = (course) => {
    console.log("Cours cliqué :", course);
    if (course.is_premium && !hasAccessToCourse(course)) {
      // Rediriger vers la page de paiement
      Inertia.visit(route('payment.show', course.id));
    } else {
      // Accéder au contenu du cours
      Inertia.visit(route('courses.enroll', course.id));
    }
  };

  // Calculs et données
  const totalCourses = courses.length;
  const freeCourses = courses.filter(course => !course.is_premium).length;
  const premiumCourses = courses.filter(course => course.is_premium).length;
  const accessiblePremiumCourses = courses.filter(course =>
    course.is_premium && hasAccessToCourse(course)
  ).length;

  const completedCourses = courses.filter(course =>
    course.progress === 100 && hasAccessToCourse(course)
  ).length;
  const inProgressCourses = courses.filter(course =>
    course.progress > 0 && course.progress < 100 && hasAccessToCourse(course)
  ).length;
  const notStartedCourses = courses.filter(course =>
    (!course.progress || course.progress === 0) && hasAccessToCourse(course)
  ).length;

  const accessibleCourses = courses.filter(hasAccessToCourse);
  const averageProgress = accessibleCourses.length > 0
    ? accessibleCourses.reduce((acc, course) => acc + (course.progress || 0), 0) / accessibleCourses.length
    : 0;

  // Données pour les graphiques
  const progressData = [
    { name: 'Terminés', value: completedCourses, color: '#10b981' },
    { name: 'En cours', value: inProgressCourses, color: '#f59e0b' },
    { name: 'Non commencés', value: notStartedCourses, color: '#6b7280' }
  ];

  const courseTypeData = [
    { name: 'Gratuits', value: freeCourses, color: '#10b981' },
    { name: 'Premium accessibles', value: accessiblePremiumCourses, color: '#8b5cf6' },
    { name: 'Premium verrouillés', value: premiumCourses - accessiblePremiumCourses, color: '#ef4444' }
  ];

  const weeklyActivity = [
    { jour: 'Lun', heures: 2.5 },
    { jour: 'Mar', heures: 1.8 },
    { jour: 'Mer', heures: 3.2 },
    { jour: 'Jeu', heures: 2.1 },
    { jour: 'Ven', heures: 1.5 },
    { jour: 'Sam', heures: 4.0 },
    { jour: 'Dim', heures: 2.8 }
  ];

  const categoryProgress = accessibleCourses.reduce((acc, course) => {
    const category = course.category || 'Autres';
    if (!acc[category]) {
      acc[category] = { total: 0, progress: 0 };
    }
    acc[category].total += 1;
    acc[category].progress += course.progress || 0;
    return acc;
  }, {});

  const categoryData = Object.keys(categoryProgress).map(category => ({
    nom: category,
    progression: Math.round(categoryProgress[category].progress / categoryProgress[category].total),
    cours: categoryProgress[category].total
  }));

  const recentCourses = courses
    .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
    .slice(0, 3);

  const COLORS = ['#10b981', '#f59e0b', '#6b7280'];

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-purple-700 to-indigo-800 text-white p-6 hidden md:block shadow-lg">
        <h1 className="text-2xl font-extrabold mb-8 flex items-center gap-2">
          <BookOpen className="w-7 h-7" />
          Learnify
        </h1>
        <nav className="space-y-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 w-full text-left ${
              activeTab === 'overview' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Tableau de bord
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 w-full text-left ${
              activeTab === 'courses' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            Mes cours
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 w-full text-left ${
              activeTab === 'progress' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            Progression
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 w-full text-left ${
              activeTab === 'achievements' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'
            }`}
          >
            <Award className="w-5 h-5" />
            Réussites
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`flex items-center gap-3 py-2 px-3 rounded-md transition-all duration-200 w-full text-left ${
              activeTab === 'schedule' ? 'bg-purple-600 text-yellow-200' : 'hover:bg-purple-600 hover:text-white'
            }`}
          >
            <Calendar className="w-5 h-5" />
            Planning
          </button>
          <button
            className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-purple-600 hover:text-white transition-all duration-200 w-full text-left"
          >
            <User className="w-5 h-5" />
            Profil
          </button>
          <button
            className="flex items-center gap-3 py-2 px-3 w-full text-left rounded-md hover:bg-red-600 hover:text-white transition-all duration-200 mt-6"
            onClick={() => Inertia.post(route('logout'))}>
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white border-b border-gray-200 shadow-sm p-4 flex justify-between items-center sticky top-0 z-10 bg-opacity-90 backdrop-blur-md">
          <span className="text-lg font-medium text-purple-700">Espace Étudiant</span>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500">
              Bonjour, <span className="font-semibold text-purple-800">{user?.name}</span>
            </div>
            {accessiblePremiumCourses > 0 && (
              <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                <Crown className="w-3 h-3" />
                Premium
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="p-6 flex-1 overflow-auto">
          {/* Onglet Vue d'ensemble */}
          {activeTab === 'overview' && (
            <>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Bienvenue, {user?.name ?? 'Étudiant'}
                  </h2>
                  <p className="text-gray-600">Continuez votre apprentissage et atteignez vos objectifs.</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {Math.round(averageProgress)}% de progression moyenne
                  </div>
                </div>
              </div>

              {/* Statistiques rapides */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{totalCourses}</div>
                  <div className="text-sm text-gray-600">Cours inscrits</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 flex items-center justify-center gap-1">
                    {freeCourses}
                    <Gift className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-gray-600">Gratuits</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600 flex items-center justify-center gap-1">
                    {accessiblePremiumCourses}
                    <Crown className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-gray-600">Premium</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{completedCourses}</div>
                  <div className="text-sm text-gray-600">Terminés</div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">18h</div>
                  <div className="text-sm text-gray-600">Cette semaine</div>
                </div>
              </div>

              {/* Graphiques */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Répartition des cours par type */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h4 className="text-lg font-semibold mb-4 text-gray-700">Types de cours</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={courseTypeData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        innerRadius={40}
                        label={({name, value}) => `${name}: ${value}`}
                      >
                        {courseTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Activité hebdomadaire */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h4 className="text-lg font-semibold mb-4 text-gray-700">Activité cette semaine</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={weeklyActivity}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="jour" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="heures" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Cours récents */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h4 className="text-lg font-semibold mb-4 text-gray-700">Continuer l'apprentissage</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recentCourses.map(course => {
                    const hasAccess = hasAccessToCourse(course);
                    return (
                      <div
                        key={course.id}
                        className={`border border-gray-200 rounded-lg p-4 transition cursor-pointer relative ${
                          hasAccess ? 'hover:shadow-md' : 'opacity-75'
                        }`}
                        onClick={() => handleCourseClick(course)}
                      >
                        {/* Badge Premium/Gratuit */}
                        <div className="absolute top-2 right-2 z-10">
                          {course.is_premium ? (
                            hasAccess ? (
                              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                <Crown className="w-3 h-3" />
                                Premium
                              </div>
                            ) : (
                              <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                <Lock className="w-3 h-3" />
                                Verrouillé
                              </div>
                            )
                          ) : (
                            <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                              <Gift className="w-3 h-3" />
                              Gratuit
                            </div>
                          )}
                        </div>

                        <img
                          src={course.image ? `/storage/${course.image}` : '/default-course.jpg'}
                          alt={course.title}
                          className="w-full h-32 object-cover rounded mb-3"
                        />
                        <h5 className="font-semibold text-gray-800 mb-2">{course.title}</h5>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            {hasAccess ? `${course.progress || 0}% terminé` : 'Accès requis'}
                          </span>
                          {hasAccess ? (
                            <PlayCircle className="w-4 h-4 text-purple-600" />
                          ) : (
                            <Lock className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        {hasAccess && (
                          <div className="mt-2 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-600 h-2 rounded-full"
                              style={{width: `${course.progress || 0}%`}}
                            ></div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Onglet Mes cours */}
          {activeTab === 'courses' && (
            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-700">
                  Mes cours ({totalCourses})
                </h3>
                <div className="flex gap-4 text-sm">
                  <span className="flex items-center gap-1 text-green-600">
                    <Gift className="w-4 h-4" />
                    {freeCourses} gratuits
                  </span>
                  <span className="flex items-center gap-1 text-yellow-600">
                    <Crown className="w-4 h-4" />
                    {accessiblePremiumCourses} premium
                  </span>
                  {premiumCourses - accessiblePremiumCourses > 0 && (
                    <span className="flex items-center gap-1 text-red-600">
                      <Lock className="w-4 h-4" />
                      {premiumCourses - accessiblePremiumCourses} verrouillés
                    </span>
                  )}
                </div>
              </div>

              {totalCourses === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Vous n'êtes inscrit à aucun cours pour le moment.</p>
                  <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
                    Découvrir les cours
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map(course => {
                    const hasAccess = hasAccessToCourse(course);
                    return (
                      <div
                        key={course.id}
                        className={`bg-white rounded-xl shadow-md overflow-hidden transition cursor-pointer relative ${
                          hasAccess ? 'hover:shadow-lg' : 'opacity-90'
                        }`}
                        onClick={() => handleCourseClick(course)}
                      >
                        {/* Badge Premium/Gratuit */}
                        <div className="absolute top-4 right-4 z-10">
                          {course.is_premium ? (
                            hasAccess ? (
                              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                <Crown className="w-3 h-3" />
                                Premium
                              </div>
                            ) : (
                              <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                <Lock className="w-3 h-3" />
                                Verrouillé
                              </div>
                            )
                          ) : (
                            <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                              <Gift className="w-3 h-3" />
                              Gratuit
                            </div>
                          )}
                        </div>

                        {!hasAccess && (
                          <div className="absolute inset-0 bg-black bg-opacity-20 z-5 flex items-center justify-center">
                            <div className="bg-white rounded-full p-3">
                              <Lock className="w-8 h-8 text-red-500" />
                            </div>
                          </div>
                        )}

                        <img
                          src={course.image ? `/storage/${course.image}` : '/default-course.jpg'}
                          alt={course.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-5">
                          <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {course.description?.substring(0, 100)}...
                          </p>
                          <div className="flex items-center justify-between text-sm mb-3">
                            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                              {course.category || 'Général'}
                            </span>
                            <span className="font-semibold text-green-600">
                              {course.price > 0 ? `${course.price} €` : 'Gratuit'}
                            </span>
                          </div>
                          {hasAccess ? (
                            <>
                              <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Progression</span>
                                  <span>{course.progress || 0}%</span>
                                </div>
                                <div className="bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all"
                                    style={{width: `${course.progress || 0}%`}}
                                  ></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center text-yellow-500">
                                  <Star className="w-4 h-4 fill-current" />
                                  <span className="ml-1 text-sm">4.8</span>
                                </div>
                                {course.progress === 100 ? (
                                  <CheckCircle className="w-5 h-5 text-green-600" />
                                ) : (
                                  <PlayCircle className="w-5 h-5 text-blue-600" />
                                )}
                              </div>
                            </>
                          ) : (
                            <div className="text-center py-4">
                              <Lock className="w-6 h-6 text-red-500 mx-auto mb-2" />
                              <p className="text-sm text-red-600 font-medium">
                                Cliquez pour débloquer
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Onglet Progression */}
          {activeTab === 'progress' && (
            <section>
              <h3 className="text-xl font-semibold mb-6 text-gray-700">Suivi de progression</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Progression par catégorie */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h4 className="text-lg font-semibold mb-4">Progression par catégorie</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="nom" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="progression" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Objectifs */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h4 className="text-lg font-semibold mb-4">Objectifs du mois</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Target className="w-5 h-5 text-purple-600" />
                        <span>Terminer 2 cours</span>
                      </div>
                      <span className="text-green-600 font-semibold">{completedCourses}/2</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: `${Math.min(completedCourses * 50, 100)}%`}}></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-purple-600" />
                        <span>20h d'étude</span>
                      </div>
                      <span className="text-green-600 font-semibold">18/20h</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '90%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Onglet Réussites */}
          {activeTab === 'achievements' && (
            <section>
              <h3 className="text-xl font-semibold mb-6 text-gray-700">Réussites et badges</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <Award className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                  <h4 className="font-semibold">Premier cours</h4>
                  <p className="text-sm text-gray-600">Terminé</p>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center opacity-50">
                  <Award className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-semibold">Série de 7 jours</h4>
                  <p className="text-sm text-gray-600">5/7 jours</p>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center">
                  <Award className="w-12 h-12 text-purple-500 mx-auto mb-2" />
                  <h4 className="font-semibold">Apprenant rapide</h4>
                  <p className="text-sm text-gray-600">Terminé</p>
                </div>
                <div className="bg-white rounded-xl shadow-md p-4 text-center opacity-50">
                  <Award className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <h4 className="font-semibold">Expert</h4>
                  <p className="text-sm text-gray-600">0/10 cours</p>
                </div>
              </div>
            </section>
          )}

          {/* Onglet Planning */}
          {activeTab === 'schedule' && (
            <section>
              <h3 className="text-xl font-semibold mb-6 text-gray-700">Planning d'étude</h3>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h4 className="text-lg font-semibold mb-4">Cette semaine</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      <div>
                        <div className="font-medium">React Avancé - Chapitre 5</div>
                        <div className="text-sm text-gray-600">Aujourd'hui, 14:00</div>
                      </div>
                    </div>
                    <div className="text-purple-600 font-medium">1h</div>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-green-600" />
                      <div>
                        <div className="font-medium">Python pour Data Science</div>
                        <div className="text-sm text-gray-600">Demain, 10:00</div>
                      </div>
                    </div>
                    <div className="text-green-600 font-medium">2h</div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
