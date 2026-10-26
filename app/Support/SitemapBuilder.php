<?php

namespace App\Support;

use App\Models\Department;
use App\Models\Doctor;
use App\Models\NewsArticle;
use App\Models\Service;
use DateTimeInterface;

class SitemapBuilder
{
    public static function xml(): string
    {
        $entries = [
            self::entry('/', '1.0', 'weekly', null, Seo::clinicImage('fasada'), 'ZU SC Dr Brkić Doboj'),
            self::entry('/o-nama', '0.7', 'monthly'),
            self::entry('/kontakt', '0.8', 'monthly'),
            self::entry('/politika-privatnosti', '0.5', 'yearly'),
            self::entry('/cjenovnik', '0.8', 'weekly'),
            self::entry('/doktori', '0.8', 'weekly'),
            self::entry('/novosti', '0.8', 'daily'),
        ];

        foreach (Department::active()->orderBy('sort_order')->get() as $department) {
            $entries[] = self::entry(
                '/odjeljenja/'.$department->slug,
                '0.9',
                'weekly',
                $department->updated_at,
                $department->image_path ? Seo::clinicImage($department->image_path) : null,
                $department->name,
            );
        }

        foreach (Service::active()->orderBy('sort_order')->get() as $service) {
            $entries[] = self::entry(
                '/usluge/'.$service->slug,
                '0.9',
                'weekly',
                $service->updated_at,
                $service->image_path ? Seo::clinicImage($service->image_path) : null,
                $service->name,
            );
        }

        foreach (Doctor::active()->orderBy('sort_order')->get() as $doctor) {
            $entries[] = self::entry(
                '/doktori/'.$doctor->slug,
                '0.7',
                'monthly',
                $doctor->updated_at,
                self::absolutePath($doctor->photo_path),
                $doctor->name,
            );
        }

        foreach (NewsArticle::published()->orderByDesc('published_at')->get() as $article) {
            $entries[] = self::entry(
                '/novosti/'.$article->slug,
                '0.6',
                'monthly',
                $article->updated_at ?? $article->published_at,
                $article->image_path ? Seo::clinicImage($article->image_path) : null,
                $article->title,
            );
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'."\n";

        foreach ($entries as $entry) {
            $xml .= "  <url>\n";
            $xml .= '    <loc>'.self::escape($entry['loc'])."</loc>\n";
            if ($entry['lastmod']) {
                $xml .= '    <lastmod>'.$entry['lastmod']."</lastmod>\n";
            }
            $xml .= '    <changefreq>'.$entry['changefreq']."</changefreq>\n";
            $xml .= '    <priority>'.$entry['priority']."</priority>\n";
            if ($entry['image']) {
                $xml .= "    <image:image>\n";
                $xml .= '      <image:loc>'.self::escape($entry['image'])."</image:loc>\n";
                if ($entry['title']) {
                    $xml .= '      <image:title>'.self::escape($entry['title'])."</image:title>\n";
                }
                $xml .= "    </image:image>\n";
            }
            $xml .= "  </url>\n";
        }

        return $xml.'</urlset>';
    }

    /**
     * @return array{loc: string, priority: string, changefreq: string, lastmod: ?string, image: ?string, title: ?string}
     */
    private static function entry(
        string $path,
        string $priority,
        string $changefreq,
        mixed $lastmod = null,
        ?string $image = null,
        ?string $title = null,
    ): array {
        return [
            'loc' => Seo::absolute($path),
            'priority' => $priority,
            'changefreq' => $changefreq,
            'lastmod' => $lastmod instanceof DateTimeInterface ? $lastmod->format('Y-m-d') : null,
            'image' => $image,
            'title' => $title,
        ];
    }

    private static function absolutePath(?string $path): ?string
    {
        if (! is_string($path) || trim($path) === '') {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return Seo::absolute('/'.ltrim($path, '/'));
    }

    private static function escape(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
