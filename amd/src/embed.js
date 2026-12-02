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
 * Pure embed HTML builder and parser for tiny_netlab.
 *
 * @module     tiny_netlab/embed
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Maximum serialized topology JSON size in bytes (512 KB). */
export const MAX_TOPOLOGY_BYTES = 512 * 1024;

/**
 * Escape a string for safe inclusion inside an HTML attribute value or text node.
 *
 * @param {string} value
 * @returns {string}
 */
export function escapeHtmlAttr(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Build the NetLab embed HTML markup from a topology object.
 *
 * @param {Object} topology Serialized topology JSON object
 * @param {Object} [options]
 * @param {boolean} [options.readOnly=false]
 * @param {string} [options.placeholderText=''] Localized placeholder text
 * @param {number} [options.maxBytes=MAX_TOPOLOGY_BYTES]
 * @returns {{ok: boolean, html?: string, error?: string, sizeBytes?: number}}
 */
export function buildEmbedHtml(topology, options = {}) {
    if (!topology || typeof topology !== 'object' || !Array.isArray(topology.devices)) {
        return {ok: false, error: 'invalid_topology'};
    }

    const serialized = JSON.stringify(topology);
    const maxBytes = options.maxBytes ?? MAX_TOPOLOGY_BYTES;
    const sizeBytes = typeof TextEncoder !== 'undefined'
        ? new TextEncoder().encode(serialized).length
        : serialized.length;

    if (sizeBytes > maxBytes) {
        return {ok: false, error: 'too_large', sizeBytes};
    }

    const readOnlyAttr = options.readOnly ? '1' : '0';
    const encoded = escapeHtmlAttr(serialized);
    const label = escapeHtmlAttr(options.placeholderText || `NetLab (${topology.devices.length})`);
    const html = `<div class="netlab-embed" data-netlab="1" data-readonly="${readOnlyAttr}"`
        + ` data-show-presets="0" data-topology="${encoded}"><p>${label}</p></div>`;

    return {ok: true, html, sizeBytes};
}

/**
 * Parse topology JSON and readOnly flag from an existing embed element's attributes.
 *
 * @param {string|null} rawTopology Value of data-topology attribute
 * @param {string|null} rawReadOnly Value of data-readonly attribute
 * @returns {{topology: Object|null, readOnly: boolean}}
 */
export function parseEmbedAttributes(rawTopology, rawReadOnly) {
    const readOnly = rawReadOnly === '1' || rawReadOnly === 'true';
    if (!rawTopology || typeof rawTopology !== 'string') {
        return {topology: null, readOnly};
    }
    try {
        const parsed = JSON.parse(rawTopology);
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.devices)) {
            return {topology: parsed, readOnly};
        }
    } catch (e) {
        return {topology: null, readOnly};
    }
    return {topology: null, readOnly};
}
