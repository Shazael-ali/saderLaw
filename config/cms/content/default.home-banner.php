<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);



$setting->col1()->field("home_banner_1")->label("Home Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col1()->field("main_title")->label("Banner title")->type('string');
$setting->col1()->field("main_text")->label("Banner text")->type('string');
$setting->col1()->field("main_subtitle")->label("")->type('string');

return $setting();
