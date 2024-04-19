<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;

class HomeNews extends Widget
{

    public function run()
    {

        $latestNews = content::find()->where(['type' => 'news'])->orderBy(['id' => SORT_DESC])->one();
        if($latestNews){
            return $this->render("home-news.twig", ['latestNews' => $latestNews]);
        }

    }
}
