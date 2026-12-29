const [
	{ default: assert },
	{ default: process },
	{ EOL }
] = await Promise.all([
	// @ts-expect-error 2591
	import('node:assert/strict'),
	// @ts-expect-error 2591
	import('node:process'),
	// @ts-expect-error 2591
	import('node:os'),
])
function escapeValue(value: string) {
	return value.replaceAll(
		/[%\r\n]/g,
		x => `%${x.charCodeAt(0).toString(16)}`
	)
}
const matcher = process.env['INPUT_MATCHER']
assert.notEqual(matcher, undefined)
// if (matcher === '') throw new Error('Input required and not supplied: matcher')
process.stdout.write(`::add-matcher::${ escapeValue(matcher) }${EOL}`)
