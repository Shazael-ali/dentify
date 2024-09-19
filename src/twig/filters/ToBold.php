<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class ToBold extends TwigFilter
{
    public function __construct(
        public $content
    ) {}

    public static function name(): string
    {
        return 'toBold';
    }

    public function execute()
    {
        $this->content = is_string($this->content) ? $this->content : '';
        $this->content = preg_replace('/\n/', '<br>', $this->content);
        $this->content = preg_replace('/\*(.*?)\*/', '<b>$1</b>', $this->content);
        return new Markup($this->content, 'UTF-8');
    }
}
