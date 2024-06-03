<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;


class FormController extends Controller
{
    public function actionSendForm()
    {
        $data = post('formData');
        $subject = 'SaderLaw Form Message';
        // sendEmail([param('senderEmail') => param('senderName')], $subject, 'contact-form', ['data' => $data]);
        // $subject = param('senderName');
        $message = mailer()->compose([
            'html' => '@resources/mail/contact-form/html.php',
        ], ['data' => $data])
            ->setFrom([$data['email'] => $data['name'] . " " . $data['surname']])
            ->setTo([param('senderEmail') => param('senderName')])
            ->setSubject($subject);

        $cv = alias($data['file']['path']);
        $cv_name = alias($data['file']['name']);
        $mime = \mime_content_type($cv);
        $message->attach($cv, ['fileName' => $cv_name,   'contentType' => $mime]);
        $message->send();
        return 'success';
    }
    // public function actionFormcv()
    // {
    //     $requestData = \Yii::$app->request->post();
    //     $jobid = isset($requestData['jobid']) ? $requestData['jobid'] : null;
    //     $model = new FormData();
    //     $model->target = "career";
    //     $model->date = date('Y-m-d H:i:s');
    //     $model->attrs = json_encode($requestData);
    //     $model->content_id = $jobid;
    //     $model->read = 0;
    //     if ($model->save()) {
    //         return $this->asJson(['success' => true, 'message' => 'Form data saved successfully']);
    //     } else {
    //         return $this->asJson(['success' => false, 'errors' => $model->errors], 422);
    //     }
    // }
}
