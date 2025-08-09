<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Section extends Model
{
    use HasFactory;

    protected $fillable = [
        'chapter_id',
        'title',
        'content',
    ];

    // Une section appartient à un chapitre
    public function chapter()
    {
        return $this->belongsTo(Chapter::class);
    }

    // Une section a plusieurs médias
    public function medias()
    {
        return $this->hasMany(Media::class);
    }
}
