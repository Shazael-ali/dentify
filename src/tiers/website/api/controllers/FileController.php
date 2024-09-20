<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Category;
use yii\web\NotFoundHttpException;

class FileController extends Controller
{
    public function actionGetFilesByCategory($categoryId)
    {
        $category = Category::findOne($categoryId);
        if (!$category) {
            throw new NotFoundHttpException('Category not found');
        }

        $contents = $category->getContents()->where(['status' => ContentStatus::ACTIVE->value, 'type' => 'Downloads'])->all();

        $files = array_map(function ($content) {
            return $content->toArray([], ['local', 'locals']);
        }, $contents);

        usort($files, function ($a, $b) {
            return strcmp($a['local']['attrs']['file']['name'], $b['local']['attrs']['file']['name']);
        });

        return $files;
    }
}
