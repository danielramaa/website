// Every page is prerendered to static HTML (adapter-static); client-side rendering stays on.
export const prerender = true;
// /projects/ -> build/projects/index.html, matching the Worker's auto-trailing-slash handling
export const trailingSlash = 'always';
