<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field('en_file')->label('English')->type('file')->prop("accept", ["application/pdf"]);
$setting->col1()->field('de_file')->label('German')->type('file')->prop("accept", ["application/pdf"]);
$setting->col1()->field('fr_file')->label('French')->type('file')->prop("accept", ["application/pdf"]);


return $setting();
