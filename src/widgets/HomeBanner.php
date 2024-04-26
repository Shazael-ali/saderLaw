<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class  HomeBanner extends  Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'home_slider', 'status' => ContentStatus::ACTIVE->value])->all();
        $latestNews = content::find()->where(['type' => 'news'])->orderBy(['id' => SORT_DESC])->one();
        $latestInsights = Content::find()->where(['type' => 'insights'])->orderBy(['position' => SORT_DESC])->one();
        if ($content) {
           return $this->render("home-banner.twig",['content'=>$content, 'latestNews'=> $latestNews, 'latestInsights' => $latestInsights]);
        }


    }
}
