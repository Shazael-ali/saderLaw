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



        $find = function($categoryId){
            $query = content::find()->alias('content')
            ->where(['content.type' => 'news-Insights', 'content.status' => ContentStatus::ACTIVE->value, 'categories.id' => $categoryId])
            ->innerJoinWith(['categories categories'])
            ->orderBy(['id' => SORT_DESC])->groupBy(['content.id']);
            return $query->one();
        };

        $news = $find(env('CATEGORY_NEWS_ID'));
        $insight = $find(env('CATEGORY_INSIGHT_ID'));

        return [
            'News' => $news->toArray([],['local']),
            'Insight' => $insight->toArray([],['local']),
        ];



    }
}
