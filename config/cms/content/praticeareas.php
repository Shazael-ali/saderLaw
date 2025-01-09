<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("outer_image")->label("Outer Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 400 / 154)->prop("crop", true);
$setting->col1()->field("main_image")->label("Inner Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio",  1990 / 625)->prop("crop", true);
$setting->col1()->field("mobile")->label("Image Mobile ")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 576 / 800)->prop("crop", true);
$setting->local()->field('description')->label('Home Description')->type('text');


$setting->col2()->field("inner_image")->label("Image (1)")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 1880 / 909)->prop("crop", true);

$setting->local()->field("title_innerimage")->label("Image Title (1)")->type("text");
$setting->local()->field("paragrah_inner_first")->label("Image Description (1)")->type("text");

//section 1
$setting->local()->field('sectionone_title')->label('Title Section (2)')->type('string');
$setting->col2()->field('sectionone_image')->label('Image Section (2)')->type('image')->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);

$setting->col2()->field("sectionone_Video")->label("Video ID (1)")->type("string");
$setting->col2()->field("isvideo_1")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field('sectionone_paragrah_first')->label('Description Section (2)')->type('text');

//section 2
$setting->local()->field('sectiontwo_title')->label('Title Section (3)')->type('string');
$setting->col2()->field('sectiontwo_image')->label('Image Section (3)')->type('image')->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 384)->prop("crop", true);
$setting->col2()->field("sectiontwo_video")->label("Video ID (3)")->type("string");
$setting->col2()->field("isvideo_2")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field('sectiontwo_paragrah_first')->label('Description Section (3)')->type('text');


//section 3

$setting->local()->field('sectionthree_title')->label('Title Section (4)')->type('string');
$setting->col3()->field('sectionthree_image')->label('Image Section (4)')->type('image')->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col3()->field("sectionthree_video")->label("Video ID (4)")->type("string");
$setting->col3()->field("isvideo_3")->label('Add Your Video ID')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field('sectionthree_paragrah_first')->label('Description Section (4)')->type('text');

//section 4

$setting->local()->field('sectionfour_title')->label('Title Section (5)')->type('string');
$setting->col3()->field('sectionfour_image')->label('Image Section (5)')->type('image')->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 820 / 325)->prop("crop", true);
$setting->col3()->field("sectionfour_video")->label("Video ID (5)")->type("string");
$setting->col3()->field("isvideo_4")->label('Add Your Video ID ')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field('sectionfour_paragrah')->label('Description Section (5)')->type('text');



return $setting();
