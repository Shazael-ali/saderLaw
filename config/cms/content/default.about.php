<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->local()->field("homeimage")->label("Home brief image")->type("image")->prop("accept", "images/jpg");
$setting->local()->field("briefTitle")->label("Home breif title")->type("text");
$setting->local()->field("briefDescription")->label("Home breif description")->type("text");
return $setting();
