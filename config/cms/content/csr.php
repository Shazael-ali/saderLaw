<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col2()->field("image")->label("CSR Image")->type("image")->defaultValue(null)->attribute('accept', 'images/*');

return $setting();
