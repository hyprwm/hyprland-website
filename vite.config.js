import adapter from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { mdsvex, escapeSvelte } from 'mdsvex'
import { createHighlighter } from 'shiki'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import rehypeSlug from 'rehype-slug'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import Icons from 'unplugin-icons/vite'

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: ['ini', 'txt', 'c', 'cpp']
})

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	extensions: ['.md'],
	highlight: {
		highlighter: (code, lang = 'text') => {
			const html = escapeSvelte(highlighter.codeToHtml(code, { lang, theme: 'github-dark' }))
			return `{@html \`${html}\` }`
		}
	},
	rehypePlugins: [rehypeSlug, rehypeUnwrapImages]
}

export default defineConfig({
	plugins: [
		sveltekit({
			extensions: ['.svelte', '.md'],
			preprocess: [vitePreprocess(), mdsvex(mdsvexOptions)],
			adapter: adapter()
		}),
		Icons({ compiler: 'svelte' })
	]
})
