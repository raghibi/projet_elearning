import React from "react";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition-shadow duration-300 relative max-w-sm">
      {course.image && (
        <img
          src={`/storage/${course.image}`}
          alt={course.title}
          className="w-full h-40 object-cover rounded mb-3"
        />
      )}

      {/* Badge Free ou Premium */}
      <span className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full shadow-lg
        ${course.is_premium ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white' : 'bg-green-500 text-white'}`}>
        {course.is_premium ? 'Premium' : 'Free'}
      </span>

      <h2 className="text-xl font-semibold mb-1">{course.title}</h2>

      <p className="text-gray-700 text-sm mb-2">
        {course.description.length > 100
          ? course.description.slice(0, 100) + "..."
          : course.description}
      </p>

      <p className="mt-2 font-bold text-purple-600 text-lg">
        {course.is_premium ? `${course.price} MAD` : "Gratuit"}
      </p>
    </div>
  );
}
