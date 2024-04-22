<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class HomeAboutUs extends  Widget
{


    public function run()
    {


        $Content = Content::find()->where(['type' => 'default.about','status' => ContentStatus::ACTIVE->value])->one();

        if ($Content) {
            return $this->render("home-about-us.twig", ['content' => $Content]);
        }
    }
}
