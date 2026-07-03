<?php

namespace App\Http\Controllers;

use App\Mail\ContactSubmissionMail;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'message' => 'required|string|min:10',
        ]);

        Contact::create($validated);

        try {
            Mail::to(config('mail.from.address'))
                ->send(new ContactSubmissionMail(
                    $validated['name'],
                    $validated['email'],
                    $validated['message'],
                ));
        } catch (\Throwable $e) {
            Log::warning('Contact mail failed to send', ['error' => $e->getMessage()]);
        }

        return response()->json(['success' => true]);
    }
}
