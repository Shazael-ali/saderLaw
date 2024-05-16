<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("Title")->label("Title")->type("string");
$setting->col1()->field("Paragrah")->label("Paragrah")->type("text");







$practice = $setting->repeater("pratice");
$setting->col2()->field("practice-Area")->label("Practices Area")->type("repeater")->defaultValue([])->prop("layout", [
    [

        $practice->field("image")->label("Image")->type("image")->prop("accept", ["image/png", "image/png"])->prop("aspect-ratio", 400/ 154)->prop("crop", true)->toArray()
    ], [
        $practice->field("text")->label("title")->type("string")->toArray(),
    ], [
        $practice->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ],
    [
        $practice->field("description")->label("Description")->type("string")->toArray(),
    ],
    [
        $practice->field("link")->label("URL")->type("string")->toArray(),
    ]


]);
return $setting();
