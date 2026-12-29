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

function getInput(name: string) {
	var value = process.env[`INPUT_${name.toUpperCase()}`]
	assert.notEqual(value, undefined)
	if (value === '') throw new Error(`Input required and not supplied: ${name}`)
	return value as string
}

function escapeData(data: string) {
	return data.replaceAll(
		/[%\r\n:,]/g,
		x => `%${x.charCodeAt(0).toString(16)}`
	)
}

process.stdout.write(
	`::remove-matcher owner=${ escapeData(getInput('owner')) }::${EOL}`
)
