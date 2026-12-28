# Notes

- telemetry: enabled by default, unless overriden by DO_NOT_TRACK and GH_TELEMETRY
- interactivity: enabled if both input and output are tty and GH_PROMPT_DISABLED is unset
- update checks: enabled if both input and ouput are tty and CI, BUILD_NUMBER and ID as unset or empty and:
  - for the cli, GH_NO_UPDATE_NOTIFIER is unset or empty
  - for extensions, GH_NO_EXTENSION_UPDATE_NOTIFIER is unset or empty
- color:
  - delegated to https://github.com/muesli/termenv
  - when output is not a tty, color is disabled if CLICOLOR_FORCE is unset, ANSI if CLICOLOR_FORCE is nomepty and not "0"
- progress indicator: enabled when both stdout and stderr are tty
- debug: disabled, unless overriden with DEBUG, unless overriden with GH_DEBUG nonempty and not in ("false", "0", "no", "")
