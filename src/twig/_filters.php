<?php 
use app\lib\TwigFilter;

TwigFilter::assign(\app\twig\filters\Vue::class);
TwigFilter::assign(\app\twig\filters\Translation::class);
TwigFilter::assign(\app\twig\filters\Debug::class);
TwigFilter::assign(\app\twig\filters\BodyClass::class);
TwigFilter::assign(\app\twig\filters\LayoutClass::class);
TwigFilter::assign(\app\twig\filters\BodyStyle::class);
TwigFilter::assign(\app\twig\filters\Title::class);
TwigFilter::assign(\app\twig\filters\Alias::class);
TwigFilter::assign(\app\twig\filters\Url::class);
TwigFilter::assign(\app\twig\filters\Link::class);
TwigFilter::assign(\app\twig\filters\Json::class);
TwigFilter::assign(\app\twig\filters\FormErrors::class);
TwigFilter::assign(\app\twig\filters\Meta::class);
TwigFilter::assign(\app\twig\filters\OpenGraphMeta::class);
TwigFilter::assign(\app\twig\filters\Call::class);
TwigFilter::assign(\app\twig\filters\Pad::class);

return TwigFilter::filters();
