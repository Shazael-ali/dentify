<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field('features')->type('text')->label('Features')->prop('rows', 8);
$setting->local()->field('details')->type('text')->label('Details')->prop('rows', 8);
$setting->col1()->field('image')->type('image')->label('Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->col1()->field('detailsImage')->type('image')->label('Details Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->col1()->field('isFeatured')->type('toggle')->label('Mark as Featured')->defaultValue(false);

return $setting();
