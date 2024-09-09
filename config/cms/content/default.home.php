<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('pageTitle')->type('string')->label('Page Title');
$setting->local()->field('pageDesc')->type('text')->label('Page Description')->prop('rows', 8);
$setting->col1()->field('sliderImages')->type('gallery')->label('Slider Images')->prop("accept", ["image/png", "image/jpeg"]);

$setting->local()->field('featuredProductsTitle')->type('string')->label('Featured Products Title');
$setting->local()->field('newsTitle')->type('string')->label('News Title');

$setting->local()->field('teamTitle')->type('string')->label('Team Section Title');
$setting->local()->field('teamDesc')->type('text')->label('Team Section Description')->prop('rows', 8);
$setting->col1()->field('teamImage')->type('image')->label('Team Section Image')->prop("accept", ["image/png", "image/jpeg"]);

$setting->local()->field('whyUsTitle')->type('string')->label('Why Us Section Title');
$setting->local()->field('whyUsSubtitle')->type('string')->label('Why Us Section Subtitle');
$setting->local()->field('whyUsDesc')->type('text')->label('Why Us Section Description')->prop('rows', 8);

$content = $setting->repeater("homeValues");
$setting->local()->field("homeValues")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('title')->label('Principle Title')->type('string')->toArray(),
        $content->field('desc')->label('Principle Description')->type('text')->prop('rows', 8)->prop('limit', 150)->toArray(),
        $content->field('icon')->label('Principle Icon')->type('image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3)->toArray(),
    ],
]);

$setting->local()->field('footerDesc')->type('text')->label('Footer Description')->prop('rows', 8);

return $setting();
