<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Content;
use yii\data\ActiveDataProvider;
use yii\db\Expression;

class SearchController extends Controller
{
    public function actionIndex($keyword)
    {

        $sections = array_map(fn($section) => trim($section),explode(',',env('CMS_SECTIONS_SEARCHEBLE')));

        $query = Content:: find()->alias('content');
        $query->innerJoinWith(['local local']);
        $query->where(new Expression('local.title like :keyword OR local.excerpt like :keyword OR local.plain_text like :keyword',[':keyword' => "%$keyword%"]));
        $query->andWhere(['content.status' => ContentStatus::ACTIVE->value]);
        $query->andWhere(['content.type' => $sections]);
        $query->limit(5);

        return \createObject([
            'class' => ActiveDataProvider::class,
            'query' => $query,
            'pagination' => false,
        ]);
    }
}
