<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;



class HomeOurPeople extends  Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'people', 'status' => ContentStatus::ACTIVE->value])->all();

        if ($content) {
            return $this->render("home-our-people.twig", ['content' =>  $content ]);
        }
        return null;

    }
}
