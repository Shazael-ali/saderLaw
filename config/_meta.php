<?php

return function (string $target) {
    return [
        'basePath' => dirname(__DIR__),
        'id' => env('APP_ID', $target) . '_' . $target,
        'name' => env('APP_NAME', $target),
        'version' => env('APP_VERSION'),
        'timeZone' => env('APP_TIMEZONE', 'Asia/Beirut'),
        'language' =>  env('APP_LANGUAGE', 'en'),
        'sourceLanguage' =>  "en",
        'aliases' => subconfig('aliases'),
        'controllerNamespace' => tier()->namespace,
        'defaultRoute' => 'default/index',
    ];
};
