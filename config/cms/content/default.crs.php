<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);



$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio",
    1920 / 271)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->local()->field("crs_textimage")->label("Top Text Image")->type("text");

$setting->Local()->field("crs_parag")->label("CSR Paragrah section (1)")->type("text");

$setting->col2()->field("crs_image")->label("CSR image section (1)")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 /
331)->prop("crop", true);
$setting->col2()->field("video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");


$setting->local()->field("project_title")->label("Title Section (2)")->type("string");


return $setting();
