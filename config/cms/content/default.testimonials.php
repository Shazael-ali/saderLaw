<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("testimonials_textimage")->label("Main Text")->type("text");




$testimonials = $setting->repeater("testimonials");
$setting->col2()->field("testimonials")->label("testimonials")->type("repeater")->defaultValue([])->prop("layout", [
 [
        $testimonials->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ], [
        $testimonials->field("authors")->label("authors")->type("string")->toArray()
    ]

]);


$setting->col3()->field("awards_title")->label("Title")->type("string");

$awards = $setting->repeater("awards");
$setting->col3()->field("awards")->label("AWARDS")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $awards->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->toArray(),
    ], [
        $awards->field("text")->label("title")->type("string")->toArray(),
    ], [
        $awards->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ]

]);

return $setting();
