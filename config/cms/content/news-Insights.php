<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 400 / 400)->prop("crop", true);
$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("text")->label("news")->type("text");
$setting->col1()->field('date')->type('date')->label('Date');



return $setting();
