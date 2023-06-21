<?php

namespace app\components;

use yii\helpers\Url;
use yii\web\AssetBundle;

class AppAsset extends AssetBundle
{
    public $basePath = '@webroot';
    public $baseUrl = '@web';
    public $css = [];
    public $js = [];
    public $depends = [];

    public function init()
    {
        parent::init();
        // $mainSuffix = match (tier()['id']) {
        //     'customer' => 'customer',
        //     'admin' => 'admin',
        // };
        // $mode = match (envName()) {
        //     'dev' => 'development',
        //     'prod' => 'production',
        // };
        // $this->jsOptions = ['async' => true, 'defer' => true, 'type' => 'module',];
        // $this->js[] = $mode . '/' . $mainSuffix . '.js?v=' . fileVersion('@webroot/' . $mode . '/' . $mainSuffix . '.js');
        // if ($mainSuffix == 'customer') {
        //     view()->registerLinkTag([
        //         'rel' => 'preload',
        //         'href' => Url::base(true) . '/css/' . $mainSuffix . '/main.css?v=' . fileVersion('@webroot/css/' . $mainSuffix . '/main.css'),
        //         'as' => 'style',
        //         'onload' => "this.onload=null;this.rel='stylesheet';document.getElementById('coverage')?.remove()",
        //     ]);
        // } else {
        //     $this->css[] = 'css/' . $mainSuffix . '/main.css?v=' . fileVersion('@webroot/css/' . $mainSuffix . '/main.css');
        // }
    }
}
