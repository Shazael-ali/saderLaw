<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);
$setting->col1()->field("main_image")->label("image")->type("image")->prop("accept", ["image/jpg", "image/jpeg,image/png"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);

$setting->local()->field("section")->label("Title")->type("string");


return $setting();
