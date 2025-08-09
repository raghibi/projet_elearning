<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Course;
use Illuminate\Support\Facades\Auth;

class StudentCourseController extends Controller
{
    // Afficher tous les cours disponibles pour l'étudiant
     public function dashboard()
    {
        // Exemple 1 : afficher tous les cours (tu peux filtrer autrement si tu as des inscriptions)
        $courses = Course::with('user')->latest()->get();

        // Exemple 2 : si tu as une table pivot inscriptions (user_course),
        // tu pourrais récupérer les cours auxquels l'utilisateur est inscrit
        //$courses = Auth::user()->enrolledCourses()->with('instructor')->get();

        return Inertia::render('student/dashboard', [
            'courses' => $courses,
            'user' => Auth::user(),
        ]);
    }

    // S'inscrire à un cours gratuit
    public function enroll(Course $course)
    {
        $user = Auth::user();
        // Vérifier si l'utilisateur est déjà inscrit
        if ($user->coursesenrolled()->where('course_id', $course->id)->exists()) {
            return redirect()->route('course.show', $course->id);
        }
        // S'inscrire
        $user->coursesenrolled()->attach($course->id);

        return redirect()->route('course.show', $course->id)
                         ->with('success', 'Inscription réussie !');
    }

    // Afficher les détails d'un cours (si inscrit)
    public function show(Course $course)
    {
        $user = Auth::user();

        // Vérifier si l'utilisateur est inscrit au cours
       // if (!$user->coursesenrolled()->where('course_id', $course->id)->exists()) {
            //return redirect()->route('course.show',$course->id)
                             //->with('error', 'Vous n’êtes pas inscrit à ce cours.');
        //}

        if($course->is_premium==0)

       { $course = Course::with('chapters.sections.medias')->find($course->id);


        return Inertia::render('student/course/show', [
            'course' => $course
        ]);
    }
}
}
