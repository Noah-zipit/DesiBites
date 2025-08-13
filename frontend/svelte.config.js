import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Preprocess Svelte components with Vite for optimal development experience
	preprocess: vitePreprocess(),

	kit: {
		// Adapter determines how your app is built for production
		// adapter-auto automatically detects deployment platform
		adapter: adapter(),
		
		// Optional: Define path aliases for easier imports
		alias: {
			'$components': 'src/lib/components',
			'$stores': 'src/lib/stores',
			'$services': 'src/lib/services',
			'$utils': 'src/lib/utils',
			'$styles': 'src/lib/styles'
		},
		
		// Configure CSRF protection
		csrf: {
			checkOrigin: true
		},
		
		// Configure server options
		server: {
			// Configure CORS for development
			cors: {
				origin: ['http://localhost:5000'],
				credentials: true
			}
		}
	}
};

export default config;