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

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'titre'    => 'required|string|max:255',
            'auteur'   => 'required|string|max:150',
            'prix'     => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre = Livre::create($data);

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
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