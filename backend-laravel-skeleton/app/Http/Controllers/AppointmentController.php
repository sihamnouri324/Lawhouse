<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class AppointmentController extends Controller
{
    // Afficher tous les rendez-vous
    public function index()
    {
        $appointments = DB::table('appointments')->get();
        return response()->json($appointments);
    }

    // Ajouter un rendez-vous
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'lawyer_id' => 'required',
            'client_name' => 'required',
            'client_email' => 'nullable|email',
            'client_phone' => 'nullable',
            'date' => 'required',
            'message' => 'nullable'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Les informations sont incorrectes.',
                'errors' => $validator->errors()
            ], 422);
        }

        DB::table('appointments')->insert([
            'lawyer_id' => $request->lawyer_id,
            'client_name' => $request->client_name,
            'client_email' => $request->client_email,
            'client_phone' => $request->client_phone,
            'date' => $request->date,
            'message' => $request->message,
            'status' => 'pending',
            'created_at' => now(),
            'updated_at' => now()
        ]);

        return response()->json(['message' => 'Rendez-vous ajouté avec succès.'], 201);
    }

    // Supprimer un rendez-vous
    public function destroy($id)
    {
        DB::table('appointments')->where('id', $id)->delete();
        return response()->json(['message' => 'Rendez-vous supprimé avec succès.']);
    }
}
