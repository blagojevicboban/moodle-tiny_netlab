# Changelog — tiny_netlab

## 0.5.1 - 2026-12-27 (stable)
- Imports `filter_netlab/ui/workspace-lazy` directly for faster site-wide page loads; requires `filter_netlab` 0.22.0.
- Updated CI workflow to track `filter_netlab` main branch and updated plugin family description.

## 0.5.0 - 2026-12-05 (stable)
- Needs filter_netlab 0.5.0: the topology builder has 69 presets grouped by subject, with the cabling, services, virtualization and security tools.

## 0.4.6 - 2026-12-05 (stable)
- The embed card styles are in editor_styles.css, the only stylesheet Moodle loads into the editor, so the card shows. The toolbar icon is drawn as an outline: Moodle CSS filled the shapes.

## 0.4.5 - 2026-12-05 (stable)
- The embed in the editor is shown as a card with a header, as in CodeLab.

## 0.4.4 - 2026-12-02 (stable)
- Needs filter_netlab 0.4.4: 30 presets and the right-click menu in the topology builder.

## 0.4.2 - 2026-12-02 (stable)
- Requires `filter_netlab` 0.4.2, which fixes the loading of the workspace in Moodle.

## 0.4.1 - 2026-12-02 (stable)
- The topology dialog loads the translated workspace texts of `filter_netlab` 0.4.1 before it builds the workspace; requires `filter_netlab` 0.4.1.

## 0.4.0 - 2026-12-02 (stable)
- Registered custom SVG toolbar icon (`pix/icon.svg` + `editor.ui.registry.addIcon`).
- Moved all UI strings (button tooltip, menu item, placeholder, error messages, ARIA labels) into `lang/en`, `lang/sr_lt`, and `lang/sr_cr`.
- Added capability `tiny/netlab:viewplugin` (`db/access.php`) so students without permission do not see the topology builder button.
- Added double-click editing of existing `.netlab-embed` topologies in TinyMCE.
- Escaped all 5 HTML special characters (`& < > " '`) in `data-topology` and added a 512 KB topology size limit.
- Refactored into modular `common`, `configuration`, `embed`, `ui`, `commands`, and `plugin` AMD modules with Node and PHPUnit tests.
- Expanded CI matrix to 5 Moodle/PHP/DB combinations (Moodle 4.5 to 5.3, MariaDB and PostgreSQL).

## 0.3.0 - 2026-12-02 (stable)
- Synchronized version lock with `filter_netlab` 0.3.0 (22 built-in CCNA presets).

## 0.1.0 - 2026-12-01 (stable)
- Initial release of TinyMCE NetLab Topology Builder modal plugin.
