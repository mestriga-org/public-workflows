stop_commands() {
	local token; unset -v token;
	</proc/sys/kernel/random/uuid IFS= read -r token
	command -p printf '::stop-commands::%s\n' "${token:?}"
}
