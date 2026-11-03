<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Venues</title>
</head>
<body>
    <h1>Venues</h1>

    @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    <p><a href="{{ route('venues.create') }}">Add venue</a></p>

    @if ($venues->isEmpty())
        <p>No venues have been added.</p>
    @else
        <table>
            <thead>
                <tr>
                    <th>Room</th>
                    <th>Instructor</th>
                    <th>Maximum seats</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($venues as $venue)
                    <tr>
                        <td>{{ $venue->venue_room }}</td>
                        <td>{{ $venue->instructor_name }}</td>
                        <td>{{ $venue->max_seats }}</td>
                        <td>
                            <a href="{{ route('venues.show', $venue) }}">View</a>
                            <a href="{{ route('venues.edit', $venue) }}">Edit</a>
                            <form action="{{ route('venues.destroy', $venue) }}" method="POST" style="display:inline">
                                @csrf
                                @method('DELETE')
                                <button type="submit">Delete</button>
                            </form>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    @endif
</body>
</html>
