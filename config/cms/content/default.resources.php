<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("section")->label("Section")->type("string");
$setting->col1()->field("featured")->label("Featured")->type("string");
$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("Paragrah")->label("Paragrah")->type("text");
$setting->col1()->field("link")->label("button")->type("text");


$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col2()->field("video")->label("Video ID")->type("string");



return $setting();
