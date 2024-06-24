<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);



$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio",
    1920 / 271)->prop("crop", true);
$setting->col1()->field("crs_textimage")->label("Main Text")->type("text");


$setting->col2()->field("crs_parag")->label("CRS Paragrah")->type("text");
$setting->col2()->field("crs_image")->label("CRS image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 /
331)->prop("crop", true);
$setting->col2()->field("video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->col3()->field("project_title")->label("Title")->type("string");


return $setting();
