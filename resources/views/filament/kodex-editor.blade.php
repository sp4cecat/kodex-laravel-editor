@php
    use Filament\Support\Facades\FilamentAsset;

    $statePath = $getStatePath();
    $isDisabled = $isDisabled();
@endphp

<x-dynamic-component :component="$getFieldWrapperView()" :field="$field">
    {{--
        Mounted the way Filament's own editors are: the Alpine component is loaded on
        demand (x-load), the state is entangled with Livewire, and wire:ignore keeps
        Livewire from touching the editor's DOM. The key changes when the field is
        enabled or disabled, so the editor is rebuilt in the right mode.
    --}}
    <div
        x-load
        x-load-src="{{ FilamentAsset::getAlpineComponentSrc('kodex-editor', \Kodex\Editor\Kodex::PACKAGE) }}"
        x-load-css="[@js(FilamentAsset::getStyleHref('kodex-editor', \Kodex\Editor\Kodex::PACKAGE))]"
        x-data="kodexEditor({ state: $wire.{{ $applyStateBindingModifiers("\$entangle('{$statePath}')") }}, config: @js($getEditorConfig()), disabled: @js($isDisabled) })"
        wire:ignore
        wire:key="{{ $getLivewireKey() }}.{{ substr(md5(serialize([$isDisabled])), 0, 64) }}"
        {{ $getExtraAttributeBag()->merge($getExtraAlpineAttributes(), escape: false)->class(['kodex-editor-field']) }}
    ></div>
</x-dynamic-component>
