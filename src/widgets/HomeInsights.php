<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;

class HomeInsights extends Widget
{

    public function run()
    {

        $latestInsights = Content::find()->where(['type' => 'insights'])->orderBy(['position' => SORT_DESC])->one();
        return $this->render("home-insights.twig", ['latestInsights' => $latestInsights]);
        // echo \output($latestInsights->toArray());







    }
}
