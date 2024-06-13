<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;

use app\models\Content;

class SearchController extends Controller
{
    public function actionSearch()
    {
        return content::find()->all();
    }
}
