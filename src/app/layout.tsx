import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3B82F6" },
    { media: "(prefers-color-scheme: dark)", color: "#1E40AF" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL("https://nexinvent.co.ke"),
  title: {
    default: "NexInvent Solutions - Building Smart Digital Solutions for the Future",
    template: "%s | NexInvent Solutions",
  },
  description:
    "Transform your business with NexInvent Solutions. We create innovative websites, robust systems, and cutting-edge mobile applications. Expert web development, mobile apps, system development & IT consultancy services.",
  keywords: [
    "web development",
    "mobile app development",
    "system development",
    "IT consultancy",
    "digital solutions",
    "custom software",
    "e-commerce platform",
    "healthcare management system",
    "financial dashboard",
    "school management system",
    "inventory management",
    "hotel booking system",
    "CRM system",
    "React development",
    "Node.js development",
    "full-stack development",
    "responsive web design",
    "cloud solutions",
    "database design",
    "API development",
    "UI/UX design",
    "digital transformation",
    "business automation",
    "software consulting",
  ],
  authors: [{ name: "NexInvent Solutions Team" }],
  creator: "NexInvent Solutions",
  publisher: "NexInvent Solutions",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "Technology",
  classification: "Business",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexinvent.co.ke",
    siteName: "NexInvent Solutions",
    title: "NexInvent Solutions - Building Smart Digital Solutions for the Future",
    description:
      "Transform your business with innovative digital solutions. Expert web development, mobile apps, system development & IT consultancy services. Get your free quote today!",
    images: [
      {
        url: "/NEX LOGO.png",
        width: 1200,
        height: 630,
        alt: "NexInvent Solutions - Digital Innovation Company",
        type: "image/jpeg",
      },
      {
        url: "/NEX LOGO.png",
        width: 1200,
        height: 1200,
        alt: "NexInvent Solutions Logo",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nexinvent",
    creator: "@nexinvent",
    title: "NexInvent Solutions - Building Smart Digital Solutions",
    description:
      "Transform your business with innovative digital solutions. Expert web development, mobile apps, system development & IT consultancy services.",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://nexinvent.co.ke",
    languages: {
      "en-US": "https://nexinvent.co.ke",
      "en-GB": "https://nexinvent.co.ke/en-gb",
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
    other: {
      "msvalidate.01": "your-bing-verification-code",
    },
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "NexInvent Solutions",
    "application-name": "NexInvent Solutions",
    "msapplication-TileColor": "#3B82F6",
    "msapplication-config": "/browserconfig.xml",
    "theme-color": "#3B82F6",
  },
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon and app icons */}
        <link rel="icon" href="/NEX LOGO ICON.ico" sizes="any" />
        <link rel="icon" href="/NEX LOGO ICON.ico" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Additional SEO meta tags */}
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="Digital City" />
        <meta name="geo.position" content="40.7128;-74.0060" />
        <meta name="ICBM" content="40.7128, -74.0060" />

        {/* Business information */}
        <meta name="business:contact_data:street_address" content="" />
        <meta name="business:contact_data:locality" content="Digital City" />
        <meta name="business:contact_data:region" content="KE" />
        <meta name="business:contact_data:postal_code" content="745 - 20300" />
        <meta name="business:contact_data:country_name" content="Kenya" />
        <meta name="business:contact_data:email" content="info@nexinvent.co.ke" />
        <meta name="business:contact_data:phone_number" content="+254 721352572" />
        <meta name="business:contact_data:website" content="https://nexinvent.co.ke" />

        {/* Rich snippets and structured data will be added via JSON-LD in the body */}
      </head>
      <body className={inter.className}>
        {children}

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NexInvent Solutions",
              alternateName: "NexInvent",
              url: "https://nexinvent.co.ke",
              logo: "https://nexinvent.co.ke/NEX LOGO.png",
              image: "https://nexinvent.co.ke/og-image.jpg",
              description:
                "Leading digital solutions company specializing in web development, mobile applications, system development, and IT consultancy services.",
              foundingDate: "2025",
              founders: [
                {
                  "@type": "Person",
                  name: "NexInvent Team",
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Tech Street",
                addressLocality: "Digital City",
                addressRegion: "KE",
                postalCode: "20300",
                addressCountry: "KE",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+254 721352572",
                  contactType: "customer service",
                  email: "info@nexinvent.co.ke",
                  availableLanguage: ["English"],
                  areaServed: "Worldwide",
                },
                {
                  "@type": "ContactPoint",
                  telephone: "+254 721352572",
                  contactType: "sales",
                  email: "sales@nexinvent.co.ke",
                  availableLanguage: ["English"],
                  areaServed: "Worldwide",
                },
              ],
              sameAs: [
                "https://facebook.com/nexinvent",
                "https://twitter.com/nexinvent",
                "https://instagram.com/nexinvent",
                "https://linkedin.com/company/nexinvent",
                "https://github.com/nexinvent",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital Solutions Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Website Development",
                      description:
                        "Custom, responsive websites built with modern technologies and best practices for optimal performance and user experience.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Mobile App Development",
                      description:
                        "Native and cross-platform mobile applications that deliver seamless user experiences across all devices.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "System Development",
                      description:
                        "Robust backend systems and APIs designed to scale with your business needs and handle complex operations efficiently.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "IT Consultancy",
                      description:
                        "Strategic technology consulting to help you make informed decisions and optimize your digital infrastructure.",
                    },
                  },
                ],
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "127",
                bestRating: "5",
                worstRating: "1",
              },
            }),
          }}
        />

        {/* Structured Data - Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "NexInvent Solutions",
              alternateName: "NexInvent",
              url: "https://nexinvent.co,ke",
              description:
                "Transform your business with innovative digital solutions. Expert web development, mobile apps, system development & IT consultancy services.",
              publisher: {
                "@type": "Organization",
                name: "NexInvent Solutions",
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://nexinvent.co.ke/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
              mainEntity: {
                "@type": "Organization",
                name: "NexInvent Solutions",
              },
            }),
          }}
        />

        {/* Structured Data - Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://nexinvent.co.ke/#business",
              name: "NexInvent Solutions",
              image: "https://nexinvent.co.ke/og-image.jpg",
              telephone: "+1-555-123-4567",
              email: "info@nexinvent.co.ke",
              url: "https://nexinvent.co.ke",
              address: {
                "@type": "PostalAddress",
                streetAddress: "",
                addressLocality: "Digital City",
                addressRegion: "KE",
                postalCode: "20300",
                addressCountry: "KE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "#",
                longitude: "#",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
              priceRange: "$$",
              currenciesAccepted: "KES",
              paymentAccepted: "Cash, Credit Card, Bank Transfer",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "127",
              },
            }),
          }}
        />

        {/* Structured Data - Professional Service */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "NexInvent Solutions",
              image: "https://nexinvent.co.ke/og-image.jpg",
              telephone: "+254 721352572",
              email: "info@nexinvent.co.ke",
              url: "https://nexinvent.co.ke",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Tech Street",
                addressLocality: "Digital City",
                addressRegion: "KE",
                postalCode: "20300",
                addressCountry: "KE",
              },
              serviceType: "Software Development",
              areaServed: {
                "@type": "Place",
                name: "Worldwide",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital Solutions",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Web Development",
                      serviceType: "Website Development",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Mobile Development",
                      serviceType: "Mobile App Development",
                    },
                  },
                ],
              },
            }),
          }}
        />

        {/* Structured Data - BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://nexinvent.co.ke",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services",
                  item: "https://nexinvent.co.ke#services",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Portfolio",
                  item: "https://nexinvent.co.ke#portfolio",
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "About",
                  item: "https://nexinvent.co.ke#about",
                },
                {
                  "@type": "ListItem",
                  position: 5,
                  name: "Contact",
                  item: "https://nexinvent.co.ke#contact",
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
