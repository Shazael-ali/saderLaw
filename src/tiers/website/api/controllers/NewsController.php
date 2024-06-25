<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Content;
use app\models\Category;
use app\models\CategoryLocal;
use app\enums\ContentStatus;
use yii\data\ActiveDataProvider;
use yii\helpers\ArrayHelper;

class NewsController extends Controller
{
    public function actionGetNews()
    {

        $query = Content::find()->alias('content');
        $query->innerJoinWith(['local local']);
        $query->where(['type' => 'news-Insights', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);
        $query->limit(2);

        return \createObject([
            'class' => ActiveDataProvider::class,
            'query' => $query,
            'pagination' => false,
        ]);


    }
    public function actionGetAllNews(){
        $query = Content::find()->alias('content');
        $query->innerJoinWith(['local local']);
        $query->where(['type' => 'news-Insights', 'status' =>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);

        return \createObject([
            'class' => ActiveDataProvider::class,
            'query' => $query,
            'pagination' => false,
        ]);
    }

}
