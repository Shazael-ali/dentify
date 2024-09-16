<?php

use app\lib\cms\CategoryType;

$setting = new CategoryType();

$setting->settings()->field('fileType')->label('Type')->type('select')->prop('options', [
    ['value' => 'catalogues', 'label' => 'Catalogues'],
    ['value' => 'products', 'label' => 'Products'],
])->defaultValue('catalogues');

return $setting();
