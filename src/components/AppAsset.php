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
        $mode = envName();
        $this->jsOptions = ['async' => true, 'defer' => true, 'type' => 'module',];
        $this->js[] = $mode . '/js/' . $mainSuffix . '.js?v=' . fileVersion('@webroot/' . $mode . '/js/' . $mainSuffix . '.js');
        view()->registerLinkTag([
            'rel' => 'preload',
            'href' => './'.$mode.'/css/' . $mainSuffix . '.css?v=' . fileVersion('@webroot/'.$mode.'/css/' . $mainSuffix . '.css'),
            'as' => 'style',
            'onload' => "this.onload=null;this.rel='stylesheet';document.getElementById('coverage')?.remove()",
        ]);
    }
}
