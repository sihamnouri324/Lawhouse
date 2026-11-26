<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Appointment extends Model {protected $fillable=['client_id','lawyer_id','scheduled_at','status','notes']; protected $casts=['scheduled_at'=>'datetime'];}
