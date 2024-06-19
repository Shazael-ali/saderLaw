<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);
$setting->col1()->field("main_image")->label("image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("paragrah")->label("Paragrah")->type("text");

return $setting();
