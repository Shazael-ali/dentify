<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('sectionTitle')->type('string')->label('Section Title');
$setting->local()->field('sectionDesc')->type('text')->label('Section Description')->prop('rows', 8);

$setting->local()->field('visionTitle')->type('string')->label('Vision Title');
$setting->local()->field('visionSubtitle')->type('string')->label('Vision Subtitle');
$setting->local()->field('visionDesc')->type('text')->label('Vision Description')->prop('rows', 8);
$setting->col1()->field('visionImage')->type('image')->label('Vision Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$setting->col1()->field('aboutImage')->type('image')->label('About Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

$setting->local()->field('tab1Title')->type('string')->label('Tab1 Title');
$setting->local()->field('tab1Content')->type('text')->label('Tab1 Content')->prop('rows', 8);

$setting->local()->field('tab2Title')->type('string')->label('Tab2 Title');
$setting->local()->field('tab2Content')->type('text')->label('Tab2 Content')->prop('rows', 8);

$setting->local()->field('tab3Title')->type('string')->label('Tab3 Title');
$setting->local()->field('tab3Content')->type('text')->label('Tab3 Content')->prop('rows', 8);

$setting->local()->field('partnershipSectionTitle')->type('string')->label('Partnership Section Title');
$setting->local()->field('partnershipSectionDesc')->type('text')->label('Partnership Section Description')->prop('rows', 8);
$setting->col1()->field('partnershipSectionImage')->type('image')->label('Partnership Section Image')->prop("accept", ["image/png", "image/jpeg"])->prop("aspect-ratio", 4 / 3);

return $setting();
