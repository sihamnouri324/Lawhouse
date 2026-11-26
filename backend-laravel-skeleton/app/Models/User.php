<?php
namespace App\Models;


use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
class User extends Authenticatable {
 use HasApiTokens, Notifiable;
 protected $fillable=['name','email','password','role','phone','city','bio','specialty','experience_years','available','next_available_at','avatar_url','subscription_plan','subscription_status'];
 protected $hidden=['password','remember_token'];
 protected $casts=['available'=>'boolean','next_available_at'=>'datetime'];
 public function reviews(){return $this->hasMany(Review::class,'lawyer_id');}
 public function appointments(){return $this->hasMany(Appointment::class,'client_id');}
}
