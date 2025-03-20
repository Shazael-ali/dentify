<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Category;
use Yii;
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

        $fileDebuggin = 'File Debuggin';
        foreach ($files as $index => $file) {
            if (!isset($file['local']['attrs']['file']) || !is_array($file['local']['attrs']['file'])) {
                addLog("File at index $index has incorrect structure: " . json_encode($file), "file-controller",$fileDebuggin);
            }
        }

        // $test = 'youssef';
        // addLog("test",$test);

        usort($files, function ($a, $b) {
            return strcmp($a['local']['attrs']['file']['name'], $b['local']['attrs']['file']['name']);
        });

        return $files;
    }
}
