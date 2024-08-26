<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field("subtitle")->label("Subtitle")->type("string");
$setting->col1()->field("url")->label("URL")->type("string");

return $setting();
