<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field('pageTitle')->type('string')->label('Page Title');
$setting->local()->field('pageDesc')->type('text')->label('Page Description')->prop('rows', 8);
$setting->local()->field('contactTitle')->type('string')->label('Contact Section Title');
$setting->local()->field('contactDesc')->type('text')->label('Contact Section Description')->prop('rows', 8);
$setting->local()->field('infoTitle')->type('string')->label('Contact Info Section Title');

$setting->col1()->field('pageBanner')->type('image')->label('Page Banner')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

return $setting();
