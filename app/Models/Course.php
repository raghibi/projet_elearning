<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'price',
        'is_premium',
        'category',
        'image',
    ];

    // Un cours appartient à un utilisateur (instructeur)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function usersenroll()
    {
    return $this->belongsToMany(User::class, 'course_user');
    }
    // Un cours a plusieurs chapitres
    public function chapters()
    {
        return $this->hasMany(Chapter::class);
    }
}
