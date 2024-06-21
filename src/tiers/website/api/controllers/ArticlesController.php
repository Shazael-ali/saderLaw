<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Content;
use app\models\Category;
use app\models\CategoryLocal;
use app\enums\ContentStatus;
use yii\helpers\ArrayHelper;

class ArticlesController extends Controller
{

    public function actionGetAllArticles()
    {
        $query = Content::find()->where(['type' => 'articles', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);
        return $query->all();
    }
}
