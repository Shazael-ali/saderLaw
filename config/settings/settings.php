<?php

use app\lib\cms\Setting;

$setting = new Setting();


$social = $setting->category("social")->label("Social Media");
$social->field("facebook")->label("Facebook")->icon("mdiFacebook")->defaultValue("#");
$social->field("twitter")->label("Twitter")->icon("mdiTwitter")->defaultValue("#");
$social->field("youtube")->label("Youtube")->icon("mdiYoutube")->defaultValue("#");
$social->field("instagram")->label("Instagram")->icon("mdiInstagram")->defaultValue("#");
$social->field("linkedin")->label("Linkedin")->icon("mdiLinkedin")->defaultValue("#");


return $setting();
