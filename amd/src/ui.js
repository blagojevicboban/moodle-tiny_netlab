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
 * Modal UI controller for inserting and editing NetLab topologies in TinyMCE.
 *
 * @module     tiny_netlab/ui
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalSaveCancel from 'core/modal_save_cancel';
import ModalEvents from 'core/modal_events';
import Templates from 'core/templates';
import {getString} from 'core/str';
import {NetLabWorkspace} from 'filter_netlab/ui/workspace-lazy';
import {load as loadWorkspaceStrings} from 'filter_netlab/langload';
import {component} from './common';
import {MAX_TOPOLOGY_BYTES, buildEmbedHtml, parseEmbedAttributes} from './embed';

/**
 * Show an error message inside the modal body.
 *
 * @param {HTMLElement} bodyEl
 * @param {string} message
 */
function showError(bodyEl, message) {
    const alert = bodyEl.querySelector('.tiny-netlab-error');
    if (alert) {
        alert.textContent = message;
        alert.classList.remove('d-none');
    }
}

/**
 * Open the NetLab Topology Builder modal to insert a new topology or edit an existing embed.
 *
 * @param {Object} editor TinyMCE editor instance
 * @param {Element|null} [existingNode=null] Existing .netlab-embed node when editing
 * @returns {Promise<void>}
 */
export async function openDialog(editor, existingNode = null) {
    const existing = existingNode
        ? parseEmbedAttributes(existingNode.getAttribute('data-topology'), existingNode.getAttribute('data-readonly'))
        : {topology: null, readOnly: false};

    const isEditing = Boolean(existingNode && existing.topology);
    const maxKb = Math.round(MAX_TOPOLOGY_BYTES / 1024);

    const [title, saveLabel, readonlyLabel, workspaceAria, mountFailedText, tooLargeText] = await Promise.all([
        getString('dialogtitle', component),
        getString(isEditing ? 'update' : 'insert', component),
        getString('readonly', component),
        getString('workspacearia', component),
        getString('mountfailed', component),
        getString('topologytoolarge', component, maxKb),
    ]);

    const bodyHtml = await Templates.render('tiny_netlab/dialog', {
        readonlylabel: readonlyLabel,
        readonlychecked: existing.readOnly,
        workspacearia: workspaceAria,
    });

    const modal = await ModalSaveCancel.create({
        title,
        body: bodyHtml,
        large: true,
        removeOnClose: true,
    });
    modal.setSaveButtonText(saveLabel);

    let workspace = null;
    modal.getRoot().on(ModalEvents.shown, async() => {
        const bodyEl = modal.getBody()[0];
        const mount = bodyEl?.querySelector('.tiny-netlab-builder-mount');
        if (!mount) {
            if (bodyEl) {
                showError(bodyEl, mountFailedText);
            }
            return;
        }
        try {
            await loadWorkspaceStrings();
            const wsOpts = existing.topology
                ? {topology: existing.topology, showPresets: true}
                : {preset: 'router_on_a_stick', showPresets: true};
            workspace = new NetLabWorkspace(mount, wsOpts);
        } catch (e) {
            showError(bodyEl, mountFailedText);
        }
    });

    modal.getRoot().on(ModalEvents.save, async(ev) => {
        const bodyEl = modal.getBody()[0];
        if (!workspace) {
            ev.preventDefault();
            if (bodyEl) {
                showError(bodyEl, mountFailedText);
            }
            return;
        }

        const json = workspace.getTopologyJSON();
        if (!json || !Array.isArray(json.devices)) {
            ev.preventDefault();
            if (bodyEl) {
                showError(bodyEl, mountFailedText);
            }
            return;
        }

        const readOnly = Boolean(bodyEl?.querySelector('#tiny-netlab-readonly')?.checked);
        const placeholderText = await getString('placeholder', component, json.devices.length);
        const result = buildEmbedHtml(json, {readOnly, placeholderText});

        if (!result.ok) {
            ev.preventDefault();
            if (bodyEl) {
                showError(bodyEl, result.error === 'too_large' ? tooLargeText : mountFailedText);
            }
            return;
        }

        if (existingNode) {
            editor.dom.setOuterHTML(existingNode, result.html);
        } else {
            editor.insertContent(`${result.html}<p></p>`);
        }
        editor.nodeChanged();
    });

    modal.show();
}
