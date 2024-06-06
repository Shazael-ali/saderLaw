<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->col1()->field("article_Image")->label("Article Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg"])->prop("aspect-ratio",401  / 401)->prop("crop", true);

$setting->col1()->field("articles_pdf")->label("Upload your PDF")->type("file");

$setting->col1()->field("article_details")->label("Details")->type("text");

$setting->col1()->field('date')->type('date')->label('Date');

$setting->col2()->field('video')->type('string')->label('Video ID ');




return $setting();
