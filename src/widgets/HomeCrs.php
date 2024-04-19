<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class homeCrs extends  Widget
{


    public function run()
    {


        $content = Content::find()->where(['type' => 'default.crs', 'status' => ContentStatus::ACTIVE->value])->one();

        if ($content) {
        return $this->render("home-crs.twig",['content'=>$content]);
        }
    }
}
