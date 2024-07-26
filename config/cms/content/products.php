<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("phone")->label("Phone Number")->type("phone")->defaultValue(null)->prop("defaultCountry", "SA")->prop("defaultCallingCode", "966");

return $setting();
