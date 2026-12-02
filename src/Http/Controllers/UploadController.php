<?php

declare(strict_types=1);

namespace Kodex\Editor\Http\Controllers;

use Kodex\Editor\Uploads\ImageInspector;
use Kodex\Editor\Uploads\InvalidUploadPolicy;
use Kodex\Editor\Uploads\UploadPolicy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * POST {prefix}/uploads — multipart, fields "file" and "policy".
 * Answers { "url": "...", "width": n, "height": n }.
 */
final class UploadController
{
    public function __invoke(Request $request, ImageInspector $inspector): JsonResponse
    {
        try {
            $policy = UploadPolicy::verify($request->input('policy'));
        } catch (InvalidUploadPolicy $e) {
            return response()->json(['message' => $e->getMessage()], 403);
        }

        if (! $policy->belongsTo($request->user()?->getAuthIdentifier())) {
            return response()->json(['message' => 'The upload policy is not valid.'], 403);
        }

        $request->validate([
            'file' => ['required', 'file', 'max:'.$policy->maxKb],
        ], [
            'file.max' => 'The file is larger than the '.self::readableSize($policy->maxKb).' limit.',
            'file.uploaded' => 'The file could not be uploaded. It may be larger than the server accepts.',
        ]);

        $file = $request->file('file');

        if (! $file->isValid()) {
            throw ValidationException::withMessages(['file' => ['The file could not be uploaded.']]);
        }

        $image = $inspector->inspect($file->getRealPath(), $policy->mimes, (int) config('kodex.uploads.max_dimension', 12000));

        if (is_string($image)) {
            throw ValidationException::withMessages(['file' => [$image]]);
        }

        // A random name with the extension of the detected type: nothing of the client's file name survives.
        $name = Str::lower(Str::random(40)).'.'.$image->extension;
        $path = Storage::disk($policy->disk)->putFileAs($policy->directory, $file, $name);

        if ($path === false) {
            return response()->json(['message' => 'The file could not be stored.'], 500);
        }

        return response()->json([
            'url' => Storage::disk($policy->disk)->url($path),
            'width' => $image->width,
            'height' => $image->height,
        ], 201);
    }

    private static function readableSize(int $kilobytes): string
    {
        return $kilobytes >= 1024 ? rtrim(rtrim(number_format($kilobytes / 1024, 1), '0'), '.').' MB' : $kilobytes.' KB';
    }
}
