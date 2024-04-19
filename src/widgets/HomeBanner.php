<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class  homeBanner extends  Widget
{


    public function run()
    {

        $content = Content::find()->where(['type' => 'default.home-banner', 'status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
           return $this->render("home-banner.twig",['content'=>$content]);
        }


    }
}
