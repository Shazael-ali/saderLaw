<?php

return [

    [
        "route" => "/default/content",
        "pattern" => "About",
        "defaults" => [
            "id" => "cms.contents.default.about",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "Mission",
        "defaults" => [
            "id" => "cms.contents.default.missionvalue",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "CSR",
        "defaults" => [
            "id" => "cms.contents.default.crs",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "Testimonials",
        "defaults" => [
            "id" => "cms.contents.default.testimonials",
        ],
    ],
    // [
    //     "route" => "/default/content",
    //     "pattern" => "resources",
    //     "defaults" => [
    //         "id" => "cms.contents.default.resources",
    //     ],
    // ],
    // 'Contents/<id:.+>' => '/default/content',
];
