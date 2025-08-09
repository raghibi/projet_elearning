import React from 'react';
import { Inertia } from '@inertiajs/inertia';
import { Link } from '@inertiajs/inertia-react';

export default function Dashboard({ courses, user }) {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Bienvenue, {user.name}</h1>

      <h2 className="text-2xl font-semibold mb-4">Cours disponibles</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.length === 0 && <p>Aucun cours disponible pour le moment.</p>}

        {courses.map(course => (
          <div key={course.id} className="border rounded shadow p-4 hover:shadow-lg transition cursor-pointer" onClick={() => Inertia.visit(route('student.courses.show', course.id))}>
            <img src={course.image ? `/storage/${course.image}` : '/default-course.jpg'} alt={course.title} className="w-full h-40 object-cover rounded" />
            <h3 className="text-xl font-bold mt-2">{course.title}</h3>
            <p className="text-sm text-gray-600">{course.description.substring(0, 100)}...</p>
            <p className="mt-2 font-semibold">Prix : {course.price} €</p>
            <p className="text-sm text-gray-500 mt-1">Catégorie : {course.category || 'Non définie'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
