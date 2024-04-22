<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
// $setting->linked();

$setting->max(1);

$setting->col1()->field("section_title")->label("Section Title")->type("string");
$setting->col1()->field("home_image")->label("home About image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 8 / 4)->prop("crop", true);

$setting->col1()->field("image_title")->label("Pragragh")->type("text");
$setting->col1()->field("image_text")->label("sub-Paragrah")->type("text");
// $setting->col1()->field("url")->label("Link Page")->type("string");

$setting->col1()->field("about_image") ->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("about_textimage")->label("Main Text")->type("text");

$setting->col1()->field("Tap_1")->type("string");
$setting->col1()->field("url_tap1")->type("string");

$setting->col1()->field("Tap_2")->type("string");
$setting->col1()->field("url_tap2")->label("url")->type("string");

$setting->col1()->field("Tap_3")->type("string");
$setting->col1()->field("url_tap3")->label("url")->type("string");

$setting->col1()->field("Tap_4")->type("string");
$setting->col1()->field("url_tap4")->label("url")->type("string");

$setting->col2()->field("top_image")->label("About image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col2()->field("info_1")->label("pragraph")->type("text");
$setting->col2()->field("info_2")->label("")->type("text");

$setting->col2()->field("title_info")->label("")->type("string");


$praticeArea = $setting -> repeater("practice Area");
$setting->col2()->field("practice_area")->label("Practice Area")->type("repeater")->defaultValue([])->prop("layout", [
    [

        $praticeArea->field("text")->label("Areas")->type("string")->toArray(),
        $praticeArea->field("url")->label("Link page")->type("string")->toArray()
   ]


]);

$setting ->col3()->field("bold_title")->label("Title")->type("text");
$setting->col3()->field("center_image")->label(" Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col3()->field("center_text_1")->label("paragrah")->type("text");
$setting->col3()->field("center_text_2")->label("paragrah")->type("text");
$setting->col3()->field("center_text_span")->label("Span text")->type("text");

$setting->col3()->field("bottom_image")->label(" Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col3()->field("bottom_title")->label("Title")->type("string");
$setting->col3()->field("bottom_paragrah")->label("Paragrah")->type("text");
$setting->col3()->field("bottom_subparagrah")->label(" ")->type("text");
return $setting();
