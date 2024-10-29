<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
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
            if (!$response || !$response->success) {
                throw new BadRequestHttpException('Invalid captcha');
            }

            return true;
        } catch (BadRequestHttpException $e) {
            error($e->getMessage());
            throw $e;
        } catch (Exception $e) {
            error($e->getMessage(), $e->getTrace());
            throw new HttpException(500, 'Internal Server Error');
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
