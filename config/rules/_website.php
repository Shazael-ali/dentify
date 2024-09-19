<?php

return [
    [
        "route" => "/",
        "pattern" => "",
    ],
    [
        "route" => "/default/content",
        "pattern" => "about",
        "defaults" => [
            "id" => "cms.contents.default.about",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "contact",
        "defaults" => [
            "id" => "cms.contents.default.contact",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "services",
        "defaults" => [
            "id" => "cms.contents.default.services",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "tips",
        "defaults" => [
            "id" => "cms.contents.default.tips",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "videos",
        "defaults" => [
            "id" => "cms.contents.default.videos",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "downloads",
        "defaults" => [
            "id" => "cms.contents.default.downloads",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "news",
        "defaults" => [
            "id" => "cms.contents.default.news",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "privacy",
        "defaults" => [
            "id" => "cms.contents.default.privacy",
        ],
    ],
    "content/<id:.+>" => "/default/content",
    "category/<id:.+>" => "/default/category",
    "categories/<type:.+>" => "/default/categories",
    "contents/<type:.+>" => "/default/contents",
];
