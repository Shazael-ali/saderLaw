<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("first_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);

$setting->local()->field("string")->label("Title of Page")->type("string");
$setting->local()->field("text")->label("Title of Image")->type("string");
$setting->local()->field("title_section")->label("Title of section")->type('string');
$setting->local()->field("message")->label("Message")->type("string");

return $setting();
