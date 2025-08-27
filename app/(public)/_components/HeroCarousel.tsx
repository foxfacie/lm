"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Chip } from "./Chip"
import type { Post } from "@/lib/content/types"

interface HeroCarouselProps {
  posts: Post[]
}

export function HeroCarousel({ posts }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying || posts.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % posts.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying, posts.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % posts.length)
  }

  if (posts.length === 0) return null

  const currentPost = posts[currentIndex]

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm">
      <div className="relative h-[500px] lg:h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={
              currentPost.coverImage ||
              `/placeholder.svg?height=600&width=1200&query=legal+article+${currentPost.title || "/placeholder.svg"}`
            }
            alt={currentPost.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              {/* Category chip */}
              <div className="mb-4">
                <Chip variant="accent" size="sm">
                  {currentPost.categories[0]?.replace("-", " ").toUpperCase() || "FEATURED"}
                </Chip>
              </div>

              {/* Title */}
              <h1 className="font-serif font-bold text-4xl lg:text-6xl text-foreground mb-4 leading-tight">
                {currentPost.title}
              </h1>

              {/* Excerpt */}
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{currentPost.excerpt}</p>

              {/* Meta and CTA */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{new Date(currentPost.publishedAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{currentPost.readingTimeMin} min read</span>
                </div>
                <Button asChild size="lg">
                  <Link href={`/blog/${currentPost.slug}`}>Read Article</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute inset-y-0 left-4 flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={goToPrevious}
            className="h-10 w-10 rounded-full bg-background/80 hover:bg-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>

        <div className="absolute inset-y-0 right-4 flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={goToNext}
            className="h-10 w-10 rounded-full bg-background/80 hover:bg-background"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Play/Pause Control */}
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="h-10 w-10 rounded-full bg-background/80 hover:bg-background"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {posts.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 w-8 rounded-full transition-all duration-300",
                currentIndex === index ? "bg-primary" : "bg-background/50 hover:bg-background/70",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
