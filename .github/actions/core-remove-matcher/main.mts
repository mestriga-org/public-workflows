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

function getInput(name: string) : string {
	const data = process.env[`INPUT_${name.toUpperCase()}`]
	assert.notEqual(data, undefined)
	return data
}

// https://github.com/actions/runner/blob/v2.339.1/src/Runner.Common/ActionCommand.cs#L51
function escapeData(value: string) {
	return value.replaceAll(
		/[%\r\n]/g,
		x => `%${x.charCodeAt(0).toString(16)}`
	)
}

const data = getInput('data')
if (data === '') throw new Error('Input required and not supplied: data')
process.stdout.write(`::remove-matcher::${ escapeData(data) }${EOL}`)
