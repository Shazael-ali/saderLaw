<?php 
use app\lib\TwigFilter;

TwigFilter::assign(\app\twig\filters\Vue::class);

return TwigFilter::filters();
