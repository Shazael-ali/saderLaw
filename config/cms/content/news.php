<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/png", "image/png"]);
$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("text")->label("news")->type("text");
$setting->col1()->field('date')->type('date')->label('Date');

return $setting();
