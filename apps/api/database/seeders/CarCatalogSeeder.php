<?php

namespace Database\Seeders;

use App\Models\CarMake;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/** Makes and models commonly sold in Bangladesh. Extend from the admin panel later. */
class CarCatalogSeeder extends Seeder
{
    private const CATALOG = [
        'Toyota' => ['Allion', 'Premio', 'Axio', 'Corolla', 'Fielder', 'Noah', 'Voxy', 'Hiace', 'Prado', 'Land Cruiser', 'C-HR', 'Harrier', 'Aqua', 'Prius', 'Camry', 'Yaris'],
        'Honda' => ['Civic', 'Grace', 'Vezel', 'Fit', 'CR-V', 'Insight'],
        'Nissan' => ['X-Trail', 'Sunny', 'Note', 'Bluebird Sylphy', 'Juke'],
        'Mitsubishi' => ['Pajero', 'Outlander', 'Lancer', 'Eclipse Cross'],
        'Suzuki' => ['Swift', 'Alto', 'Wagon R', 'Ciaz', 'Vitara'],
        'Hyundai' => ['Tucson', 'Creta', 'Elantra', 'Santa Fe', 'Accent'],
        'Kia' => ['Sportage', 'Sorento', 'Seltos', 'Picanto'],
        'Mazda' => ['Axela', 'CX-5', 'Demio', 'Atenza'],
        'Proton' => ['Saga', 'X70', 'Persona'],
        'BMW' => ['3 Series', '5 Series', 'X1', 'X3', 'X5'],
        'Mercedes-Benz' => ['C-Class', 'E-Class', 'GLA', 'GLC'],
        'Audi' => ['A4', 'A6', 'Q3', 'Q5'],
        'MG' => ['ZS', 'HS', 'MG5'],
        'Tata' => ['Nexon', 'Tiago'],
    ];

    public function run(): void
    {
        foreach (self::CATALOG as $make => $models) {
            $m = CarMake::updateOrCreate(['slug' => Str::slug($make)], ['name' => $make]);
            foreach ($models as $model) {
                $m->models()->updateOrCreate(['slug' => Str::slug($model)], ['name' => $model]);
            }
        }
    }
}
