<?php

namespace app\tiers\admin\api\controllers;

use app\components\inherits\rest\SController;

class MediaController extends SController
{
    public function actionUploadImage()
    {
        ini_set('memory_limit', '-1');
        set_time_limit(0);
        try {
            $section = post('section', 'images');
            $base64 = post('base64');
            $path = \ensureDirExist('@public/uploads/' . $section . '/' . date('Y/m/d'));
            $extension = explode('/', mime_content_type($base64))[1];
            $filename = rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . time() . '.' . $extension;
            if (file_put_contents($path . '/' . $filename, file_get_contents($base64))) {
                $size = getimagesize($path . '/' . $filename);
                return [
                    'url' => \baseAssetUrl() . '/uploads/' . $section . '/' . date('Y/m/d') . '/' . $filename,
                    'size' => sizeFormat(\filesize($path . '/' . $filename)),
                    'width' => $size[0],
                    'height' => $size[1],
                    'mime' => $size['mime'],
                    'bits' => $size['bits'],
                ];
            }
            error("Image not uploaded, try again");
        } catch (\Exception $e) {
            error($e->getMessage(), $e->getTrace());
        }
    }

    public function actionUploadFile()
    {
        ini_set('memory_limit', '-1');
        set_time_limit(0);
        try {
            $section = post('section', 'files');
            $base64 = post('base64');
            $name = post('name');
            $originalName = pathinfo($name, \PATHINFO_FILENAME);
            $extension = pathinfo($name, PATHINFO_EXTENSION);
            $path = \ensureDirExist('@public/uploads/' . $section . '/' . date('Y/m/d'));
            $extension = explode('/', mime_content_type($base64))[1];
            $filename = rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . rand(1000, 9999) . '-' . time() . '.' . $extension;
            if (file_put_contents($path . '/' . $filename, file_get_contents($base64))) {
                return [
                    'name' => $originalName,
                    'url' => \baseUrl() . '/uploads/' . $section . '/' . date('Y/m/d') . '/' . $filename,
                    'size' => sizeFormat(\filesize($path . '/' . $filename)),
                    'mime' => mime_content_type($path . '/' . $filename),
                    'extension' => $extension,
                ];
            }
            error("File not uploaded, try again");
        } catch (\Exception $e) {
            error($e->getMessage(), $e->getTrace());
        }
    }
}
