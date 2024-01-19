<?php

function navMenu()
{
    return [
        ['label' => yii::t('app', 'Who We Are', language()), 'url' => baseUrl() . "/About"],
        ['label' => yii::t('app', 'Our People', language()), 'url' => baseUrl() . "/Services"],
        ['label' => yii::t('app', 'Practice Areas', language()), 'url' => baseUrl() . "/Career"],
        ['label' => yii::t('app', 'Resources', language()), 'url' => baseUrl() . "/ContactUs"],
        ['label' => yii::t('app', 'Location', language()), 'url' => baseUrl() . "/ContactUs"],
        ['label' => yii::t('app', 'Contact Us', language()), 'url' => baseUrl() . "/ContactUs"],
    ];
}
