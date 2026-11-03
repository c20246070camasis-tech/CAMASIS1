<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Add venue</title>
</head>
<body>
    <h1>Add venue</h1>

    @include('venues.form', [
        'action' => route('venues.store'),
        'method' => 'POST',
        'venue' => null,
    ])

    <p><a href="{{ route('venues.index') }}">Back to venues</a></p>
</body>
</html>
