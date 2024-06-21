<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Content;
use app\models\Category;
use app\models\CategoryLocal;
use app\enums\ContentStatus;
use yii\helpers\ArrayHelper;

class NewsController extends Controller
{
    public function actionGetNews()
    {


        $query = Content::find()->where(['type' => 'news-Insights', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);
        $query->limit(2);
        return $query->all();


    }
    public function actionGetAllNews(){
        $query = Content::find()->where(['type' => 'news-Insights', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);
        return $query->all();
    }

}
