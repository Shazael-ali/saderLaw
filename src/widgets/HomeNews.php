<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;

class HomeNews extends Widget
{

    public function run()
    {

        $latestNews = content::find()->where(['type' => 'news-Insights'])->orderBy(['id' => SORT_DESC])->limit(2)
        ->all();
        if ($latestNews) {

                // Output or process each news item

                return $this->render("home-news.twig", ['latestNews' => $latestNews]);

        }


    }
}
