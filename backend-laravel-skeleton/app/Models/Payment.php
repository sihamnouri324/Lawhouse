<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Payment extends Model {protected $fillable=['user_id','plan','amount','currency','provider','provider_payment_id','status'];}
