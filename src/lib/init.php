<?php

use app\lib\core\Tier;
use Dotenv\Dotenv;
use yii\base\Exception;

function createApp(string $dir)
{
    $dotenv = Dotenv::createImmutable($dir, '.env');
    $dotenv->safeLoad();

    defined('YII_DEBUG') or
        define(
            'YII_DEBUG',
            strtolower(env('YII_DEBUG', 'on')) == 'on'
        );
    defined('YII_ENV') or
        define(
            'YII_ENV',
            env('YII_ENV', 'dev')
        );
    defined('YII_MAINTENANCE') or
        define(
            'YII_MAINTENANCE',
            env('YII_MAINTENANCE', 'off') == 'on'
        );

    if (YII_ENV === 'dev') {
        ini_set('display_errors', 1);
        ini_set('display_startup_errors', 1);
        error_reporting(E_ALL);
    }

    require_once $dir . '/vendor/yiisoft/yii2/Yii.php';

    if (php_sapi_name() === 'cli') {
        $tier = new Tier([
            'id' => 'console',
            'path' => '',
            'target' => 'console',
            'through' => 'console',
            'namespace' => 'app\\commands',
            'root' => $dir,
        ]);
        $exitCode = $tier->run();
        exit($exitCode);
    }

    $path = $_SERVER['REQUEST_URI'];
    $tiers = subconfig('tiers');
    $tierConfig = [];
    foreach ($tiers as $id => $data) {
        if (str_starts_with($path, $id)) {
            $tierConfig = [
                ...$data,
                'path' => $id,
                'through' => 'http',
                'root' => $dir,
            ];
            break;
        }
    }

    if (empty($tierConfig)) {
        throw new Exception("Wrong Url", 404);
    }
    $tier = new Tier($tierConfig);
    $tier->run();
}



function env(string $name, $defaultValue = null): mixed
{
    return $_ENV[$name] ?? getenv($name) ?? $defaultValue;
}

function envBool(string $name, bool $defaultValue = false): bool
{
    $value = env($name, $defaultValue);
    return filter_var($value, FILTER_VALIDATE_BOOLEAN);
}

function subconfig(string $name): array
{
    return (require dirname(dirname(__DIR__)) . "/config/_$name.php")();
}

function fileVersion(string $path)
{
    $filename = alias($path);
    if (is_file($filename)) {
        return filemtime($filename);
    }

    return null;
}
