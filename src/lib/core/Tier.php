<?php

namespace app\lib\core;

use yii\base\BaseObject;
use yii\helpers\ArrayHelper;

class Tier extends BaseObject
{

    public $id;
    public $path;
    public $target;
    public $through;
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
        $config = ArrayHelper::merge($this->getConfig('console'), $this->getConfig("tiers/_".$this->id));
        $application = new \yii\console\Application($config);
        return $application->run();
    }

    protected function runWeb(): int
    {
        $config = ArrayHelper::merge($this->getConfig('main'), $this->getConfig("tiers/_".$this->id));
        $application = new \yii\web\Application($config);

        return $application->run();
    }

    protected function getConfig(string $configName)
    {
        return require $this->root . '/config/' . $configName . '.php';
    }
}
