<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->col1()->field("article_Image")->label("Article Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio",401  / 401)->prop("crop", true);
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->col1()->field('video')->type('string')->label('Video ID ');
$setting->col1()->field("title")->label("Title")->type("string");
$setting->col1()->field("check")->label('Home')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field("articles_pdf")->label("Upload your PDF")->type("file");

$setting->col1()->field("article_details")->label("Details")->type("text");

$setting->col1()->field('date')->type('date')->label('Date');

$setting->col2()->field('writer')->type('string')->label('Writer');

$setting->col2()->field('location')->type('string')->label('Location');

$tags = $setting->repeater("Tags");
$setting->col2()->field("Tags")->label("Tags")->type("repeater")->defaultValue([])->prop("layout", [

    [
        $tags->field("tag")->label("Tag")->type("string")->toArray()
]

]);

$setting->col1()->field("article_inner")->label("")->type("text");


return $setting();
