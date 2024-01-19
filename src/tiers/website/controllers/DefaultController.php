<?php

namespace app\tiers\website\controllers;

use app\components\inherits\web\Controller;
use app\enums\CategoryStatus;
use app\enums\ContentStatus;
use app\models\Category;
use app\models\Content;
use app\models\Setting;
use yii\helpers\ArrayHelper;
class DefaultController extends Controller
{

    public function actionIndex()
    {
        $csrs = Content::find()->alias('content');
        $csrs->joinWith(
            [
                'local' => function ($query) {
                    $query->alias('local');
                },
            ],
            true,
            'INNER JOIN'
        );
        $csrs->Where(["type" => "csr", "status" => "active"]);

        $csr = array_values(ArrayHelper::map($csrs->all(), 'id', function ($model) {
            return $model->toArray([], ['local']);
        }));

        return $this->render("index.twig", ['csr' => $csr]);
    }

    public function actionContent(string | int $id)
    {
        if (is_string($id) && str_starts_with($id, "cms.contents.")) {
            $id = Setting::reference($id)->value;
        }
        $model = Content::find()->where(['id' => $id, 'status' => ContentStatus::ACTIVE->value])->one();
        if (!$model) {
            flash("error", "No Content Found");
            return $this->redirect(['/default/index']);
        }
        return $this->render("content.twig", ['model' => $model]);
    }

    public function actionContents(string $type)
    {
        return $this->render("contents.twig", ['type' => $type]);
    }

    public function actionCategory(string | int $id)
    {
        if (is_string($id) && str_starts_with($id, "cms.categories.")) {
            $id = Setting::reference($id)->value;
        }
        $model = Category::find()->where(['id' => $id, 'status' => CategoryStatus::ACTIVE->value])->one();
        if (!$model) {
            flash("error", "No Category Found");
            return $this->redirect(['/default/index']);
        }
        return $this->render("category.twig", ['model' => $model]);
    }

    public function actionCategories(string $type)
    {
        return $this->render("categories.twig", ['type' => $type]);
    }
}
