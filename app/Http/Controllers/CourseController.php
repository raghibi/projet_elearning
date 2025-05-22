<?php

namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Course;
use App\Models\Chapter;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CourseController extends Controller
{
    public function create(){
       return  inertia::render('instructor/course/create');
    }
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('courses', 'public');
        }

        Auth::user()->courses()->create($data);

        return redirect()->route('instructor.dashboard')->with('success', 'Cours créé avec succès.');
    }
}
