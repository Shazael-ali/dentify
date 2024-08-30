<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->col1()->field('title')->type('string')->label('Title');

return $setting();
