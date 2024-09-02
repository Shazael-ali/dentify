<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field('position')->type('string')->label('Position');
$setting->col1()->field('phone')->type('string')->label('Phone');
$setting->col1()->field('email')->type('string')->label('Email');
$setting->col1()->field('image')->type('image')->label('Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

return $setting();
