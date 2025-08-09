<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Course;
use App\Models\Chapter;
use App\Models\Section;
use App\Models\Media;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function index()
    {
        // Statistiques générales
        $stats = [
            'total_courses' => Course::count(),
            'total_chapters' => Chapter::count(),
            'total_sections' => Section::count(),
            'total_medias' => Media::count(),
            'total_users' => User::count(),
            'total_instructors' => User::whereHas('courses')->count(),
            'premium_courses' => Course::where('is_premium', true)->count(),
            'free_courses' => Course::where('is_premium', false)->count(),
        ];

        // Cours récents avec toutes leurs relations
        $recent_courses = Course::with([
            'user:id,name,email',
            'chapters' => function($query) {
                $query->withCount('sections');
            },
            'usersenroll:id,name,email'
        ])
        ->withCount(['chapters', 'usersenroll'])
        ->latest()
        ->take(10)
        ->get()
        ->map(function($course) {
            return [
                'id' => $course->id,
                'title' => $course->title,
                'description' => $course->description,
                'price' => $course->price,
                'is_premium' => $course->is_premium,
                'category' => $course->category,
                'image' => $course->image,
                'created_at' => $course->created_at,
                'instructor' => $course->user,
                'chapters_count' => $course->chapters_count,
                'sections_count' => $course->chapters->sum('sections_count'),
                'enrolled_users_count' => $course->usersenroll_count,
                'enrolled_users' => $course->usersenroll,
            ];
        });

        // Tous les cours avec données complètes
        $all_courses = Course::with([
            'user:id,name,email',
            'chapters.sections.medias',
            'usersenroll:id,name,email'
        ])
        ->withCount(['chapters', 'usersenroll'])
        ->get()
        ->map(function($course) {
            $total_sections = $course->chapters->sum(function($chapter) {
                return $chapter->sections->count();
            });

            $total_medias = $course->chapters->sum(function($chapter) {
                return $chapter->sections->sum(function($section) {
                    return $section->medias->count();
                });
            });

            return [
                'id' => $course->id,
                'title' => $course->title,
                'description' => $course->description,
                'price' => $course->price,
                'is_premium' => $course->is_premium,
                'category' => $course->category,
                'image' => $course->image,
                'created_at' => $course->created_at,
                'updated_at' => $course->updated_at,
                'instructor' => $course->user,
                'chapters_count' => $course->chapters->count(),
                'sections_count' => $total_sections,
                'medias_count' => $total_medias,
                'enrolled_users_count' => $course->usersenroll->count(),
                'enrolled_users' => $course->usersenroll,
                'chapters' => $course->chapters->map(function($chapter) {
                    return [
                        'id' => $chapter->id,
                        'title' => $chapter->title,
                        'description' => $chapter->description,
                        'sections_count' => $chapter->sections->count(),
                        'sections' => $chapter->sections->map(function($section) {
                            return [
                                'id' => $section->id,
                                'title' => $section->title,
                                'content' => $section->content,
                                'medias_count' => $section->medias->count(),
                                'medias' => $section->medias->map(function($media) {
                                    return [
                                        'id' => $media->id,
                                        'type' => $media->type,
                                        'path' => $media->path,
                                        'created_at' => $media->created_at,
                                    ];
                                }),
                            ];
                        }),
                    ];
                }),
            ];
        });

        // Tous les utilisateurs avec leurs cours
        $all_users = User::with(['courses' => function($query) {
            $query->withCount(['chapters', 'usersenroll']);
        }])
        ->withCount('courses')
        ->get()
        ->map(function($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'created_at' => $user->created_at,
                'courses_count' => $user->courses_count,
                'is_instructor' => $user->courses_count > 0,
                'courses' => $user->courses->map(function($course) {
                    return [
                        'id' => $course->id,
                        'title' => $course->title,
                        'price' => $course->price,
                        'is_premium' => $course->is_premium,
                        'chapters_count' => $course->chapters_count,
                        'enrolled_count' => $course->usersenroll_count,
                        'created_at' => $course->created_at,
                    ];
                }),
            ];
        });

        // Statistiques par catégorie
        $categories_stats = Course::select('category', DB::raw('count(*) as count'))
            ->whereNotNull('category')
            ->groupBy('category')
            ->get();

        // Revenus par cours (approximatif basé sur les inscriptions)
        $revenue_stats = Course::with('usersenroll')
            ->get()
            ->map(function($course) {
                return [
                    'course_id' => $course->id,
                    'course_title' => $course->title,
                    'price' => $course->price,
                    'enrolled_count' => $course->usersenroll->count(),
                    'estimated_revenue' => $course->price * $course->usersenroll->count(),
                ];
            })
            ->sortByDesc('estimated_revenue')
            ->values();

        // Activité récente (dernières inscriptions)
        $recent_enrollments = DB::table('course_user')
            ->join('courses', 'course_user.course_id', '=', 'courses.id')
            ->join('users', 'course_user.user_id', '=', 'users.id')
            ->select([
                'courses.id as course_id',
                'courses.title as course_title',
                'users.id as user_id',
                'users.name as user_name',
                'users.email as user_email',
                'course_user.created_at'
            ])
            ->orderBy('course_user.created_at', 'desc')
            ->take(20)
            ->get();

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'recent_courses' => $recent_courses,
            'all_courses' => $all_courses,
            'all_users' => $all_users,
            'categories_stats' => $categories_stats,
            'revenue_stats' => $revenue_stats,
            'recent_enrollments' => $recent_enrollments,
        ]);
    }

    // Méthodes additionnelles pour des vues spécifiques si nécessaire

    public function courses()
    {
        $courses = Course::with([
            'user:id,name,email',
            'chapters.sections.medias',
            'usersenroll'
        ])->paginate(20);

        return Inertia::render('admin/courses', [
            'courses' => $courses
        ]);
    }

    public function users()
    {
        $users = User::with(['courses'])
            ->withCount('courses')
            ->paginate(20);

        return Inertia::render('admin/users', [
            'users' => $users
        ]);
    }

    public function analytics()
    {
        // Données analytiques détaillées
        $monthly_stats = Course::select(
            DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
            DB::raw('count(*) as courses_count')
        )
        ->groupBy('month')
        ->orderBy('month')
        ->get();

        $enrollment_stats = DB::table('course_user')
            ->select(
                DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
                DB::raw('count(*) as enrollments_count')
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return Inertia::render('admin/analytics', [
            'monthly_stats' => $monthly_stats,
            'enrollment_stats' => $enrollment_stats,
        ]);
    }
}
