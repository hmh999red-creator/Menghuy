<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>New portfolio contact</title>
</head>
<body style="font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; padding: 24px;">
    <h2 style="border-bottom: 1px solid #ddd; padding-bottom: 12px;">New portfolio contact</h2>

    <p><strong>From:</strong> {{ $senderName }} &lt;{{ $senderEmail }}&gt;</p>

    <p><strong>Message:</strong></p>
    <div style="background: #f9f9f9; border-left: 4px solid #ccc; padding: 12px 16px;">
        {!! nl2br(e($senderMessage)) !!}
    </div>
</body>
</html>
