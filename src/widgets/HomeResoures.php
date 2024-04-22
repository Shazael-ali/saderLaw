<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use app\models\Content;
use app\enums\ContentStatus;


class HomeResoures extends  Widget
{


    public function run()
    {


          $content = Content::find()->where(['type' => 'default.resources', 'status' => ContentStatus::ACTIVE->value])->one();
          if($content){
            return $this->render("home-resoures.twig",['content' =>$content]);
          }


    }
}
