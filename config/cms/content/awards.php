<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 521 / 347)->prop("crop", true);
$setting->col1()->field("thumbnail_image")->label("Thumbnail Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 259 / 173)->prop("crop", true);

$setting->col2()->field("awards_title")->label("Awards Title")->type("string");
$setting->col2()->field("awards_details")->label("Awards Details")->type("string");
$setting->col2()->field("awards_second_details")->label("")->type("string");



return $setting();
