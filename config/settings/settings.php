<?php

use app\lib\cms\Setting;

$setting = new Setting();

$general = $setting->category("general")->label("General");
$general->field("logo")->type("image")->label("Logo")->defaultValue("")->attribute("accept", "images/*");
$general->field("year")->type("string")->label("Year")->defaultValue("1987")->attribute("type", "number")->attribute("min", 0)->attribute("max", 9999);

$contries = $setting->repeater("countries");
$general->field("country")->label("Countries")->type("repeater")->defaultValue([])->attribute('style','width:80%')->prop("layout", [
    [
        $contries->field("country")->label("Country")->type("string")->prop('noLabel', true)->toArray(),
        $contries->field("link")->label("Country Link")->type("string")->prop('noLabel', true)->toArray(),
        $contries->field("position")->label("Position")->defaultValue("0")->type("string")->prop('noLabel', true)->toArray(),

    ]
]);

$social = $setting->category("social")->label("Social Media");
$social->field("facebook")->label("Facebook")->icon("mdiFacebook")->defaultValue("#");
$social->field("linkedin")->label("Linked In")->icon("mdiLinkedin")->defaultValue("#");
$social->field("youtube")->label("Youtube")->icon("mdiYoutube")->defaultValue("#");
$social->field("twitter")->label("X")->icon("mdiTwitter")->defaultValue("#");
$social->field("instagram")->label("Instagram")->icon("mdiInstagram")->defaultValue("#");

return $setting();
