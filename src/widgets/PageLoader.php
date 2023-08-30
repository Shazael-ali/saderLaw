<?php

namespace app\widgets;

use app\components\inherits\base\Widget;
use yii\helpers\Url;
use yii\web\View;

class PageLoader extends Widget
{

  public function init()
  {
    parent::init();
    $this->_loadCss();
  }

  public function run()
  {
    return $this->_minifierHtml($this->render("page-loader.twig"));
  }

  private function _minifierHtml($code)
  {
    $search = array(

      // Remove whitespaces after tags
      '/\>[^\S ]+/s',

      // Remove whitespaces before tags
      '/[^\S ]+\</s',

      // Remove multiple whitespace sequences
      '/(\s)+/s',

      // Removes comments
      '/<!--(.|\s)*?-->/'
    );
    $replace = array('>', '<', '\\1');
    $code = preg_replace($search, $replace, $code);
    return $code;
  }

  private function _loadCss()
  {

    $imagesPath = str_replace(tier()->path, "", Url::base(true)) . "/images";

    $js = <<< JS
        document.addEventListener("readystatechange", async (event) => {
            if (event.target.readyState === "complete") {
              setTimeout(() => {
                document.querySelector(".page-loader")?.classList?.add("loaded");
              }, 1500);
            }
        });
        addEventListener("beforeunload",  () => {
            document.querySelector(".page-loader")?.classList?.remove("loaded");
            document.querySelector(".page-loader")?.classList?.add("open");
        });
        JS;

    $css = <<< CSS
      :root{
        --path: var(--bs-info);
        --dot: var(--bs-primary);
        --duration: 3s;
        --bg: var(--bs-gray-200);
      }

      html[data-bs-theme=dark]{
        --path: var(--bs-info);
        --dot: var(--bs-orange);
        --duration: 3s;
        --bg: var(--bs-gray-900);
      }

      .page-loader{
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: column;
        gap: 50px;
        font: 1em/1.5 "Varela Round", sans-serif;
        background-color: var(--bg);
        font-size: calc(16px + (20 - 16) * (100vw - 320px) / (1280 - 320));
        z-index: 99999;
        transform: translateY(0);
      }

      .page-loader.open {
        transition: all .5s ease;
        transform: translateY(0);
        animation: openFromDown 1s;
        animation-fill-mode: forwards;
      }

      .page-loader.loaded {
        transform: translateY(-100vh);
        animation: closeToUp 1s;
        animation-fill-mode: forwards;
        pointer-events: none;
      }

      .page-loader .logo {
        height: 200px;
        min-height: 200px;
        width: 100%;
        max-width: 300px;
        background: url("{$imagesPath}/logo.svg") no-repeat center #ced2dd;
        background-size: auto 90%;
        margin: 50px auto 0;
        border-radius: 15px;
      }

      .page-loader .loader-wrapper{
        position: relative;
        margin: 0 auto;
        flex: auto;
        display: flex;
        flex-direction: row;
        gap: 100px;
        padding-top: 44px;
        justify-content: center;
      }

      .page-loader .loader-wrapper .loader {
        
        width: 44px;
        height: 44px;
        position: relative;
        scale: 2;
      }

      .page-loader .loader-wrapper .loader:before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        position: absolute;
        display: block;
        background: var(--dot);
        top: 37px;
        left: 19px;
        transform: translate(-18px, -18px);
        -webkit-animation: dotRect var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
                animation: dotRect var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
      }
      .page-loader .loader-wrapper .loader svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .page-loader .loader-wrapper .loader svg rect,
      .page-loader .loader-wrapper .loader svg polygon,
      .page-loader .loader-wrapper .loader svg circle {
        fill: none;
        stroke: var(--path);
        stroke-width: 10px;
        stroke-linejoin: round;
        stroke-linecap: round;
      }
      .page-loader .loader-wrapper .loader svg polygon {
        stroke-dasharray: 145 76 145 76;
        stroke-dashoffset: 0;
        -webkit-animation: pathTriangle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
                animation: pathTriangle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
      }
      .page-loader .loader-wrapper .loader svg rect {
        stroke-dasharray: 192 64 192 64;
        stroke-dashoffset: 0;
        -webkit-animation: pathRect 3s cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
                animation: pathRect 3s cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
      }
      .page-loader .loader-wrapper .loader svg circle {
        stroke-dasharray: 150 50 150 50;
        stroke-dashoffset: 75;
        -webkit-animation: pathCircle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
                animation: pathCircle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
      }
      .page-loader .loader-wrapper .loader.triangle {
        width: 48px;
      }
      .page-loader .loader-wrapper .loader.triangle:before {
        left: 21px;
        transform: translate(-10px, -18px);
        -webkit-animation: dotTriangle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
                animation: dotTriangle var(--duration) cubic-bezier(0.785, 0.135, 0.15, 0.86) infinite;
      }

      @keyframes openFromDown {
        from {
          transform: translateY(100vh);
          z-index: 99999;
          opacity: 0;
        }
        to{
          transform: translateY(0);
          z-index: 99999;
          opacity: 1;
        }
      }

      @keyframes closeToUp {
        from {
          transform: translateY(0);
          z-index: 99999;
          opacity: 1;
        }
        to{
          transform: translateY(-100vh);
          z-index: 99999;
          opacity: 0;
        }
      }

      @keyframes pathTriangle {
        33% {
          stroke-dashoffset: 74;
        }
        66% {
          stroke-dashoffset: 147;
        }
        100% {
          stroke-dashoffset: 221;
        }
      }

      @keyframes dotTriangle {
        33% {
          transform: translate(0, 0);
        }
        66% {
          transform: translate(10px, -18px);
        }
        100% {
          transform: translate(-10px, -18px);
        }
      }

      @keyframes pathRect {
        25% {
          stroke-dashoffset: 64;
        }
        50% {
          stroke-dashoffset: 128;
        }
        75% {
          stroke-dashoffset: 192;
        }
        100% {
          stroke-dashoffset: 256;
        }
      }

      @keyframes dotRect {
        25% {
          transform: translate(0, 0);
        }
        50% {
          transform: translate(18px, -18px);
        }
        75% {
          transform: translate(0, -36px);
        }
        100% {
          transform: translate(-18px, -18px);
        }
      }

      @keyframes pathCircle {
        25% {
          stroke-dashoffset: 125;
        }
        50% {
          stroke-dashoffset: 175;
        }
        75% {
          stroke-dashoffset: 225;
        }
        100% {
          stroke-dashoffset: 275;
        }
      }

    CSS;

    $css = preg_replace('!/\*[^*]*\*+([^/][^*]*\*+)*/!', '', $css);
    // Remove spaces before and after selectors, braces, and colons
    $css = preg_replace('/\s*([{}|:;,])\s+/', '$1', $css);
    // Remove remaining spaces and line breaks
    $css = str_replace(array("\r\n", "\r", "\n", "\t", '  ', '    ', '    '), '', $css);

    $this->view->registerJs($js, View::POS_HEAD);
    $this->view->registerCss($css);
  }
}
