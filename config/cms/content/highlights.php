<?php
use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->col1()->field("image")->label("Highlights Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg","image/png"])->prop("aspect-ratio", 398  / 318)->prop("crop", true);
$setting->col1()->field("pdf")->label("Upload your PDF")->type("file");
$setting->col1()->field('date')->type('date')->label('Date');
$setting->col3()->field('lang')->label("lang")->type("select")->prop('options',array(
        ['value' => '0', 'label' =>'English'],
        ['value' => '1', 'label' => 'Arabic']));
return $setting();
