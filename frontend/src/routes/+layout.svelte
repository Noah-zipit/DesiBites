<script>
	import '../lib/styles/theme.css';
	import '../lib/styles/global.css';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { user } from '$lib/stores/user';

	let isMenuOpen = false;

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	onMount(() => {
		// Check for saved auth token and load user data if found
		const token = localStorage.getItem('authToken');
		if (token) {
			// Load user data
		}
	});
</script>

<header>
	<div class="container">
		<div class="logo">
			<a href="/">
				<h1>Desi<span>Bites</span></h1>
			</a>
		</div>
		
		<button class="menu-toggle" on:click={toggleMenu} aria-label="Toggle menu">
			<span></span>
			<span></span>
			<span></span>
		</button>
		
		<nav class:open={isMenuOpen}>
			<ul>
				<li class:active={$page.url.pathname === '/'}>
					<a href="/">Home</a>
				</li>
				<li class:active={$page.url.pathname.startsWith('/recipes')}>
					<a href="/recipes">Recipes</a>
				</li>
				<li class:active={$page.url.pathname.startsWith('/cuisines')}>
					<a href="/cuisines">Cuisines</a>
				</li>
				<li class:active={$page.url.pathname.startsWith('/seasonal')}>
					<a href="/seasonal">Seasonal</a>
				</li>
				<li class:active={$page.url.pathname.startsWith('/meal-planner')}>
					<a href="/meal-planner">Meal Planner</a>
				</li>
				<li class:active={$page.url.pathname.startsWith('/ai-assistant')}>
					<a href="/ai-assistant">AI Chef</a>
				</li>
				{#if $user}
					<li class:active={$page.url.pathname.startsWith('/profile')}>
						<a href="/profile">My Profile</a>
					</li>
				{:else}
					<li class:active={$page.url.pathname.startsWith('/auth/login')}>
						<a href="/auth/login" class="btn-login">Login</a>
					</li>
				{/if}
			</ul>
		</nav>
	</div>
</header>

<main>
	<slot />
</main>

<footer>
	<div class="container">
		<div class="footer-content">
			<div class="footer-logo">
				<h2>Desi<span>Bites</span></h2>
				<p>Discover, Share, and Cook Amazing Recipes</p>
			</div>
			<div class="footer-links">
				<h3>Quick Links</h3>
				<ul>
					<li><a href="/about">About Us</a></li>
					<li><a href="/contact">Contact</a></li>
					<li><a href="/privacy">Privacy Policy</a></li>
					<li><a href="/terms">Terms of Service</a></li>
				</ul>
			</div>
		</div>
		<div class="copyright">
			<p>&copy; {new Date().getFullYear()} DesiBites. All rights reserved.</p>
		</div>
	</div>
</footer>

<style>
	header {
		background-color: var(--background);
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 1rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.logo h1 {
		font-size: 1.8rem;
		color: var(--text);
	}

	.logo span {
		color: var(--primary);
	}

	nav ul {
		display: flex;
		list-style: none;
		gap: 1.5rem;
		margin: 0;
		padding: 0;
	}

	nav a {
		color: var(--text);
		text-decoration: none;
		font-weight: 500;
		padding: 0.5rem;
		transition: color 0.3s ease;
	}

	nav a:hover, nav li.active a {
		color: var(--primary);
	}

	.btn-login {
		background-color: var(--primary);
		color: white !important;
		padding: 0.5rem 1rem;
		border-radius: 4px;
	}

	.menu-toggle {
		display: none;
	}

	main {
		min-height: calc(100vh - 200px);
		background-color: var(--neutral);
	}

	footer {
		background-color: var(--text);
		color: white;
		padding: 2rem 0;
	}

	.footer-content {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 2rem;
	}

	.footer-logo span {
		color: var(--primary);
	}

	.footer-links h3 {
		margin-bottom: 1rem;
	}

	.footer-links ul {
		list-style: none;
		padding: 0;
	}

	.footer-links a {
		color: #ddd;
		text-decoration: none;
		line-height: 1.8;
	}

	.footer-links a:hover {
		color: var(--primary);
	}

	.copyright {
		margin-top: 2rem;
		padding-top: 1rem;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		text-align: center;
		font-size: 0.9rem;
	}

	@media (max-width: 768px) {
		.menu-toggle {
			display: block;
			background: none;
			border: none;
			cursor: pointer;
			width: 30px;
			height: 20px;
			position: relative;
		}

		.menu-toggle span {
			display: block;
			position: absolute;
			height: 3px;
			width: 100%;
			background: var(--text);
			border-radius: 3px;
			transition: 0.25s ease-in-out;
		}

		.menu-toggle span:nth-child(1) {
			top: 0;
		}

		.menu-toggle span:nth-child(2) {
			top: 8px;
		}

		.menu-toggle span:nth-child(3) {
			top: 16px;
		}

		nav {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			background: var(--background);
			box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
			max-height: 0;
			overflow: hidden;
			transition: max-height 0.3s ease;
		}

		nav.open {
			max-height: 300px;
		}

		nav ul {
			flex-direction: column;
			padding: 1rem;
			gap: 0.5rem;
		}
	}
</style>