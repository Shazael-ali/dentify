<?php

use app\lib\cms\Setting;

$setting = new Setting();

$general = $setting->category("general")->label("General");
$general->field("logo")->type("image")->label("Logo")->defaultValue("")->attribute("accept", "images/*");
$general->field("year")->type("string")->label("Year")->defaultValue("1987")->attribute("type", "number")->attribute("min", 0)->attribute("max", 9999);

$ip = $setting->repeater("allowedIp");
$general->field("allowedIp")->label("Allow Access From IP")->type("repeater")->defaultValue([])->attribute('style', 'width:80%')->prop("layout", [
    [
        $ip->field("ip")->label("IP")->type("string")->prop('noLabel', true)->toArray(),
    ]
]);

$social = $setting->category("social")->label("Social Media");
$social->field("instagram")->label("Instagram")->icon("mdiInstagram")->defaultValue("#");
$social->field("twitter")->label("Twitter")->icon("mdiTwitter")->defaultValue("#");
$social->field("facebook")->label("Facebook")->icon("mdiFacebook")->defaultValue("#");

$contact = $setting->category("contact")->label("Contact");
$contact->field("tel")->label("Tel")->type('phone');
$contact->field("fax")->label("Fax")->type('phone');
$contact->field("email")->label("Email")->icon("mdiEmail");

$address = $setting->category("address")->label("Address");
$address->field("address")->label("Address");
$address->field("latitude")->label("Latitude")->type('string');
$address->field("longitude")->label("Longitude")->type('string');

return $setting();
