<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class TextToHtml extends TwigFilter
{

    public function __construct(
        public $content
    ) {
    }

    public static function name(): string
    {
        return 'text2html';
    }

    public function execute()
    {
        $re = '/\*(.*?)\*/m';
        $html = $this->content;
        preg_match_all($re, $this->content, $matches, PREG_SET_ORDER, 0);
        foreach ($matches as [$phrase, $inside]) {
            $html = str_replace($phrase, '<span class="fw-bold">' . $inside . '</span>', $html);
        }
        return new Markup($html, 'UTF-8');
    }
}
