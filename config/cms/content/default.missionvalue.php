<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("mission_textimage")->label("Main Text")->type("text");

$setting->col2()->field("mission_title")->label("Vision title")->type("string");
$setting->col2()->field("mission_image")->label("Mission image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 / 331)->prop("crop", true);
$setting->col2()->field("video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("info_1")->label("pragraph")->type("text");
$setting->col2()->field("vision_title")->label("Vision text")->type("text");

$setting->col3()->field("value_title")->label("Title")->type("string");
$setting->col3()->field("value_subtitle")->label("Title")->type("text");
$valuesDetails = $setting->repeater("items");
$setting->col3()->field("items")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $valuesDetails->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 114 / 114)->prop("crop", true)->toArray(),
    ], [
        $valuesDetails->field("text")->label("title")->type("string")->toArray(),
    ], [
        $valuesDetails->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ]

]);
return $setting();
