<?php

return [
    [
        "route" => "/default/content",
        "pattern" => "about",
        "defaults" => [
            "id" => "cms.contents.default.about",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "why-us",
        "defaults" => [
            "id" => "cms.contents.default.why-us",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "chairman-letter",
        "defaults" => [
            "id" => "cms.contents.default.chairman-letter",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "our-vision",
        "defaults" => [
            "id" => "cms.contents.default.our-vision",
        ]
    ],
    'contents/<id:.+>' => '/default/content',
];
