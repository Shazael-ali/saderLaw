<?php

namespace app\components;

use yii\helpers\Url;
use yii\web\AssetBundle;

class AppAsset extends AssetBundle
{
    public $basePath = '@webroot';
    public $baseUrl = './';
    public $css = [];
    public $js = [];
    public $depends = [];

    public function init()
    {
        parent::init();
        $mainSuffix = tier()->id;
        $mode = match (envName()) {
            'dev' => 'development',
            'prod' => 'production',
        };
        $this->jsOptions = ['async' => true, 'defer' => true, 'type' => 'module',];
        $this->js[] = $mode . '/' . $mainSuffix . '.js?v=' . fileVersion('@webroot/' . $mode . '/' . $mainSuffix . '.js');
        view()->registerLinkTag([
            'rel' => 'preload',
            'href' => './css/' . $mainSuffix . '/main.css?v=' . fileVersion('@webroot/css/' . $mainSuffix . '/main.css'),
            'as' => 'style',
            'onload' => "this.onload=null;this.rel='stylesheet';document.getElementById('coverage')?.remove()",
        ]);
    }
}
