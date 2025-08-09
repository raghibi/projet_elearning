<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'section_id',
        'type', // 'image' ou 'video'
        'path',
    ];

    // Un média appartient à une section
    public function section()
    {
        return $this->belongsTo(Section::class);
    }
}
