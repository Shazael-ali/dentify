<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('tab1Title')->label('Tab1 Title')->type('string');
$setting->local()->field('tab1Content')->label('Tab1 Content')->type('text')->prop('rows', 10);
$setting->local()->field('tab1Desc')->label('Tab1 Description')->type('text')->prop('rows', 6);
$setting->local()->field('tab1ContactText')->label('Tab1 Contact Text')->type('string');

$setting->local()->field('tab2Title')->label('Tab2 Title')->type('string');
$setting->local()->field('tab2Content')->label('Tab2 Content')->type('text')->prop('rows', 10);
$setting->local()->field('tab2Desc')->label('Tab2 Description')->type('text')->prop('rows', 6);
$setting->local()->field('tab2FormTitle')->label('Tab2 Form Title')->type('string');
$setting->local()->field('tab2FormDesc')->label('Tab2 Form Description')->type('text')->prop('rows', 6);
$setting->local()->field('contactSectionTitle')->label('Contact Section Title')->type('string');
$setting->local()->field('contactLabel')->label('Contact Label')->type('string');

return $setting();
