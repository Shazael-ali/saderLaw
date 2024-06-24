<?php

use app\lib\cms\ContentType;

$setting = new ContentType();




$setting->col1()->field("image")->type("image")->label("Persone Image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 258 / 258)->prop("crop", true);
$setting->col1()->field("profile_image")->type("image")->label("Image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 323
 / 447)->prop("crop", true);
$setting->col1()->field("check")->label('active')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("name")->label("Full Name")->type("string");
$setting->col2()->field("jobposition")->label("Job Position")->type("string");

$setting->col2()->field("linked_in")->label("linked-in")->type("string");
$setting->col2()->field("email")->label("Email")->type("string");


$setting->col3()->field("legancy_age")->label("legancy Age")->type('string');
$setting->col3()->field("legancy_details")->label("legancy Details")->type('text');
$setting->col3()->field("is_legancy")->label('Check this Toggle if is legancy !')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->col3()->field('details')->label("Details")->type("text");
$setting->col3()->field("publications")->label("Publications")->type("text");
$setting->col3()->field("education")->label("Education")->type("text");
$setting->col3()->field("Certifications")->label("Certfication")->type("text");
$setting->col3()->field("Bar_admissons")->label("Bar Admissions")->type("string");

$setting->col3()->field("special_project")->label("Special Projects")->type("text");
$setting->col3()->field("languages")->label("Languages")->type("string");

$affiliations = $setting->repeater("affiliations");
$setting->col3()->field("affiliations")->label("Affiliations")->type("repeater")->defaultValue([])->prop("layout", [
    [
        $affiliations->field("text")->label("")->type("text")->type("string")->toArray()
    ]


]);

$praticeArea = $setting->repeater("praticeArea");
$setting->col2()->field('pratice_areas')->Label('Pratice Area')->type("repeater")->defaultValue([])->prop("layout", [
    [
        $praticeArea->field("text")->label("")->type("text")->type("string")->toArray()
    ]


]);



return $setting();
