<?php

namespace app\tiers\website\controllers;

use app\components\inherits\web\Controller;
use app\enums\CategoryStatus;
use app\enums\ContentStatus;
use app\models\Category;
use app\models\Content;
use app\models\Setting;

class FormController extends Controller
{
    public function actionForm()
    {
        $data = post('data');

        $subject = 'form message';


        sendEmail(['shaza.a@codendot.com' => 'Shaza AL ALI'], $subject, 'contact-form', ['data' => $data]);
        return $subject;
        return 'success';
    }
}
