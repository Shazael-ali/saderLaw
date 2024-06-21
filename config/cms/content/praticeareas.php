<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->col1()->field('title')->label("Title")->type('string');
$setting->col1()->field('sub_title')->label('sub title')->type('string');
$setting->col1()->field("outer_image")->label("Outer Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 400/ 154)->prop("crop", true);
$setting->col1()->field("main_image")->label("Main Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio",  1990 / 625)->prop("crop", true);
$setting->col1()->field('description')->label('Description')->type('text');


$setting->col2()->field("inner_image")->label("Inner Image")->type("image")->prop("accept", ["image/jpg","image/jpeg"])->prop("aspect-ratio", 1880 / 909)->prop("crop", true);

$setting->col2()->field("title_innerimage")->label("inner Image Title")->type("text");
$setting->col2()->field("paragrah_inner_first")->label("")->type("text");


//section 1
$setting->col2()->field('sectionone_title')->label('Title')->type('string');
$setting->col2()->field('sectionone_image')->label('Image')->type('image')->prop("accept", ["image/jpg","image/jpeg"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col2()->field("sectionone_video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo-1")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->col2()->field('sectionone_paragrah_first')->label('')->type('text');

//section 2

$setting->col2()->field('sectiontwo_title')->label('Title')->type('string');
$setting->col2()->field('sectiontwo_image')->label('Image')->type('image')->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 / 384)->prop("crop", true);
$setting->col2()->field("sectiontwo_video")->label("Video ID")->type("string");
$setting->col2()->field("isvideo-2")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field('sectiontwo_paragrah_first')->label('')->type('text');


//section 3

$setting->col3()->field('sectionthree_title')->label('Title')->type('string');
$setting->col3()->field('sectionthree_image')->label('Image')->type('image')->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col3()->field("sectionthree_video")->label("Video ID")->type("string");
$setting->col3()->field("isvideo-3")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col3()->field('sectionthree_paragrah_first')->label('')->type('text');



//section 4

$setting->col3()->field('sectionfour_title')->label('Title')->type('string');
$setting->col3()->field('sectionfour_image')->label('Image')->type('image')->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col3()->field("sectionfour_video")->label("Video ID")->type("string");
$setting->col3()->field("isvideo-4")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col3()->field('sectionfour_paragrah')->label('')->type('text');

//SECTION 5

$setting->col3()->field('sectionfive_title')->label('Title')->type('string');
$setting->col3()->field('sectionfive_image')->label('Image')->type('image')->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col3()->field("sectionfive_video")->label("Video ID")->type("string");
$setting->col3()->field("isvideo-5")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col3()->field('sectionfive_paragrah')->label('')->type('text');

return $setting();
