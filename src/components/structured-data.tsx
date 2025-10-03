"use client"

interface StructuredDataProps {
  type: "service" | "review" | "faq" | "article" | "product"
  data: any
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const generateStructuredData = () => {
    const baseContext = "https://schema.org"

    switch (type) {
      case "service":
        return {
          "@context": baseContext,
          "@type": "Service",
          name: data.name,
          description: data.description,
          provider: {
            "@type": "Organization",
            name: "NexInvent Solutions",
            url: "https://nexinvent.co.ke",
          },
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: data.name,
            itemListElement:
              data.features?.map((feature: string, index: number) => ({
                "@type": "Offer",
                position: index + 1,
                itemOffered: {
                  "@type": "Service",
                  name: feature,
                },
              })) || [],
          },
        }

      case "review":
        return {
          "@context": baseContext,
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: data.rating,
            bestRating: "5",
          },
          author: {
            "@type": "Person",
            name: data.author,
          },
          reviewBody: data.content,
          itemReviewed: {
            "@type": "Organization",
            name: "NexInvent Solutions",
          },
        }

      case "faq":
        return {
          "@context": baseContext,
          "@type": "FAQPage",
          mainEntity:
            data.questions?.map((item: any) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })) || [],
        }

      case "article":
        return {
          "@context": baseContext,
          "@type": "Article",
          headline: data.title,
          description: data.description,
          image: data.image,
          author: {
            "@type": "Organization",
            name: "NexInvent Solutions",
          },
          publisher: {
            "@type": "Organization",
            name: "NexInvent Solutions",
            logo: {
              "@type": "ImageObject",
              url: "https://nexinvent.co.ke/public/NEX LOGO.png",
            },
          },
          datePublished: data.publishedDate,
          dateModified: data.modifiedDate || data.publishedDate,
        }

      case "product":
        return {
          "@context": baseContext,
          "@type": "SoftwareApplication",
          name: data.name,
          description: data.description,
          image: data.image,
          applicationCategory: "BusinessApplication",
          operatingSystem: data.operatingSystem || "Web Browser",
          offers: {
            "@type": "Offer",
            price: data.price || "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          aggregateRating: data.rating
            ? {
              "@type": "AggregateRating",
              ratingValue: data.rating.value,
              reviewCount: data.rating.count,
            }
            : undefined,
        }

      default:
        return null
    }
  }

  const structuredData = generateStructuredData()

  if (!structuredData) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  )
}
