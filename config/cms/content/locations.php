<?php
use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->col1()->field("first_image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio", 19200 / 9080)->prop("crop", true);

$setting->col1()->field("locations")->label("Location")->type("string");

$setting->col1()->field("latitude")->label("Latitude")->type("string");
$setting->col1()->field("longitude")->label("Longitude")->type("string");

$setting->col2()->field("office")->label("Name office")->type("string");
$setting->col2()->field("address")->label("Address")->type("string");
$setting->col2()->field("phone")->label("Phone")->type("string");
$setting->col2()->field("phone")->label("Phone Number")->type("phone")->defaultValue(null)->prop("defaultCountry", "LB")->prop("defaultCallingCode", "961");
$setting->col2()->field("email")->label("email")->type("string");

$setting->col1()->field("check")->label('Remotely')->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

return $setting();
