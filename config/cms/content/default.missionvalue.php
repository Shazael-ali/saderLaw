<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->local()->field("mission_textimage")->label("Top Text Image")->type("text");

$setting->local()->field("mission_title")->label("Title section (1)")->type("string");
$setting->col2()->field("mission_image")->label("Image section (1)")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 331)->prop("crop", true);

$setting->col2()->field("video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->local()->field("info_1")->label("Decription section (1)")->type("text");

$setting->local()->field("vision_title")->label("Bold Text")->type("text");


$valuesDetails = $setting->repeater("items");
$setting->col3()->field("items")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $valuesDetails->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 114 / 114)->prop("crop", true)->toArray(),
    ], [
        $valuesDetails->field("text")->label("title")->type("string")->toArray(),
    ], [
        $valuesDetails->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ]

]);

$setting->local()->field("value_title")->label("Title Section (2) ")->type("string");
$setting->local()->field("value_subtitle")->label("Sub Title")->type("string");

return $setting();
