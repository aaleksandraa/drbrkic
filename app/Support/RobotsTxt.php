<?php

namespace App\Support;

class RobotsTxt
{
    public static function render(): string
    {
        $sitemap = Seo::absolute('/sitemap.xml');
        $llms = Seo::absolute('/llms.txt');
        $llmsFull = Seo::absolute('/llms-full.txt');

        $agents = [
            '*',
            'GPTBot',
            'OAI-SearchBot',
            'ChatGPT-User',
            'Google-Extended',
            'PerplexityBot',
            'ClaudeBot',
            'anthropic-ai',
            'Applebot-Extended',
            'Amazonbot',
            'CCBot',
            'meta-externalagent',
        ];

        $lines = [
            '# LLM index: '.$llms,
            '# LLM full: '.$llmsFull,
            '',
        ];

        foreach ($agents as $agent) {
            $lines[] = 'User-agent: '.$agent;
            $lines[] = 'Allow: /';
            $lines[] = 'Disallow: /admin';
            $lines[] = 'Disallow: /v1';
            $lines[] = 'Disallow: /v2';
            $lines[] = '';
        }

        $lines[] = 'Sitemap: '.$sitemap;

        return implode("\n", $lines)."\n";
    }
}
