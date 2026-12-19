<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    public function index()
    {
        return LivreResource::collection(Livre::all());
    }

    public function show(int $id): JsonResponse|LivreResource
    {
        $livre = Livre::find($id);

        if (! $livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        return new LivreResource($livre);
    }

    public function store(Request $request)
    {
        //
    }

    public function update(Request $request, int $id)
    {
        //
    }

    public function destroy(int $id)
    {
        //
    }
}