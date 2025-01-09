<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 521 / 347)->prop("crop", true);
$setting->col1()->field("thumbnail_image")->label("Thumbnail Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 259 / 173)->prop("crop", true);

return $setting();
