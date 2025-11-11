<template>
  <h1>Hello App!</h1>
  <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <br>
    <RouterLink to="/testing">Go to the Test</RouterLink>
    <br>
    <RouterLink to="/testing/:id">Show ID Parameter</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>