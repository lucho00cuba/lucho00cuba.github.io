import type { APIRoute } from 'astro'
import sharp from 'sharp'
import posts from '@/content/posts'

export const getStaticPaths = () => posts.map(post => ({ params: { slug: post.id }, props: { title: post.data.title, categories: post.data.categories } }))

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export const GET: APIRoute = async ({ props }) => {
  const { title, categories } = props as { title: string; categories: string[] }
  const words = title.split(/\s+/)
  const lines: string[] = []
  for (const word of words) {
    const last = lines.length - 1
    if (last < 0 || `${lines[last]} ${word}`.length > 32) lines.push(word)
    else lines[last] += ` ${word}`
  }
  const shown = lines.slice(0, 4)
  if (lines.length > 4) shown[3] = `${shown[3]}…`
  const text = shown.map((line, index) => `<text x="88" y="${220 + index * 75}" font-size="62" font-weight="700">${escape(line)}</text>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f7f9fc"/><rect x="40" y="40" width="1120" height="550" rx="24" fill="#fff" stroke="#dce2e9" stroke-width="2"/><rect x="88" y="90" width="44" height="6" rx="3" fill="#245e9e"/><g font-family="Arial, sans-serif" fill="#242c38"><text x="88" y="145" font-size="24" font-weight="700" letter-spacing="3">LUCHO00CUBA · BLOG</text>${text}<text x="88" y="540" font-size="22" fill="#596675">${escape(categories.slice(0, 3).join(' · '))}</text></g></svg>`
  const image = await sharp(Buffer.from(svg)).png().toBuffer()
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } })
}
