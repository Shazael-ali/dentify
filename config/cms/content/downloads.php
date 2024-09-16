<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->local()->field('file')->label('File')->type('file')->prop("accept", ["application/pdf"])->prop('hasImage', true);

return $setting();
