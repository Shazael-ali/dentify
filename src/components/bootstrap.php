<?php

namespace app\components;

use yii\base\BootstrapInterface;

class bootstrap implements BootstrapInterface
{
    public function bootstrap($app)
    {
        if (tier()->target === "web") {

            $app->on('beforeAction', function ($event) {
                if (envBool('YII_MAINTENANCE') && tier()->id == 'website' && route()=="default/index") {
               
                    header('Location: ' . env('APP_URL') . '/uc.html');
                    exit;
                } else {
                    controller()->layout = '@resources/tiers/' . tier()->id . '/layouts/main.twig';
                    controller()->viewPath = '@resources/tiers/' . tier()->id . '/' . controller()->id . '/';
                }
            });
        }
    }
}
