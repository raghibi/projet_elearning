<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Course;
use App\Models\Chapter;
use App\Models\Section;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;



class CourseController extends Controller
{
     public function index(){
        $courses = Auth::user()->courses()->latest()->get();

         return Inertia::render('instructor/dashboard', [
        'courses' => $courses,
    ]);
     }
    public function create(){
       return  inertia::render('instructor/course/create');
    }

    public function store(Request $request)
{
    $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'required|string',
        'price' => 'required|numeric|min:0',
        'is_premium' => 'required|boolean',
        'category' => 'nullable|string|max:255',
        'image' => 'nullable|image|max:2048',

        'chapters' => 'required|array|min:1',
        'chapters.*.title' => 'required|string|max:255',
        'chapters.*.description' => 'nullable|string',
        'chapters.*.sections' => 'required|array|min:1',

        'chapters.*.sections.*.title' => 'required|string|max:255',
        'chapters.*.sections.*.content' => 'required|string',

        'chapters.*.sections.*.medias' => 'nullable|array',
        'chapters.*.sections.*.medias.*.type' => 'required|string|in:image,video',
        'chapters.*.sections.*.medias.*.file' => 'nullable|file|max:10240',
    ]);

    DB::beginTransaction();

    try {
        $course = Auth::user()->courses()->create([
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'price' => $request->input('price'),
            'is_premium' => $request->boolean('is_premium'),
            'category' => $request->input('category'),
            'image' => $request->hasFile('image') ? $request->file('image')->store('courses', 'public') : null,
        ]);

        foreach ($request->input('chapters') as $ci => $chapterData) {
            $chapter = $course->chapters()->create([
                'title' => $chapterData['title'],
                'description' => $chapterData['description'] ?? null,
            ]);

            foreach ($chapterData['sections'] as $si => $sectionData) {
                $section = $chapter->sections()->create([
                    'title' => $sectionData['title'],
                    'content' => $sectionData['content'],
                ]);

                foreach ($sectionData['medias'] ?? [] as $mi => $mediaData) {
                    $fileKey = "chapters.$ci.sections.$si.medias.$mi.file";
                    $uploadedFile = $request->file($fileKey);

                    $mediaPath = $uploadedFile ? $uploadedFile->store('medias', 'public') : null;

                    $section->medias()->create([
                        'type' => $mediaData['type'],
                        'path' => $mediaPath,
                    ]);
                }
            }
        }

        DB::commit();

        return redirect()->route('instructor.dashboard')->with('success', 'Cours créé avec succès.');
    } catch (\Exception $e) {
        DB::rollBack();
        return back()->withErrors(['error' => 'Erreur lors de la création du cours : ' . $e->getMessage()]);
    }
}
}
