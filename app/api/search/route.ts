import { type NextRequest, NextResponse } from "next/server"
import { getAllPosts, getAllJobs } from "@/lib/content/loader"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")?.toLowerCase()

    if (!query) {
      return NextResponse.json({ results: [] })
    }

    const [posts, jobs] = await Promise.all([getAllPosts(), getAllJobs()])

    const searchResults = []

    // Search posts
    const matchingPosts = posts
      .filter((post) => post.status === "published")
      .filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.categories.some((cat) => cat.toLowerCase().includes(query)) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
      .slice(0, 5)

    searchResults.push(
      ...matchingPosts.map((post) => ({
        type: "post",
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        category: post.categories[0],
      })),
    )

    // Search jobs
    const matchingJobs = jobs
      .filter((job) => job.status === "active")
      .filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query),
      )
      .slice(0, 3)

    searchResults.push(
      ...matchingJobs.map((job) => ({
        type: "job",
        title: job.title,
        slug: job.slug,
        excerpt: `${job.company} • ${job.location}`,
        category: job.type,
      })),
    )

    return NextResponse.json({ results: searchResults })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
