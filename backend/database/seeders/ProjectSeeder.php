<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title'       => 'EZE Platform',
                'description' => 'Multi-branch retail management platform covering ERP, HR, CMS, and POS workflows. Built for Cambodia\'s retail sector with role-based access control, multi-branch inventory, payroll processing, and real-time sales reporting.',
                'stack'       => ['Laravel', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
                'link'        => null,
                'order'       => 1,
            ],
            [
                'title'       => 'WebsiteEZE CMS',
                'description' => 'Multi-section content management system with a full WC admin panel and bilingual content support. Manages pages, media, and structured content across Khmer and English with live preview and role-gated editing.',
                'stack'       => ['Laravel', 'React', 'TypeScript'],
                'link'        => null,
                'order'       => 2,
            ],
            [
                'title'       => 'CodeApp Variant System',
                'description' => 'Atomic SKU and prefix generator with locked counters and conflict resolution. Ensures no duplicate codes are issued across concurrent sessions, using database-level locking and a prefix registry to guarantee uniqueness at scale.',
                'stack'       => ['Laravel', 'MySQL'],
                'link'        => null,
                'order'       => 3,
            ],
            [
                'title'       => 'EZE HR Permission System',
                'description' => '6-table permission architecture with role compilation, per-route guards, and 39 granular permissions across 33 controllers. Roles are compiled into flat permission maps at assignment time for O(1) guard lookups at runtime.',
                'stack'       => ['Laravel', 'MySQL', 'React', 'TypeScript'],
                'link'        => null,
                'order'       => 4,
            ],
        ];

        foreach ($projects as $project) {
            Project::create($project);
        }
    }
}
