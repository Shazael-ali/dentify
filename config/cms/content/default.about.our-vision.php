<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('sectionTitle')->type('string')->label('Section Title');
$setting->local()->field('sectionDesc')->type('text')->label('Section Description')->prop('rows', 8);

$setting->local()->field('missionTitle')->type('string')->label('Mission Title');
$setting->local()->field('missionDesc')->type('text')->label('Mission Description')->prop('rows', 8);
$setting->col1()->field('missionImage')->type('image')->label('Mission Image')->prop("accept", ["image/png", "image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$setting->local()->field('visionDesc')->type('text')->label('Vision Description')->prop('rows', 8);


$setting->local()->field('valuesSectionTitle')->type('string')->label('Values Section Title');
$content = $setting->repeater("aboutValues");
$setting->local()->field("aboutValues")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $content->field('valueTitle')->label('Value Title')->type('string')->toArray(),
        $content->field('valueDesc')->label('Value Description')->type('text')->prop('rows', 8)->toArray(),
        $content->field('valueIcon')->label('Value Icon')->type('image')->prop("accept", ["image/png", "image/jpeg", "image/svg+xml"])->prop("aspect-ratio", 4 / 3)->toArray(),
    ],
]);

return $setting();
