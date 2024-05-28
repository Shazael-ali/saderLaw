<?php

use yii\helpers\Html;
use yii\helpers\Url;
/* @var $this \yii\web\View view component instance */
/* @var $message \yii\mail\MessageInterface the message being composed */
/* @var $content string main view render result */

$baseUrl = urlManager()->getBaseUrl();
if (isset($message)) {
    $logo = alias('@public/images/logo.svg');
    $cid = $message->embed($logo);
} else {
    $cid = $baseUrl . '/images/mail-logo.png';
}
try {
    $arrContextOptions = [
        "ssl" => [
            "verify_peer" => false,
            "verify_peer_name" => false,
        ],
    ];
    // $css = file_get_contents($baseUrl . '/css/foundation-emails.css', false, stream_context_create($arrContextOptions));
    // $css .= file_get_contents($baseUrl . '/css/mail.min.css', false, stream_context_create($arrContextOptions));
} catch (\Exception $e) {
    // $css = file_get_contents(alias('@public/css/foundation-emails.css'));
    // $css .= file_get_contents(alias('@public/css/mail.min.css'));
}
?>
<!-- Emails use the XHTML Strict doctype -->
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "https://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="https://www.w3.org/1999/xhtml" lang="<?= language() ?>">

<head>
    <!-- The character set should be utf-8 -->
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <!-- Enables media queries -->
    <meta name="viewport" content="width=device-width" />
    <style>
    </style>
</head>

<body>
    <!-- Injection point for the inline <style> element. Don't remove this comment! -->
    <!-- <style> -->
    <!-- Wrapper for the body of the email -->
    <table class="body" data-made-with-foundation>
        <tr>
            <td class="logo-wrapper">
                <table class="container" align="center">
                    <tbody>
                        <tr>
                            <td class="text-center">
                                <a href="<?= $baseUrl ?>" style="text-decoration:none;">
                                    <img src="<?= $cid ?>" width="165" height="60" alt="Logo" class="logo text-center">
                                    <div class="name text-center">SaderLaw</div>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
        <tr>
            <td class="main-title-wrapper">
                <table class="container" align="center">
                    <tbody>
                        <tr>
                            <td>
                                <h1 class="main-title"><?= $this->title ?></h1>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
        <tr>
            <!-- The class, align, and <center> tag center the container -->
            <td class="float-center" valign="top">
                <table class="container" align="center">
                    <tbody>
                        <tr>
                            <td>
                                <table class="wrapper">
                                    <tbody>
                                        <tr>
                                            <td class="wrapper-inner" style="padding: 25px 0;">
                                                <?= $content ?>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
        <tr>
            <td class="footer-wrapper">
                <table class="container" align="center">
                    <tbody>
                        <tr>
                            <td>
                                <p>&copy; SaderLaw <?= date('Y') ?>, All rights reserved.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
