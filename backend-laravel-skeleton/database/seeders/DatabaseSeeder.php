<?php
namespace Database\Seeders;
use App\Models\User; use App\Models\Review; use App\Models\InternshipOffer; use Illuminate\Database\Seeder; use Illuminate\Support\Facades\Hash;
class DatabaseSeeder extends Seeder { public function run(): void {
 $admin=User::firstOrCreate(['email'=>'admin@lawhouse.ma'],['name'=>'Administrateur LawHouse','password'=>Hash::make('admin123456'),'role'=>'admin']);
 $lawyers=[['name'=>'Mehdi Bennani','email'=>'mehdi@lawhouse.ma','specialty'=>'Droit des assurances','city'=>'Casablanca','experience_years'=>12,'available'=>true,'next_available_at'=>now()->addMinutes(25),'avatar_url'=>'https://images.unsplash.com/photo-1560250097-0b93528c311a'],['name'=>'Sara El Fassi','email'=>'sara@lawhouse.ma','specialty'=>'Droit de famille','city'=>'Rabat','experience_years'=>9,'available'=>false,'next_available_at'=>now()->addHours(2),'avatar_url'=>'https://images.unsplash.com/photo-1580489944761-15a19d654956'],['name'=>'Youssef Amrani','email'=>'youssef@lawhouse.ma','specialty'=>'Droit du travail','city'=>'Marrakech','experience_years'=>15,'available'=>true,'next_available_at'=>now()->addMinutes(10),'avatar_url'=>'https://images.unsplash.com/photo-1556157382-97eda2d62296']];
 foreach($lawyers as $l){ $u=User::firstOrCreate(['email'=>$l['email']],$l+['password'=>Hash::make('avocat123456'),'role'=>'avocat','bio'=>'Avocat inscrit au barreau, suivi sérieux des dossiers et conseils personnalisés.']); Review::firstOrCreate(['lawyer_id'=>$u->id,'comment'=>'Service professionnel et réponse claire.'],['client_id'=>null,'rating'=>5]); }
 InternshipOffer::firstOrCreate(['title'=>'Stage cabinet droit des assurances'],['city'=>'Casablanca','duration'=>'3 mois','description'=>'Recherche stagiaire motivé.','status'=>'open']);
 }}
