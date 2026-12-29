const [
	{ default: process },
	{ EOL }
] = await Promise.all([
	// @ts-expect-error 2591
	import('node:process'),
	// @ts-expect-error 2591
	import('node:os')
])
const matcher: string = process.env.INPUT_MATCHER
if (!matcher) throw new Error('Input required and not supplied: matcher')
process.stdout.write(
	`::add-matcher::${
		matcher.replaceAll(
			/[%\r\n]/g,
			x => `%${x.charCodeAt(0).toString(16)}`
		)
	}${EOL}`
)
