<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;



class homePeople extends  Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'ourpeople', 'status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
            return $this->render("home-our-people.twig", ['content' =>  $content]);
        }
    }
}
