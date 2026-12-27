// Public profile destinations shared by the homepage, contact footer and about page.
export const socialLinks = {
  github: "https://github.com/Emjayi/",
  linkedin: "https://www.linkedin.com/in/emjayi/",
  instagram: "https://www.instagram.com/emjayiverse/",
  telegram: "https://t.me/Emjayiii",
} as const

// Only the confirmed public profiles belong in Person/Organization identity data.
export const socialSameAs = [socialLinks.github, socialLinks.linkedin, socialLinks.instagram]
