<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use Error;
use Exception;
use yii\web\BadRequestHttpException;
use yii\web\HttpException;

class FormController extends Controller
{
    public function beforeAction($action)
    {
        try {
            $url = 'https://www.google.com/recaptcha/api/siteverify';
            $data = [
                'secret'   => param('captchaSecretKey'),
                'response' => post('data')['captcha'],
            ];

            $options = [
                'http' => [
                    'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
                    'method'  => 'POST',
                    'content' => http_build_query($data)
                ]
            ];

            $context  = stream_context_create($options);
            $response = json_decode(file_get_contents($url, false, $context));
            if (!$response->success) {
                throw new BadRequestHttpException('Invalid captcha');
            }

            return true;
        } catch (Exception $e) {
            throw new HttpException($e->getCode(), $e->getMessage());
            error($e->getMessage(), $e->getTrace());
        }
    }

    public function actionSendForm()
    {
        $data = post('data');
        $subject = 'Dentify contact form message';
        sendEmail([param('senderEmail') => param('senderName')], $subject, 'contact-form', ['data' => $data]);
        return 'success';
    }

    public function actionSendDealerForm()
    {
        $data = post('data');
        $subject = 'Dentify dealer contact form message';
        sendEmail([param('senderEmail') => param('senderName')], $subject, 'dealer-contact-form', ['data' => $data]);
        return 'success';
    }
}
