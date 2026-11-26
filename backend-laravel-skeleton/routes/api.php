<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LawyerController;
use App\Http\Controllers\AppointmentController;
use Illuminate\Http\Request;

// Connexion et inscription
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

// Avocats
Route::get('/lawyers', [LawyerController::class, 'index']);
Route::get('/lawyers/{id}', [LawyerController::class, 'show']);
Route::post('/lawyers', [LawyerController::class, 'store']);
Route::put('/lawyers/{id}', [LawyerController::class, 'update']);
Route::delete('/lawyers/{id}', [LawyerController::class, 'destroy']);

// Rendez-vous
Route::get('/appointments', [AppointmentController::class, 'index']);
Route::post('/appointments', [AppointmentController::class, 'store']);
Route::delete('/appointments/{id}', [AppointmentController::class, 'destroy']);

// Route pour récupérer les informations de l'utilisateur connecté
Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    return response()->json([
        'user' => $request->user(),
    ]);
});