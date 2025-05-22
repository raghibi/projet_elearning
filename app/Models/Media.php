<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'chapter_id',
        'type',  // 'image' ou 'video'
        'url',
    ];

    public function chapter()
    {
        return $this->belongsTo(Chapter::class);
    }
}
