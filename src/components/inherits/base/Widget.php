<?php

namespace app\components\inherits\base;

use ReflectionClass;
use yii\base\Widget as BaseWidget;

class widget extends BaseWidget
{

    public function getViewPath()
    {
        return alias("@resources/widgets");
    }
}
