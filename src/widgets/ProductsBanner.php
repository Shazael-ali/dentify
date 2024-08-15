<?php

namespace app\widgets;

use app\components\inherits\base\Widget;

class ProductsBanner extends Widget
{
    public $title, $description, $image;

    public function run()
    {
        return $this->render('products-banner.twig', [
            'title' => $this->title,
            'description' => $this->description,
            'image' => $this->image,
        ]);
    }
}
