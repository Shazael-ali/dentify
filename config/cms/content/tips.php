<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field('image')->type('image')->label('Image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3);

return $setting();
