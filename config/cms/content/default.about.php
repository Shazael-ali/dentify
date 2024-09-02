<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('pageTitle')->type('string')->label('Page Title');
$setting->local()->field('pageDesc')->type('text')->label('Page Description')->prop('rows', 8);
$setting->col1()->field('pageBanner')->type('image')->label('Page Banner')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$setting->local()->field('aboutDescription')->type('text')->label('About Description')->prop('rows', 8);
$setting->local()->field('aboutSignature')->type('string')->label('About Signature');
$setting->col1()->field('aboutImage')->type('image')->label('About Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("principles");
$setting->local()->field("principles")->label("Principles")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('principleTitle')->label('Principle Title')->type('string')->toArray(),
        $content->field('principleDesc')->label('Principle Description')->type('text')->prop('rows', 8)->toArray(),
        $content->field('principleIcon')->label('Principle Icon')->type('image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3)->toArray(),
    ],
]);

$setting->local()->field('scopeDesc')->type('string')->label('Scope Section Description');
$setting->col2()->field('scopeIcon')->label('Scope Icon')->type('image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3);
$setting->col2()->field('scopeImage1')->label('Scope Image 1')->type('image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->col2()->field('scopeImage2')->label('Scope Image 2')->type('image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);


return $setting();
