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
 * Node unit tests for tiny_netlab/embed.
 *
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {escapeHtmlAttr, buildEmbedHtml, parseEmbedAttributes} from '../amd/src/embed.js';

test('escapeHtmlAttr escapes all 5 HTML special characters', () => {
    const input = `& < > " '`;
    assert.equal(escapeHtmlAttr(input), '&amp; &lt; &gt; &quot; &#39;');
});

test('buildEmbedHtml rejects null or invalid topology', () => {
    assert.deepEqual(buildEmbedHtml(null), {ok: false, error: 'invalid_topology'});
    assert.deepEqual(buildEmbedHtml({}), {ok: false, error: 'invalid_topology'});
});

test('buildEmbedHtml enforces max size limit', () => {
    const big = {version: 'netlab/v1', devices: [{id: 'R1', banner: 'A'.repeat(2000)}], links: []};
    const res = buildEmbedHtml(big, {maxBytes: 100});
    assert.equal(res.ok, false);
    assert.equal(res.error, 'too_large');
    assert.ok(res.sizeBytes > 100);
});

test('buildEmbedHtml escapes special characters in topology and placeholder', () => {
    const topo = {
        version: 'netlab/v1',
        devices: [{id: 'R1', name: 'R1 <"main"> & \'test\''}],
        links: [],
    };
    const res = buildEmbedHtml(topo, {readOnly: true, placeholderText: 'NetLab <1> & "ok"'});
    assert.equal(res.ok, true);
    assert.match(res.html, /data-netlab="1"/);
    assert.match(res.html, /data-readonly="1"/);
    assert.ok(!res.html.includes('<"main">'));
    assert.ok(res.html.includes('&lt;1&gt; &amp; &quot;ok&quot;'));
});

test('parseEmbedAttributes parses valid JSON and readOnly flag', () => {
    const topo = {version: 'netlab/v1', devices: [{id: 'PC1'}], links: []};
    const parsed = parseEmbedAttributes(JSON.stringify(topo), '1');
    assert.equal(parsed.readOnly, true);
    assert.deepEqual(parsed.topology, topo);

    const invalid = parseEmbedAttributes('{bad json', '0');
    assert.equal(invalid.readOnly, false);
    assert.equal(invalid.topology, null);
});
