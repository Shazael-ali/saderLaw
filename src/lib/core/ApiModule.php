<?php

namespace app\lib\core;

use yii\base\Module as BaseModule;

class ApiModule extends BaseModule
{
    public function init()
    {
        parent::init();

        echo $this->id;
        exit;

        $this->controllerNamespace = 'app\\modules\\'.$this->id.'\\api\\controllers';
    }
}
