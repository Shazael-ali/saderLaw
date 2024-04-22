<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3)->prop("crop", true);
$setting->col1()->field("string")->label("Title")->type("string");
$setting->col1()->field("text")->label("Paragrah")->type("text");
$setting->col1()->field("date")->label("Date")->type("date")->defaultValue(null);

$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3)->prop("crop", true);
$setting->col2()->field("string")->label("Title")->type("string");
$setting->col2()->field("text")->label("Paragrah")->type("text");
$setting->col2()->field("date")->label("Date")->type("date")->defaultValue(null);
return $setting();
