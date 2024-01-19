<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$bannerSlide = $setting->repeater("homebanner");
$setting->col2()->field("homebanner")->label("Home Banner")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $bannerSlide->field("image")->label("Banner Image")->type("image")->prop("accept", "images/jpg")->toArray()
    ],
    [
        $bannerSlide->field("bannertitle")->type("string")->label("Banner Title")->defaultValue("")->toArray(),
    ],
    [
        $bannerSlide->field("bannerexcerpt")->type("text")->label("Banner Excerpt")->defaultValue("")->toArray(),
    ],

]);


$floatDivs = $setting->repeater("floatDivs");
$setting->col2()->field("floatDivs")->label("Floating Divs")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $floatDivs->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->toArray()
    ],
    [
        $floatDivs->field("title")->type("string")->label("Title")->defaultValue("")->toArray(),
    ],
    [
        $floatDivs->field("excerpt")->type("text")->label("Excerpt")->defaultValue("")->toArray(),
    ],
    [
        $floatDivs->field("date")->type("date")->label("Date")->defaultValue("")->toArray(),
    ],

]);

return $setting();
