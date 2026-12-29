const [
	{ default: process },
	{ EOL }
] = await Promise.all([
	import('node:process'),
	import('node:os')
])

process.stdout.write(
	`::add-matcher::${
		process.env.INPUT_MATCHER
			.replace(/%/g, '%25')
			.replace(/\r/g, '%0D')
			.replace(/\n/g, '%0A')
	}${EOL}`
)
