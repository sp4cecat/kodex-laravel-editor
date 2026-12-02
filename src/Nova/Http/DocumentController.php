<?php

declare(strict_types=1);

namespace Kodex\Editor\Nova\Http;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Kodex\Editor\Documents\Document;
use Kodex\Editor\Http\Controllers\AssetController;
use Kodex\Editor\Kodex;
use Kodex\Editor\Nova\KodexDocuments;
use Kodex\Editor\Rules\KodexContent;

/** JSON API behind the Kodex Documents tool. */
final class DocumentController
{
    /** The list, plus what the page needs to start the editor. */
    public function index(): JsonResponse
    {
        if (! Schema::hasTable((new Document)->getTable())) {
            return response()->json(['installed' => false, 'documents' => [], 'editor' => null]);
        }

        return response()->json([
            'installed' => true,
            'documents' => Document::query()->orderByDesc('updated_at')->get()->map(fn (Document $d) => $this->summary($d))->all(),
            'editor' => $this->editor(),
        ]);
    }

    public function show(Document $document): JsonResponse
    {
        return response()->json(['document' => $this->full($document), 'editor' => $this->editor($document->title)]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $document = Document::create([
            'title' => $data['title'],
            'slug' => Document::uniqueSlug($data['slug'] ?: $data['title']),
            'body' => $data['body'] ?? '',
        ]);

        return response()->json(['document' => $this->full($document)], 201);
    }

    public function update(Request $request, Document $document): JsonResponse
    {
        $data = $this->validated($request, $document);
        $document->update([
            'title' => $data['title'],
            'slug' => $data['slug'] ? Str::slug($data['slug']) : Document::uniqueSlug($data['title'], $document->id),
            'body' => $data['body'] ?? '',
        ]);

        return response()->json(['document' => $this->full($document->refresh())]);
    }

    public function destroy(Document $document): JsonResponse
    {
        try {
            $document->delete();
        } catch (QueryException) {
            return response()->json(['message' => __('The document could not be deleted.')], 409);
        }

        return response()->json(null, 204);
    }

    /** @return array{title: string, slug: ?string, body: ?string} */
    private function validated(Request $request, ?Document $document = null): array
    {
        $request->merge(['slug' => Str::slug((string) $request->input('slug'))]);

        return $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:200', Rule::unique((new Document)->getTable(), 'slug')->ignore($document?->id)],
            'body' => ['nullable', 'string', new KodexContent],
        ]);
    }

    /** @return array<string, mixed> */
    private function summary(Document $document): array
    {
        return [
            'id' => $document->id,
            'title' => $document->title,
            'slug' => $document->slug,
            'excerpt' => Str::limit(trim((string) preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags((string) $document->body), ENT_QUOTES | ENT_HTML5))), 140),
            'updatedAt' => $document->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    private function full(Document $document): array
    {
        return $this->summary($document) + ['body' => (string) $document->body];
    }

    /** @return array<string, mixed> */
    private function editor(?string $title = null): array
    {
        $config = Kodex::config(array_merge(
            ['upload' => ['directory' => 'documents']],
            KodexDocuments::$editorOptions,
            $title ? ['documentTitle' => $title] : [],
        ));
        $config['chunks'] = null;

        return [
            'config' => $config,
            'module' => AssetController::url('kodex.js'),
            'styles' => AssetController::url('kodex.css'),
        ];
    }
}
