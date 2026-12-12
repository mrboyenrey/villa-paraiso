<?php

use App\Models\Property;
use Illuminate\Support\Facades\Storage;

$p = Property::where('reference', 'PH-001')->firstOrFail();

$description = <<<'TXT'
Set within Andalusian Gardens, less than a minute's walk from the main entrance of Puente Romano Hotel, Penthouse Hibiscus brings together three things that rarely come together on Marbella's Golden Mile: an apartment with generous space, sea views and the life of the resort on the doorstep.

This three-bedroom duplex penthouse has a total stated area of 257 m² including 57 m² of terrace. It faces southeast with an almost southerly aspect, bringing tremendous light into the property all day, and it looks out to the sea over the Puente Romano tennis courts.

The main level centres on an open-plan living and dining area and a spacious kitchen with its own semi-island connected — a layout that works equally well for family life and for entertaining. Upstairs, a private terrace connects directly to the master bedroom, giving the principal suite outdoor space of its own, apart from the rest of the home.

The penthouse also includes a large private storage room and a generous parking space in the communal garage. Built in 1992 to a design by Melvin Villarroel.

Andalusian Gardens is part of the first phase of Marina Puente Romano, an established beachfront community set among landscaped Mediterranean gardens, with La Plaza, more than 20 restaurants and bars, and the tennis club with eight clay and eight padel courts on the doorstep.

Full gallery, film and brochure: https://penthousehibiscus.com
TXT;

$brochureName = 'penthouse-hibiscus-brochure.pdf';
$brochurePath = "brochures/{$p->id}/{$brochureName}";
$absolute = Storage::disk('public')->path($brochurePath);

$hasBrochure = is_file($absolute) && filesize($absolute) > 0;

$p->update([
    'description' => $description,
    'link_type' => 'hosted',
    'brochure_path' => $hasBrochure ? $brochurePath : null,
]);

echo json_encode([
    'id' => $p->id,
    'slug' => $p->slug,
    'link_type' => $p->link_type->value,
    'public_url' => $p->publicUrl(),
    'description_chars' => strlen((string) $p->description),
    'brochure_path' => $p->brochure_path,
    'brochure_exists' => $hasBrochure,
    'brochure_bytes' => $hasBrochure ? filesize($absolute) : 0,
    'brochure_url' => $p->hasBrochure() ? route('properties.brochure', $p) : null,
    'images' => $p->images()->count(),
], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), "\n";
