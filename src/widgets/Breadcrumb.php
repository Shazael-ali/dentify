<?php

namespace app\widgets;

use app\components\inherits\base\Widget;

class Breadcrumb extends Widget
{
    public $items;

    public function run()
    {
        return $this->render('breadcrumb.twig', [
            'items' => $this->items,
        ]);
    }
}
