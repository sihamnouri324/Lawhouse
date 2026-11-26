<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class LawyerController extends Controller
{
    // Afficher tous les avocats
    public function index()
    {
        $lawyers = DB::table('lawyers')->get();
        return response()->json($lawyers);
    }

    // Afficher un avocat
    public function show($id)
    {
        $lawyer = DB::table('lawyers')->where('id', $id)->first();

        if (!$lawyer) {
            return response()->json(['message' => 'Avocat introuvable.'], 404);
        }

        return response()->json($lawyer);
    }

    // Ajouter un avocat
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'specialty' => 'nullable',
            'city' => 'nullable',
            'phone' => 'nullable',
            'email' => 'nullable|email',
            'description' => 'nullable'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Les informations sont incorrectes.',
                'errors' => $validator->errors()
            ], 422);
        }

        $id = DB::table('lawyers')->insertGetId([
            'name' => $request->name,
            'specialty' => $request->specialty,
            'city' => $request->city,
            'phone' => $request->phone,
            'email' => $request->email,
            'description' => $request->description,
            'created_at' => now(),
            'updated_at' => now()
        ]);

        $lawyer = DB::table('lawyers')->where('id', $id)->first();

        return response()->json([
            'message' => 'Avocat ajouté avec succès.',
            'lawyer' => $lawyer
        ], 201);
    }

    // Modifier un avocat
    public function update(Request $request, $id)
    {
        DB::table('lawyers')->where('id', $id)->update([
            'name' => $request->name,
            'specialty' => $request->specialty,
            'city' => $request->city,
            'phone' => $request->phone,
            'email' => $request->email,
            'description' => $request->description,
            'updated_at' => now()
        ]);

        return response()->json(['message' => 'Avocat modifié avec succès.']);
    }

    // Supprimer un avocat
    public function destroy($id)
    {
        DB::table('lawyers')->where('id', $id)->delete();
        return response()->json(['message' => 'Avocat supprimé avec succès.']);
    }
}
