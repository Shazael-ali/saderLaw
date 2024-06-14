<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class ToFloat extends TwigFilter
{

    public function __construct(
        public $content
    ) {
    }

    public static function name(): string
    {
        return 'float';
    }

    public function execute()
    {
        return floatval($this->content);
    }
}
