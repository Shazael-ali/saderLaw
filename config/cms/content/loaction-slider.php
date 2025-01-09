<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->col1()->field("first_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 19200 / 9080)->prop("crop", true);
$setting->col1()->field("string")->label("Title")->type("string");


return $setting();
