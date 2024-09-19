<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field("pageTitle")->label("Page Title")->type("string");
$setting->local()->field("pageDesc")->label("Page Description")->type("text")->prop('rows', 8);
$setting->local()->field("sectionTitle")->label("Section Title")->type("string");

$setting->col1()->field('pageBanner')->type('image')->label('Page Banner')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$setting->local()->field("privacyContent")->label("Privacy Policy")->type("text")->prop('rows', 20);

return $setting();
