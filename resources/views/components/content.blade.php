@if ($styles->isNotEmpty())
@if ($stylesMode === 'stack')
@push($stack)
{{ $styles }}
@endpush
@else
{{ $styles }}
@endif
@endif
<div {{ $attributes->class(['kodex-content', $bodyClass => $bodyClass !== '']) }}>{{ $content }}</div>
