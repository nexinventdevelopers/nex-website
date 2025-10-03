"use client"

import Head from "next/head"
import { usePathname } from "next/navigation"

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  noindex?: boolean
  canonical?: string
}

export default function SEOHead({
  title,
  description,
  keywords = [],
  image,
  noindex = false,
  canonical,
}: SEOHeadProps) {
  const pathname = usePathname()
  const baseUrl = "https://nexinvent.co.ke"

  const defaultTitle = "NexInvent Solutions - Building Smart Digital Solutions for the Future"
  const defaultDescription =
    "Transform your business with NexInvent Solutions. We create innovative websites, robust systems, and cutting-edge mobile applications. Expert web development, mobile apps, system development & IT consultancy services."
  const defaultImage = `${baseUrl}/og-image.jpg`

  const seoTitle = title ? `${title} | NexInvent Solutions` : defaultTitle
  const seoDescription = description || defaultDescription
  const seoImage = image || defaultImage
  const seoCanonical = canonical || `${baseUrl}${pathname}`

  const defaultKeywords = [
    "web development",
    "mobile app development",
    "system development",
    "IT consultancy",
    "digital solutions",
    "custom software",
    "NexInvent Solutions",
  ]

  const allKeywords = [...defaultKeywords, ...keywords].join(", ")

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={allKeywords} />
      <link rel="canonical" href={seoCanonical} />

      {/* Robots */}
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoCanonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NexInvent Solutions" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      <meta name="twitter:site" content="@nexinvent" />

      {/* Additional Meta Tags */}
      <meta name="author" content="NexInvent Solutions" />
      <meta name="publisher" content="NexInvent Solutions" />
      <meta name="copyright" content="© 2025 NexInvent Solutions. All rights reserved." />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
    </Head>
  )
}
