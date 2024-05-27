<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\FormData;

class FormController extends Controller
{
    public function actionSendForm()
    {
        $data = post('formData');
        $subject = 'InPower Form Message';
        sendEmail([param('senderEmail') => param('senderName')], $subject, 'contact-form', ['data' => $data]);
        return $data;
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
