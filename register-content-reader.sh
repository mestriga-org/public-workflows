#!/bin/sh -Cefu
# https://docs.github.com/en/apps/sharing-github-apps/registering-a-github-app-using-url-parameters
unset -v org
org=$(exec gh repo view --json owner -q .owner.login)
start '' https://github.com/organizations/"$org"/settings/apps/new?name="$org"-content-reader\&webhook_active=false\&url=https://invalid.\&contents=read
