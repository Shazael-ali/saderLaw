<?php

use app\lib\cms\ContentType;

$setting = new ContentType();




$setting->col1()->field("publications_title")->label("Title")->type("string");

$setting->col1()->field("image_publication")->label('Image')->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 2000 / 1500)->prop("crop", true);
$setting->col1()->field("except")->Label("Except")->type("text");
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field('video')->label("Video ID")->type("string");

$setting->col1()->field('date')->type('date')->label('Date');

$setting->col2()->field('writer')->type('string')->label('Writer');

$setting->col2()->field('tag')->type('string')->label('Tag');

$tags = $setting->repeater("Tags");
$setting->col2()->field("Tags")->label("Tags")->type("repeater")->defaultValue([])->prop("layout", [

    [
        $tags->field("tag")->label("Tag")->type("string")->toArray()
    ]

]);

return $setting();
