<?php

namespace app\lib;

abstract class TwigFilter
{

    private static $_filters = [];

    abstract public static function name(): string;

    abstract public function execute();

    public static function assign(string $filterClass)
    {
        static::$_filters[$filterClass::name()] = fn (...$params) => (new $filterClass(...$params))->execute();
    }

    public static function filters(...$params)
    {
        return static::$_filters;
    }
}
