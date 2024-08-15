<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field("pageTitle")->type("string")->label("Page title");
$setting->local()->field("pageDesc")->type("text")->label("Page description")->attribute('rows', 8);
$setting->local()->field("sectionTitle")->type("string")->label("Products section title");
$setting->local()->field("sectionDesc")->type("text")->label("Products section description")->attribute('rows', 8);
$setting->col1()->field("bannerImage")->label("Banner Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);


return $setting();
