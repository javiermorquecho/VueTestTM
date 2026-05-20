<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HireLatam - Laravel 12 with Vue 3</title>
    @vite(['resources/css/app.css', 'resources/js/dsc.ts'])
</head>

<body class="bg-gray-50 text-gray-900 antialiased">
    <div
        id="dsc"
        data-component="daily-schedule"
        data-user-name="{{ auth()->id() }}"
        data-date="{{ now()->format('Y-m-d') }}"
        data-url="{{ route('api.schedule-daily') }}">
    </div>
</body>

</html>