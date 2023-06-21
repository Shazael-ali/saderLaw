<?php 

namespace app\tiers\admin\controllers;

use yii\web\Controller;

class DefaultController extends Controller {

    public function actionIndex(){
        // return "OK";
        return $this->render("index.twig");
    }

}
