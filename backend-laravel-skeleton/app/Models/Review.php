<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Review extends Model {protected $fillable=['lawyer_id','client_id','rating','comment']; public function client(){return $this->belongsTo(User::class,'client_id');}}
