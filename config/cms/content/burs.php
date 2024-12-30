<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field('subHeader')->type('string')->label('Sub Header');

$setting->col1()->field('image')->type('image')->label('Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("list");
$setting->local()->field("list")->label("Bullet List")->type("repeater")->defaultValue([])->prop("layout", [
  [
    $content->field('point')->label('Bullet Point')->type('string')->toArray(),
  ],
]);
return $setting();
