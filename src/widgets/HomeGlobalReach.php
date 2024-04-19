<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class homeGlobalReach extends  Widget
{


    public function run()
    {

        $Content = Content::find()->where(['type' => 'default.location', 'status' => ContentStatus::ACTIVE->value])->one();

       if($Content){
            return $this->render("home-global-reach.twig", ['content' => $Content]);
       }




    }
}
