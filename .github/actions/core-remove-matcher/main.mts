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
	import('node:os')
])
function escapeData(data: string) {
	return data.replaceAll(
		/[%\r\n:,]/g,
		x => `%${x.charCodeAt(0).toString(16)}`
	)
}
const owner = process.env['INPUT_OWNER']
assert.notEqual(owner, undefined)
// if (owner === '') throw new Error('Input required and not supplied: owner')
process.stdout.write(`::remove-matcher owner=${ escapeData(owner) }::${EOL}`)
