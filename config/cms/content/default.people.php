<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);

$setting->col1()->field("section")->label("Home People section ")->type('text');
$setting->col1()->field("home_text")->label("Home People Description")->type('text');
$setting->col2()->field("main_image")->label("Our people image")->type("image")->prop("accept", ["image/png", "image/png"]);
$setting->col2()->field("main_text")->label("our people text")->type('text');




return $setting();
