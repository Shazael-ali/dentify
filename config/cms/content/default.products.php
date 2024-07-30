<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field("string")->label("Products section title")->type("text");
$setting->local()->field("text")->label("Products section description")->type("text");

return $setting();
