<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);



$setting->max(1);

$setting->col1()->field("first_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19230 / 6250)->prop("crop", true);
$setting->col1()->field("string")->label("Title")->type("string");
$setting->col1()->field("text")->label("Paragrah")->type("string");
$setting->col1()->field("title")->label("Title")->type('string');

$setting->col2()->field("section")->Label("Section Name")->type("string");

$location = $setting->repeater("Locations");
$setting->col1()->field("locations")->label("Locations")->type("repeater")->defaultValue([])->prop("layout", [
[

],[
        $location->field("text")->label("Location")->type("string")->toArray(),

],
    [
        $location->field("directions")->label("Add Pin on map")->type("string")->toArray(),
    ],
[
        $location->field("office")->label("Name office")->type("string")->toArray(),
    ],
    [
        $location->field("address")->label("address")->type("string")->toArray(),
    ], [
        $location->field("phone")->label("phone")->type("string")->toArray(),
    ],
    [
        $location->field("email")->label("email")->type("string")->toArray(),
    ],
[
      $location->field("check")->label('')->type("toggle")->prop("trueValue","1")->prop("falseValue","0")->toArray()
]



]);

return $setting();
