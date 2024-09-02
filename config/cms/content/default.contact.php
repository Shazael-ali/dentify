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

$setting->local()->field('addressLabel')->type('string')->label('Address Label');
$setting->local()->field('contactLabel')->type('string')->label('Contact Label');
$setting->local()->field('followLabel')->type('string')->label('Follow Label');
$setting->local()->field('locationLabel')->type('string')->label('Location Label');
$setting->local()->field('locationDesc')->type('string')->label('Location Description');

return $setting();
