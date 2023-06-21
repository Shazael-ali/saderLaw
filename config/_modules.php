<?php

use app\modules\admin\AdminModule;
use app\modules\admin\api\AdminApiModule;

return function ($target) {
    if ($target == "web") {
        return [
            'admin-api' => [
                'class' => AdminApiModule::class,
            ],
            'admin' => [
                'class' => AdminModule::class,
            ],
            
        ];
    }
    return [];
};
