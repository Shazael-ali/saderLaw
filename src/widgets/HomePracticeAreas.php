<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class HomePracticeAreas extends  Widget
{


    public function run()
    {

         $content = Content::find()->where(['type' => 'default.praticeareas','status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
            return $this->render("home-practice-areas.twig", ['content' =>  $content]);
        }

    }
}
