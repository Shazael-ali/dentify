<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class Nl2Li extends TwigFilter
{
    public function __construct(
        public $content
    ) {}

    public static function name(): string
    {
        return 'nl2li';
    }

    public function execute()
    {
        $this->content = is_string($this->content) ? trim($this->content) : '';
        if (empty($this->content)) {
            return '';
        }
        $this->content = '<li>' . preg_replace('/\n+/', '</li><li>', $this->content) . '</li>';
        return new Markup($this->content, 'UTF-8');
    }
}
