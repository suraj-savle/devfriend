import { NextResponse } from 'next/server'
import path from 'path'
import { promises as fs } from 'fs'

export const dynamic = 'force-dynamic'

const filePath = path.join(process.cwd(), 'data', 'news' , 'news.json')

export async function GET() {
  try {
    const fileContents = await fs.readFile(filePath, 'utf8')
    const newsData = JSON.parse(fileContents)

    // Sort with priority: sponsored first, then videos, then by date
    const sortedNews = [...newsData].sort((a, b) => {
      // Sponsored items first
      if (a.isSponsored && !b.isSponsored) return -1
      if (!a.isSponsored && b.isSponsored) return 1
      
      // Videos before images/text
      if (a.video && !b.video) return -1
      if (!a.video && b.video) return 1
      
      // Newest first
      return new Date(b.publishedAt) - new Date(a.publishedAt)
    })

    return NextResponse.json(sortedNews)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}