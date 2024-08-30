<?php

use app\lib\cms\CategoryType;

$setting = new CategoryType();

$setting->local()->field("bannerDesc")->label("Banner Description")->type("text")->attribute('rows', 4);
$setting->local()->field("overviewDesc")->label("Overview Description")->type("text")->attribute('rows', 4);

$setting->settings()->field("color")->label("Color")->type("string");
$setting->settings()->field("image")->label("Category Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->settings()->field("bannerImage")->label("Category Banner Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);
$setting->settings()->field("overviewImage")->label("Category Overview Image")->type("image")->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$content = $setting->repeater("files");
$setting->settings()->field("files")->label("Category Files")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('file')->label('File')->type('file')->prop("accept", ["application/pdf"])->toArray(),
    ],
]);

return $setting();
