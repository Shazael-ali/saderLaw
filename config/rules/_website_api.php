<?php

return [
    'POST media/file' => '/media/upload-file',
    'GET publications' => '/publications/get-publications',
    'GET lastNews' =>      '/news/get-news',
    'GET latestpublications' => '/publications/get-all-publications',
    'GET search/<keyword:\d+>' => '/search/index',
    'GET News'  =>  '/news/get-all-news',
    'GET articles' => '/articles/get-all-articles',
    'GET highlights'        => '/highlights/get-all-highlights',
    'GET locations' => '/locations/get-locations'

];
