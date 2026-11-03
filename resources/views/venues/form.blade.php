<form action="{{ $action }}" method="POST">
    @csrf
    @if ($method !== 'POST')
        @method($method)
    @endif

    <div>
        <label for="venue_room">Room</label>
        <input id="venue_room" name="venue_room" type="text" value="{{ old('venue_room', $venue?->venue_room) }}" required maxlength="255">
        @error('venue_room')
            <p>{{ $message }}</p>
        @enderror
    </div>

    <div>
        <label for="instructor_name">Instructor name</label>
        <input id="instructor_name" name="instructor_name" type="text" value="{{ old('instructor_name', $venue?->instructor_name) }}" required maxlength="255">
        @error('instructor_name')
            <p>{{ $message }}</p>
        @enderror
    </div>

    <div>
        <label for="max_seats">Maximum seats</label>
        <input id="max_seats" name="max_seats" type="number" value="{{ old('max_seats', $venue?->max_seats) }}" required min="1">
        @error('max_seats')
            <p>{{ $message }}</p>
        @enderror
    </div>

    <button type="submit">Save venue</button>
</form>
