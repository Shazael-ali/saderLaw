<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("first_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->col1()->field("string")->label("Title")->type("string");
$setting->col1()->field("text")->label("Paragrah")->type("string");
return $setting();
