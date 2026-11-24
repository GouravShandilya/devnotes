<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="skip-link">Skip to main content</a>
    <AppHeader />
    <main id="main" tabindex="-1" class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
