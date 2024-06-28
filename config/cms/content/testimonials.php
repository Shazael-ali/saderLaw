<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->local()->field("author")->label("author")->type("string");
return $setting();
