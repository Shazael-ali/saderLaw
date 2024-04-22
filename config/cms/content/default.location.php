<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);



$setting->max(1);
$setting->col1()->field("section")->Label("Section Name")->type("string");

$location = $setting->repeater("Locations");
$setting->col1()->field("locations")->label("Locations")->type("repeater")->defaultValue([])->prop("layout", [
[
        // $location->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->toArray(),
],[
        $location->field("text")->label("Location")->type("string")->toArray(),
]
,[
      $location->field("check")->label('')->type("toggle")->prop("trueValue","1")->prop("falseValue","0")->toArray()
]



]);

return $setting();
