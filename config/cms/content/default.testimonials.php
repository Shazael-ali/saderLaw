<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->local()->field("testimonials_textimage")->label("Top Text Image")->type("text");
$setting->local()->field("awards_title")->label("Title Awards")->type("string");

return $setting();
