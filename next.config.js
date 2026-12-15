/** @type {import('next').NextConfig} */
const nextConfig = {
  // Both editorial collections are used by standalone server builds, including Persian deep links.
  experimental: {
    outputFileTracingIncludes: {
      "/skills/files/*": ["./skills/*/SKILL.md"],
      "/skills/bundle": ["./skills/README.md", "./skills/*/SKILL.md"],
      "/blog": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
      "/blog/*": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
      "/fa/blog": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
      "/fa/blog/*": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
      "/projects/*": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
      "/fa/projects/*": ["./app/_posts/**/*.md", "./app/_posts-fa/**/*.md"],
    },
  },
	eslint: {
		ignoreDuringBuilds: true,
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	images: {
		dangerouslyAllowSVG: true,
		contentDispositionType: "attachment",
		contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
		remotePatterns: [
			{
				protocol: "https",
				hostname: "coin-images.coingecko.com",
			},
		],
	},
	output: "standalone",
}

module.exports = nextConfig
