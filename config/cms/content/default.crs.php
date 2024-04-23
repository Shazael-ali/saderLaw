<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("section")->label("Section Type")->type("string");
$setting->col1()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 4 / 3)->prop("crop", true);
$setting->col1()->field("Title")->label("Title")->type("text");
$setting->col1()->field("pargraph")->label("Paragrah")->type("text");
$setting->col1()->field("link")->label("button")->type("text");


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("crs_textimage")->label("Main Text")->type("text");



$setting->col3()->field("crs_parag")->label("CRS Paragrah")->type("text");
$setting->col3()->field("crs_image")->label("CRS image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);


$setting->col3()->field("project_title")->label("Title")->type("string");

$projects = $setting->repeater("projects");
$setting->col3()->field("projects")->label("PROJECTS")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $projects->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->toArray(),
    ],[
            $projects->field("text")->label("title")->type("string")->toArray(),
    ],[
            $projects->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    ],[
            $projects->field("button")->label("url")->type("string")->toArray()
    ]

]);

return $setting();
