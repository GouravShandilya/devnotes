<template>
  <footer class="border-t border-slate-200 bg-slate-50">
    <div class="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">
      <nav aria-label="Footer" class="mb-4">
        <ul class="flex flex-wrap gap-x-5 gap-y-1">
          <li>
            <NuxtLink class="underline underline-offset-2 hover:text-brand" to="/blog"
              >All posts</NuxtLink
            >
          </li>
          <li>
            <NuxtLink class="underline underline-offset-2 hover:text-brand" to="/tools"
              >All tools</NuxtLink
            >
          </li>
          <li>
            <a class="underline underline-offset-2 hover:text-brand" href="/sitemap.xml">Sitemap</a>
          </li>
        </ul>
      </nav>
      <p>DevNotes is a demo project. All articles are original and the author is fictional.</p>
    </div>
  </footer>
</template>
