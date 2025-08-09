<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Chapter extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        'title',
        'description',
    ];

    // Un chapitre appartient à un cours
    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    // Un chapitre a plusieurs sections
    public function sections()
    {
        return $this->hasMany(Section::class);
    }
}
