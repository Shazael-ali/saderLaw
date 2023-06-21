<?php

namespace app\lib\core;

use yii\base\Module as BaseModule;

class Module extends BaseModule
{
    public function init()
    {
        parent::init();

        echo $this->id;
        exit;

        $this->controllerNamespace = 'app\\modules\\'.$this->id.'\\controllers';

        $this->on('beforeAction', function ($event) {
            controller()->layout = '@resources/modules/' . $this->id . '/layouts/main.twig';
            $this->viewPath = '@resources/modules/' . $this->id . '/';
        });

        \Yii::configure(session(), [
            'name' => '_session-' . env('APP_ID', 'app') . '-' . $this->id,
        ]);
        \Yii::configure(user(), [
            'identityCookie' => [
                'name' => '_identity-' . env('APP_ID', 'app') . '-' . $this->id, 'httpOnly' => true,
            ],
        ]);
    }
}
