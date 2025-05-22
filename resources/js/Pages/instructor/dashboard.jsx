import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
  LayoutDashboard,
  BookOpen,
  User,
  LogOut,
  Pencil,
  PlusCircle,
} from 'lucide-react';

export default function Dashboard() {
  const { auth } = usePage().props;
  const user = auth?.user;

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">

      {/* Sidebar mauve */}
      <aside className="w-64 bg-purple-700 text-white p-6 hidden md:block">
        <h1 className="text-2xl font-extrabold mb-10">Learnify</h1>
        <nav className="space-y-4">
          <Link
            href="/instructor/dashboard"
            className="flex items-center gap-3 font-semibold hover:text-yellow-300"
          >
            <LayoutDashboard className="w-5 h-5" />
            Tableau de bord
          </Link>
          <Link
            href="/instructor/courses"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <BookOpen className="w-5 h-5" />
            Mes cours
          </Link>
          <Link
            href="/instructor/profile/edit"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <User className="w-5 h-5" />
            Profil
          </Link>
          <a href={route('logout')}>
          <button  className="flex items-center gap-3 hover:text-red-300 mt-10">
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </a>

        </nav>
      </aside>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <span className="text-lg font-medium text-purple-700">Tableau de bord</span>
          <div className="text-sm text-gray-500">
            Bonjour, <span className="font-semibold text-purple-800">{user?.name}</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Bienvenue, {user?.name ?? 'Instructeur'}
              </h2>
              <p className="text-gray-600">Gérez vos cours et votre profil ici.</p>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-purple-700 text-purple-700 rounded-full hover:bg-purple-50 transition"
              >
                <Pencil className="w-4 h-4" />
                Modifier le profil
              </Link>
              <a
                href={route('instructor.courses.create')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700 text-white rounded-full hover:bg-purple-800 transition"
              >
                <PlusCircle className="w-5 h-5" />
                Ajouter un cours
              </a>
            </div>
          </div>

          {/* Statistiques */}
          <section className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Statistiques</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="text-sm text-gray-600">Total des cours</h4>
                <p className="text-2xl font-bold text-purple-700">5</p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="text-sm text-gray-600">Étudiants inscrits</h4>
                <p className="text-2xl font-bold text-purple-700">132</p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="text-sm text-gray-600">Évaluations moyennes</h4>
                <p className="text-2xl font-bold text-purple-700">4.8 ★</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
