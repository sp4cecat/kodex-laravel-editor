<!DOCTYPE html>
<html lang="{{ $lang }}">
<head>
<meta charset="utf-8">
@if ($csp !== '')
<meta http-equiv="Content-Security-Policy" content="{{ $csp }}">
@endif
@if ($base !== '')
<base href="{{ $base }}">
@endif
<title>{{ $title }}</title>
<style>
html, body { margin: 0; padding: 0; }
{{ $pageCss }}
</style>
@foreach ($stylesheets as $stylesheet)
<link rel="stylesheet" href="{{ $stylesheet }}">
@endforeach
{{ $styles }}
</head>
<body>
<x-kodex::content :html="$html" clean :body-class="$bodyClass" />
</body>
</html>
