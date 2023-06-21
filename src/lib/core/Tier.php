<?php

namespace app\lib\core;

use yii\base\BaseObject;

class Tier extends BaseObject
{

    public $id;
    public $path;
    public $target;
    public $namespace;
    public $api = null;
    public $root;

    public function run(): int
    {
        defined("YII_TIER") or define("YII_TIER", $this);
        if ($this->id === "console") {
            defined("YII_TARGET") or define("YII_TARGET", "console");
            return $this->runConsole();
        }
        defined("YII_TARGET") or define("YII_TARGET", "web");
        return $this->runWeb();
    }

    protected function runConsole(): int
    {
        $config = $this->getConfig('console');
        $application = new \yii\console\Application($config);
        return $application->run();
    }

    protected function runWeb(): int
    {
        $config = $this->getConfig('main');
        $application = new \yii\web\Application($config);

        // controller()->layout = '@resources/modules/' . $this->id . '/layouts/main.twig';
        // controller()->viewPath = '@resources/modules/' . $this->id . '/';

        return $application->run();
    }

    protected function getConfig(string $configName)
    {
        return require $this->root . '/config/' . $configName . '.php';
    }
}
