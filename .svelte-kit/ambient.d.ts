
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * Environment variables [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env`. Like [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), this module cannot be imported into client-side code. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * _Unlike_ [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), the values exported from this module are statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * ```ts
 * import { API_KEY } from '$env/static/private';
 * ```
 * 
 * Note that all environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * 
 * ```
 * MY_FEATURE_FLAG=""
 * ```
 * 
 * You can override `.env` values from the command line like so:
 * 
 * ```bash
 * MY_FEATURE_FLAG="enabled" npm run dev
 * ```
 */
declare module '$env/static/private' {
	export const IMSETTINGS_INTEGRATE_DESKTOP: string;
	export const SHELL: string;
	export const npm_command: string;
	export const SESSION_MANAGER: string;
	export const WINDOWID: string;
	export const npm_config_userconfig: string;
	export const COLORTERM: string;
	export const XDG_CONFIG_DIRS: string;
	export const npm_config_cache: string;
	export const XDG_SESSION_PATH: string;
	export const HISTCONTROL: string;
	export const XDG_MENU_PREFIX: string;
	export const TERMINAL_DOCKER_FORWARD_ENV: string;
	export const AI_AGENT: string;
	export const TERMINAL_CONTAINER_CPU: string;
	export const HISTSIZE: string;
	export const HOSTNAME: string;
	export const ICEAUTHORITY: string;
	export const LANGUAGE: string;
	export const NODE: string;
	export const TERMINAL_ENV: string;
	export const SSH_AUTH_SOCK: string;
	export const SHELL_SESSION_ID: string;
	export const group_sessions_per_user: string;
	export const TERMINAL_DOCKER_EXTRA_ARGS: string;
	export const MEMORY_PRESSURE_WRITE: string;
	export const COLOR: string;
	export const npm_config_local_prefix: string;
	export const TERMINAL_CONTAINER_MEMORY: string;
	export const DESKTOP_SESSION: string;
	export const TERMINAL_VERCEL_RUNTIME: string;
	export const GTK_RC_FILES: string;
	export const GDK_CORE_DEVICE_EVENTS: string;
	export const npm_config_globalconfig: string;
	export const GPG_TTY: string;
	export const EDITOR: string;
	export const TERMINAL_DEGRADED_MODE: string;
	export const XDG_SEAT: string;
	export const PWD: string;
	export const LOGNAME: string;
	export const XDG_SESSION_DESKTOP: string;
	export const HERMES_REAL_HOME: string;
	export const XDG_SESSION_TYPE: string;
	export const TERMINAL_DOCKER_SHM_SIZE: string;
	export const BROWSER_SESSION_TIMEOUT: string;
	export const npm_config_init_module: string;
	export const WEB_TOOLS_DEBUG: string;
	export const SYSTEMD_EXEC_PID: string;
	export const _: string;
	export const XAUTHORITY: string;
	export const SDL_VIDEO_MINIMIZE_ON_FOCUS_LOSS: string;
	export const XKB_DEFAULT_MODEL: string;
	export const GTK2_RC_FILES: string;
	export const HOME: string;
	export const IMAGE_TOOLS_DEBUG: string;
	export const SSH_ASKPASS: string;
	export const LANG: string;
	export const HERMES_SESSION_ID: string;
	export const LS_COLORS: string;
	export const _JAVA_AWT_WM_NONREPARENTING: string;
	export const XDG_CURRENT_DESKTOP: string;
	export const KONSOLE_DBUS_SERVICE: string;
	export const npm_package_version: string;
	export const TERMINAL_DOCKER_RUN_AS_HOST_USER: string;
	export const MEMORY_PRESSURE_WATCH: string;
	export const TERMINAL_CONTAINER_DISK: string;
	export const WAYLAND_DISPLAY: string;
	export const KONSOLE_DBUS_SESSION: string;
	export const PROFILEHOME: string;
	export const TERMINAL_DOCKER_NETWORK: string;
	export const HERMES_KANBAN_BOARD: string;
	export const TERMINAL_MODAL_MODE: string;
	export const XDG_SEAT_PATH: string;
	export const TERMINAL_TIMEOUT: string;
	export const INVOCATION_ID: string;
	export const KONSOLE_VERSION: string;
	export const HERMES_AGENT: string;
	export const MANAGERPID: string;
	export const IMSETTINGS_MODULE: string;
	export const INIT_CWD: string;
	export const BROWSERBASE_PROXIES: string;
	export const HERMES_TURN_LEASE_TIMEOUT: string;
	export const STEAM_FRAME_FORCE_CLOSE: string;
	export const KDE_SESSION_UID: string;
	export const VISION_TOOLS_DEBUG: string;
	export const TERMINAL_DOCKER_ENV: string;
	export const npm_lifecycle_script: string;
	export const MOZ_GMP_PATH: string;
	export const HERMES_QUIET: string;
	export const XKB_DEFAULT_LAYOUT: string;
	export const npm_config_npm_version: string;
	export const XDG_SESSION_CLASS: string;
	export const HERMES_GATEWAY_BUSY_INPUT_MODE: string;
	export const BROWSER_INACTIVITY_TIMEOUT: string;
	export const TERM: string;
	export const npm_package_name: string;
	export const KONSOLE_DBUS_ACTIVATION_COOKIE: string;
	export const npm_config_prefix: string;
	export const LESSOPEN: string;
	export const USER: string;
	export const TERMINAL_SINGULARITY_IMAGE: string;
	export const COLORFGBG: string;
	export const QT_WAYLAND_RECONNECT: string;
	export const KDE_SESSION_VERSION: string;
	export const PAM_KWALLET5_LOGIN: string;
	export const DISPLAY: string;
	export const npm_lifecycle_event: string;
	export const SHLVL: string;
	export const HERMES_INTERACTIVE: string;
	export const XDG_VTNR: string;
	export const TERMINAL_DAYTONA_IMAGE: string;
	export const XDG_SESSION_ID: string;
	export const TERMINAL_MODAL_IMAGE: string;
	export const TERMINAL_PERSISTENT_SHELL: string;
	export const MANAGERPIDFDID: string;
	export const npm_config_user_agent: string;
	export const TERMINAL_HOME_MODE: string;
	export const TERMINAL_CWD: string;
	export const npm_execpath: string;
	export const XDG_RUNTIME_DIR: string;
	export const SSL_CERT_FILE: string;
	export const _config_version: string;
	export const DEBUGINFOD_URLS: string;
	export const npm_package_json: string;
	export const DEBUGINFOD_IMA_CERT_PATH: string;
	export const TERMINAL_DOCKER_VOLUMES: string;
	export const _HERMES_GATEWAY: string;
	export const KDEDIRS: string;
	export const JOURNAL_STREAM: string;
	export const TERMINAL_DOCKER_MOUNT_CWD_TO_WORKSPACE: string;
	export const XDG_DATA_DIRS: string;
	export const KDE_FULL_SESSION: string;
	export const HERMES_MAX_ITERATIONS: string;
	export const npm_config_allow_scripts: string;
	export const npm_config_noproxy: string;
	export const PATH: string;
	export const npm_config_node_gyp: string;
	export const DBUS_SESSION_BUS_ADDRESS: string;
	export const npm_config_global_prefix: string;
	export const KDE_APPLICATIONS_AS_SCOPE: string;
	export const BROWSERBASE_ADVANCED_STEALTH: string;
	export const MAIL: string;
	export const TERMINAL_CONTAINER_PERSISTENT: string;
	export const TERMINAL_DOCKER_IMAGE: string;
	export const MOA_TOOLS_DEBUG: string;
	export const TERMINAL_LIFETIME_SECONDS: string;
	export const npm_node_execpath: string;
	export const FLATPAK_TTY_PROGRESS: string;
	export const OLDPWD: string;
	export const KONSOLE_DBUS_WINDOW: string;
	export const NODE_ENV: string;
}

/**
 * Similar to [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private), except that it only includes environment variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Values are replaced statically at build time.
 * 
 * ```ts
 * import { PUBLIC_BASE_URL } from '$env/static/public';
 * ```
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to runtime environment variables, as defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * This module cannot be imported into client-side code.
 * 
 * Dynamic environment variables cannot be used during prerendering.
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * console.log(env.DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 * 
 * > In `dev`, `$env/dynamic` always includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 */
declare module '$env/dynamic/private' {
	export const env: {
		IMSETTINGS_INTEGRATE_DESKTOP: string;
		SHELL: string;
		npm_command: string;
		SESSION_MANAGER: string;
		WINDOWID: string;
		npm_config_userconfig: string;
		COLORTERM: string;
		XDG_CONFIG_DIRS: string;
		npm_config_cache: string;
		XDG_SESSION_PATH: string;
		HISTCONTROL: string;
		XDG_MENU_PREFIX: string;
		TERMINAL_DOCKER_FORWARD_ENV: string;
		AI_AGENT: string;
		TERMINAL_CONTAINER_CPU: string;
		HISTSIZE: string;
		HOSTNAME: string;
		ICEAUTHORITY: string;
		LANGUAGE: string;
		NODE: string;
		TERMINAL_ENV: string;
		SSH_AUTH_SOCK: string;
		SHELL_SESSION_ID: string;
		group_sessions_per_user: string;
		TERMINAL_DOCKER_EXTRA_ARGS: string;
		MEMORY_PRESSURE_WRITE: string;
		COLOR: string;
		npm_config_local_prefix: string;
		TERMINAL_CONTAINER_MEMORY: string;
		DESKTOP_SESSION: string;
		TERMINAL_VERCEL_RUNTIME: string;
		GTK_RC_FILES: string;
		GDK_CORE_DEVICE_EVENTS: string;
		npm_config_globalconfig: string;
		GPG_TTY: string;
		EDITOR: string;
		TERMINAL_DEGRADED_MODE: string;
		XDG_SEAT: string;
		PWD: string;
		LOGNAME: string;
		XDG_SESSION_DESKTOP: string;
		HERMES_REAL_HOME: string;
		XDG_SESSION_TYPE: string;
		TERMINAL_DOCKER_SHM_SIZE: string;
		BROWSER_SESSION_TIMEOUT: string;
		npm_config_init_module: string;
		WEB_TOOLS_DEBUG: string;
		SYSTEMD_EXEC_PID: string;
		_: string;
		XAUTHORITY: string;
		SDL_VIDEO_MINIMIZE_ON_FOCUS_LOSS: string;
		XKB_DEFAULT_MODEL: string;
		GTK2_RC_FILES: string;
		HOME: string;
		IMAGE_TOOLS_DEBUG: string;
		SSH_ASKPASS: string;
		LANG: string;
		HERMES_SESSION_ID: string;
		LS_COLORS: string;
		_JAVA_AWT_WM_NONREPARENTING: string;
		XDG_CURRENT_DESKTOP: string;
		KONSOLE_DBUS_SERVICE: string;
		npm_package_version: string;
		TERMINAL_DOCKER_RUN_AS_HOST_USER: string;
		MEMORY_PRESSURE_WATCH: string;
		TERMINAL_CONTAINER_DISK: string;
		WAYLAND_DISPLAY: string;
		KONSOLE_DBUS_SESSION: string;
		PROFILEHOME: string;
		TERMINAL_DOCKER_NETWORK: string;
		HERMES_KANBAN_BOARD: string;
		TERMINAL_MODAL_MODE: string;
		XDG_SEAT_PATH: string;
		TERMINAL_TIMEOUT: string;
		INVOCATION_ID: string;
		KONSOLE_VERSION: string;
		HERMES_AGENT: string;
		MANAGERPID: string;
		IMSETTINGS_MODULE: string;
		INIT_CWD: string;
		BROWSERBASE_PROXIES: string;
		HERMES_TURN_LEASE_TIMEOUT: string;
		STEAM_FRAME_FORCE_CLOSE: string;
		KDE_SESSION_UID: string;
		VISION_TOOLS_DEBUG: string;
		TERMINAL_DOCKER_ENV: string;
		npm_lifecycle_script: string;
		MOZ_GMP_PATH: string;
		HERMES_QUIET: string;
		XKB_DEFAULT_LAYOUT: string;
		npm_config_npm_version: string;
		XDG_SESSION_CLASS: string;
		HERMES_GATEWAY_BUSY_INPUT_MODE: string;
		BROWSER_INACTIVITY_TIMEOUT: string;
		TERM: string;
		npm_package_name: string;
		KONSOLE_DBUS_ACTIVATION_COOKIE: string;
		npm_config_prefix: string;
		LESSOPEN: string;
		USER: string;
		TERMINAL_SINGULARITY_IMAGE: string;
		COLORFGBG: string;
		QT_WAYLAND_RECONNECT: string;
		KDE_SESSION_VERSION: string;
		PAM_KWALLET5_LOGIN: string;
		DISPLAY: string;
		npm_lifecycle_event: string;
		SHLVL: string;
		HERMES_INTERACTIVE: string;
		XDG_VTNR: string;
		TERMINAL_DAYTONA_IMAGE: string;
		XDG_SESSION_ID: string;
		TERMINAL_MODAL_IMAGE: string;
		TERMINAL_PERSISTENT_SHELL: string;
		MANAGERPIDFDID: string;
		npm_config_user_agent: string;
		TERMINAL_HOME_MODE: string;
		TERMINAL_CWD: string;
		npm_execpath: string;
		XDG_RUNTIME_DIR: string;
		SSL_CERT_FILE: string;
		_config_version: string;
		DEBUGINFOD_URLS: string;
		npm_package_json: string;
		DEBUGINFOD_IMA_CERT_PATH: string;
		TERMINAL_DOCKER_VOLUMES: string;
		_HERMES_GATEWAY: string;
		KDEDIRS: string;
		JOURNAL_STREAM: string;
		TERMINAL_DOCKER_MOUNT_CWD_TO_WORKSPACE: string;
		XDG_DATA_DIRS: string;
		KDE_FULL_SESSION: string;
		HERMES_MAX_ITERATIONS: string;
		npm_config_allow_scripts: string;
		npm_config_noproxy: string;
		PATH: string;
		npm_config_node_gyp: string;
		DBUS_SESSION_BUS_ADDRESS: string;
		npm_config_global_prefix: string;
		KDE_APPLICATIONS_AS_SCOPE: string;
		BROWSERBASE_ADVANCED_STEALTH: string;
		MAIL: string;
		TERMINAL_CONTAINER_PERSISTENT: string;
		TERMINAL_DOCKER_IMAGE: string;
		MOA_TOOLS_DEBUG: string;
		TERMINAL_LIFETIME_SECONDS: string;
		npm_node_execpath: string;
		FLATPAK_TTY_PROGRESS: string;
		OLDPWD: string;
		KONSOLE_DBUS_WINDOW: string;
		NODE_ENV: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * Similar to [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), but only includes variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Note that public dynamic environment variables must all be sent from the server to the client, causing larger network requests — when possible, use `$env/static/public` instead.
 * 
 * Dynamic environment variables cannot be used during prerendering.
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.PUBLIC_DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
