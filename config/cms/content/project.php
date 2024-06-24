<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->col1()->field("image")->label("Project Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 682 / 453)->prop("crop", true);
$setting->col1()->field("video")->label('Video ID')->type("string");
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field("check")->label('active')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("text")->label("Title Project")->type("string");

$setting->col3()->field("paragrah")->label("Project details")->type("text");








return $setting();
