/* global Zotero, Services */

// Préférence interne de Zotero (Paramètres > Général > Apparence) :
// 0 = sombre, 1 = clair, 2 = automatique (suit le système).
// La modifier fait basculer toute l'application : bibliothèque, notes, lecteur.
const THEME_PREF = 'browser.theme.toolbar-theme';
const THEME_DARK = 0;
const THEME_LIGHT = 1;

const XUL_NS = 'http://www.mozilla.org/keymaster/gatekeeper/there.is.only.xul';
const BUTTON_ID = 'zotero-night-mode-button';
const KEYSET_ID = 'zotero-night-mode-keyset';

const STRINGS = {
	fr: { enable: 'Activer le mode nuit', disable: 'Désactiver le mode nuit' },
	en: { enable: 'Turn on night mode', disable: 'Turn off night mode' }
};

var rootURI;
// Fenêtre principale -> fonction qui retire tout ce que l'extension y a ajouté
var windowCleanups = new Map();

function isDark(window) {
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function toggleNightMode(window) {
	// On part du thème affiché, pour que le mode automatique bascule aussi au premier clic
	Services.prefs.setIntPref(THEME_PREF, isDark(window) ? THEME_LIGHT : THEME_DARK);
}

function updateButton(window, button) {
	let dark = isDark(window);
	let strings = Zotero.locale.startsWith('fr') ? STRINGS.fr : STRINGS.en;
	let label = dark ? strings.disable : strings.enable;
	let shortcut = Zotero.isMac ? '⇧⌘D' : 'Ctrl+Shift+D';
	button.setAttribute('tooltiptext', `${label} (${shortcut})`);
	button.setAttribute('aria-label', label);
	button.style.listStyleImage = `url("${rootURI}icons/${dark ? 'sun' : 'moon'}.svg")`;
}

function addToWindow(window) {
	if (windowCleanups.has(window)) return;
	let doc = window.document;
	let toolbar = doc.getElementById('zotero-tabs-toolbar');
	if (!toolbar) return;

	let toggle = () => toggleNightMode(window);

	let button = doc.createElementNS(XUL_NS, 'toolbarbutton');
	button.id = BUTTON_ID;
	button.className = 'zotero-tb-button';
	button.setAttribute('tabindex', '-1');
	button.style.setProperty('-moz-context-properties', 'fill, fill-opacity');
	button.style.fill = 'currentColor';
	button.addEventListener('command', toggle);
	updateButton(window, button);
	toolbar.insertBefore(button, doc.getElementById('zotero-tb-sync-error'));

	let keyset = doc.createElementNS(XUL_NS, 'keyset');
	keyset.id = KEYSET_ID;
	let key = doc.createElementNS(XUL_NS, 'key');
	key.id = 'zotero-night-mode-key';
	key.setAttribute('key', 'D');
	key.setAttribute('modifiers', 'accel,shift');
	key.addEventListener('command', toggle);
	keyset.append(key);
	doc.documentElement.append(keyset);

	// Couvre le bouton, les paramètres de Zotero et le changement de thème du système
	let media = window.matchMedia('(prefers-color-scheme: dark)');
	let onChange = () => updateButton(window, button);
	media.addEventListener('change', onChange);

	windowCleanups.set(window, () => {
		media.removeEventListener('change', onChange);
		button.remove();
		keyset.remove();
	});
}

function removeFromWindow(window) {
	windowCleanups.get(window)?.();
	windowCleanups.delete(window);
}

function install() {}

async function startup(data) {
	rootURI = data.rootURI;
	await Zotero.uiReadyPromise;
	for (let window of Zotero.getMainWindows()) {
		addToWindow(window);
	}
}

function onMainWindowLoad({ window }) {
	addToWindow(window);
}

function onMainWindowUnload({ window }) {
	removeFromWindow(window);
}

function shutdown() {
	for (let window of [...windowCleanups.keys()]) {
		removeFromWindow(window);
	}
}

function uninstall() {}
