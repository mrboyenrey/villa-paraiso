<?php

use App\Models\Property;

$p = Property::where('reference', 'PH-001')->first();

if (! $p) {
    echo "NOT FOUND\n";

    return;
}

echo json_encode([
    'id' => $p->id,
    'slug' => $p->slug,
    'title' => $p->title,
    'type' => $p->property_type?->value,
    'status' => $p->status?->value,
    'price' => $p->price,
    'currency' => $p->currency,
    'area_sqm' => $p->area_sqm,
    'bedrooms' => $p->bedrooms,
    'bathrooms' => $p->bathrooms,
    'location' => $p->location,
    'link_type' => $p->link_type?->value,
    'external_url' => $p->external_url,
    'is_published' => $p->is_published,
    'brochure_path' => $p->brochure_path,
    'description_chars' => strlen((string) $p->description),
    'images' => $p->images()->count(),
    'cover' => $p->coverImage?->path,
    'public_url' => $p->publicUrl(),
], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), "\n";
