# NetLab for TinyMCE (`tiny_netlab`)

**Website:** [NetLab on CodeLab Edu](https://codelabedu.com/netlab-moodle) · [playground](https://codelabedu.com/play-netlab) · [free question packs](https://codelabedu.com/packs)

[![Moodle Plugin CI](https://github.com/blagojevicboban/moodle-tiny_netlab/actions/workflows/ci.yml/badge.svg)](https://github.com/blagojevicboban/moodle-tiny_netlab/actions/workflows/ci.yml)
![Moodle 4.5 - 5.3](https://img.shields.io/badge/Moodle-4.5%20--%205.3-orange)
![PHP 8.2+](https://img.shields.io/badge/PHP-8.2%2B-777bb4)
![License GPL v3](https://img.shields.io/badge/License-GPL%20v3-blue)

TinyMCE editor plugin for embedding and editing interactive **NetLab** computer network topologies directly inside Moodle Pages, Books, Labels, Assignments, and Quizzes. Zero student installation required — runs 100% client-side via `filter_netlab`.

**Live demo:** https://demo.codelabedu.com

![NetLab for Moodle interactive demo](docs/screenshots/hero.gif)

## Features

| Feature | Description |
|---|---|
| Visual Topology Builder | Opens the full NetLab workspace modal inside TinyMCE with all 69 presets |
| Double-click Editing | Double-click any existing `.netlab-embed` placeholder in TinyMCE to edit its topology or read-only mode |
| Read-only Lock | Option to lock topology editing for students (simulation & CLI exploration only) |
| Capability Gating | Controlled by `tiny/netlab:viewplugin` (enabled for teachers/managers, hidden from students by default) |
| Safe Serialization | Escapes all 5 HTML attribute special characters and enforces a 512 KB topology size limit |
| Localization | English, Serbian Latin (`sr_lt`), and Serbian Cyrillic (`sr_cr`) |

## Screenshots

| Visual Topology Workspace | Router Config & Interfaces |
|---|---|
| ![NetLab workspace](docs/screenshots/01-workspace-ospf.png) | ![Router configuration](docs/screenshots/02-router-config.png) |

![Physical Hardware Modules](docs/screenshots/03-router-physical-modules.png)

## Requirements & Installation

- Moodle 4.5 to 5.3, PHP 8.2+
- Required dependency: [filter_netlab](https://github.com/blagojevicboban/moodle-filter_netlab)
- Install into `lib/editor/tiny/plugins/netlab` and enable `filter_netlab` under *Site administration > Plugins > Filters > Manage filters*.

## Limitations

Moodle's HTML purifier strips `data-*` attributes from content authored without `noclean` / `trusttext` (for example, standard student forum posts). Embed NetLab topologies in teacher-authored activities such as Pages, Books, Labels, Lesson pages, Assignments, and Quizzes.

## The NetLab Plugin Family

- [filter_netlab](https://github.com/blagojevicboban/moodle-filter_netlab) — Client-side network simulator engine, IOS CLI, 69 presets, and grading engine.
- **tiny_netlab** (this plugin) — TinyMCE toolbar/menu integration for inserting and editing NetLab topologies.
- [qtype_netlab](https://github.com/blagojevicboban/moodle-qtype_netlab) — Auto-graded network lab question type with server-side verification and visual test builder.

## Support the project

This plugin is free and open source, and every feature in it stays free. If it is useful in your teaching, you can support its development:

- [Sponsor on GitHub](https://github.com/sponsors/blagojevicboban)
- [Donate via PayPal](https://paypal.me/blagojevicboban)

A donation is voluntary. It does not unlock features or buy support. Bug reports and ideas are just as welcome in the issue tracker of this repository.

## License

GNU GPL v3 or later. Copyright 2026 Boban Blagojević.
