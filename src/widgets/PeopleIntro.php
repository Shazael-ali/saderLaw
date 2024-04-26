<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;



class PeopleIntro extends  Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'people', 'status' => ContentStatus::ACTIVE->value])->all();
        $defaultcontent = Content::find()->where(['type' => 'default.people', 'status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
            return $this->render("home-our-people.twig", ['content' =>  $content,'defaultContent' => $defaultcontent]);
        }
        return null;
    }
}
