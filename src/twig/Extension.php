<?php 

namespace app\twig;

use Twig\Extension\AbstractExtension;
use \Twig\TokenParser\TokenParserInterface;

class Extension extends AbstractExtension {

    public function getFilters()
    {
        return require_once alias('@src/twig/_filters.php');
    }

    public function getTokenParsers()
    {
        return array_map(fn ($cls) => new $cls(), require_once alias('@src/twig/_tags.php'));
    }
}
