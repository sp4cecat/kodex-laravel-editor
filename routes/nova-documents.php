<?php

use Illuminate\Support\Facades\Route;
use Kodex\Editor\Nova\Http\DocumentController;

// JSON API of the Kodex Documents tool, under nova-vendor/kodex-documents.
Route::get('/', [DocumentController::class, 'index']);
Route::post('/', [DocumentController::class, 'store']);
Route::get('/{document}', [DocumentController::class, 'show'])->whereNumber('document');
Route::put('/{document}', [DocumentController::class, 'update'])->whereNumber('document');
Route::delete('/{document}', [DocumentController::class, 'destroy'])->whereNumber('document');
