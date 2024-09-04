<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field("details")->label("Details")->type("text")->prop("rows", 12);

$setting->col1()->field("detailsType")->label("Product Detail Type")->type("select")->prop("options", [
    ["value" => "template1", "label" => "Template1"],
    ["value" => "template2", "label" => "Template2"],
    ["value" => "template3", "label" => "Template3"],
])->defaultValue("template1");
$setting->col1()->field("image")->label("Product Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("files");
$setting->local()->field("files")->label("Product Files")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('file')->label('File')->type('file')->prop("accept", ["application/pdf"])->toArray(),
    ],
]);

$setting->col3()->field('isFeatured')->label('Mark as Featured')->type('toggle')->defaultValue(0);
$setting->col3()->field('isProductOfMonth')->label('Mark as Product of the Month')->type('toggle')->defaultValue(0);

return $setting();
