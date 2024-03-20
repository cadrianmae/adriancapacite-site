const typography = require('@tailwindcss/typography');
const daisyui = require('daisyui')

module.exports = {
	content: ['./hugo_stats.json'],
	plugins: [
		typography,
		daisyui
	],
};
