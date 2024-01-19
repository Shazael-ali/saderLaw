<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$peoples = $setting->repeater("peoples");
$setting->col2()->field("peoples")->label("people")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $peoples->field("image")->label("Banner Image")->type("image")->prop("accept", "images/jpg")->toArray()
    ],
    [
        $peoples->field("name")->type("string")->label("Full Name")->defaultValue("")->toArray(),
    ],
    [
        $peoples->field("jobposition")->type("text")->label("Job Position")->defaultValue("")->toArray(),
    ],

]);

return $setting();
