<?php

namespace app\twig\tags;

use Twig\Node\Node;
use Twig\Compiler;
use Twig\Node\Expression\AbstractExpression;
use yii\helpers\Json;

class CategoriesNode extends Node
{

    public function __construct(Node $body, $attributes = [], int $lineno = 0, string $tag = null)
    {
        parent::__construct(['body' => $body], $attributes, $lineno, $tag);
    }
    
    public function compile(Compiler $compiler)
    {
        $sortKey = "id";
        $sortWay = "ASC";
        $orderBy = [];

        if ($this->hasAttribute("sort")) {
            $sorts = explode(",", $this->getAttribute("sort"));
            foreach ($sorts as $sort) {
                $sort = trim($sort);
                if (str_starts_with($sort, "-")) {
                    $sortWay = "DESC";
                }
                $sortKey = str_replace("-", "", $sort);
                $orderBy[] = $sortKey." ".$sortWay;
            }
        }

        $options = [
            "type" => $this->hasAttribute("type") ? $this->getAttribute("type") : null,
            "limit" => $this->hasAttribute("limit") ? $this->getAttribute("limit") : 20,
            "sort" => implode(",",$orderBy),
            "parent" => $this->hasAttribute("parent") ? $this->getAttribute("parent") : null,
        ];

        $compileExpression = function (Compiler $compiler, mixed $expression) {
            if ($expression instanceof AbstractExpression) {
                $compiler->subcompile($expression);
            } else {
                $compiler->repr($expression);
            }
        };

        $compiler->addDebugInfo($this)
            ->write('$query = \app\models\Category::find()->alias("category");');
        $compiler->write('$query->where(["category.status" => \app\enums\CategoryStatus::ACTIVE->value]);');
        $compiler->write('
            $query->joinWith([
                "local" => function($query){
                    $query->alias("local");
                },
            ], true, "INNER JOIN");
        ');

        if ($options["sort"]) {
            $compiler->write('$query->orderBy("');
            $compileExpression($compiler, $options["sort"]);
            $compiler->write('");');
        }

        if ($options["limit"]) {
            $compiler->write('$query->limit(');
            $compileExpression($compiler, $options["limit"]);
            $compiler->write(');');
        }

        if ($options["type"]) {
            $compiler->write('$query->andWhere(["category.type" => ');
            $compileExpression($compiler, $options["type"]);
            $compiler->write(']);');
        }
        
        if ($options["parent"]) {
            $compiler->write('$query->andWhere(["category.parent_id" => ');
            $compileExpression($compiler, $options["parent"]);
            $compiler->write(']);');
        }else{
            $compiler->write('$query->andWhere(["category.parent_id" => NULL]);');
        }


        $compiler->write('
            $context["sql"] = sql($query);
            $context["categories"] = $query->all();
        ');
        $compiler->indent()
            ->subcompile($this->getNode('body'))
            ->outdent()->write("\n");
    }
}
