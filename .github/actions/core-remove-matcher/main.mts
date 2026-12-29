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
// https://github.com/actions/runner/blob/v2.339.1/src/Runner.Common/ActionCommand.cs#L51
function escapeData(value: string) {
	return value.replaceAll(
		/[%\r\n]/g,
		x => `%${x.charCodeAt(0).toString(16)}`
	)
}
const data = process.env['INPUT_DATA']
assert.notEqual(data, undefined)
if (data === '') throw new Error('Input required and not supplied: data')
process.stdout.write(`::remove-matcher::${ escapeData(data) }${EOL}`)
