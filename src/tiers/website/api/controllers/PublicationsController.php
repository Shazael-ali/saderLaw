<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\models\Content;
use app\models\ContentLocal;
use app\models\Category;
use app\models\CategoryLocal;
use app\enums\ContentStatus;
use yii\helpers\ArrayHelper;

class PublicationsController extends Controller
{
    public function actionGetPublications()
    {


        $query = Content::find()->where(['type' => 'publications', 'status' => ContentStatus::ACTIVE->value]);
        $contents = $query->all();

        return ArrayHelper::map($contents, 'id', function(Content $row){
            return $row->toArray([],['local']);
        }, function(Content $row){
            return $row->categories[0]?->local?->title ?? 'See More';
        });

    }
   public function actionGetAllPublications(){

    $query = content::find()->where(['type'=> 'publications','status'=>  ContentStatus::ACTIVE->value])->orderBy(['id' => SORT_DESC]);

        return $query->all();
   }

}
