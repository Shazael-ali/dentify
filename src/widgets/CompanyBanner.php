<?php

namespace app\widgets;

use app\components\inherits\base\Widget;

class CompanyBanner extends Widget
{
    public $title, $description;

    public function run()
    {
        return $this->render('company-banner.twig', [
            'title' => $this->title,
            'description' => $this->description,
        ]);
    }
}
