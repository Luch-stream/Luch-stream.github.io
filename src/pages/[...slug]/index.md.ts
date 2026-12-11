// Every docs page as plain Markdown at <page>/index.md, for language models and tools.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://luch-stream.github.io';

export const getStaticPaths = (async () => {
	const docs = await getCollection('docs');
	return docs.map((entry) => ({
		params: { slug: entry.id === 'index' ? undefined : entry.id.replace(/\/index$/, '') },
		props: { entry },
	}));
}) satisfies GetStaticPaths;

function plain(body: string, id: string): string {
	const deviceList =
		id === 'uk' || id.startsWith('uk/')
			? `Список пристроїв: ${SITE}/uk/start/pick-a-device/`
			: `See the device list: ${SITE}/start/pick-a-device/`;
	return (
		body
			// MDX imports and components carry no text a reader needs.
			.replace(/^import .*$/gm, '')
			.replace(/^<([A-Z]\w*)[^>]*\/>\s*$/gm, (_m, name) =>
				name === 'DeviceGrid' ? deviceList : ''
			)
			// Site-relative links become absolute.
			.replace(/\]\(\/(?!\/)/g, `](${SITE}/`)
			.replace(/href="\/(?!\/)/g, `href="${SITE}/`)
			.replace(/\n{3,}/g, '\n\n')
			.trim()
	);
}

export const GET: APIRoute = ({ props }) => {
	const { entry } = props as { entry: Awaited<ReturnType<typeof getCollection<'docs'>>>[number] };
	const { title, description } = entry.data;
	const text = `# ${title}\n\n${description ? `> ${description}\n\n` : ''}${plain(entry.body ?? '', entry.id)}\n`;
	return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
