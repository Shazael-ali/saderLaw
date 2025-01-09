<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->col1()->field('type')->label("Please Check Type")->type("select")->prop('options', array(
    ['value' => '0', 'label' => 'News'],
    ['value' => '1', 'label' => 'Insights']
));
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 400 / 400)->prop("crop", true);
$setting->col1()->field("isvideo")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col1()->field('video')->label('Video ID')->type("string");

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
