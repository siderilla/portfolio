class Project {
	constructor({ title, description, tags, status, link, thumbnail, actions }) {
		this.title = title
		this.description = description
		this.tags = tags
		this.status = status
		this.link = link || null
		this.thumbnail = thumbnail || null
		this.actions = actions || null
	}
}

const projects = [
	// MUNCHY CANDY temporarily removed from the carousel (files kept in projects/candies.* / css/candies.css / js/candies.js)
	new Project({
		title: "UNI-BITE",
		description: "Pixel-art candy run for js13k: unicorns, rainbows, 13kb or bust.",
		tags: ["CANVAS", "JS", "JS13K"],
		status: "LIVE",
		thumbnail: "assets/unibite.png",
		actions: [
			{ label: "PLAY", href: "https://siderilla.github.io/unibite_js13k_jam/", external: true },
			{ label: "JS13K ENTRY", href: "https://js13kgames.com/games/uni-bite", external: true, secondary: true },
			{ label: "REPO", href: "https://github.com/siderilla/unibite_js13k_jam", external: true, secondary: true }
		]
	}),
	new Project({
		title: "BEFORE I GO",
		description: "A short game-jam story about leaving.",
		tags: ["GAME JAM", "JS", "ITCH.IO", "DESKTOP ONLY"],
		status: "LIVE",
		thumbnail: "assets/beforeigo.png",
		actions: [
			{ label: "PLAY", href: "https://siderilla.github.io/countdown_itch_jam/", external: true },
			{ label: "ITCH.IO PAGE", href: "https://siderilla.itch.io/beforeigo", external: true, secondary: true },
			{ label: "REPO", href: "https://github.com/siderilla/countdown_itch_jam", external: true, secondary: true }
		]
	}),
	new Project({
		title: "REFUNDMANAGER",
		description: "Full-stack refund tracker: Angular + .NET + Postgres.",
		tags: ["ANGULAR", ".NET", "POSTGRES"],
		status: "LIVE",
		thumbnail: "assets/refundmanager.png",
		actions: [
			{ label: "LIVE", href: "https://refund-manager-bz28.netlify.app/", external: true },
			{ label: "VIEW PROJECT", href: "projects/refundmanager.html", secondary: true }
		]
	}),
]