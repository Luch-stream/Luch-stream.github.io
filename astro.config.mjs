// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';

const group = (label, ru, uk, items, collapsed = false) => ({
	label,
	translations: { ru, uk },
	collapsed,
	items,
});

export default defineConfig({
	site: 'https://luch-stream.github.io',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: { en: 'Luch', ru: 'Луч', uk: 'Luch' },
			description:
				'Luch shows a screen, a window, a video or photos on a TV, a projector or another computer over the home network, with the delay of game streaming. Open source.',
			logo: { src: './src/assets/luch-mark.svg', alt: 'Luch' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				ru: { label: 'Русский', lang: 'ru' },
				uk: { label: 'Українська', lang: 'uk' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Luch-stream' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/RSQ4tMJY9W' },
				{ icon: 'telegram', label: 'Telegram', href: 'https://t.me/luch_stream' },
				{ icon: 'heart', label: 'Support Luch', href: 'https://toxblh.com/support/' },
			],
			components: {
				SocialIcons: './src/components/SocialIcons.astro',
			},
			editLink: {
				baseUrl: 'https://github.com/Luch-stream/Luch-stream.github.io/edit/main/',
			},
			lastUpdated: true,
			customCss: ['./src/styles/luch.css'],
			head: [
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#101117' } },
				{
					tag: 'link',
					attrs: { rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: '/llms.txt' },
				},
			],
			plugins: [
				starlightLinksValidator({ errorOnLocalLinks: true, exclude: ["/llms.txt", "/llms-full.txt", "/llms-small.txt"] }),
				starlightLlmsTxt({
					projectName: 'Luch',
					description:
						'Luch (Russian for "ray") is an open, low-latency system for showing a screen, a window, media files and links from a computer or phone on a TV, a projector, another computer or OBS over the local network. Senders: Linux (luchd), Windows (luch-win), macOS (Luch.app), Android phones, Steam Deck, and a browser extension. Receivers: Android TV / Google TV / projectors (luch-android), Mac, Windows, Linux (luch-recv), OBS (luch-obs), any WebCodecs browser; TVs without Luch via Google Cast, AirPlay, DLNA and Miracast.',
					details:
						'- Source of truth: the repositories under https://github.com/Luch-stream (mirrors on https://altlinux.space/Luch).\n- The wire protocol is PROTOCOL.md in luch-android. Linux exposes everything over D-Bus (`dev.luch.Luch1`); every platform has a `luchctl`-style CLI.\n- Every page is also available as Markdown: add `index.md` to its URL, e.g. https://luch-stream.github.io/install/linux/index.md\n- Help wanted, needs hardware: work parked until someone with the device does it (game consoles as a source, things built but never verified on real TVs, GPUs and phones). Rules for contributors and coding agents: https://luch-stream.github.io/integrate/needs-hardware/ (do not start it unless the person you work for has the device; never claim it works without the live checks listed there).',
					exclude: ['ru/**', 'uk/**'],
					customSets: [
						{ label: 'Install', description: 'what Luch is and how to install it on each platform', paths: ['start/**', 'install/**'] },
						{ label: 'Use', description: 'every feature, step by step', paths: ['use/**'] },
						{ label: 'Integrate', description: 'the protocol, the CLIs, the D-Bus API, writing senders and receivers', paths: ['integrate/**'] },
						{ label: 'Help', description: 'troubleshooting and FAQ', paths: ['help/**'] },
						{ label: 'Help wanted: needs hardware', description: 'parked work that needs hardware the maintainer does not have (consoles, real TVs, GPUs, phones): the rules for contributors and their coding agents, and each item with exact steps', paths: ['integrate/needs-hardware', 'integrate/needs-hardware/**'] },
					],
					optionalLinks: [
						{ label: 'PROTOCOL.md', url: 'https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md', description: 'the full wire protocol' },
						{ label: 'D-Bus API reference', url: 'https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md', description: 'every luchd method, signal and property' },
						{ label: 'Repositories', url: 'https://github.com/Luch-stream', description: 'all Luch source code' },
					],
					promote: ['index*', 'start/**', 'install/**'],
					demote: ['links/**'],
				}),
			],
			sidebar: [
				group('Getting started', 'Начало', 'Початок', [
					{ slug: 'start/what-is-luch' },
					{ slug: 'start/pick-a-device' },
				]),
				group('Install', 'Установка', 'Встановлення', [
					{ slug: 'install' },
					{ slug: 'install/android-tv' },
					{ slug: 'install/android' },
					{ slug: 'install/windows' },
					{ slug: 'install/macos' },
					{ slug: 'install/linux' },
					{ slug: 'install/steam-deck' },
					{ slug: 'install/obs' },
					{ slug: 'install/browser-extension' },
				]),
				group('Use', 'Как пользоваться', 'Як користуватися', [
					{ slug: 'use/mirror' },
					{ slug: 'use/one-window' },
					{ slug: 'use/cast' },
					{ slug: 'use/browser' },
					{ slug: 'use/presenting' },
					{ slug: 'use/several-tvs' },
					{ slug: 'use/move' },
					{ slug: 'use/control' },
					{ slug: 'use/tv-controls-computer' },
					{ slug: 'use/receive' },
					{ slug: 'use/web-receiver' },
					{ slug: 'use/obs' },
					{ slug: 'use/other-tvs' },
					{ slug: 'use/speakers' },
					{ slug: 'use/wake' },
					{ slug: 'use/pairing' },
					{ slug: 'use/report' },
				]),
				group('Integrate', 'Для разработчиков', 'Для розробників', [
					{ slug: 'integrate' },
					{ slug: 'integrate/protocol' },
					{ slug: 'integrate/luchctl' },
					{ slug: 'integrate/dbus' },
					{ slug: 'integrate/sender' },
					{ slug: 'integrate/receiver' },
					{ slug: 'integrate/browser-extension' },
					{ slug: 'integrate/obs' },
					{ slug: 'integrate/parity' },
					{ slug: 'integrate/llms' },
					group('Help wanted: needs hardware', 'Нужна помощь: нужно железо', 'Потрібна допомога: потрібне залізо', [
						{ slug: 'integrate/needs-hardware' },
						{ slug: 'integrate/needs-hardware/consoles' },
						{ slug: 'integrate/needs-hardware/unverified' },
					]),
				]),
				group('Help', 'Помощь', 'Допомога', [
					{ slug: 'help/troubleshooting' },
					{ slug: 'help/faq' },
				]),
				group('Projects', 'Проекты', 'Проєкти', [{ slug: 'links' }]),
			],
		}),
	],
});
