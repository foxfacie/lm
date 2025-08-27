import { HeroCarousel } from "./_components/HeroCarousel"
import { ArticleCard } from "./_components/ArticleCard"
import { LatestPostsTabs } from "./_components/LatestPostsTabs"
import { Container } from "./_components/Container"
import { Section } from "./_components/Section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "@/components/ui/animated-card"
import { FloatingElements } from "@/components/ui/floating-elements"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ParallaxSection } from "@/components/ui/parallax-section"
import { TextReveal } from "@/components/ui/text-reveal"
import { GradientBorder } from "@/components/ui/gradient-border"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { getFeaturedPosts, getEditorPickPosts, getAllCategories, getPostsByCategory, getLatestUpdates } from "@/lib/content/loader"
import { LatestUpdatesSection } from "./_components/LatestUpdatesSection"

export default function HomePage() {
  // Load content data
  const featuredPosts = getFeaturedPosts().slice(0, 8)
  const editorPicks = getEditorPickPosts().slice(0, 6)
  const categories = getAllCategories().slice(0, 4)
  const latestUpdates = getLatestUpdates(12)

  // Get posts by category for tabs
  const postsByCategory = categories.reduce(
    (acc, category) => {
      acc[category.slug] = getPostsByCategory(category.slug).slice(0, 12)
      return acc
    },
    {} as Record<string, any>,
  )

  return (
    <>
      <FloatingElements />
      <main id="main-content">
        {/* Hero Section */}
        <ParallaxSection speed={0.3}>
          <Section spacing="lg">
            <Container>
              <AnimatedCard>
                <HeroCarousel posts={featuredPosts} />
              </AnimatedCard>
            </Container>
          </Section>
        </ParallaxSection>

        {/* Popular Articles */}
        <Section spacing="md">
          <Container>
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
                Popular Articles
              </h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
                Discover our most-read legal content
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {editorPicks.slice(0, 6).map((post, index) => (
                <AnimatedCard key={post.id} delay={index * 0.1} className="hover-lift">
                  <ArticleCard post={post} variant="featured" />
                </AnimatedCard>
              ))}
            </div>
          </Container>
        </Section>

        {/* Must Read Section */}
        <Section spacing="md" className="bg-muted/10">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">Must Read</h2>
              <Button variant="outline" size="sm" asChild className="self-start sm:self-auto">
                <Link href="/blog">
                  View All <ArrowRight className="ml-2 h-3 w-3" />
                </Link>
              </Button>
            </div>

            <div className="flex space-x-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4">
              {editorPicks.slice(0, 4).map((post) => (
                <div key={post.id} className="flex-none w-72 md:w-80 snap-start">
                  <ArticleCard post={post} />
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Latest Updates Section */}
        <Section spacing="md">
          <Container>
            <LatestUpdatesSection updates={latestUpdates} />
          </Container>
        </Section>

        {/* Latest Posts with Tabs */}
        <Section spacing="md" className="bg-muted/10">
          <Container>
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">Browse by Category</h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
                Explore content organized by practice areas and topics
              </p>
            </div>

            <LatestPostsTabs postsByCategory={postsByCategory} categories={categories} />
          </Container>
        </Section>



      </main>
    </>
  )
}
