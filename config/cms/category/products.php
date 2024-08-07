<?php

use app\lib\cms\CategoryType;

$setting = new CategoryType();

$setting->local()->field("bannerDescription")->label("Banner Description")->type("text");
$setting->settings()->field("image")->label("Product Category Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("files");
$setting->settings()->field("files")->label("Product Files")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('file')->label('File')->type('file')->prop("accept", ["application/pdf"])->toArray(),
    ],
]);

return $setting();
