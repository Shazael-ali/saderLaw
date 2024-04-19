<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("intellectual_titleimage")->label("Main Text")->type("string");
$setting->col1()->field("intellectual_textimage")->label("")->type("string");

$setting->col1()->field("poperty_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("poperty_titleimage")->label("Title")->type("text");
$setting->col1()->field("poperty_text1")->label("")->type("text");
$setting->col1()->field("poperty_text2")->label("")->type("text");
$setting->col1()->field("poperty_text3")->label("")->type("text");
$setting->col1()->field("poperty_text4")->label("")->type("text");


$setting->col2()->field("trademark_image")->label("Trademark Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col2()->field("trademark_title")->label("TItle")->type('string');
$setting->col2()->field("trademark_text1")->label("")->type("text");
$setting->col2()->field("trademark_text2")->label("")->type("text");


$setting->col2()->field("copyRight_image")->label("copyRight Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col2()->field("copyRight_title")->label("Title")->type("string");
$setting->col2()->field("copyRight_text1")->label("")->type("text");
$setting->col2()->field("copyRight_text2")->label("")->type("text");
$setting->col2()->field("copyRight_text3")->label("")->type("text");
$setting->col2()->field("copyRight_text4")->label("")->type("text");


$setting->col3()->field("patent_image")->label("patent Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col3()->field("patent_title")->label("Title")->type("string");
$setting->col3()->field("patent_text1")->label("")->type("text");
$setting->col3()->field("patent_text2")->label("")->type("text");


$setting->col3()->field("industrial_image")->label("industrial Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col3()->field("industrial_title")->label("Title")->type("string");
$setting->col3()->field("industrial_text1")->label("")->type("text");



return $setting();
