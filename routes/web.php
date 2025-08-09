<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\StudentCourseController;
use App\Http\Controllers\AdminDashboardController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/studentDashboard', [StudentCourseController::class,'dashboard'])->name('student.dashboard');

    Route::get('/payment/{course}', function($course){
    return inertia::render('student/payment', [
        'course' => $course,
    ]);
    })->name('payment.show');
    // routes/web.php
    Route::get('/courses/{course}/enroll', [StudentCourseController::class, 'enroll'])->name('courses.enroll');
    Route::get('/courses/{course}', [StudentCourseController::class, 'show'])->name('course.show');
});

Route::middleware(['auth', 'verified'])->group(function () {

    // Route du dashboard instructeur
    Route::get('/instructorDashboard', [CourseController::class,'index'])->name('instructor.dashboard');

    // Route page création cours
    Route::get('/instructor/courses/create',[CourseController::class,'create'])->name('instructor.courses.create');
    Route::post('/instructor/courses', [CourseController::class, 'store'])->name('instructor.courses.store');

});

Route::middleware('auth')->group(function () {
    Route::get('/adminDashboard',[AdminDashboardController::class, 'index'])->name('admin.dashboard');
      Route::get('/courses', [AdminDashboardController::class, 'courses'])->name('courses');
    Route::get('/users', [AdminDashboardController::class, 'users'])->name('users');
    Route::get('/analytics', [AdminDashboardController::class, 'analytics'])->name('analytics');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

require __DIR__.'/auth.php';
