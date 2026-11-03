<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Edit venue</title>
</head>
<body>
    <h1>Edit venue</h1>

    @include('venues.form', [
        'action' => route('venues.update', $venue),
        'method' => 'PUT',
        'venue' => $venue,
    ])

    <p><a href="{{ route('venues.index') }}">Back to venues</a></p>
</body>
</html>
