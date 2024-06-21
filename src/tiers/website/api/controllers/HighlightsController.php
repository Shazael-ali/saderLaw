<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Content;
use app\models\Category;
use app\models\CategoryLocal;
use app\enums\ContentStatus;
use yii\helpers\ArrayHelper;

class HighlightsController extends Controller
{

    public function actionGetAllHighlights()
    {
        $query = Content::find()->where(['type' => 'highlights', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);
        return $query->all();
    }
}
