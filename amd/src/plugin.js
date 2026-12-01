// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * TinyMCE plugin registration for tiny_netlab.
 *
 * @module     tiny_netlab/plugin
 * @copyright  2026 Boban Blagojevic
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getTinyMCE} from 'editor_tiny/loader';
import {getPluginMetadata} from 'editor_tiny/utils';
import ModalSaveCancel from 'core/modal_save_cancel';
import ModalEvents from 'core/modal_events';
import Templates from 'core/templates';
import {get_string as getString} from 'core/str';
import {NetLabWorkspace} from 'filter_netlab/ui/workspace';

const COMPONENT = 'tiny_netlab';
const BUTTON_NAME = 'tiny_netlab';

/**
 * Open the visual NetLab Topology Builder modal and insert the configured topology into TinyMCE.
 *
 * @param {object} editor TinyMCE editor instance
 */
async function openNetLabDialog(editor) {
    const [title, insertLabel, readonlyLabel] = await Promise.all([
        getString('dialogtitle', COMPONENT),
        getString('insert', COMPONENT),
        getString('readonly', COMPONENT),
    ]);

    const bodyHtml = await Templates.render('tiny_netlab/dialog', {readonlylabel: readonlyLabel});
    const modal = await ModalSaveCancel.create({
        title,
        body: bodyHtml,
        large: true,
        removeOnClose: true,
    });
    modal.setSaveButtonText(insertLabel);

    let workspace = null;
    modal.getRoot().on(ModalEvents.shown, () => {
        const mount = modal.getBody()[0].querySelector('.tiny-netlab-builder-mount');
        if (mount) {
            workspace = new NetLabWorkspace(mount, {preset: 'router_on_a_stick', showPresets: true});
        }
    });

    modal.getRoot().on(ModalEvents.save, () => {
        if (!workspace) {
            return;
        }
        const json = workspace.getTopologyJSON();
        const readOnly = modal.getBody()[0].querySelector('#tiny-netlab-readonly')?.checked ? '1' : '0';
        const encoded = JSON.stringify(json).replace(/'/g, '&#39;');
        const attrs = `class="netlab-embed" data-netlab="1" data-readonly="${readOnly}"`
            + ` data-show-presets="0" data-topology='${encoded}'`;
        editor.insertContent(`<div ${attrs}><p>NetLab Topology (${json.devices.length} devices)</p></div><p></p>`);
    });

    modal.show();
}

export default new Promise((resolve, reject) => {
    Promise.all([getTinyMCE(), getPluginMetadata(COMPONENT, `${COMPONENT}/plugin`)])
        .then(([tinyMCE, pluginMetadata]) => {
            tinyMCE.PluginManager.add(`${COMPONENT}/plugin`, (editor) => {
                editor.ui.registry.addButton(BUTTON_NAME, {
                    icon: 'network',
                    tooltip: 'NetLab Network Topology',
                    onAction: () => openNetLabDialog(editor),
                });
                editor.ui.registry.addMenuItem(BUTTON_NAME, {
                    icon: 'network',
                    text: 'NetLab Network Topology',
                    onAction: () => openNetLabDialog(editor),
                });
                return pluginMetadata;
            });
            resolve([`${COMPONENT}/plugin`, {}]);
            return null;
        })
        .catch(reject);
});
