<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->local()->field("home_title")->Label("Home page Title")->type("string");
$setting->local()->field("location_title")->label("Location Page Title")->type("string");

return $setting();
