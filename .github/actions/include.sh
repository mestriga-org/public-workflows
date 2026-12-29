unset_oicd () {
	unset -v ACTIONS_ID_TOKEN_REQUEST_TOKEN ACTIONS_ID_TOKEN_REQUEST_URL
}
stop_commands() {
	local token; unset -v token;
	</proc/sys/kernel/random/uuid IFS= read -r token
	command -p printf '::stop-commands::%s\n' "${token:?}"
}
