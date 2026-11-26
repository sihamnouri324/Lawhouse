<?php
namespace App\Http\Controllers;
use App\Models\NewsletterSubscriber; use Illuminate\Http\Request;
class NewsletterController extends Controller { public function subscribe(Request $request){ $data=$request->validate(['email'=>'required|email']); NewsletterSubscriber::updateOrCreate(['email'=>$data['email']],['active'=>true]); return ['message'=>'Vous êtes abonné. Les nouveautés vous seront envoyées par email.']; }}
