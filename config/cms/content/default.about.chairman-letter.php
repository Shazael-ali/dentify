<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('letterTitle')->type('string')->label('Letter Title');
$setting->local()->field('letter')->type('text')->label('Letter Content')->prop('rows', 15);
$setting->col1()->field('name')->type('string')->label('Chairman Name');
$setting->local()->field('position')->type('string')->label('Position');

$setting->col1()->field('chairmanPhoto')->type('image')->label('Chairman Photo')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->col1()->field('signatureImage')->type('image')->label('Signature')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

return $setting();
