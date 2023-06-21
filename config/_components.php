<?php

return function (string $target) {
    $config = [];
    if ($target === "web") {
        $config['request'] = [
            'baseUrl' => tier()->path,
            'cookieValidationKey' => env('COOKIE_VALIDATION_KEY'),
            'csrfParam' => '_csrf-' . env('APP_ID', 'app') . tier()->id,
        ];
        $config['user'] = [
            'identityClass' => 'app\models\User',
            'enableAutoLogin' => true,
            'identityCookie' => ['name' => '_identity-' . env('APP_ID', 'app') . tier()->id, 'httpOnly' => true],
        ];
        $config['session'] = [
            'name' => '_session-' . env('APP_ID', 'app') . tier()->id,
        ];
        $config['urlManager'] = [
            'baseUrl' => tier()->path,
            'enablePrettyUrl' => true,
            'showScriptName' => false,
            'enableStrictParsing' => false,
            'rules' => subconfig('rules'),
        ];
    }
    return $config;
};
