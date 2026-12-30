/**
 * Centralized site configuration for SWEC Education & Immigration Services.
 * Single-page Ahmedabad Student Visa landing page (no navbar).
 */
export const siteConfig = {
  name: "SWEC Visa Consultant",
  legalName: "SWEC Education & Immigration Services",
  shortName: "SWEC Visa",
  title: "Best Visa Consultants in Ahmedabad | SWEC Overseas Experts",
  description:
    "Looking for visa consultants in Ahmedabad? SWEC Visa, the top study abroad consultancy, offers expert guidance for student visas to the UK, Canada, Australia, USA, Germany, and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  phone: "+91 840 126 1234",
  phoneHref: "tel:+918401261234",
  secondaryPhone: "+91 79 48960666",
  secondaryPhoneHref: "tel:+917948960666",
  email: "ahmedabad@swecvisaconsultant.com",
  emailHref: "mailto:ahmedabad@swecvisaconsultant.com",
  social: {
    facebook:
      "https://www.facebook.com/SWECEducationandImmigrationServices?ref=bookmarks",
    twitter: "https://twitter.com/swecvisa",
    instagram: "https://www.instagram.com/sweceducationindia/",
    linkedin: "https://in.linkedin.com/company/swec-education-immigration",
    youtube: "https://www.youtube.com/channel/UCJbY0v5NYRn6EKFmTBZ_IsA",
  },
  apps: {
    playStore:
      "https://play.google.com/store/apps/details?id=com.swiftams.swiftmobileapp&hl=en",
    appStore: "https://apps.apple.com/in/app/swiftams/id6469041818",
  },
} as const;

export type SiteConfig = typeof siteConfig;
