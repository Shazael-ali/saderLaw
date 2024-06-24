<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->max(1);

$setting->col1()->field("about_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("about_textimage")->label("Main Text")->type("text");

$setting->col1()->field("section_title")->label("Section Title")->type("string");
$setting->col1()->field("home_image")->label("home About image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 8 / 4)->prop("crop", true);
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field("video")->label("Video ID")->type("string");

$setting->col1()->field("image_title")->label("outer Pragragh")->type("text");
$setting->col1()->field("image_text")->label("Inner Paragrah")->type("text");


$setting->col2()->field("top_image")->label("About image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col2()->field("isvideo_1")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("video_1")->label("Video ID")->type("string");
$setting->col2()->field("info")->label("pragraph")->type("text");
$setting ->col2()->field("bold_title")->label("Bold Title")->type("text");

$setting->col3()->field("center_image")->label(" Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col3()->field("isvideo_2")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col3()->field("video_2")->label("Video ID")->type("string");

$setting->col3()->field("center_text_1")->label("paragrah")->type("text");

$setting->col3()->field("bottom_title")->label("Title")->type("string");
$setting->col3()->field("bottom_image")->label(" Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col3()->field("isvideo_3")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col3()->field("video_3")->label("Video ID")->type("string");
$setting->col3()->field("bottom_paragrah")->label("Paragrah Title")->type("text");
$setting->col3()->field("bottom_subparagrah")->label("Paragrah")->type("text");
return $setting();
