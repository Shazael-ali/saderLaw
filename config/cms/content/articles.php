<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("article_Image")->label("Article Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio",401  / 401)->prop("crop", true);
$setting->col1()->field("articles_pdf")->label("Upload your PDF")->type("file");
$setting->col1()->field('video')->type('string')->label('Video ID ');
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->col1()->field("check")->label('Home')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field('date')->type('date')->label('Date');


$setting->local()->field('writer')->type('string')->label('Writer');
$setting->local()->field('location')->type('string')->label('Location');
$tags = $setting->repeater("Tags");
$setting->local()->field("Tags")->label("Tags")->type("repeater")->defaultValue([])->prop("layout", [

    [
        $tags->field("tag")->label("Tag")->type("string")->toArray()
    ]
]);


return $setting();
