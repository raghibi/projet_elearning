import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Menu, X, Home, Book, BarChart2, LogOut } from 'lucide-react';

export default function InstructorDashboard({ user }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Tableau de bord', href: '/instructor/dashboard', icon: Home },
    { name: 'Mes cours', href: '/instructor/courses', icon: Book },
    { name: 'Statistiques', href: '/instructor/stats', icon: BarChart2 },
    { name: 'Déconnexion', href: '/logout', icon: LogOut },
  ];

  return (
    <>
      <Head title="Dashboard Instructeur" />
      <div className="min-h-screen flex bg-white text-gray-900 font-sans">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r shadow-sm transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <span className="text-2xl font-bold text-purple-700">Learnify</span>
            <button className="md:hidden text-purple-700" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="mt-4 flex flex-col gap-2 px-4">
            {navigation.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2 text-gray-700 rounded-lg hover:bg-purple-100 hover:text-purple-800 transition"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen ml-0 md:ml-64">
          {/* Navbar */}
          <header className="sticky top-0 bg-white border-b shadow-sm z-10 px-4 py-3 flex items-center justify-between md:justify-end">
            <button className="md:hidden text-purple-700" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <span className="hidden md:block font-semibold text-purple-700 mr-6">Bonjour, {user?.name || 'Instructeur'}</span>
          </header>

          {/* Content */}
          <main className="flex-1 p-6 bg-gray-50">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Bienvenue sur votre tableau de bord</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-lg font-semibold text-purple-700 mb-2">Nombre de cours</h2>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
              <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-lg font-semibold text-purple-700 mb-2">Étudiants inscrits</h2>
                <p className="text-3xl font-bold text-gray-900">340</p>
              </div>
              <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-lg font-semibold text-purple-700 mb-2">Cours en attente</h2>
                <p className="text-3xl font-bold text-gray-900">2</p>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-gray-100 border-t py-4 px-6 text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} Learnify. Tous droits réservés.
          </footer>
        </div>
      </div>
    </>
  );
}
