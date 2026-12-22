import { getNews } from '#lib/posts.js'

export async function GET() {
	const news = await getNews()
	return Response.json(news)
}
