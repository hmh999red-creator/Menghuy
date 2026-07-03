<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\ProjectController;
use App\Mail\ContactSubmissionMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;

Route::get('/projects', [ProjectController::class, 'index']);
Route::post('/contact', [ContactController::class, 'store']);

// DEV ONLY — delete after verifying email delivery
Route::get('/test-mail', function () {
    try {
        Mail::to(config('mail.from.address'))
            ->send(new ContactSubmissionMail(
                'Test User',
                'test@example.com',
                "This is a test message.\nSent from the /api/test-mail route.",
            ));

        return response()->json(['sent' => true]);
    } catch (\Throwable $e) {
        return response()->json(['error' => $e->getMessage()], 500);
    }
});
