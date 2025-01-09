<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->local()->field("section")->label("Title section ")->type('string');

$setting->col1()->field("main_image")->label("Our people image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->local()->field("main_text")->label("Top Text Image")->type('text');

return $setting();
