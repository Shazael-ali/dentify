<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\FormData;

class FormController extends Controller
{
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
