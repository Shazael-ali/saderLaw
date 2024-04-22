<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class Widget extends TwigFilter
{

    public function __construct(
        public string $className,
        public array $params = []
    ) {
    }

    public static function name(): string
    {
        return 'widget';
    }

    public function execute()
    {
        return new Markup($this->className::widget($this->params), 'UTF-8');
    }
}
