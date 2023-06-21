<?php
use Twig\Extra\Intl\IntlExtension;

return function () {
    $config = [];
    if (tier()->through === 'http') {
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
    if (tier()->target === 'web') {
        $functions = get_defined_functions(true)['user'];
        $funcs = [];
        foreach ($functions as $function) {
            $f = new \ReflectionFunction($function);
            $funcs[$f->name] = $f->getClosure();
        }

        $config['view'] = [
            'renderers' => [
                'twig' => [
                    'class' => 'yii\twig\ViewRenderer',
                    'cachePath' => '@runtime/Twig/cache',
                    'options' => [
                        'auto_reload' => true,
                    ],
                    'globals' => [
                        'html' => ['class' => '\yii\helpers\Html'],
                        'htmlPurifier' => ['class' => '\yii\helpers\HtmlPurifier'],
                        'url' => ['class' => '\yii\helpers\Url'],
                        'json' => ['class' => '\yii\helpers\Json'],
                        'inflector' => ['class' => '\yii\helpers\Inflector'],
                        'markdown' => ['class' => '\yii\helpers\Markdown'],
                        'varDumper' => ['class' => '\yii\helpers\VarDumper'],
                        'file' => ['class' => '\yii\helpers\FileHelper'],
                        'string' => ['class' => '\yii\helpers\StringHelper'],
                        'ip' => ['class' => '\yii\helpers\IpHelper'],
                        'formatConverter' => ['class' => '\yii\helpers\FormatConverter'],
                    ],
                    'functions' => $funcs,
                    // 'filters' => require_once __DIR__ . DIRECTORY_SEPARATOR . 'twig-filters.php',
                    'uses' => ['yii\bootstrap'],
                    'extensions' => [
                        new IntlExtension(),
                    ],
                ],
            ],
        ];
    }
    return $config;
};
