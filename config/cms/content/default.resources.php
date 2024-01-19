<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$resources = $setting->repeater("resources");
$setting->col2()->field("resources")->label("Resources")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $resources->field("file")->label("Resources File")->type("file")->toArray()
    ],
    [
        $resources->field("excerpt")->type("string")->label("Resources Excerpt")->defaultValue("")->toArray(),
    ],
    [
        $resources->field("title")->type("string")->label("Resources Title")->defaultValue("")->toArray(),
    ],
    [
        $resources->field("description")->type("text")->label("Resources Description")->defaultValue("")->toArray(),
    ],

]);

return $setting();
