<?php

use app\lib\cms\ContentType;

$setting = new ContentType();





$setting->col1()->field("testimonial")->label("Testimonial")->type("text");
$setting->col2()->field("author")->label("author")->type("string");






return $setting();
