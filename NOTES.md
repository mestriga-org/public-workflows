# Facts

## Miscellaneous

- default run.shell when unspecified is bash in non posix mode
- all shells are run with -e

## Job dependencies

- possible job results are 'success', 'skipped', 'failure' and 'cancelled'
- needs context in job condition contains all ancestor jobs
- continue-on-error replaces 'failure' with 'success':
  - in needs.*.result
  - for determination of workflow result
- workflow result is first result from any job in precedende list: failure, cancelled, success, skipped
- three mutually exclusive tests for if conditions, where success is the default:
	- cancelled(): cancellation requested
	- success(): cancellation not requested and all needs.*.result is 'success'
	- failure(): cancellation not requested and any needs.*.result is 'failure'
- contains(needs.*.result, 'cancelled') can further detect cancelled jobs (concurrency-group cancellations)
- reusable workflows use the same workflow run as the parent
- worflows that use other workflows have invalid syntax if any used workflow has invalid syntax
- workflows, reusable or not, need strictly to be in /.github/workflows, while actions can be anywhere

## Inputs

- names are matches case insensitively
- For workflow_call:
  - YAML types need to match on the caller or the workflow is invalid.
  - inputs context has the case specified in the workflow
- For actions:
   - YAML values are coerced to strings after evaluation
   - case specified in the caller is preserved
   - all defined inputs are present (not possible to differentiate empty from missing)
   - uknown inputs are accepted with a runtime warning
- actions-core getInput, getBooleanInput and getMultilineInput:
  - normalize name by replacing spaces with underscores and uppercasing
  - get process env var named `INPUT_${normalizedName}`, or '' if env var is undefined
  - throw if undefined or empty if { required: true }
  - trim if { trimWhitespace: false }

## /dev/tty

- not present

## Required status checks

- jobs reusing workflows do not generate status checks
- skipped is counted as success

## Refs

#  https://github.com/orgs/community/discussions/45058#discussioncomment-7465690
