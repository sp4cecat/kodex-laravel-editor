<?php

use Kodex\Editor\Http\Controllers\FontController;
use Kodex\Editor\Http\Controllers\PdfController;
use Kodex\Editor\Http\Controllers\UploadController;
use Illuminate\Support\Facades\Route;

Route::post('uploads', UploadController::class)
    ->middleware('throttle:'.config('kodex.uploads.throttle', '60,1'))
    ->name('uploads.store');

Route::get('fonts', FontController::class)->name('fonts.index');

Route::post('pdf', PdfController::class)
    ->middleware('throttle:'.config('kodex.pdf.throttle', '10,1'))
    ->name('pdf.store');
