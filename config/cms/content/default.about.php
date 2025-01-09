<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->max(1);

$setting->col1()->field("about_image")->label("Outer Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 680
 / 384)->prop("crop", true);


$setting->local()->field("about_textimage")->label("Top Text Image ")->type("text");
$setting->local()->field("section_title")->label("Section Title")->type("string");

$setting->col1()->field("home_image")->label("home About image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 8 / 4)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg.image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);

$setting->col1()->field("video")->label("Video ID")->type("string");
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");



$setting->col2()->field("top_image")->label("About Image Section(1)")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 646)->prop("crop", true);

$setting->col2()->field("isvideo_1")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("video_1")->label("Video ID")->type("string");

$setting->local()->field('info')->label("Description (1)")->type("text");

$setting->local()->field("bold_title")->label("Bold Title")->type("text");


$setting->col3()->field("center_image")->label("Image (3)")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])-> prop("aspect-ratio", 820 / 224
)->prop("crop", true);
$setting->col3()->field("video_2")->label("Video ID")->type("string");
$setting->col3()->field("isvideo_2")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");


$setting->local()->field("center_text_1")->label("Description (3)")->type("text");

$setting->local()->field("bottom_title")->label("Title section (4)")->type("string");
$setting->col3()->field("bottom_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio",820 / 370
)->prop("crop", true);

$setting->col3()->field("video_3")->label("Video ID")->type("string");
$setting->col3()->field("isvideo_3")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");


$setting->local()->field('bottom_paragrah')->label("Title Paragrah(4) ")->type("text");
$setting->local()->field("bottom_subparagrah")->label("Paragrah (4)")->type("text");
return $setting();
