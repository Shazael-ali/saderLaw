<?php

use app\lib\cms\ContentType;

$setting = new ContentType();




$setting->col1()->field("image")->type("image")->label("Person Image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 258 / 258)->prop("crop", true);
$setting->col1()->field("profile_image")->type("image")->label("Image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 323
 / 447)->prop("crop", true);
$setting->col1()->field("check")->label('Home')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->col2()->field("linked_in")->label("linked-in")->type("string");
$setting->col2()->field("email")->label("Email")->type("string");

$setting->local()->field("legancy_age")->label("legacy Age")->type('string');
$setting->local()->field("legancy_details")->label("legacy Details")->type('text');
$setting->local()->field("is_legancy")->label('Check this Toggle if is legacy !')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field("jobposition")->label("Job Position")->type("string");
$setting->local()->field('details')->label("Details")->type("text");
$setting->local()->field("publications")->label("Publications")->type("text");
$setting->local()->field("education")->label("Education")->type("text");
$setting->local()->field("Certifications")->label("Certfication")->type("text");
$setting->local()->field("Bar_admissons")->label("Bar Admissions")->type("text");
$setting->local()->field("special_project")->label("Special Projects")->type("text");
$setting->local()->field("languages")->label("Languages")->type("string");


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
