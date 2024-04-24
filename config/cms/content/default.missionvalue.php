<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);


$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);
$setting->col1()->field("mission_textimage")->label("Main Text")->type("text");



$setting->col2()->field("mission_title")->label("Vision title")->type("string");
$setting->col2()->field("mission_image")->label("Mission image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"]);

$setting->col2()->field("info_1")->label("pragraph")->type("text");
$setting->col2()->field("info_2")->label("")->type("text");
$setting->col2()->field("info_3")->label("")->type("text");

$setting->col2()->field("vision_title")->label("Vision text")->type("text");

$setting->col3()->field("value_title")->label("Title")->type("string");
$setting->col3()->field("value_subtitle")->label("Title")->type("text");

//  $values = $setting->repeater("values");
//  $setting->col3()->field("values")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
//     //  [
//     //      $values->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->toArray(),
//     //  ],
//     //  [
// //             $values->field("text")->label("title")->type("string")->toArray(),
// //      ],[
// //             $values->field("paragrah")->label("Paragrah")->type("text")->toArray(),
// //      ]



//  ]);

$valuesDetails = $setting->repeater("values");
$setting->col3()->field("values")->label("Values")->type("repeater")->defaultValue([])->prop("layout", [
    // [
    //     $valuesDetails->field("value_image")->label("value image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->toArray(),
    // ], [
    //     $valuesDetails->field("text")->label("title")->type("string")->toArray(),
    // ], [
    //     $valuesDetails->field("paragrah")->label("Paragrah")->type("text")->toArray(),
    // ]

]);
return $setting();
