/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {},
	},
	plugins: [require("@tailwindcss/typography"),require("daisyui")],
	daisyui: {
		themes: [
			{
				elig: {
					"primary": "#d7ff72",
					"primary-content": "#11130a",
					"secondary": "#91a7ff",
					"accent": "#ff9c6c",
					"neutral": "#111319",
					"neutral-content": "#eceef4",
					"base-100": "#0b0d12",
					"base-200": "#12151c",
					"base-300": "#202631",
					"base-content": "#f0f1f5",
					"info": "#68b4ff",
					"success": "#a5e69a",
					"warning": "#ffd166",
					"error": "#ff6b6b",
				},
			},
		],
		darkTheme: "elig",
		logs: false, // Shows info about daisyUI version and used config in the console when building your CSS
	  }
}
