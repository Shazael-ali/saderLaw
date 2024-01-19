<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$practices = $setting->repeater("practices");
$setting->col2()->field("practices")->label("Practice")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $practices->field("image")->label("Practice Image")->type("image")->prop("accept", "images/jpg")->toArray()
    ],
    [
        $practices->field("title")->type("string")->label("Practice Title")->defaultValue("")->toArray(),
    ],
    [
        $practices->field("description")->type("text")->label("Practice Description")->defaultValue("")->toArray(),
    ],

]);

return $setting();
