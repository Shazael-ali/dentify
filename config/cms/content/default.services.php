<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field("pageTitle")->label("Page Title")->type("string");
$setting->local()->field("pageDesc")->label("Page Description")->type("text")->prop('rows', 8);
$setting->local()->field("sectionTitle")->label("Section Title")->type("string");

$setting->col1()->field('pageBanner')->type('image')->label('Page Banner')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

for ($i = 1; $i <= 4; $i++) {
    $setting->local()->field("serviceTitle{$i}")->label("Service Title {$i}")->type("string");
    $setting->local()->field("serviceDesc{$i}")->label("Service Description {$i}")->type("text")->prop('rows', 6);
    $setting->col2()->field("serviceIcon{$i}")->type('image')->label("Service Icon {$i}")->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"]);
}

$setting->local()->field("section2Title")->label("Section 2 Title")->type("string");
$setting->local()->field("section2Desc")->label("Section 2 Description")->type("text")->prop('rows', 6);
$setting->col1()->field('section2Image')->type('image')->label('Section 2 Image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3);

return $setting();
