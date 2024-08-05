<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("image")->label("Product Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("files");
$setting->col1()->field("files")->label("Product Files")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('file')->label('File')->type('file')->prop("accept", ["application/pdf"])->toArray(),
    ],
]);
return $setting();
