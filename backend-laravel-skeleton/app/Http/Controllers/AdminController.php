<?php
namespace App\Http\Controllers;
use App\Models\User; use App\Models\InternshipOffer; use App\Models\Appointment; use App\Models\NewsletterSubscriber; use Illuminate\Http\Request; use Illuminate\Support\Facades\Hash;
class AdminController extends Controller {
 public function stats(){ return ['clients'=>User::whereRole('client')->count(),'avocats'=>User::whereRole('avocat')->count(),'stagiaires'=>User::whereRole('stagiaire')->count(),'appointments'=>Appointment::count(),'stages'=>InternshipOffer::count(),'subscribers'=>NewsletterSubscriber::whereActive(true)->count()]; }
 public function users(){ return ['data'=>User::latest()->get()]; }
 public function storeLawyer(Request $request){ $data=$request->validate(['name'=>'required','email'=>'required|email|unique:users,email','phone'=>'nullable','city'=>'nullable','specialty'=>'required','experience_years'=>'nullable|integer','bio'=>'nullable','available'=>'boolean','next_available_at'=>'nullable|date','avatar_url'=>'nullable|url']); $user=User::create($data+['role'=>'avocat','password'=>Hash::make('avocat123')]); return response()->json(['message'=>'Avocat ajouté. Mot de passe provisoire: avocat123','user'=>$user],201); }
 public function updateLawyer(Request $request, User $user){ abort_unless($user->role==='avocat',404); $data=$request->validate(['name'=>'sometimes','phone'=>'nullable','city'=>'nullable','specialty'=>'nullable','experience_years'=>'nullable|integer','bio'=>'nullable','available'=>'boolean','next_available_at'=>'nullable|date','avatar_url'=>'nullable|url']); $user->update($data); return ['message'=>'Avocat modifié','user'=>$user]; }
 public function destroyUser(User $user){ abort_if($user->role==='admin',403,'Impossible de supprimer admin'); $user->delete(); return ['message'=>'Supprimé']; }
 public function storeInternship(Request $request){ $data=$request->validate(['lawyer_id'=>'nullable|exists:users,id','title'=>'required','city'=>'nullable','duration'=>'nullable','description'=>'nullable','status'=>'required|in:open,closed']); $offer=InternshipOffer::create($data); return response()->json(['message'=>'Offre ajoutée','offer'=>$offer],201); }
 public function deleteInternship(InternshipOffer $offer){ $offer->delete(); return ['message'=>'Offre supprimée']; }
}
