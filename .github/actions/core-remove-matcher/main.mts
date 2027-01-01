import assert from 'node:assert/strict';
import process from 'node:process'

function getInput(name: string) : string {
	const data = process.env[`INPUT_${name.toUpperCase()}`]
	assert.ok(data !== undefined)
	return data
}

// https://github.com/actions/runner/blob/v2.339.1/src/Runner.Common/ActionCommand.cs#L51
function escapeData(value: string) : string {
	return value.replaceAll(/[%\r\n]/g, x => `%${x.charCodeAt(0).toString(16)}`)
}

const data = getInput('data')
if (data === '') throw new Error('Input required and not supplied: data')
console.log('::remove-matcher::%s', escapeData(data))
