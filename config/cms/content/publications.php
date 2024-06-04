<?php

use app\lib\cms\ContentType;

$setting = new ContentType();




$setting->col1()->field("publications_title")->label("Title")->type("string");


return $setting();
