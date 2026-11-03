<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Venue details</title>
</head>
<body>
    <h1>Venue details</h1>

    <dl>
        <dt>Room</dt>
        <dd>{{ $venue->venue_room }}</dd>
        <dt>Instructor</dt>
        <dd>{{ $venue->instructor_name }}</dd>
        <dt>Maximum seats</dt>
        <dd>{{ $venue->max_seats }}</dd>
    </dl>

    <p><a href="{{ route('venues.edit', $venue) }}">Edit venue</a></p>
    <p><a href="{{ route('venues.index') }}">Back to venues</a></p>
</body>
</html>
