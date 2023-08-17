<?php

namespace app\twig\tags;

use Twig\Node\Node;
use Twig\Compiler;
use yii\helpers\Json;

class ContentsNode extends Node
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
            "categories" => $this->hasAttribute("categories") ? Json::encode(explode(",",$this->getAttribute("categories"))) : null,
        ];

        $code = '
            $query = \app\models\Content::find()->alias("content");

            $query->orderBy("' . $options["sort"] . '")->limit(' . $options["limit"] . ')->where(["content.status" => \app\enums\ContentStatus::ACTIVE->value]);

            $query->joinWith([
                "local" => function($query){
                    $query->alias("local");
                },
            ], true, "INNER JOIN");
        ';

        if ($options["type"]) {
            $code .= '
                $query->andWhere(["content.type" => "' . $options["type"] . '"]); 
            ';
        }
        if ($options["categories"]) {
            $code .= '
                $query->joinWith([
                    "categories" => function($query){
                        $query->alias("categories");
                    },
                ], true, "INNER JOIN");
                
                $query->andWhere(["categories.id" => ' . $options["categories"] . ']);
            ';
        }

        $code .= '
            $context["sql"] = sql($query);
            $context["contents"] = $query->all();
        ';

        $compiler
            ->addDebugInfo($this)
            ->write($code)
            ->indent()
            ->subcompile($this->getNode('body'))
            ->outdent()
            ->write("\n");
    }
}
