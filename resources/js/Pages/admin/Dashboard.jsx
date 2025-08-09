import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Users, Search, MoreVertical, Trash2, Eye, BookOpen, TrendingUp, GraduationCap, LogOut, BarChart3, Gift, Trophy, Play, Image, FileText, Star, Calendar, DollarSign } from 'lucide-react';

export default function AdminDashboard({
  stats = {},
  recent_courses = [],
  all_courses = [],
  all_users = [],
  categories_stats = [],
  revenue_stats = [],
  recent_enrollments = []
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Filtrer les instructeurs (utilisateurs qui ont des cours)
  const instructors = all_users.filter(user => user.is_instructor);
  const students = all_users.filter(user => !user.is_instructor);

  const filteredInstructors = instructors.filter(ins =>
    ins.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ins.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (id) => {
    setSelectedItems(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = (items) => {
    setSelectedItems(
      selectedItems.length === items.length
        ? []
        : items.map(i => i.id)
    );
  };

  // Données pour le graphique d'activité (basé sur l'activité récente)
  const getWeeklyActivity = () => {
    const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    const activityData = new Array(7).fill(0);

    recent_enrollments.forEach(enrollment => {
      const date = new Date(enrollment.created_at);
      const dayIndex = (date.getDay() + 6) % 7; // Lundi = 0
      activityData[dayIndex]++;
    });

    return { days, data: activityData };
  };

  const weeklyActivity = getWeeklyActivity();
  const maxActivity = Math.max(...weeklyActivity.data, 1);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-80 bg-gradient-to-b from-purple-600 to-purple-800 text-white flex flex-col">
        <div className="p-6 border-b border-purple-500">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-white" />
            <span className="text-xl font-bold">Learnify Admin</span>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <button
              onClick={() => setActiveSection('dashboard')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                activeSection === 'dashboard'
                  ? 'bg-purple-700 text-white'
                  : 'text-purple-100 hover:text-white hover:bg-purple-700'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Tableau de bord
            </button>

            <button
              onClick={() => setActiveSection('cours')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                activeSection === 'cours'
                  ? 'bg-purple-700 text-white'
                  : 'text-purple-100 hover:text-white hover:bg-purple-700'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Cours
            </button>

            <button
              onClick={() => setActiveSection('instructeurs')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                activeSection === 'instructeurs'
                  ? 'bg-purple-700 text-white'
                  : 'text-purple-100 hover:text-white hover:bg-purple-700'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
              Instructeurs
            </button>

            <button
              onClick={() => setActiveSection('etudiants')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                activeSection === 'etudiants'
                  ? 'bg-purple-700 text-white'
                  : 'text-purple-100 hover:text-white hover:bg-purple-700'
              }`}
            >
              <Users className="w-5 h-5" />
              Étudiants
            </button>

            <button
              onClick={() => setActiveSection('revenus')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                activeSection === 'revenus'
                  ? 'bg-purple-700 text-white'
                  : 'text-purple-100 hover:text-white hover:bg-purple-700'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              Revenus
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-purple-500">
          <button
            className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors"
            onClick={() => Inertia.post(route('logout'))}
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-medium text-gray-900">
              {activeSection === 'dashboard' && 'Tableau de bord'}
              {activeSection === 'cours' && 'Gestion des cours'}
              {activeSection === 'instructeurs' && 'Gestion des instructeurs'}
              {activeSection === 'etudiants' && 'Gestion des étudiants'}
              {activeSection === 'revenus' && 'Analyse des revenus'}
            </h1>
            <div className="text-right">
              <p className="text-sm text-gray-500">Bonjour, <span className="font-medium text-purple-600">Admin</span></p>
            </div>
          </div>
        </header>

        {/* Content based on active section */}
        <div className="flex-1 p-6">
          {activeSection === 'dashboard' && (
            <>
              {/* Welcome Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Bienvenue, Admin</h2>
                    <p className="text-gray-600">Gérez votre plateforme et suivez les performances.</p>
                  </div>
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {stats.total_courses || 0} cours actifs
                  </div>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">{stats.total_courses || 0}</div>
                    <div className="text-sm text-gray-600">Cours Total</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{stats.total_instructors || 0}</div>
                    <div className="text-sm text-gray-600">Instructeurs</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stats.total_users || 0}</div>
                    <div className="text-sm text-gray-600">Utilisateurs</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">{stats.free_courses || 0}</div>
                    <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                      <Gift className="w-4 h-4" />
                      Gratuits
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.premium_courses || 0}</div>
                    <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                      <Trophy className="w-4 h-4" />
                      Premium
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">{stats.total_chapters || 0}</div>
                    <div className="text-sm text-gray-600">Chapitres</div>
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Cours récents */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Cours récents</h3>
                  <div className="space-y-4">
                    {recent_courses.slice(0, 5).map((course) => (
                      <div key={course.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{course.title}</h4>
                          <p className="text-sm text-gray-600">{course.instructor?.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500">{course.chapters_count} chapitres</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">{course.enrolled_users_count} inscrits</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            course.is_premium
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {course.is_premium ? 'Premium' : 'Gratuit'}
                          </div>
                          <div className="text-sm font-medium text-gray-900 mt-1">
                            {course.price ? `${course.price}€` : 'Gratuit'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activité cette semaine */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Inscriptions cette semaine</h3>

                  <div className="flex items-end justify-between h-32 mb-4">
                    {weeklyActivity.data.map((value, index) => (
                      <div key={index} className="flex flex-col items-center gap-2 flex-1">
                        <div
                          className="bg-purple-600 rounded-t w-8"
                          style={{ height: `${maxActivity > 0 ? (value / maxActivity) * 100 : 0}%` }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-xs text-gray-500">
                    {weeklyActivity.days.map((day, index) => (
                      <div key={index} className="flex-1 text-center">{day}</div>
                    ))}
                  </div>

                  <div className="mt-4 text-center text-sm text-gray-600">
                    Total: {weeklyActivity.data.reduce((a, b) => a + b, 0)} nouvelles inscriptions
                  </div>
                </div>
              </div>

              {/* Catégories Stats */}
              {categories_stats.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Répartition par catégories</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categories_stats.map((category, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{category.count}</div>
                        <div className="text-sm text-gray-600 capitalize">{category.category || 'Sans catégorie'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeSection === 'cours' && (
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Liste des cours</h2>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                    {all_courses.length} cours
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {all_courses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-medium text-gray-900 truncate">{course.title}</h3>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          course.is_premium
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {course.is_premium ? 'Premium' : 'Gratuit'}
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 mb-3">Par {course.instructor?.name}</p>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.chapters_count} chapitres, {course.sections_count} sections</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{course.enrolled_users_count} inscrits</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Image className="w-4 h-4" />
                          <span>{course.medias_count} médias</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <span className="font-medium text-purple-600">
                          {course.price ? `${course.price}€` : 'Gratuit'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(course.created_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'instructeurs' && (
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <h2 className="text-lg font-semibold text-gray-900">Liste des instructeurs</h2>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      {filteredInstructors.length} instructeurs
                    </span>
                  </div>
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Instructeur
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cours
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Inscription
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredInstructors.map((instructor) => (
                      <tr key={instructor.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                              <GraduationCap className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{instructor.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">{instructor.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{instructor.courses_count}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {new Date(instructor.created_at).toLocaleDateString('fr-FR')}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'etudiants' && (
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <h2 className="text-lg font-semibold text-gray-900">Liste des étudiants</h2>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {filteredStudents.length} étudiants
                    </span>
                  </div>
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Étudiant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Inscription
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{student.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">{student.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {new Date(student.created_at).toLocaleDateString('fr-FR')}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'revenus' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Analyse des revenus par cours</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Cours
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Prix
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Inscrits
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Revenus estimés
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {revenue_stats.slice(0, 10).map((course, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <p className="font-medium text-gray-900">{course.course_title}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-900">{course.price}€</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-900">{course.enrolled_count}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-green-600">{course.estimated_revenue}€</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Inscriptions récentes</h3>
                <div className="space-y-3">
                  {recent_enrollments.slice(0, 10).map((enrollment, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{enrollment.user_name}</p>
                        <p className="text-sm text-gray-600">s'est inscrit à "{enrollment.course_title}"</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(enrollment.created_at).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
